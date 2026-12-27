import type { Meta } from './types.js';

/** Execution states that stop {@link waitForExecution} polling. */
export const TERMINAL_EXECUTION_STATES: ReadonlySet<string> = new Set<string>([
  'awaiting_approval',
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
  /** Optional `AbortSignal` to cancel polling cleanly. */
  readonly signal?: AbortSignal | undefined;
  /** Optional callback invoked after every poll response. */
  readonly onUpdate?: ((update: ExecutionPollUpdate<T>) => void) | undefined;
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

function pollCursor(current: string | null, received: string | null): string | null {
  if (received === null) return current;
  if (current === null || !/^\d+$/.test(current) || !/^\d+$/.test(received)) return received;
  const previous = current.replace(/^0+/, '');
  const candidate = received.replace(/^0+/, '');
  const older =
    candidate.length < previous.length ||
    (candidate.length === previous.length && candidate < previous);
  return older ? current : received;
}

/**
 * Poll a long-running execution with exponential backoff and cursor forwarding
 * until it reaches a terminal state, times out, hits `maxPolls`, or is cancelled.
 */
export async function waitForExecution<T>(
  pollFn: (cursor: string | null) => Promise<ExecutionPollSnapshot<T>>,
  options: ExecutionWaitOptions<T> = {},
): Promise<ExecutionWaitResult<T>> {
  const initialIntervalMs = options.initialIntervalMs ?? 250;
  const maxIntervalMs = options.maxIntervalMs ?? 5_000;
  const backoffFactor = options.backoffFactor ?? 1.5;
  const timeoutMs = options.timeoutMs ?? 120_000;
  const maxPolls = options.maxPolls;
  const signal = options.signal;
  const onUpdate = options.onUpdate;

  const deadline = Date.now() + timeoutMs;
  let intervalMs = initialIntervalMs;
  let cursor: string | null = null;
  let poll = 0;
  let lastUpdate: ExecutionPollUpdate<T> | null = null;

  for (;;) {
    if (signal?.aborted) {
      return { stopReason: { kind: 'cancelled' }, finalUpdate: lastUpdate };
    }

    if (Date.now() >= deadline) {
      return { stopReason: { kind: 'timed_out' }, finalUpdate: lastUpdate };
    }

    poll += 1;
    const snapshot = await pollFn(cursor);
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
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      return { stopReason: { kind: 'timed_out' }, finalUpdate: lastUpdate };
    }

    const cancelled = await sleepOrAbort(
      Math.min(intervalMs, remaining),
      signal,
    );
    if (cancelled) {
      return { stopReason: { kind: 'cancelled' }, finalUpdate: lastUpdate };
    }

    intervalMs = nextIntervalMs(intervalMs, maxIntervalMs, backoffFactor);
  }
}
