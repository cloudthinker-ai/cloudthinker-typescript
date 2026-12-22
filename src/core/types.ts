export type Method = 'get' | 'post' | 'patch' | 'delete';

export type QueryOf<Op> = Op extends { parameters: { query?: infer Q } }
  ? Q extends undefined
    ? never
    : Q
  : never;

export type BodyOf<Op> = Op extends {
  requestBody?: { content: { 'application/json': infer B } };
}
  ? B
  : never;

type JsonOf<R> = R extends { content: { 'application/json': infer B } }
  ? B
  : never;

type VoidOf<R> = 204 extends keyof R ? undefined : never;

export type DataOf<Op> = Op extends { responses: infer R }
  ?
      | JsonOf<R[200 & keyof R]>
      | JsonOf<R[201 & keyof R]>
      | JsonOf<R[202 & keyof R]>
      | VoidOf<R>
  : never;

export type ItemOf<Op> =
  DataOf<Op> extends { items: ReadonlyArray<infer I> } ? I : never;

/** Parsed HTTP metadata returned alongside an API response. */
export interface Meta {
  /** HTTP status code. */
  readonly status: number;
  /** Value of the `X-Request-ID` header, if present. */
  readonly requestId: string | null;
  /** Value of the `ETag` header, if present. */
  readonly etag: string | null;
  /** Value of the `Deprecation` header, if present. */
  readonly deprecation: string | null;
  /** Value of the `Sunset` header, if present. */
  readonly sunset: string | null;
  /** Parsed `RateLimit-Limit` header value, if present. */
  readonly limit: number | null;
  /** Parsed `RateLimit-Remaining` header value, if present. */
  readonly remaining: number | null;
  /** Parsed `RateLimit-Reset` header value in seconds, if present. */
  readonly reset: number | null;
}

/** Full API response wrapper returned by `.result()` and `.withResponse()`. */
export interface Result<T> {
  /** Parsed response body. */
  readonly data: T;
  /** Parsed HTTP response metadata. */
  readonly meta: Meta;
  /** Raw Fetch API `Response` instance. */
  readonly response: Response;
}

/**
 * Retry behavior for transient failures:
 * - `'standard'`: retries retryable HTTP statuses and transient transport errors.
 * - `'no-auto-retry-unknown'`: never retries network errors or indeterminate outcomes,
 *   retrying only confirmed `429` rate-limit responses.
 */
export type RetryPolicy = 'standard' | 'no-auto-retry-unknown';

/** Per-request options accepted by all SDK operations. */
export interface Options {
  /** Signal used to cancel the request (including retries and OAuth refresh). */
  readonly signal?: AbortSignal | undefined;
  /** Override the retry policy for this request. */
  readonly retryPolicy?: RetryPolicy | undefined;
  /** Override the request timeout in milliseconds (defaults to client `timeoutMs`). */
  readonly timeoutMs?: number | undefined;
  /** Additional HTTP headers merged on top of client `defaultHeaders`. */
  readonly headers?: HeadersInit | undefined;
}

/** Per-request options accepted by mutating SDK operations. */
export interface WriteOptions extends Options {
  /** Caller-supplied `Idempotency-Key` header for safe logical retries. */
  readonly key?: string | undefined;
  /** Optimistic concurrency `If-Match` header value. */
  readonly etag?: string | undefined;
  /** Target name forwarded to the surface confirmation hook, if configured. */
  readonly confirmTarget?: string | undefined;
  /** Human-readable summary forwarded to the surface confirmation hook. */
  readonly confirmSummary?: string | undefined;
}
