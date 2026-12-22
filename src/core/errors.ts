const CATEGORIES = [
  'invalid_input',
  'unauthenticated',
  'forbidden',
  'policy_blocked',
  'plan_limit',
  'not_found',
  'conflict',
  'reconnect_required',
  'rate_limited',
  'dependency_unavailable',
  'dependency_timeout',
  'internal',
] as const;

/** Structured error category returned by the CloudThinker API. */
export type Category = (typeof CATEGORIES)[number];

/** Field-level validation error reported in an API error envelope. */
export interface FieldError {
  readonly path: ReadonlyArray<string | number>;
  readonly code: string;
  readonly message: string;
}

/** Parsed CloudThinker API error payload. */
export interface ErrorBody {
  readonly code: string;
  readonly category: Category;
  readonly message: string;
  readonly action: string | null;
  readonly actionTarget: string | null;
  readonly retryable: boolean;
  readonly owner?: string | null | undefined;
  readonly recovery?: string | null | undefined;
  readonly outcome?: string | null | undefined;
  readonly fieldErrors: ReadonlyArray<FieldError>;
}

/** HTTP metadata attached to an {@link ApiError}. */
export interface ErrorMeta {
  readonly status: number;
  readonly requestId: string | null;
  readonly wait: number | null;
  readonly headers?: Headers | undefined;
}

/** Base error class for all errors thrown by the CloudThinker SDK. */
export class CloudThinkerError extends Error {
  override readonly name: string = 'CloudThinkerError';
}

/** Thrown when the SDK is misconfigured or given an invalid argument. */
export class ConfigError extends CloudThinkerError {
  override readonly name = 'ConfigError';
}

/** Options for constructing a {@link NetworkError}. */
export interface NetworkErrorOptions extends ErrorOptions {
  /** Whether the failure was caused by a request timeout. */
  readonly timedOut?: boolean | undefined;
  /** Whether the server may have already processed a write before the failure. */
  readonly unknownOutcome?: boolean | undefined;
}

/** Thrown when a request fails before receiving an HTTP response. */
export class NetworkError extends CloudThinkerError {
  override readonly name: string = 'NetworkError';
  /** Whether the failure was caused by a request timeout. */
  readonly timedOut: boolean;
  /** Whether the server may have already processed a write before the failure. */
  readonly unknownOutcome: boolean;

  constructor(message: string, options?: NetworkErrorOptions) {
    super(message, options);
    this.timedOut = options?.timedOut ?? false;
    this.unknownOutcome = options?.unknownOutcome ?? false;
  }
}

/** Thrown when a request exceeds its configured timeout. */
export class APITimeoutError extends NetworkError {
  override readonly name = 'APITimeoutError';

  constructor(
    message = 'Request timed out.',
    options?: Omit<NetworkErrorOptions, 'timedOut'>,
  ) {
    super(message, { ...options, timedOut: true });
  }
}

/** Thrown when the CloudThinker API returns a non-2xx HTTP response. */
export class ApiError extends CloudThinkerError {
  override readonly name: string = 'ApiError';
  /** HTTP status code returned by the API. */
  readonly status: number;
  /** Machine-readable error code. */
  readonly code: string;
  /** High-level error category. */
  readonly category: Category;
  /** Suggested remediation action, if any. */
  readonly action: string | null;
  /** Target associated with {@link action}, if any. */
  readonly actionTarget: string | null;
  /** Owner responsible for resolving the error, if provided. */
  readonly owner: string | null;
  /** Human-readable recovery guidance, if provided. */
  readonly recovery: string | null;
  /** Execution outcome hint (e.g. `'unknown'`), if provided. */
  readonly outcome: string | null;
  /** Whether retrying the same request is safe according to the server. */
  readonly retryable: boolean;
  /** Field-level validation errors, if any. */
  readonly fieldErrors: ReadonlyArray<FieldError>;
  /** Server request identifier for support and log correlation. */
  readonly requestId: string | null;
  /** Suggested retry delay in seconds from response headers, if present. */
  readonly wait: number | null;
  /** HTTP response headers returned with the error. */
  readonly headers: Headers;

  constructor(body: ErrorBody, meta: ErrorMeta) {
    super(
      meta.requestId
        ? `${body.message} (request ${meta.requestId})`
        : body.message,
    );
    this.status = meta.status;
    this.code = body.code;
    this.category = body.category;
    this.action = body.action;
    this.actionTarget = body.actionTarget;
    this.retryable = body.retryable;
    this.owner = body.owner ?? null;
    this.recovery = body.recovery ?? null;
    this.outcome = body.outcome ?? null;
    this.fieldErrors = body.fieldErrors;
    this.requestId = meta.requestId;
    this.wait = meta.wait;
    this.headers = meta.headers ? new Headers(meta.headers) : new Headers();
  }

  /** Returns `true` when the server reported an indeterminate write outcome. */
  hasUnknownOutcome(): boolean {
    return this.outcome?.toLowerCase() === 'unknown';
  }
}

/** HTTP 400 Bad Request error. */
export class BadRequestError extends ApiError {
  override readonly name = 'BadRequestError';
}

/** HTTP 401 Unauthorized error. */
export class AuthenticationError extends ApiError {
  override readonly name = 'AuthenticationError';
}

/** HTTP 403 Forbidden error. */
export class PermissionDeniedError extends ApiError {
  override readonly name = 'PermissionDeniedError';
}

/** HTTP 404 Not Found error. */
export class NotFoundError extends ApiError {
  override readonly name = 'NotFoundError';
}

/** HTTP 409 Conflict error. */
export class ConflictError extends ApiError {
  override readonly name = 'ConflictError';
}

/** HTTP 422 Unprocessable Entity error. */
export class UnprocessableEntityError extends ApiError {
  override readonly name = 'UnprocessableEntityError';
}

/** HTTP 429 Too Many Requests error. */
export class RateLimitError extends ApiError {
  override readonly name = 'RateLimitError';
}

/** HTTP 5xx Server Error. */
export class InternalServerError extends ApiError {
  override readonly name = 'InternalServerError';
}

/** Construct the most specific {@link ApiError} subclass for an HTTP status code. */
export function createApiError(body: ErrorBody, meta: ErrorMeta): ApiError {
  if (meta.status === 400) return new BadRequestError(body, meta);
  if (meta.status === 401) return new AuthenticationError(body, meta);
  if (meta.status === 403) return new PermissionDeniedError(body, meta);
  if (meta.status === 404) return new NotFoundError(body, meta);
  if (meta.status === 409) return new ConflictError(body, meta);
  if (meta.status === 422) return new UnprocessableEntityError(body, meta);
  if (meta.status === 429) return new RateLimitError(body, meta);
  if (meta.status >= 500) return new InternalServerError(body, meta);
  return new ApiError(body, meta);
}

const KNOWN: ReadonlySet<string> = new Set(CATEGORIES);

function isCategory(value: unknown): value is Category {
  return typeof value === 'string' && KNOWN.has(value);
}

function categoryForStatus(status: number): Category {
  if (status === 401) return 'unauthenticated';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 409 || status === 412) return 'conflict';
  if (status === 429) return 'rate_limited';
  if (status === 504) return 'dependency_timeout';
  if (status === 502 || status === 503) return 'dependency_unavailable';
  if (status >= 500) return 'internal';
  return 'invalid_input';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stringOrNull(value: unknown): string | null {
  return typeof value === 'string' ? value : null;
}

function parseFieldErrors(value: unknown): FieldError[] {
  if (!Array.isArray(value)) return [];
  const out: FieldError[] = [];
  for (const entry of value) {
    if (
      !isRecord(entry) ||
      typeof entry.code !== 'string' ||
      typeof entry.message !== 'string'
    )
      continue;
    const path = Array.isArray(entry.path)
      ? entry.path.filter(
          (part): part is string | number =>
            typeof part === 'string' || typeof part === 'number',
        )
      : [];
    out.push({ path, code: entry.code, message: entry.message });
  }
  return out;
}

export function errorRetryable(status: number, payload: unknown): boolean {
  const envelope = isRecord(payload) ? payload : {};
  const error = isRecord(envelope.error) ? envelope.error : null;
  return typeof error?.retryable === 'boolean'
    ? error.retryable
    : status === 429 || status >= 502;
}

export function parseErrorBody(
  status: number,
  payload: unknown,
): { body: ErrorBody; requestId: string | null } {
  const envelope = isRecord(payload) ? payload : {};
  const error = isRecord(envelope.error) ? envelope.error : null;
  const category =
    error && isCategory(error.category)
      ? error.category
      : categoryForStatus(status);
  return {
    requestId: stringOrNull(envelope.request_id),
    body: {
      code: stringOrNull(error?.code) ?? category,
      category,
      message: stringOrNull(error?.message) ?? `HTTP ${status}`,
      action: stringOrNull(error?.action),
      actionTarget: stringOrNull(error?.action_target),
      retryable: errorRetryable(status, payload),
      owner: stringOrNull(error?.owner),
      recovery: stringOrNull(error?.recovery),
      outcome: stringOrNull(error?.outcome),
      fieldErrors: parseFieldErrors(error?.field_errors),
    },
  };
}
