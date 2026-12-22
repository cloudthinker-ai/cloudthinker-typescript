import {
  APITimeoutError,
  type ApiError,
  ConfigError,
  NetworkError,
  createApiError,
} from './errors.js';

/** OAuth access and refresh token pair. */
export interface Tokens {
  /** Bearer access token (`ct_oat_...`). */
  readonly access: string;
  /** Refresh token (`ct_ort_...`). */
  readonly refresh: string;
  /** Access token expiration timestamp, or `null` if unknown. */
  readonly expires: Date | null;
}

/** OAuth credentials and refresh callbacks accepted by {@link CloudThinker}. */
export interface OAuth extends Tokens {
  /** OAuth client identifier sent during refresh exchanges. */
  readonly client: string;
  /** Optional relative or same-origin token endpoint (defaults to `/api/oauth/token`). */
  readonly endpoint?: string | undefined;
  /** Optional persistence hook invoked whenever tokens are refreshed. */
  readonly store?: ((tokens: Tokens) => void | Promise<void>) | undefined;
}

/** Internal authentication provider interface used by the HTTP transport. */
export interface TokenProvider {
  /** Return a valid bearer token, refreshing proactively if near expiry. */
  token(signal?: AbortSignal): Promise<string>;
  /** Refresh after a `401` response for `rejected`, or return `null` if refresh is unsupported. */
  refresh(rejected: string, signal?: AbortSignal): Promise<string | null>;
}

const ACCESS = /^ct_(pat|sat|wit|oat)_[A-Za-z0-9_-]+$/;
const REFRESH = /^ct_ort_[A-Za-z0-9_-]+$/;
const SKEW_MS = 60_000;

function check(value: string, pattern: RegExp, label: string): string {
  if (!pattern.test(value)) {
    throw new ConfigError(
      `${label} is not a CloudThinker token of the expected kind.`,
    );
  }
  return value;
}

function abortReason(signal: AbortSignal): unknown {
  return (
    signal.reason ??
    new DOMException('The operation was aborted.', 'AbortError')
  );
}

function isTimeoutCause(cause: unknown): boolean {
  return (
    typeof cause === 'object' &&
    cause !== null &&
    'name' in cause &&
    cause.name === 'TimeoutError'
  );
}

export function staticToken(token: string): TokenProvider {
  const checked = check(token, ACCESS, 'token');
  return {
    token: (signal) =>
      signal?.aborted
        ? Promise.reject(abortReason(signal))
        : Promise.resolve(checked),
    refresh: () => Promise.resolve(null),
  };
}

interface TokenResponse {
  readonly access_token: string;
  readonly refresh_token: string;
  readonly expires_in?: number | null;
}

function isTokenResponse(value: unknown): value is TokenResponse {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.access_token === 'string' &&
    typeof record.refresh_token === 'string' &&
    (record.expires_in === undefined ||
      record.expires_in === null ||
      typeof record.expires_in === 'number')
  );
}

function refreshFailed(response: Response): ApiError {
  return createApiError(
    {
      code: 'refresh_failed',
      category: 'unauthenticated',
      message: 'The session expired. Sign in again to get new tokens.',
      action: 'sign_in',
      actionTarget: null,
      retryable: false,
      fieldErrors: [],
    },
    {
      status: response.status,
      requestId: response.headers.get('X-Request-ID'),
      wait: null,
      headers: response.headers,
    },
  );
}

interface RefreshFlight {
  readonly promise: Promise<string>;
  readonly controller: AbortController;
  waiters: number;
}

export function oauthTokens(
  oauth: OAuth,
  url: URL,
  fetchImpl: typeof fetch,
): TokenProvider {
  const endpoint = new URL(oauth.endpoint ?? '/api/oauth/token', url.origin);
  if (endpoint.origin !== url.origin) {
    throw new ConfigError('oauth.endpoint must be on the API origin.');
  }
  let current: Tokens = {
    access: check(oauth.access, ACCESS, 'oauth.access'),
    refresh: check(oauth.refresh, REFRESH, 'oauth.refresh'),
    expires: oauth.expires,
  };
  let activeFlight: RefreshFlight | null = null;

  async function exchange(signal: AbortSignal): Promise<string> {
    let response: Response;
    try {
      response = await fetchImpl(endpoint, {
        method: 'POST',
        redirect: 'manual',
        signal,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          refresh_token: current.refresh,
          client_id: oauth.client,
        }),
      });
    } catch (cause) {
      if (signal.aborted) {
        if (isTimeoutCause(signal.reason) || isTimeoutCause(cause)) {
          throw new APITimeoutError('Token refresh timed out.', { cause });
        }
        throw cause;
      }
      if (isTimeoutCause(cause)) {
        throw new APITimeoutError('Token refresh timed out.', { cause });
      }
      throw new NetworkError('Token refresh failed to reach CloudThinker.', {
        cause,
      });
    }
    const payload: unknown = await response.json().catch(() => null);
    if (!response.ok || !isTokenResponse(payload))
      throw refreshFailed(response);
    const expiresIn = payload.expires_in;
    current = {
      access: check(payload.access_token, ACCESS, 'access_token'),
      refresh: check(payload.refresh_token, REFRESH, 'refresh_token'),
      expires:
        expiresIn === undefined || expiresIn === null
          ? null
          : new Date(Date.now() + expiresIn * 1000),
    };
    await oauth.store?.(current);
    return current.access;
  }

  function singleFlight(signal?: AbortSignal): Promise<string> {
    if (signal?.aborted) {
      return Promise.reject(abortReason(signal));
    }
    if (activeFlight === null) {
      const controller = new AbortController();
      const flight: RefreshFlight = {
        controller,
        waiters: 0,
        promise: exchange(controller.signal).finally(() => {
          if (activeFlight === flight) {
            activeFlight = null;
          }
        }),
      };
      // Prevent unhandled rejection if all callers abort before exchange settles.
      flight.promise.catch(() => {});
      activeFlight = flight;
    }

    const flight = activeFlight;
    flight.waiters += 1;

    if (signal === undefined) {
      return flight.promise.finally(() => {
        flight.waiters = Math.max(0, flight.waiters - 1);
      });
    }

    return new Promise<string>((resolve, reject) => {
      let settled = false;
      const cleanup = (): void => {
        signal.removeEventListener('abort', onAbort);
      };
      const releaseWaiter = (): void => {
        flight.waiters = Math.max(0, flight.waiters - 1);
      };
      const onAbort = (): void => {
        if (settled) return;
        settled = true;
        cleanup();
        releaseWaiter();
        if (flight.waiters === 0) {
          if (activeFlight === flight) {
            activeFlight = null;
          }
          flight.controller.abort(abortReason(signal));
        }
        reject(abortReason(signal));
      };
      signal.addEventListener('abort', onAbort, { once: true });
      flight.promise.then(
        (value) => {
          if (settled) return;
          settled = true;
          cleanup();
          releaseWaiter();
          resolve(value);
        },
        (error: unknown) => {
          if (settled) return;
          settled = true;
          cleanup();
          releaseWaiter();
          reject(error);
        },
      );
    });
  }

  return {
    token(signal) {
      if (signal?.aborted) return Promise.reject(abortReason(signal));
      if (activeFlight !== null) return singleFlight(signal);
      const expires = current.expires?.getTime();
      if (expires !== undefined && expires - SKEW_MS <= Date.now())
        return singleFlight(signal);
      return Promise.resolve(current.access);
    },
    refresh(rejected, signal) {
      if (signal?.aborted) return Promise.reject(abortReason(signal));
      if (activeFlight !== null) return singleFlight(signal);
      if (rejected !== current.access) return Promise.resolve(current.access);
      return singleFlight(signal);
    },
  };
}
