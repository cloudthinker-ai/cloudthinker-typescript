import type { TokenProvider } from './auth.js';
import {
  APITimeoutError,
  ConfigError,
  NetworkError,
  errorRetryable,
  parseErrorBody,
} from './errors.js';
import { SURFACE_HEADER, SurfaceProfile } from './surface.js';
import type { RetryPolicy } from './types.js';

/** Published SDK version embedded in the default `User-Agent` header. */
export const SDK_VERSION = '0.1.0';

/** Default per-request timeout in milliseconds (60 seconds). */
export const DEFAULT_TIMEOUT_MS = 60_000;

export const INTERNAL_RETRY_POLICY_HEADER = 'x-ct-sdk-retry-policy';
export const INTERNAL_TIMEOUT_MS_HEADER = 'x-ct-sdk-timeout-ms';
export const INTERNAL_TIMEOUT_FLOOR_MS_HEADER = 'x-ct-sdk-timeout-floor-ms';

/** Configuration for the low-level HTTP transport. */
export interface TransportOptions {
  readonly url: URL;
  readonly auth: TokenProvider;
  readonly retries: number;
  readonly timeoutMs?: number | undefined;
  readonly defaultHeaders?: HeadersInit | undefined;
  readonly fetch: typeof fetch;
  readonly surface?: SurfaceProfile | undefined;
}

const WRITE_METHODS = new Set(['POST', 'PATCH', 'PUT', 'DELETE']);
const RETRY_STATUSES = new Set([429, 502, 503, 504]);
const BASE_BACKOFF_MS = 500;
const MAX_WAIT_SECONDS = 60;
const MAX_BACKOFF_MS = 8_000;
const DIGITS = /^\d+$/;

export function validateTimeoutMs(value: number): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new ConfigError('timeoutMs must be a positive finite number.');
  }
  return value;
}

export function newIdempotencyKey(): string {
  return crypto.randomUUID();
}

export function parseDigits(value: string): number | null {
  return DIGITS.test(value) ? Number(value) : null;
}

function parseDelta(value: string | null): number | null {
  if (value === null) return null;
  const trimmed = value.trim();
  const digits = parseDigits(trimmed);
  if (digits !== null) return digits;
  const at = Date.parse(trimmed);
  if (Number.isNaN(at)) return null;
  return Math.max(0, Math.ceil((at - Date.now()) / 1000));
}

export function waitSeconds(headers: Headers): number | null {
  return (
    parseDelta(headers.get('Retry-After')) ??
    parseDelta(headers.get('RateLimit-Reset'))
  );
}

function backoffMs(attempt: number): number {
  return (
    Math.random() * Math.min(MAX_BACKOFF_MS, BASE_BACKOFF_MS * 2 ** attempt)
  );
}

function createTimeoutSignal(ms: number): {
  signal: AbortSignal;
  cleanup: () => void;
} {
  if (typeof AbortSignal.timeout === 'function') {
    return { signal: AbortSignal.timeout(ms), cleanup: () => {} };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => {
    const err = new Error('The operation timed out.');
    err.name = 'TimeoutError';
    controller.abort(err);
  }, ms);
  const handle: unknown = timer;
  if (
    typeof handle === 'object' &&
    handle !== null &&
    'unref' in handle &&
    typeof (handle as { unref?: unknown }).unref === 'function'
  ) {
    (handle as { unref: () => void }).unref();
  }
  return {
    signal: controller.signal,
    cleanup: () => clearTimeout(timer),
  };
}

function combineSignals(
  callerSignal: AbortSignal,
  timeoutSignal: AbortSignal,
): { signal: AbortSignal; cleanup: () => void } {
  if (typeof AbortSignal.any === 'function') {
    return {
      signal: AbortSignal.any([callerSignal, timeoutSignal]),
      cleanup: () => {},
    };
  }
  const controller = new AbortController();
  if (callerSignal.aborted) {
    controller.abort(callerSignal.reason);
    return { signal: controller.signal, cleanup: () => {} };
  }
  if (timeoutSignal.aborted) {
    controller.abort(timeoutSignal.reason);
    return { signal: controller.signal, cleanup: () => {} };
  }
  const onCallerAbort = (): void => controller.abort(callerSignal.reason);
  const onTimeoutAbort = (): void => controller.abort(timeoutSignal.reason);
  callerSignal.addEventListener('abort', onCallerAbort, { once: true });
  timeoutSignal.addEventListener('abort', onTimeoutAbort, { once: true });
  return {
    signal: controller.signal,
    cleanup: () => {
      callerSignal.removeEventListener('abort', onCallerAbort);
      timeoutSignal.removeEventListener('abort', onTimeoutAbort);
    },
  };
}

function raceSignal<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  if (signal.aborted) {
    promise.catch(() => {});
    return Promise.reject(signal.reason);
  }
  return new Promise<T>((resolve, reject) => {
    const onAbort = (): void => {
      promise.catch(() => {});
      reject(signal.reason);
    };
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener('abort', onAbort);
        resolve(value);
      },
      (error: unknown) => {
        signal.removeEventListener('abort', onAbort);
        reject(error);
      },
    );
  });
}

function sleep(ms: number, signal: AbortSignal | null): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    function onAbort(): void {
      clearTimeout(timer);
      reject(signal?.reason);
    }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function isTimeoutError(cause: unknown): boolean {
  if (cause instanceof APITimeoutError) return true;
  if (typeof cause !== 'object' || cause === null) return false;
  return 'name' in cause && cause.name === 'TimeoutError';
}

async function isRetryable(
  response: Response,
  policy: RetryPolicy,
): Promise<boolean> {
  if (response.status < 400) return false;
  const payload: unknown = await response
    .clone()
    .json()
    .catch(() => null);
  if (policy === 'no-auto-retry-unknown') {
    const { body } = parseErrorBody(response.status, payload);
    const unknownOutcome = body.outcome?.toLowerCase() === 'unknown';
    return (
      response.status === 429 &&
      !unknownOutcome &&
      (payload === null || body.retryable)
    );
  }
  return payload === null
    ? RETRY_STATUSES.has(response.status)
    : errorRetryable(response.status, payload);
}

export function createTransport(
  options: TransportOptions,
): (request: Request) => Promise<Response> {
  const prefix = options.url.href.endsWith('/')
    ? options.url.href
    : `${options.url.href}/`;
  const surface = options.surface ?? new SurfaceProfile('api');
  const userAgent = surface.userAgent(SDK_VERSION);
  const defaultTimeoutMs = validateTimeoutMs(
    options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  );
  const defaultHeaders =
    options.defaultHeaders !== undefined
      ? new Headers(options.defaultHeaders)
      : null;

  return async function send(original: Request): Promise<Response> {
    if (!original.url.startsWith(prefix)) {
      throw new ConfigError(
        'Refusing to send credentials outside the configured API base URL.',
      );
    }

    const headers = new Headers();
    if (defaultHeaders !== null) {
      for (const [k, v] of defaultHeaders.entries()) {
        headers.set(k, v);
      }
    }
    headers.set('Accept', 'application/json');
    headers.set('User-Agent', userAgent);
    headers.set(SURFACE_HEADER, surface.surface);
    for (const [k, v] of original.headers.entries()) {
      headers.set(k, v);
    }

    const rawPolicy = headers.get(INTERNAL_RETRY_POLICY_HEADER);
    headers.delete(INTERNAL_RETRY_POLICY_HEADER);
    const retryPolicy: RetryPolicy =
      rawPolicy === 'no-auto-retry-unknown'
        ? 'no-auto-retry-unknown'
        : 'standard';

    const rawTimeout = headers.get(INTERNAL_TIMEOUT_MS_HEADER);
    headers.delete(INTERNAL_TIMEOUT_MS_HEADER);
    const rawTimeoutFloor = headers.get(INTERNAL_TIMEOUT_FLOOR_MS_HEADER);
    headers.delete(INTERNAL_TIMEOUT_FLOOR_MS_HEADER);
    const timeoutMs =
      rawTimeout !== null
        ? validateTimeoutMs(Number(rawTimeout))
        : rawTimeoutFloor !== null
          ? Math.max(
              defaultTimeoutMs,
              validateTimeoutMs(Number(rawTimeoutFloor)),
            )
          : defaultTimeoutMs;

    const isWrite = WRITE_METHODS.has(original.method);
    if (isWrite && !headers.has('Idempotency-Key')) {
      headers.set('Idempotency-Key', newIdempotencyKey());
    }

    const callerSignal = original.signal;
    if (callerSignal.aborted) {
      throw callerSignal.reason;
    }

    const timeout = createTimeoutSignal(timeoutMs);
    const combined = combineSignals(callerSignal, timeout.signal);
    const effectiveSignal = combined.signal;

    try {
      let token: string;
      try {
        token = await options.auth.token(effectiveSignal);
      } catch (cause) {
        if (callerSignal.aborted) throw cause;
        if (timeout.signal.aborted) {
          if (cause instanceof APITimeoutError) throw cause;
          throw new APITimeoutError('Request timed out.', {
            cause,
            unknownOutcome: false,
          });
        }
        throw cause;
      }

      let refreshed = false;
      let attempt = 0;

      for (;;) {
        headers.set('Authorization', `Bearer ${token}`);
        const request = new Request(original.clone(), {
          headers,
          signal: effectiveSignal,
          redirect: 'manual',
        });
        let response: Response;
        try {
          response = await raceSignal(options.fetch(request), effectiveSignal);
        } catch (cause) {
          if (callerSignal.aborted) throw cause;
          if (timeout.signal.aborted) {
            throw new APITimeoutError('Request timed out.', {
              cause,
              unknownOutcome: isWrite,
            });
          }
          const timedOutCause = isTimeoutError(cause);
          if (
            retryPolicy === 'no-auto-retry-unknown' ||
            (isWrite && timedOutCause) ||
            attempt >= options.retries
          ) {
            if (timedOutCause) {
              throw new APITimeoutError('Request timed out.', {
                cause,
                unknownOutcome: isWrite,
              });
            }
            throw new NetworkError('Could not reach CloudThinker.', {
              cause,
              timedOut: false,
              unknownOutcome: isWrite,
            });
          }
          try {
            await sleep(backoffMs(attempt), effectiveSignal);
          } catch (sleepCause) {
            if (callerSignal.aborted) throw sleepCause;
            throw new APITimeoutError('Request timed out.', {
              cause: sleepCause,
              unknownOutcome: isWrite,
            });
          }
          attempt += 1;
          continue;
        }

        if (response.status === 401 && !refreshed) {
          refreshed = true;
          let next: string | null;
          try {
            next = await options.auth.refresh(token, effectiveSignal);
          } catch (cause) {
            if (callerSignal.aborted) throw cause;
            if (timeout.signal.aborted) {
              if (cause instanceof APITimeoutError) throw cause;
              throw new APITimeoutError('Request timed out.', {
                cause,
                unknownOutcome: false,
              });
            }
            throw cause;
          }
          if (next !== null && next !== token) {
            await response.body?.cancel();
            token = next;
            continue;
          }
        }

        if (
          attempt >= options.retries ||
          !(await isRetryable(response, retryPolicy))
        )
          return response;
        const hinted = waitSeconds(response.headers);
        if (hinted !== null && hinted > MAX_WAIT_SECONDS) return response;
        await response.body?.cancel();
        try {
          await sleep(
            hinted === null ? backoffMs(attempt) : hinted * 1000,
            effectiveSignal,
          );
        } catch (sleepCause) {
          if (callerSignal.aborted) throw sleepCause;
          throw new APITimeoutError('Request timed out.', {
            cause: sleepCause,
            unknownOutcome: false,
          });
        }
        attempt += 1;
      }
    } finally {
      combined.cleanup();
      timeout.cleanup();
    }
  };
}
