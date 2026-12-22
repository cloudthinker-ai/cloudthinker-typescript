import { CloudThinkerError } from './errors.js';

/** HTTP header identifying the calling client surface. */
export const SURFACE_HEADER = 'X-CloudThinker-Surface';

/** Supported CloudThinker client surface identifiers. */
export type ClientSurface =
  | 'api'
  | 'cli'
  | 'mcp'
  | 'desktop'
  | 'cicd'
  | 'embed'
  | 'mobile';

/** Decision returned by a {@link ConfirmHandler} before executing a write. */
export type ConfirmDecision = 'allow' | 'deny';

/** Details passed to a {@link ConfirmHandler} before a write operation is sent. */
export interface ConfirmRequest {
  readonly surface: ClientSurface;
  readonly operation: string;
  readonly method: string;
  readonly path: string;
  readonly target?: string | undefined;
  readonly summary?: string | undefined;
}

/** Callback invoked before mutating requests when configured on a {@link SurfaceProfile}. */
export type ConfirmHandler = (
  request: ConfirmRequest,
) => ConfirmDecision | Promise<ConfirmDecision>;

/** Thrown when a surface {@link ConfirmHandler} denies a write operation. */
export class ConfirmationDeclinedError extends CloudThinkerError {
  override readonly name = 'ConfirmationDeclinedError';
  /** Operation identifier that was declined (for example `POST /v1/...`). */
  readonly operation: string;

  constructor(operation: string, message?: string) {
    super(message ?? `Operation declined by confirmation prompt: ${operation}`);
    this.operation = operation;
  }
}

/** Configuration options for {@link SurfaceProfile}. */
export interface SurfaceProfileOptions {
  /** Client surface identifier (defaults to `'api'`). */
  readonly surface?: ClientSurface | undefined;
  /** Optional host application name included in the `User-Agent` header. */
  readonly appName?: string | undefined;
  /** Optional host application version paired with {@link appName}. */
  readonly appVersion?: string | undefined;
  /** Optional confirmation hook called before every write operation. */
  readonly confirm?: ConfirmHandler | undefined;
}

function sanitizeUaToken(raw: string): string {
  const trimmed = raw.trim();
  let out = '';
  for (const ch of trimmed) {
    const code = ch.charCodeAt(0);
    if (code >= 0x21 && code <= 0x7e && ch !== '(' && ch !== ')') {
      out += ch;
    }
  }
  return out;
}

/** Describes the calling client surface, User-Agent metadata, and optional write confirmation hook. */
export class SurfaceProfile {
  readonly surface: ClientSurface;
  readonly appName: string | undefined;
  readonly appVersion: string | undefined;
  readonly confirm: ConfirmHandler | undefined;

  constructor(options: SurfaceProfileOptions | ClientSurface = 'api') {
    if (typeof options === 'string') {
      this.surface = options;
      this.appName = undefined;
      this.appVersion = undefined;
      this.confirm = undefined;
      return;
    }
    this.surface = options.surface ?? 'api';
    const cleanName =
      options.appName !== undefined ? sanitizeUaToken(options.appName) : '';
    const cleanVersion =
      options.appVersion !== undefined
        ? sanitizeUaToken(options.appVersion)
        : '';
    this.appName = cleanName.length > 0 ? cleanName : undefined;
    this.appVersion = cleanVersion.length > 0 ? cleanVersion : undefined;
    this.confirm = options.confirm;
  }

  /** Returns `true` when a write confirmation callback is attached to this profile. */
  hasConfirmHook(): boolean {
    return this.confirm !== undefined;
  }

  /** Formats the SDK `User-Agent` header value for this surface profile. */
  userAgent(sdkVersion: string): string {
    let ua = `cloudthinker-sdk-ts/${sdkVersion} (surface=${this.surface})`;
    if (this.appName !== undefined) {
      ua += ` ${this.appName}`;
      if (this.appVersion !== undefined) {
        ua += `/${this.appVersion}`;
      }
    }
    return ua;
  }
}

export function resolveSurfaceProfile(
  surface: SurfaceProfile | ClientSurface | undefined,
): SurfaceProfile {
  if (surface instanceof SurfaceProfile) return surface;
  return new SurfaceProfile(surface ?? 'api');
}
