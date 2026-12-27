import { CloudThinkerError, ConfigError } from './errors.js';
import type { Meta } from './types.js';

/** Execution states that stop {@link waitForExecution} polling. */
export const TERMINAL_EXECUTION_STATES: ReadonlySet<string> = new Set<string>([
  'awaiting_approval',
  'approved',
  'succeeded',
  'failed',
  'cancelled',
  'denied',
  'declined',
  'expired',
  'outcome_unknown',
]);

/** Known normalized execution lifecycle states. */
export type KnownExecutionState =
  | 'queued'
  | 'running'
  | 'awaiting_approval'
  | 'approved'
  | 'succeeded'
  | 'failed'
  | 'cancelled'
  | 'denied'
  | 'declined'
  | 'expired'
  | 'outcome_unknown';

/** Open execution state string union that preserves forward compatibility with future states. */
export type ExecutionState = KnownExecutionState | (string & {});

/** Normalize an execution state string from API responses into its canonical SDK value. */
export function normalizeExecutionState(raw: string): ExecutionState {
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'pending') return 'queued';
  if (normalized === 'in_progress') return 'running';
  if (normalized === 'completed') return 'succeeded';
  if (normalized === 'canceled') return 'cancelled';
  return normalized;
}

/** Returns `true` if `state` is a terminal execution state. */
export function isTerminalExecutionState(state: string): boolean {
  return TERMINAL_EXECUTION_STATES.has(normalizeExecutionState(state));
}

/** Snapshot returned by a polling callback passed to {@link waitForExecution}. */
export interface ExecutionPollSnapshot<T> {
  readonly state: string;
  readonly cursor?: string | null | undefined;
  readonly payload: T;
  readonly meta?: Meta | undefined;
}

/** Normalized poll observation emitted to `onUpdate` and returned in {@link ExecutionWaitResult}. */
export interface ExecutionPollUpdate<T> {
  readonly poll: number;
  readonly cursor: string | null;
  readonly state: ExecutionState;
  readonly payload: T;
  readonly meta: Meta | null;
}

/** Reason why {@link waitForExecution} stopped polling. */
export type ExecutionStopReason =
  | { readonly kind: 'terminal'; readonly state: ExecutionState }
  | { readonly kind: 'timed_out' }
  | { readonly kind: 'cancelled' }
  | { readonly kind: 'max_polls_reached' };

/** Final outcome returned by {@link waitForExecution}. */
export interface ExecutionWaitResult<T> {
  readonly stopReason: ExecutionStopReason;
  readonly finalUpdate: ExecutionPollUpdate<T> | null;
}

/** Error thrown when a poll inside {@link waitForExecution} fails, preserving progress for safe resumption. */
export class ExecutionPollError<T = unknown> extends CloudThinkerError {
  override readonly name = 'ExecutionPollError';
  /** 1-based poll attempt that failed. */
  readonly poll: number;
  /** Last observed cursor before the failure, preserved for resumption. */
  readonly cursor: string | null;
  /** Last successful poll update before the failure, if any. */
  readonly lastUpdate: ExecutionPollUpdate<T> | null;

  constructor(
    cause: unknown,
    details: {
      readonly poll: number;
      readonly cursor: string | null;
      readonly lastUpdate: ExecutionPollUpdate<T> | null;
    },
  ) {
    const detail = cause instanceof Error ? cause.message : String(cause);
    super(`Execution poll ${details.poll} failed: ${detail}`, { cause });
    this.poll = details.poll;
    this.cursor = details.cursor;
    this.lastUpdate = details.lastUpdate;
  }
}

/** Configuration options for {@link waitForExecution}. */
export interface ExecutionWaitOptions<T> {
  /** Initial delay between polls in milliseconds (default `250`). */
  readonly initialIntervalMs?: number | undefined;
  /** Maximum delay between polls in milliseconds (default `5_000`). */
  readonly maxIntervalMs?: number | undefined;
  /** Exponential backoff multiplier applied between polls (default `1.5`). */
  readonly backoffFactor?: number | undefined;
  /** Maximum total wait duration in milliseconds (default `120_000`). */
  readonly timeoutMs?: number | undefined;
  /** Optional cap on total poll attempts. */
  readonly maxPolls?: number | undefined;
  /** Optional starting cursor for resuming polling after an error or pause. */
  readonly initialCursor?: string | null | undefined;
  /** Optional `AbortSignal` to cancel polling cleanly. */
  readonly signal?: AbortSignal | undefined;
  /** Optional callback invoked after every poll response. */
  readonly onUpdate?: ((update: ExecutionPollUpdate<T>) => void) | undefined;
}

function nowMs(): number {
  return typeof globalThis.performance?.now === 'function'
    ? globalThis.performance.now()
    : Date.now();
}

function unrefTimer(timer: ReturnType<typeof setTimeout>): void {
  const handle: unknown = timer;
  if (
    typeof handle === 'object' &&
    handle !== null &&
    'unref' in handle &&
    typeof (handle as { unref?: unknown }).unref === 'function'
  ) {
    (handle as { unref: () => void }).unref();
  }
}

function racePoll<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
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

function nextIntervalMs(current: number, max: number, factor: number): number {
  const safeFactor = Number.isFinite(factor) && factor >= 1 ? factor : 1;
  const scaled = current * safeFactor;
  if (!Number.isFinite(scaled)) return max;
  return Math.min(scaled, max);
}

function sleepOrAbort(
  ms: number,
  signal: AbortSignal | undefined,
): Promise<boolean> {
  if (signal?.aborted) return Promise.resolve(true);
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve(false);
    }, ms);
    function onAbort(): void {
      clearTimeout(timer);
      resolve(true);
    }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function pollCursor(
  current: string | null,
  received: string | null,
): string | null {
  if (received === null) return current;
  if (current === null || !/^\d+$/.test(current) || !/^\d+$/.test(received))
    return received;
  const previous = current.replace(/^0+/, '');
  const candidate = received.replace(/^0+/, '');
  const older =
    candidate.length < previous.length ||
    (candidate.length === previous.length && candidate < previous);
  return older ? current : received;
}

function validateWaitOptions(
  initialIntervalMs: number,
  maxIntervalMs: number,
  timeoutMs: number,
  maxPolls: number | undefined,
): void {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new ConfigError('timeoutMs must be a positive finite number.');
  }
  if (!Number.isFinite(initialIntervalMs) || initialIntervalMs < 0) {
    throw new ConfigError(
      'initialIntervalMs must be a non-negative finite number.',
    );
  }
  if (!Number.isFinite(maxIntervalMs) || maxIntervalMs < 0) {
    throw new ConfigError(
      'maxIntervalMs must be a non-negative finite number.',
    );
  }
  if (
    maxPolls !== undefined &&
    (!Number.isFinite(maxPolls) || !Number.isInteger(maxPolls) || maxPolls < 0)
  ) {
    throw new ConfigError('maxPolls must be a non-negative finite integer.');
  }
}

/**
 * Poll a long-running execution with exponential backoff and cursor forwarding
 * until it reaches a terminal state, times out, hits `maxPolls`, or is cancelled.
 */
export async function waitForExecution<T>(
  pollFn: (
    cursor: string | null,
    signal: AbortSignal,
  ) => Promise<ExecutionPollSnapshot<T>>,
  options: ExecutionWaitOptions<T> = {},
): Promise<ExecutionWaitResult<T>> {
  const initialIntervalMs = options.initialIntervalMs ?? 250;
  const maxIntervalMs = options.maxIntervalMs ?? 5_000;
  const backoffFactor = options.backoffFactor ?? 1.5;
  const timeoutMs = options.timeoutMs ?? 120_000;
  const maxPolls = options.maxPolls;
  const signal = options.signal;
  const onUpdate = options.onUpdate;

  validateWaitOptions(initialIntervalMs, maxIntervalMs, timeoutMs, maxPolls);

  const deadline = nowMs() + timeoutMs;
  let intervalMs = initialIntervalMs;
  let cursor: string | null = options.initialCursor ?? null;
  let poll = 0;
  let lastUpdate: ExecutionPollUpdate<T> | null = null;

  for (;;) {
    if (signal?.aborted) {
      return { stopReason: { kind: 'cancelled' }, finalUpdate: lastUpdate };
    }

    const remainingBeforePoll = deadline - nowMs();
    if (remainingBeforePoll <= 0) {
      return { stopReason: { kind: 'timed_out' }, finalUpdate: lastUpdate };
    }

    const attempt = poll + 1;
    const pollController = new AbortController();
    let deadlineFired = false;
    const onCallerAbort = (): void => {
      pollController.abort(signal?.reason);
    };
    signal?.addEventListener('abort', onCallerAbort, { once: true });
    const deadlineTimer = setTimeout(() => {
      deadlineFired = true;
      const err = new Error('Execution wait timed out.');
      err.name = 'TimeoutError';
      pollController.abort(err);
    }, remainingBeforePoll);
    unrefTimer(deadlineTimer);

    let snapshot: ExecutionPollSnapshot<T>;
    try {
      snapshot = await racePoll(
        pollFn(cursor, pollController.signal),
        pollController.signal,
      );
    } catch (cause) {
      if (signal?.aborted) {
        return { stopReason: { kind: 'cancelled' }, finalUpdate: lastUpdate };
      }
      if (deadlineFired || nowMs() >= deadline) {
        return { stopReason: { kind: 'timed_out' }, finalUpdate: lastUpdate };
      }
      throw new ExecutionPollError<T>(cause, {
        poll: attempt,
        cursor,
        lastUpdate,
      });
    } finally {
      clearTimeout(deadlineTimer);
      signal?.removeEventListener('abort', onCallerAbort);
    }

    poll = attempt;
    const state = normalizeExecutionState(snapshot.state);
    cursor = pollCursor(cursor, snapshot.cursor ?? null);
    const update: ExecutionPollUpdate<T> = {
      poll,
      cursor,
      state,
      payload: snapshot.payload,
      meta: snapshot.meta ?? null,
    };
    onUpdate?.(update);

    if (isTerminalExecutionState(state)) {
      return {
        stopReason: { kind: 'terminal', state },
        finalUpdate: update,
      };
    }
    if (maxPolls !== undefined && poll >= maxPolls) {
      return { stopReason: { kind: 'max_polls_reached' }, finalUpdate: update };
    }

    lastUpdate = update;
    const remaining = deadline - nowMs();
    if (remaining <= 0) {
      return { stopReason: { kind: 'timed_out' }, finalUpdate: lastUpdate };
    }

    const sleepMs = Math.min(intervalMs, remaining);
    const cancelled = await sleepOrAbort(Math.ceil(sleepMs), signal);
    if (cancelled) {
      return { stopReason: { kind: 'cancelled' }, finalUpdate: lastUpdate };
    }
    if (intervalMs >= remaining) {
      return { stopReason: { kind: 'timed_out' }, finalUpdate: lastUpdate };
    }

    intervalMs = nextIntervalMs(intervalMs, maxIntervalMs, backoffFactor);
  }
}
