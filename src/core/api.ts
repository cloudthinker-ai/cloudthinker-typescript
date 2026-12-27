import createClient, { type Client } from 'openapi-fetch';

import { ConfigError, createApiError, parseErrorBody } from './errors.js';
import { ConfirmationDeclinedError, SurfaceProfile } from './surface.js';
import {
  INTERNAL_RETRY_POLICY_HEADER,
  INTERNAL_TIMEOUT_FLOOR_MS_HEADER,
  INTERNAL_TIMEOUT_MS_HEADER,
  parseDigits,
  validateTimeoutMs,
  waitSeconds,
} from './transport.js';
import type {
  Meta,
  Method,
  Options,
  Result,
  RetryPolicy,
  WriteOptions,
} from './types.js';

interface LooseOperation {
  parameters: {
    query?: Readonly<Record<string, unknown>> | undefined;
    path?: Record<string, string>;
  };
  requestBody?: { content: { 'application/json': unknown } };
  responses: Record<number, { content: { 'application/json': unknown } }>;
}

type LoosePaths = Record<string, Record<Method, LooseOperation>>;

export type Query = Readonly<Record<string, unknown>>;

export interface CallSpec {
  readonly method: Method;
  readonly path: string;
  readonly pathParams: Readonly<Record<string, string>>;
  readonly query: Query | undefined;
  readonly body: unknown;
  readonly options: WriteOptions | Options | undefined;
  readonly operationId?: string | undefined;
  readonly confirm?: boolean | undefined;
  readonly defaultRetryPolicy?: RetryPolicy | undefined;
}

const DEFAULT_CONNECTION_EXEC_TIMEOUT_S = 120;
const CONNECTION_TIMEOUT_GRACE_S = 30;
const CONNECTION_RESUME_TIMEOUT_FLOOR_MS =
  (DEFAULT_CONNECTION_EXEC_TIMEOUT_S + CONNECTION_TIMEOUT_GRACE_S) * 1000;

function connectionTimeoutFloorMs(
  operationId: string | undefined,
  body: unknown,
): number | null {
  if (operationId === 'connections.writes.resume') {
    return CONNECTION_RESUME_TIMEOUT_FLOOR_MS;
  }
  if (
    operationId !== 'connections.reads.create' &&
    operationId !== 'connections.writes.create'
  ) {
    return null;
  }
  const obj =
    typeof body === 'object' && body !== null && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  if (obj !== null && obj.run_in_background === true) {
    return null;
  }
  const rawTimeout = obj?.timeout;
  const execTimeoutS =
    typeof rawTimeout === 'number' &&
    Number.isFinite(rawTimeout) &&
    rawTimeout > 0
      ? rawTimeout
      : DEFAULT_CONNECTION_EXEC_TIMEOUT_S;
  return (execTimeoutS + CONNECTION_TIMEOUT_GRACE_S) * 1000;
}

function checkSegment(name: string, value: string): string {
  if (
    value === '' ||
    value === '.' ||
    value === '..' ||
    value.includes('/') ||
    value.includes('\\')
  ) {
    throw new ConfigError(`Invalid value for path parameter ${name}.`);
  }
  return value;
}

function count(value: string | null): number | null {
  return value === null ? null : parseDigits(value);
}

function metaOf(response: Response): Meta {
  return {
    status: response.status,
    requestId: response.headers.get('X-Request-ID'),
    etag: response.headers.get('ETag'),
    deprecation: response.headers.get('Deprecation'),
    sunset: response.headers.get('Sunset'),
    limit: count(response.headers.get('RateLimit-Limit')),
    remaining: count(response.headers.get('RateLimit-Remaining')),
    reset: count(response.headers.get('RateLimit-Reset')),
  };
}

function isWrite(
  options: WriteOptions | Options | undefined,
): options is WriteOptions {
  return (
    options !== undefined &&
    ('key' in options ||
      'etag' in options ||
      'confirmTarget' in options ||
      'confirmSummary' in options)
  );
}

function isWriteMethod(method: Method): boolean {
  return method !== 'get';
}

function renderDisplayPath(
  template: string,
  params: Readonly<Record<string, string>>,
): string {
  let rendered = template;
  for (const [name, value] of Object.entries(params)) {
    rendered = rendered.replaceAll(`{${name}}`, encodeURIComponent(value));
  }
  return rendered;
}

export class Core {
  readonly #client: Client<LoosePaths>;
  readonly #workspace: string | undefined;
  readonly #surface: SurfaceProfile;

  constructor(
    client: Client<LoosePaths>,
    workspace: string | undefined,
    surface: SurfaceProfile = new SurfaceProfile('api'),
  ) {
    this.#client = client;
    this.#workspace = workspace;
    this.#surface = surface;
  }

  static create(
    url: URL,
    transport: (request: Request) => Promise<Response>,
    workspace: string | undefined,
    surface: SurfaceProfile = new SurfaceProfile('api'),
  ): Core {
    const client = createClient<LoosePaths>({
      baseUrl: url.href.replace(/\/$/, ''),
      fetch: transport,
      querySerializer: { array: { style: 'form', explode: true } },
    });
    return new Core(client, workspace, surface);
  }

  scoped(workspace: string): Core {
    return new Core(
      this.#client,
      checkSegment('workspace', workspace),
      this.#surface,
    );
  }

  #workspacePath(spec: CallSpec): Record<string, string> {
    if (!spec.path.includes('{workspace_id}')) return {};
    if (this.#workspace === undefined) {
      throw new ConfigError(
        'No workspace: pass workspace to the client, set CLOUDTHINKER_WORKSPACE or use ct.workspace(id).',
      );
    }
    return { workspace_id: this.#workspace };
  }

  async call<T>(spec: CallSpec): Promise<Result<T>> {
    const path = this.#workspacePath(spec);
    for (const [name, value] of Object.entries(spec.pathParams))
      path[name] = checkSegment(name, value);
    const writeOpts = isWrite(spec.options) ? spec.options : undefined;
    if (
      this.#surface.confirm !== undefined &&
      (spec.confirm === true || isWriteMethod(spec.method))
    ) {
      const upperMethod = spec.method.toUpperCase();
      const operation = spec.operationId ?? `${upperMethod} ${spec.path}`;
      const decision = await this.#surface.confirm({
        surface: this.#surface.surface,
        operation,
        method: upperMethod,
        path: renderDisplayPath(spec.path, path),
        target: writeOpts?.confirmTarget,
        summary: writeOpts?.confirmSummary,
      });
      if (decision !== 'allow') {
        throw new ConfirmationDeclinedError(operation);
      }
    }
    const mergedHeaders = new Headers(spec.options?.headers);
    if (writeOpts !== undefined) {
      if (writeOpts.key !== undefined)
        mergedHeaders.set('Idempotency-Key', writeOpts.key);
      if (writeOpts.etag !== undefined)
        mergedHeaders.set('If-Match', writeOpts.etag);
    }
    const effectiveRetryPolicy =
      spec.options?.retryPolicy ?? spec.defaultRetryPolicy;
    if (effectiveRetryPolicy !== undefined) {
      mergedHeaders.set(INTERNAL_RETRY_POLICY_HEADER, effectiveRetryPolicy);
    }
    if (spec.options?.timeoutMs !== undefined) {
      mergedHeaders.set(
        INTERNAL_TIMEOUT_MS_HEADER,
        String(validateTimeoutMs(spec.options.timeoutMs)),
      );
    } else {
      const floorMs = connectionTimeoutFloorMs(spec.operationId, spec.body);
      if (floorMs !== null) {
        mergedHeaders.set(INTERNAL_TIMEOUT_FLOOR_MS_HEADER, String(floorMs));
      }
    }
    const headers: Record<string, string> = {};
    for (const [k, v] of mergedHeaders.entries()) {
      headers[k] = v;
    }
    const { data, error, response } = await this.#client.request(
      spec.method,
      spec.path,
      {
        params: { path, query: spec.query },
        body: spec.body,
        headers,
        signal: spec.options?.signal ?? null,
        parseAs: 'json',
      },
    );
    const meta = metaOf(response);
    if (!response.ok) {
      const { body, requestId } = parseErrorBody(response.status, error);
      throw createApiError(body, {
        status: response.status,
        requestId: meta.requestId ?? requestId,
        wait: waitSeconds(response.headers),
        headers: response.headers,
      });
    }
    if (response.status === 204) {
      return { data: undefined as T, meta, response };
    }
    return { data: data as T, meta, response };
  }

  page<Item>(
    cursor: string | null,
    spec: CallSpec,
  ): Promise<Result<PageData<Item>>> {
    return this.call<PageData<Item>>(
      cursor === null ? spec : { ...spec, query: { ...spec.query, cursor } },
    );
  }
}

class Once<T> {
  #value: Promise<T> | null = null;
  readonly #make: () => Promise<T>;

  constructor(make: () => Promise<T>) {
    this.#make = make;
  }

  get value(): Promise<T> {
    return (this.#value ??= this.#make());
  }
}

/**
 * Lazy promise-like handle returned by single-resource API calls.
 * Await directly for the parsed payload `T`, or call {@link withResponse} / {@link result}
 * for `{ data, meta, response }`.
 */
export class Call<T> implements PromiseLike<T> {
  readonly #once: Once<Result<T>>;

  constructor(run: () => Promise<Result<T>>) {
    this.#once = new Once(run);
  }

  #data(): Promise<T> {
    return this.result().then((result) => result.data);
  }

  /** Execute the request and resolve with `{ data, meta, response }`. */
  result(): Promise<Result<T>> {
    return this.#once.value;
  }

  /** Alias for {@link result}; resolves with `{ data, meta, response }`. */
  withResponse(): Promise<Result<T>> {
    return this.result();
  }

  /** Attaches fulfillment and rejection handlers for the response payload `T`. */
  then<A = T, B = never>(
    onFulfilled?: ((value: T) => A | PromiseLike<A>) | null,
    onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): Promise<A | B> {
    return this.#data().then(onFulfilled, onRejected);
  }

  /** Attaches a rejection handler for the underlying API call. */
  catch<B = never>(
    onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): Promise<T | B> {
    return this.#data().catch(onRejected);
  }

  /** Attaches a cleanup handler invoked when the underlying API call settles. */
  finally(onFinally?: (() => void) | null): Promise<T> {
    return this.#data().finally(onFinally);
  }
}

export interface PageData<Item> {
  readonly items: ReadonlyArray<Item>;
  readonly next_cursor: string | null;
}

type Fetch<Item> = (cursor: string | null) => Promise<Result<PageData<Item>>>;

/**
 * Single page of cursor-paginated results.
 * Supports bounded access via {@link items}, explicit paging via {@link hasNextPage} / {@link next},
 * page-by-page iteration via {@link iterPages}, and item-by-item `for await` iteration.
 */
export class Page<Item> implements AsyncIterable<Item> {
  /** Records contained in this page. */
  readonly items: ReadonlyArray<Item>;
  /** Opaque cursor for fetching the next page, or `null` when this is the final page. */
  readonly cursor: string | null;
  /** Parsed HTTP response metadata for this page. */
  readonly meta: Meta;
  readonly #fetch: Fetch<Item>;

  constructor(result: Result<PageData<Item>>, fetchPage: Fetch<Item>) {
    this.items = result.data.items;
    this.cursor = result.data.next_cursor;
    this.meta = result.meta;
    this.#fetch = fetchPage;
  }

  /** Returns `true` if another page is available after this one. */
  hasNextPage(): boolean {
    return this.cursor !== null;
  }

  /** Fetches the next {@link Page}, or returns `null` when no more pages exist. */
  async next(): Promise<Page<Item> | null> {
    if (this.cursor === null) return null;
    return new Page(await this.#fetch(this.cursor), this.#fetch);
  }

  /** Yields this page followed by every subsequent page until exhausted. */
  async *iterPages(): AsyncIterable<Page<Item>> {
    yield this;
    let page = await this.next();
    while (page !== null) {
      yield page;
      page = await page.next();
    }
  }

  /** Iterates over every item in this page and all subsequent pages. */
  async *[Symbol.asyncIterator](): AsyncIterator<Item> {
    for await (const page of this.iterPages()) {
      yield* page.items;
    }
  }
}

/**
 * Lazy handle returned by paginated list operations.
 * Await directly for the first {@link Page}, call {@link withResponse} for `{ data, meta, response }`,
 * or iterate all items across pages with `for await (const item of pager)`.
 */
export class Pager<Item>
  implements PromiseLike<Page<Item>>, AsyncIterable<Item>
{
  readonly #firstResult: Once<Result<Page<Item>>>;
  readonly #fetch: Fetch<Item>;

  constructor(fetchPage: Fetch<Item>) {
    this.#fetch = fetchPage;
    this.#firstResult = new Once(() =>
      this.#fetch(null).then((result) => ({
        data: new Page(result, this.#fetch),
        meta: result.meta,
        response: result.response,
      })),
    );
  }

  #firstPage(): Promise<Page<Item>> {
    return this.#firstResult.value.then((result) => result.data);
  }

  /** Fetch the first page along with its parsed metadata and raw `Response`. */
  withResponse(): Promise<Result<Page<Item>>> {
    return this.#firstResult.value;
  }

  /** Attaches fulfillment and rejection handlers for the first {@link Page}. */
  then<A = Page<Item>, B = never>(
    onFulfilled?: ((value: Page<Item>) => A | PromiseLike<A>) | null,
    onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): Promise<A | B> {
    return this.#firstPage().then(onFulfilled, onRejected);
  }

  /** Attaches a rejection handler for fetching the first {@link Page}. */
  catch<B = never>(
    onRejected?: ((reason: unknown) => B | PromiseLike<B>) | null,
  ): Promise<Page<Item> | B> {
    return this.#firstPage().catch(onRejected);
  }

  /** Attaches a cleanup handler invoked when the first page request settles. */
  finally(onFinally?: (() => void) | null): Promise<Page<Item>> {
    return this.#firstPage().finally(onFinally);
  }

  /** Yields each {@link Page} in order starting from the first page. */
  async *iterPages(): AsyncIterable<Page<Item>> {
    const first = await this.#firstPage();
    yield* first.iterPages();
  }

  /** Iterates over every item across all pages. */
  async *[Symbol.asyncIterator](): AsyncIterator<Item> {
    for await (const page of this.iterPages()) {
      yield* page.items;
    }
  }
}
