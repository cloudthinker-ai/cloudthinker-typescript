# CloudThinker TypeScript SDK

The official TypeScript and JavaScript client for the CloudThinker public API.

## Installation

```bash
npm install @cloudthinker/sdk
```

```bash
pnpm add @cloudthinker/sdk
```

```bash
yarn add @cloudthinker/sdk
```

```bash
bun add @cloudthinker/sdk
```

## Requirements & Runtime Compatibility

- **Node.js**: 18+, 20, 22, 24 (uses built-in `fetch`, `Headers`, and `AbortSignal`)
- **Other runtimes**: Bun, Deno (safe `Deno.env` lookup), Cloudflare Workers, and edge runtimes with Fetch API support
- **Module formats**: Dual **ESM** (`import`) and **CommonJS** (`require`) builds with dedicated `.d.ts` declarations and source maps
- **TypeScript**: 5.0 or later (tested with `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes`)

If your runtime does not expose `globalThis.fetch`, pass a custom `fetch` implementation in `new CloudThinker({ fetch })`.

## Authentication & Configuration

Configure credentials through environment variables or explicit options passed to `new CloudThinker(...)`:

| Environment Variable | Option | Description |
| --- | --- | --- |
| `CLOUDTHINKER_TOKEN` | `token` | Workspace API token (`ct_sat_`), workload identity (`ct_wit_`), personal token (`ct_pat_`), or OAuth access token (`ct_oat_`). |
| `CLOUDTHINKER_URL` | `url` | HTTPS API base URL including `/api/public` (default `https://app.cloudthinker.io/api/public`). Plain HTTP is allowed only for loopback hosts (`localhost`, `*.localhost`, `127.0.0.1`, `[::1]`). |
| `CLOUDTHINKER_WORKSPACE` | `workspace` | Default workspace UUID. Can also be scoped per call via `client.workspace(id)`. |

For OAuth sessions with automatic single-flight refresh, pass `oauth` instead of `token`:

```ts
import { CloudThinker } from '@cloudthinker/sdk';

const client = new CloudThinker({
  oauth: {
    access: process.env.OAUTH_ACCESS_TOKEN!,
    refresh: process.env.OAUTH_REFRESH_TOKEN!,
    client: 'my-client-id',
    expires: new Date(Date.now() + 3_600_000),
    store: async (tokens) => {
      await saveTokens(tokens);
    },
  },
});
```

## Quickstart

### ES Modules (`import`)

```ts
import CloudThinker from '@cloudthinker/sdk';

const client = new CloudThinker({
  token: process.env.CLOUDTHINKER_TOKEN,
  workspace: process.env.CLOUDTHINKER_WORKSPACE,
});

const token = await client.token.get();
const page = await client.review.reviews.list({ limit: 5 });

console.log({
  workspaces: token.workspace_ids.length,
  reviews: page.items.length,
  requestId: page.meta.requestId,
});
```

Named imports (`import { CloudThinker } from '@cloudthinker/sdk'`) are also supported.

### CommonJS (`require`)

```js
const { CloudThinker } = require('@cloudthinker/sdk');

async function main() {
  const client = new CloudThinker();
  const token = await client.token.get();
  console.log({ role: token.role, workspaces: token.workspace_ids.length });
}

main();
```

## Direct Connection Execution

Run read-only or approval-gated write commands directly against configured Connections and stream execution progress with `waitForExecution`:

### Read Execution

```ts
import { CloudThinker, waitForExecution } from '@cloudthinker/sdk';

const client = new CloudThinker({ surface: 'api' });

const targets = await client.connections.targets.list();
const target = targets.items.find((item) => item.read_enabled);
if (!target) throw new Error('No readable Connection target available.');

const started = await client.connections.reads.create(
  {
    targets: [target.prefix],
    script: 'SELECT 1',
    timeout: 120,
    run_in_background: false,
  },
  { retryPolicy: 'no-auto-retry-unknown' },
);

if (started.status === 'running') {
  const { stopReason, finalUpdate } = await waitForExecution(async (cursor) => {
    const since = cursor === null ? 0 : Number(cursor);
    const { data, meta } = await client.connections.executions
      .get(started.id, { since })
      .withResponse();
    return {
      state: data.status,
      cursor: data.next_cursor == null ? null : String(data.next_cursor),
      payload: data,
      meta,
    };
  });
  console.log({ stopReason, output: finalUpdate?.payload.output });
}
```

### Approval-Gated Write Execution

Write operations require an explicit `reasoning` and may pause in `awaiting_approval` until approved:

```ts
const writeExec = await client.connections.writes.create(
  {
    targets: ['pg-main'],
    script: 'DELETE FROM stale_sessions WHERE expired_at < NOW()',
    reasoning: 'Clean up expired sessions',
  },
  {
    retryPolicy: 'no-auto-retry-unknown',
    confirmTarget: 'pg-main',
    confirmSummary: 'Delete expired sessions',
  },
);

if (writeExec.status === 'awaiting_approval') {
  // After approval is granted, resume with the execution's payload digest:
  const resumed = await client.connections.writes.resume(
    writeExec.id,
    { payload_digest: 'sha256:...' },
    { retryPolicy: 'no-auto-retry-unknown' },
  );
  console.log({ status: resumed.status });
}
```

## Pagination

List endpoints return a `Pager<Item>`. Await it for a single bounded `Page<Item>`, or iterate across all pages with `for await`:

```ts
// 1. Single bounded page
const page = await client.review.reviews.list({ limit: 20 });
console.log(page.items, page.hasNextPage(), page.meta.requestId);

// 2. Auto-paginate every item directly from a Pager
for await (const review of client.review.reviews.list({ limit: 50 })) {
  console.log(review.id);
}

// 3. Auto-paginate starting from an already-fetched Page
for await (const review of page) {
  console.log(review.id);
}

// 4. Page-by-page iteration
for await (const currentPage of page.iterPages()) {
  console.log(currentPage.items.length, currentPage.meta.requestId);
}
```

## Surface Profiles & Confirmation Hook

Tag requests with a `SurfaceProfile` (`X-CloudThinker-Surface` header + `User-Agent` suffix) and optionally require local confirmation before any mutating request leaves the process:

```ts
import {
  CloudThinker,
  ConfirmationDeclinedError,
  SurfaceProfile,
} from '@cloudthinker/sdk';

const client = new CloudThinker({
  surface: new SurfaceProfile({
    surface: 'desktop',
    appName: 'MyOpsConsole',
    appVersion: '2.1.0',
    confirm: async (request) => {
      return askUser(`Allow ${request.operation} on ${request.target}?`)
        ? 'allow'
        : 'deny';
    },
  }),
});

try {
  await client.connections.writes.create(
    { targets: ['pg-main'], script: 'VACUUM ANALYZE', reasoning: 'Refresh stats' },
    { confirmTarget: 'pg-main', confirmSummary: 'Run VACUUM ANALYZE' },
  );
} catch (err) {
  if (err instanceof ConfirmationDeclinedError) {
    console.log(`Declined: ${err.operation}`);
  }
}
```

## Timeouts, Retries, Headers & Raw Responses

- **Timeouts**: Requests default to `60_000` ms (`timeoutMs`). Override per client or per request, or pass an `AbortSignal` — both are composed and propagated into fetch, retries, and OAuth refreshes. Timeouts throw `APITimeoutError`.
- **Retries**: Transient failures retry up to `retries` times (default `2`) with exponential backoff and `Retry-After` / `RateLimit-Reset` support. Use `retryPolicy: 'no-auto-retry-unknown'` for writes whose server-side outcome could be indeterminate.
- **Idempotency & Concurrency**: Mutating requests automatically receive a stable `Idempotency-Key` across retries. Pass `key` to reuse your own key across logical retries, and `etag` to send `If-Match`.
- **Custom Headers**: Set `defaultHeaders` on `new CloudThinker({ defaultHeaders })` and override per call with `{ headers }`.
- **Raw HTTP Metadata**: Call `.withResponse()` (or `.result()`) on any `Call` or `Pager` to inspect `{ data, meta, response }`.

```ts
const controller = new AbortController();

const { data, meta, response } = await client.token
  .get({
    timeoutMs: 10_000,
    signal: controller.signal,
    headers: { 'X-Trace-ID': 'trace-123' },
  })
  .withResponse();

console.log(response.status, meta.requestId, data.role);
```

`Call` and `Pager` also implement `.then()`, `.catch()`, and `.finally()` directly:

```ts
const token = await client.token
  .get()
  .catch((err) => {
    console.error('Failed to read token:', err);
    return null;
  })
  .finally(() => {
    console.log('Done');
  });
```

## Error Handling

All SDK errors inherit from `CloudThinkerError`:

| Error Class | Parent | Cause |
| --- | --- | --- |
| `BadRequestError` | `ApiError` | HTTP `400` |
| `AuthenticationError` | `ApiError` | HTTP `401` |
| `PermissionDeniedError` | `ApiError` | HTTP `403` |
| `NotFoundError` | `ApiError` | HTTP `404` |
| `ConflictError` | `ApiError` | HTTP `409` |
| `UnprocessableEntityError` | `ApiError` | HTTP `422` |
| `RateLimitError` | `ApiError` | HTTP `429` |
| `InternalServerError` | `ApiError` | HTTP `5xx` |
| `APITimeoutError` | `NetworkError` | Request exceeded `timeoutMs` (`timedOut === true`) |
| `NetworkError` | `CloudThinkerError` | Transport failure before receiving a response |
| `ConfigError` | `CloudThinkerError` | Invalid client configuration or path argument |
| `ConfirmationDeclinedError` | `CloudThinkerError` | Surface `confirm` hook returned `'deny'` |

```ts
import {
  APITimeoutError,
  ApiError,
  CloudThinkerError,
  NotFoundError,
  RateLimitError,
} from '@cloudthinker/sdk';

try {
  await client.review.reviews.get('rev_missing');
} catch (err) {
  if (err instanceof NotFoundError) {
    console.error('Review not found:', err.requestId);
  } else if (err instanceof RateLimitError) {
    console.error('Rate limited, retry after:', err.wait, err.headers.get('retry-after'));
  } else if (err instanceof APITimeoutError) {
    console.error('Request timed out:', err.unknownOutcome);
  } else if (err instanceof ApiError) {
    console.error(err.status, err.category, err.code, err.requestId);
  } else if (err instanceof CloudThinkerError) {
    console.error(err.name, err.message);
  } else {
    throw err;
  }
}
```

## Semantic Versioning & Compatibility Policy

This package follows [Semantic Versioning](https://semver.org/):

- **Pre-`1.0.0` (`0.x.y`)**: Minor releases (`0.x.0`) may introduce breaking changes as the public API matures; patch releases (`0.x.y`) contain backwards-compatible fixes and additive endpoints/fields.
- **`1.0.0` and later**:
  - **Patch (`x.y.Z`)**: Bug fixes, documentation updates, and internal improvements.
  - **Minor (`x.Y.0`)**: Additive endpoints, optional request fields, optional response properties, and new enum values (represented as open string unions so callers remain forward-compatible).
  - **Major (`X.0.0`)**: Breaking changes to exported signatures, removed endpoints, or dropped Node.js/TypeScript runtime floors.

See [CHANGELOG.md](CHANGELOG.md) for release history.

## Contributing

Bug reports, API feedback, and pull requests are welcome at [github.com/cloudthinker-ai/cloudthinker-typescript](https://github.com/cloudthinker-ai/cloudthinker-typescript).

```bash
npm ci
npm run typecheck
npm run build
npm test
```

## Security

Do not open public issues for security vulnerabilities. Report security issues privately to `security@cloudthinker.io` and keep bearer tokens out of logs, bug reports, and exception trackers.

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
