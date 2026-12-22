import { Core } from './core/api.js';
import {
  type OAuth,
  oauthTokens,
  staticToken,
  type TokenProvider,
} from './core/auth.js';
import { ConfigError } from './core/errors.js';
import {
  type ClientSurface,
  resolveSurfaceProfile,
  SurfaceProfile,
} from './core/surface.js';
import {
  createTransport,
  DEFAULT_TIMEOUT_MS,
  validateTimeoutMs,
} from './core/transport.js';
import { type Operations, operations } from './gen/operations.js';

const DEFAULT_URL = 'https://app.cloudthinker.io/api/public';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Configuration options for constructing a {@link CloudThinker} client. */
export interface Settings {
  /** Bearer API token (`ct_sat_`, `ct_wit_`, `ct_pat_`, or `ct_oat_`). Falls back to `CLOUDTHINKER_TOKEN`. */
  readonly token?: string | undefined;
  /** OAuth token pair with automatic single-flight refresh. Mutually exclusive with {@link token}. */
  readonly oauth?: OAuth | undefined;
  /** Default workspace UUID. Falls back to `CLOUDTHINKER_WORKSPACE`. */
  readonly workspace?: string | undefined;
  /** Base API URL including `/api/public`. Falls back to `CLOUDTHINKER_URL` or CloudThinker Cloud. */
  readonly url?: string | undefined;
  /** Maximum number of automatic retries on transient failures (default `2`). */
  readonly retries?: number | undefined;
  /** Default per-request timeout in milliseconds (default `60_000`). */
  readonly timeoutMs?: number | undefined;
  /** Default HTTP headers included on every request. */
  readonly defaultHeaders?: HeadersInit | undefined;
  /** Calling surface identifier or {@link SurfaceProfile} (default `'api'`). */
  readonly surface?: SurfaceProfile | ClientSurface | undefined;
  /** Custom Fetch API implementation (defaults to `globalThis.fetch`). */
  readonly fetch?: typeof fetch | undefined;
}

interface Env {
  readonly CLOUDTHINKER_TOKEN?: string;
  readonly CLOUDTHINKER_URL?: string;
  readonly CLOUDTHINKER_WORKSPACE?: string;
}

function read<K extends keyof Env>(
  vars: Record<string, unknown>,
  key: K,
): Pick<Env, K> | Record<string, never> {
  const value = vars[key];
  return typeof value === 'string' ? ({ [key]: value } as Pick<Env, K>) : {};
}

function readDenoEnv(): Env {
  const runtime = globalThis as Record<string, unknown>;
  const deno = runtime.Deno;
  if (typeof deno !== 'object' || deno === null || !('env' in deno)) {
    return {};
  }
  const denoEnv = (deno as Record<string, unknown>).env;
  if (
    typeof denoEnv !== 'object' ||
    denoEnv === null ||
    typeof (denoEnv as Record<string, unknown>).get !== 'function'
  ) {
    return {};
  }
  const get = (denoEnv as { get: (key: string) => unknown }).get.bind(denoEnv);
  const readKey = <K extends keyof Env>(
    key: K,
  ): Pick<Env, K> | Record<string, never> => {
    try {
      const value = get(key);
      return typeof value === 'string'
        ? ({ [key]: value } as Pick<Env, K>)
        : {};
    } catch {
      return {};
    }
  };
  return {
    ...readKey('CLOUDTHINKER_TOKEN'),
    ...readKey('CLOUDTHINKER_WORKSPACE'),
    ...readKey('CLOUDTHINKER_URL'),
  };
}

function env(): Env {
  const runtime: object = globalThis;
  if (
    'process' in runtime &&
    typeof runtime.process === 'object' &&
    runtime.process !== null &&
    'env' in runtime.process &&
    typeof runtime.process.env === 'object' &&
    runtime.process.env !== null
  ) {
    const vars = runtime.process.env as Record<string, unknown>;
    return {
      ...read(vars, 'CLOUDTHINKER_TOKEN'),
      ...read(vars, 'CLOUDTHINKER_WORKSPACE'),
      ...read(vars, 'CLOUDTHINKER_URL'),
    };
  }
  return readDenoEnv();
}

function resolveFetch(custom: typeof fetch | undefined): typeof fetch {
  if (custom !== undefined) return custom;
  if (typeof globalThis.fetch !== 'function') {
    throw new ConfigError(
      'globalThis.fetch is not available in this runtime. Upgrade to Node.js 18+ or pass a custom fetch implementation in settings.fetch.',
    );
  }
  return globalThis.fetch.bind(globalThis);
}

function parseUrl(value: string): URL {
  const url = new URL(value);
  const hostname = url.hostname.replace(/\.$/, '');
  const local = LOCAL_HOSTS.has(hostname) || hostname.endsWith('.localhost');
  if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) {
    throw new ConfigError('url must use https.');
  }
  if (
    url.search !== '' ||
    url.hash !== '' ||
    url.username !== '' ||
    url.password !== ''
  ) {
    throw new ConfigError(
      'url must not carry credentials, a query or a fragment.',
    );
  }
  return url;
}

function provider(
  settings: Settings,
  vars: Env,
  url: URL,
  fetchImpl: typeof fetch,
): TokenProvider {
  if (settings.oauth !== undefined && settings.token !== undefined) {
    throw new ConfigError('Pass token or oauth, not both.');
  }
  if (settings.oauth !== undefined)
    return oauthTokens(settings.oauth, url, fetchImpl);
  const token = settings.token ?? vars.CLOUDTHINKER_TOKEN;
  if (token === undefined)
    throw new ConfigError('Set token, oauth or CLOUDTHINKER_TOKEN.');
  return staticToken(token);
}

/** Typed client for the CloudThinker public API. */
export interface CloudThinker extends Operations {}

/** Typed client for the CloudThinker public API. */
export class CloudThinker {
  /** Resolved client surface profile applied to requests made by this client. */
  readonly surface: SurfaceProfile;

  constructor(settings: Settings = {}) {
    const vars = env();
    const url = parseUrl(settings.url ?? vars.CLOUDTHINKER_URL ?? DEFAULT_URL);
    const fetchImpl = resolveFetch(settings.fetch);
    const surface = resolveSurfaceProfile(settings.surface);
    const timeoutMs = validateTimeoutMs(
      settings.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    );
    this.surface = surface;
    const transport = createTransport({
      url,
      auth: provider(settings, vars, url, fetchImpl),
      fetch: fetchImpl,
      retries: settings.retries ?? 2,
      timeoutMs,
      defaultHeaders: settings.defaultHeaders,
      surface,
    });
    const core = Core.create(
      url,
      transport,
      settings.workspace ?? vars.CLOUDTHINKER_WORKSPACE,
      surface,
    );
    Object.assign(this, operations(core));
  }
}
