import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';

import DefaultCloudThinker, {
  APITimeoutError,
  ApiError,
  AuthenticationError,
  BadRequestError,
  CloudThinker,
  CloudThinkerError,
  ConfigError,
  ConfirmationDeclinedError,
  ConflictError,
  ExecutionPollError,
  InternalServerError,
  NetworkError,
  NotFoundError,
  PermissionDeniedError,
  RateLimitError,
  SurfaceProfile,
  UnprocessableEntityError,
  isTerminalExecutionState,
  waitForExecution,
} from '../dist/esm/index.js';

const require = createRequire(import.meta.url);

/** @typedef {(req: http.IncomingMessage, res: http.ServerResponse, body: string) => void} RouteHandler */

/** @type {http.Server} */
let server;
/** @type {string} */
let baseUrl;
/** @type {Map<string, RouteHandler>} */
const routes = new Map();

before(async () => {
  server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf8');
      const parsed = new URL(req.url ?? '/', 'http://127.0.0.1');
      const key = `${req.method ?? 'GET'} ${parsed.pathname}`;
      const handler = routes.get(key);
      if (handler === undefined) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        res.end(
          JSON.stringify({
            error: {
              code: 'not_found',
              category: 'not_found',
              message: `no mock for ${key}`,
              retryable: false,
            },
          }),
        );
        return;
      }
      handler(req, res, body);
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  baseUrl = `http://127.0.0.1:${address.port}/api/public`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((err) => (err ? reject(err) : resolve())),
  );
});

/** @param {http.ServerResponse} res @param {number} status @param {unknown} payload @param {Record<string, string>} [extraHeaders] */
function sendJson(res, status, payload, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(payload));
}

function makeExecution(id, status, nextCursor = null) {
  const now = '2026-12-21T04:00:00Z';
  return {
    id,
    workspace_id: 'ws-1',
    scope_id: 'scope-1',
    requested_by_user_id: 'user-1',
    client_surface: 'cli',
    caller_channel: 'public_api',
    mode: 'read',
    targets: ['pg-main'],
    status,
    timeout: 120,
    run_in_background: false,
    task_id: null,
    return_code: 0,
    stdout: 'ok',
    stderr: null,
    output: 'ok',
    next_cursor: nextCursor,
    truncated: false,
    output_expired: false,
    connection_provenance: [],
    output_reference: null,
    connection_failures: [],
    termination_reason: null,
    verdict: null,
    verdict_reason: null,
    access_class: null,
    approval_request_id: null,
    decided_by_user_id: null,
    decided_at: null,
    decline_reason: null,
    executed_at: now,
    expires_at: now,
    created_at: now,
    updated_at: now,
  };
}

test('url validation enforces https and loopback rules', () => {
  assert.equal(DefaultCloudThinker, CloudThinker);

  for (const url of [
    'https://app.cloudthinker.io/api/public',
    'http://localhost:8000/api/public',
    'http://dev.localhost:8000/api/public',
    'http://127.0.0.1:8080/api/public',
    'http://[::1]:8080/api/public',
  ]) {
    const ct = new CloudThinker({ url, token: 'ct_sat_valid_123' });
    assert.ok(ct);
  }

  for (const url of [
    'http://app.cloudthinker.io/api/public',
    'http://example.com/api/public',
    'https://user:pass@app.cloudthinker.io/api/public',
    'https://app.cloudthinker.io/api/public?foo=bar',
    'https://app.cloudthinker.io/api/public#frag',
    'ftp://app.cloudthinker.io/api/public',
  ]) {
    assert.throws(
      () => new CloudThinker({ url, token: 'ct_sat_valid_123' }),
      (err) => err instanceof ConfigError && err instanceof CloudThinkerError,
      `expected rejection for ${url}`,
    );
  }
});

test('single-flight OAuth refresh runs once under concurrent requests', async () => {
  routes.clear();
  let refreshCalls = 0;
  let stored = 0;

  routes.set('POST /api/oauth/token', (_req, res) => {
    refreshCalls += 1;
    setTimeout(() => {
      sendJson(res, 200, {
        access_token: 'ct_oat_fresh_token',
        refresh_token: 'ct_ort_fresh_refresh',
        expires_in: 3600,
      });
    }, 30);
  });

  routes.set('GET /api/public/v1/token', (req, res) => {
    if (req.headers.authorization === 'Bearer ct_oat_old_token') {
      sendJson(res, 401, {
        error: {
          code: 'unauthenticated',
          category: 'unauthenticated',
          message: 'expired',
          retryable: false,
        },
      });
      return;
    }
    assert.equal(req.headers.authorization, 'Bearer ct_oat_fresh_token');
    sendJson(res, 200, { kind: 'oauth', token_id: 'tok-1' });
  });

  const ct = new CloudThinker({
    url: baseUrl,
    oauth: {
      access: 'ct_oat_old_token',
      refresh: 'ct_ort_old_refresh',
      client: 'cli-test',
      expires: new Date(Date.now() + 3_600_000),
      store: () => {
        stored += 1;
      },
    },
  });

  const results = await Promise.all(
    Array.from({ length: 8 }, () => ct.token.get()),
  );
  assert.equal(results.length, 8);
  assert.equal(refreshCalls, 1);
  assert.equal(stored, 1);
});

test('idempotency key stays stable across 429 retries and parses metadata', async () => {
  routes.clear();
  const seenKeys = [];
  let attempts = 0;

  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/reads',
    (req, res) => {
      seenKeys.push(req.headers['idempotency-key']);
      assert.equal(req.headers['if-match'], '"etag-v1"');
      attempts += 1;
      if (attempts === 1) {
        sendJson(
          res,
          429,
          {
            error: {
              code: 'rate_limited',
              category: 'rate_limited',
              message: 'slow down',
              retryable: true,
            },
          },
          { 'Retry-After': '0' },
        );
        return;
      }
      sendJson(res, 201, makeExecution('exec-1', 'succeeded'), {
        'X-Request-ID': 'req-123',
        ETag: '"etag-v2"',
        'RateLimit-Limit': '100',
        'RateLimit-Remaining': '99',
        'RateLimit-Reset': '30',
      });
    },
  );

  const ct = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    retries: 2,
  });

  const result = await ct.connections.reads
    .create(
      { targets: ['pg-main'], script: 'SELECT 1' },
      { etag: '"etag-v1"', retryPolicy: 'no-auto-retry-unknown' },
    )
    .result();

  assert.equal(result.data.id, 'exec-1');
  assert.equal(result.meta.status, 201);
  assert.equal(result.meta.requestId, 'req-123');
  assert.equal(result.meta.etag, '"etag-v2"');
  assert.equal(result.meta.limit, 100);
  assert.equal(result.meta.remaining, 99);
  assert.equal(result.meta.reset, 30);
  assert.ok(result.response instanceof Response);
  assert.equal(seenKeys.length, 2);
  assert.equal(seenKeys[0], seenKeys[1]);
  assert.ok(typeof seenKeys[0] === 'string' && seenKeys[0].length > 0);
});

test('no-auto-retry-unknown refuses retry on write network error and 503 unknown outcome', async () => {
  routes.clear();
  let networkAttempts = 0;

  const failingClient = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    retries: 3,
    fetch: async () => {
      networkAttempts += 1;
      throw new TypeError('connection dropped');
    },
  });

  await assert.rejects(
    async () =>
      await failingClient.connections.writes.create(
        {
          targets: ['pg-main'],
          script: 'DELETE FROM tmp',
          reasoning: 'cleanup',
        },
        { retryPolicy: 'no-auto-retry-unknown' },
      ),
    (err) => {
      assert.ok(err instanceof NetworkError);
      assert.ok(err instanceof CloudThinkerError);
      assert.equal(err.unknownOutcome, true);
      return true;
    },
  );
  assert.equal(networkAttempts, 1);

  let serverHits = 0;
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes/exec-1/resume',
    (req, res) => {
      assert.equal(req.headers['x-ct-sdk-retry-policy'], undefined);
      serverHits += 1;
      sendJson(res, 503, {
        error: {
          code: 'dependency_unavailable',
          category: 'dependency_unavailable',
          message: 'outcome unknown',
          outcome: 'unknown',
          retryable: true,
        },
      });
    },
  );

  const ct = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    retries: 3,
  });

  await assert.rejects(
    async () =>
      await ct.connections.writes.resume(
        'exec-1',
        { payload_digest: 'sha256:abc' },
        { retryPolicy: 'no-auto-retry-unknown' },
      ),
    (err) => {
      assert.ok(err instanceof InternalServerError);
      assert.ok(err instanceof ApiError);
      assert.equal(err.hasUnknownOutcome(), true);
      return true;
    },
  );
  assert.equal(serverHits, 1);
});

test('surface profile sends header, user-agent tag, and enforces confirm allow/deny', async () => {
  routes.clear();
  let hits = 0;

  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes',
    (req, res) => {
      hits += 1;
      assert.equal(req.headers['x-cloudthinker-surface'], 'desktop');
      const ua = String(req.headers['user-agent'] ?? '');
      assert.ok(ua.includes('surface=desktop'));
      assert.ok(ua.includes('CloudThinkerDesktop/1.2.3'));
      sendJson(res, 202, makeExecution('exec-w1', 'awaiting_approval'));
    },
  );

  let allowCalls = 0;
  const allowClient = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    surface: new SurfaceProfile({
      surface: 'desktop',
      appName: 'CloudThinkerDesktop',
      appVersion: '1.2.3',
      confirm: (request) => {
        allowCalls += 1;
        assert.equal(request.surface, 'desktop');
        assert.equal(request.target, 'pg-main');
        return 'allow';
      },
    }),
  });

  const allowed = await allowClient.connections.writes.create(
    { targets: ['pg-main'], script: 'UPDATE t SET a = 1', reasoning: 'fix' },
    { confirmTarget: 'pg-main', confirmSummary: 'update row' },
  );
  assert.equal(allowed.status, 'awaiting_approval');
  assert.equal(allowCalls, 1);
  assert.equal(hits, 1);

  let denyCalls = 0;
  const denyClient = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    surface: new SurfaceProfile({
      surface: 'mobile',
      confirm: async () => {
        denyCalls += 1;
        return 'deny';
      },
    }),
  });

  await assert.rejects(
    async () =>
      await denyClient.connections.writes.create({
        targets: ['pg-main'],
        script: 'UPDATE t SET a = 1',
        reasoning: 'fix',
      }),
    (err) =>
      err instanceof ConfirmationDeclinedError &&
      err instanceof CloudThinkerError,
  );
  assert.equal(denyCalls, 1);
  assert.equal(hits, 1);

  const defaultClient = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
  });
  assert.equal(defaultClient.surface.surface, 'api');
  assert.equal(defaultClient.surface.hasConfirmHook(), false);
});

test('all 6 connections.* operations hit expected endpoints', async () => {
  routes.clear();
  routes.set(
    'GET /api/public/v1/workspaces/ws-1/connections/targets',
    (req, res) => {
      assert.equal(req.headers['x-cloudthinker-surface'], 'cli');
      sendJson(res, 200, {
        items: [
          {
            connection_id: 'conn-1',
            prefix: 'pg-main',
            alias: 'main',
            execution_method: 'direct',
            read_enabled: true,
            write_enabled: true,
            read_only: false,
            status: 'connected',
          },
        ],
      });
    },
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/reads',
    (_req, res) => {
      sendJson(res, 200, makeExecution('exec-r1', 'succeeded'));
    },
  );
  routes.set(
    'GET /api/public/v1/workspaces/ws-1/connections/executions/exec-r1',
    (req, res) => {
      const parsed = new URL(req.url ?? '/', 'http://127.0.0.1');
      assert.equal(parsed.searchParams.get('since'), '42');
      sendJson(res, 200, makeExecution('exec-r1', 'running', 84));
    },
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/executions/exec-r1/cancel',
    (_req, res) => {
      sendJson(res, 200, makeExecution('exec-r1', 'cancelled'));
    },
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes',
    (_req, res) => {
      sendJson(res, 202, makeExecution('exec-w1', 'awaiting_approval'));
    },
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes/exec-w1/resume',
    (_req, res) => {
      sendJson(res, 200, makeExecution('exec-w1', 'succeeded'));
    },
  );

  const ct = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    surface: 'cli',
  });

  const targets = await ct.connections.targets.list();
  assert.equal(targets.items.length, 1);
  assert.equal(targets.items[0]?.prefix, 'pg-main');

  const readExec = await ct.connections.reads.create({
    targets: ['pg-main'],
    script: 'SELECT 1',
  });
  assert.equal(readExec.id, 'exec-r1');

  const polled = await ct.connections.executions.get('exec-r1', { since: 42 });
  assert.equal(polled.next_cursor, 84);

  const cancelled = await ct.connections.executions.cancel('exec-r1');
  assert.equal(cancelled.status, 'cancelled');

  const writeExec = await ct.connections.writes.create({
    targets: ['pg-main'],
    script: 'INSERT INTO t VALUES (1)',
    reasoning: 'seed',
  });
  assert.equal(writeExec.status, 'awaiting_approval');

  const resumed = await ct.connections.writes.resume('exec-w1', {
    payload_digest: 'sha256:def',
  });
  assert.equal(resumed.status, 'succeeded');
});

test('waitForExecution streams cursor, stops on terminal states, and honors abort', async () => {
  for (const state of [
    'awaiting_approval',
    'denied',
    'declined',
    'expired',
    'outcome_unknown',
    'succeeded',
    'failed',
    'cancelled',
  ]) {
    assert.equal(isTerminalExecutionState(state), true, state);
  }
  assert.equal(isTerminalExecutionState('running'), false);
  assert.equal(isTerminalExecutionState('queued'), false);

  const seenCursors = [];
  const updates = [];
  const result = await waitForExecution(
    async (cursor) => {
      seenCursors.push(cursor);
      if (cursor === null) {
        return { state: 'running', cursor: 'c1', payload: { step: 1 } };
      }
      return { state: 'awaiting_approval', cursor: 'c2', payload: { step: 2 } };
    },
    {
      initialIntervalMs: 5,
      maxIntervalMs: 10,
      timeoutMs: 2_000,
      onUpdate: (u) => updates.push(u.state),
    },
  );
  assert.deepEqual(seenCursors, [null, 'c1']);
  assert.deepEqual(updates, ['running', 'awaiting_approval']);
  assert.deepEqual(result.stopReason, {
    kind: 'terminal',
    state: 'awaiting_approval',
  });

  const controller = new AbortController();
  controller.abort();
  let preAbortedCalls = 0;
  const cancelled = await waitForExecution(
    async () => {
      preAbortedCalls += 1;
      return { state: 'running', cursor: null, payload: { step: 0 } };
    },
    { initialIntervalMs: 5, timeoutMs: 2_000, signal: controller.signal },
  );
  assert.deepEqual(cancelled.stopReason, { kind: 'cancelled' });
  assert.equal(cancelled.finalUpdate, null);
  assert.equal(preAbortedCalls, 0);

  const sleepController = new AbortController();
  let sleepAbortCalls = 0;
  const sleepCancelled = await waitForExecution(
    async () => {
      sleepAbortCalls += 1;
      setTimeout(() => sleepController.abort(), 5);
      return { state: 'running', cursor: 'c1', payload: { step: 1 } };
    },
    { initialIntervalMs: 500, timeoutMs: 2_000, signal: sleepController.signal },
  );
  assert.deepEqual(sleepCancelled.stopReason, { kind: 'cancelled' });
  assert.equal(sleepAbortCalls, 1);
  assert.equal(sleepCancelled.finalUpdate?.poll, 1);

  const unknown = await waitForExecution(
    async () => ({
      state: 'outcome_unknown',
      cursor: null,
      payload: { step: 1 },
    }),
    { initialIntervalMs: 5, timeoutMs: 2_000 },
  );
  assert.deepEqual(unknown.stopReason, {
    kind: 'terminal',
    state: 'outcome_unknown',
  });
});

test('CJS require() entry point loads cleanly and executes live requests', async () => {
  routes.clear();
  routes.set('GET /api/public/v1/token', (_req, res) => {
    sendJson(res, 200, { kind: 'sat', role: 'admin', workspace_ids: ['ws-1'] });
  });

  const cjs = require('../dist/cjs/index.js');
  assert.equal(typeof cjs.CloudThinker, 'function');
  assert.equal(cjs.default, cjs.CloudThinker);
  assert.equal(typeof cjs.NotFoundError, 'function');
  assert.equal(typeof cjs.CloudThinkerError, 'function');

  const client = new cjs.CloudThinker({
    url: baseUrl,
    token: 'ct_sat_cjs_smoke',
  });
  const token = await client.token.get();
  assert.equal(token.role, 'admin');
  assert.deepEqual(token.workspace_ids, ['ws-1']);
});

test('Call supports .catch(), .finally(), and .withResponse(); Page supports for-await, hasNextPage, iterPages', async () => {
  routes.clear();
  routes.set('GET /api/public/v1/token', (_req, res) => {
    sendJson(
      res,
      404,
      {
        error: {
          code: 'not_found',
          category: 'not_found',
          message: 'missing token',
          retryable: false,
        },
      },
      { 'X-Request-ID': 'req-404' },
    );
  });

  const ct = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_ergonomics',
    retries: 0,
  });

  let caughtErr = null;
  let finallyRan = false;
  const fallback = await ct.token
    .get()
    .catch((err) => {
      caughtErr = err;
      return { fallback: true };
    })
    .finally(() => {
      finallyRan = true;
    });

  assert.deepEqual(fallback, { fallback: true });
  assert.equal(finallyRan, true);
  assert.ok(caughtErr instanceof NotFoundError);

  routes.set('GET /api/public/v1/workspaces/ws-1/review/reviews', (req, res) => {
    const parsed = new URL(req.url ?? '/', 'http://127.0.0.1');
    const cursor = parsed.searchParams.get('cursor');
    if (cursor === null) {
      sendJson(
        res,
        200,
        { items: [{ id: 'r1' }, { id: 'r2' }], next_cursor: 'page-2' },
        { 'X-Request-ID': 'req-p1' },
      );
      return;
    }
    assert.equal(cursor, 'page-2');
    sendJson(
      res,
      200,
      { items: [{ id: 'r3' }], next_cursor: null },
      { 'X-Request-ID': 'req-p2' },
    );
  });

  const {
    data: firstPage,
    meta: firstMeta,
    response: firstResp,
  } = await ct.review.reviews.list({ limit: 2 }).withResponse();
  assert.equal(firstResp.status, 200);
  assert.equal(firstMeta.requestId, 'req-p1');
  assert.equal(firstPage.hasNextPage(), true);

  const pageIds = [];
  for await (const page of firstPage.iterPages()) {
    pageIds.push(page.items.map((i) => i.id));
  }
  assert.deepEqual(pageIds, [['r1', 'r2'], ['r3']]);

  const allFromPage = [];
  for await (const item of firstPage) {
    allFromPage.push(item.id);
  }
  assert.deepEqual(allFromPage, ['r1', 'r2', 'r3']);

  const secondPage = await firstPage.next();
  assert.ok(secondPage !== null);
  assert.equal(secondPage.hasNextPage(), false);

  let pagerFinally = false;
  const pagerPage = await ct.review.reviews
    .list({ limit: 2 })
    .finally(() => {
      pagerFinally = true;
    });
  assert.equal(pagerFinally, true);
  assert.equal(pagerPage.items.length, 2);
});

test('structured error hierarchy maps HTTP status codes and attaches response headers', async () => {
  const cases = [
    { status: 400, Ctor: BadRequestError },
    { status: 401, Ctor: AuthenticationError },
    { status: 403, Ctor: PermissionDeniedError },
    { status: 404, Ctor: NotFoundError },
    { status: 409, Ctor: ConflictError },
    { status: 422, Ctor: UnprocessableEntityError },
    { status: 429, Ctor: RateLimitError },
    { status: 500, Ctor: InternalServerError },
  ];

  const ct = new CloudThinker({
    url: baseUrl,
    token: 'ct_sat_errors',
    retries: 0,
  });

  for (const { status, Ctor } of cases) {
    routes.clear();
    routes.set('GET /api/public/v1/token', (_req, res) => {
      sendJson(
        res,
        status,
        {
          error: {
            code: `err_${status}`,
            message: `failed with ${status}`,
            retryable: false,
          },
        },
        {
          'X-Request-ID': `req-${status}`,
          'X-Custom-Error-Header': `hdr-${status}`,
        },
      );
    });

    await assert.rejects(
      async () => await ct.token.get(),
      (err) => {
        assert.ok(err instanceof Ctor, `expected ${Ctor.name} for ${status}`);
        assert.ok(err instanceof ApiError);
        assert.ok(err instanceof CloudThinkerError);
        assert.equal(err.status, status);
        assert.equal(err.requestId, `req-${status}`);
        assert.ok(err.headers instanceof Headers);
        assert.equal(err.headers.get('x-custom-error-header'), `hdr-${status}`);
        return true;
      },
    );
  }
});

test('OAuth refresh honors AbortSignal without breaking concurrent non-aborted callers', async () => {
  routes.clear();
  let refreshStarted = 0;

  routes.set('POST /api/oauth/token', (_req, res) => {
    refreshStarted += 1;
    setTimeout(() => {
      sendJson(res, 200, {
        access_token: 'ct_oat_after_abort',
        refresh_token: 'ct_ort_after_abort',
        expires_in: 3600,
      });
    }, 120);
  });

  routes.set('GET /api/public/v1/token', (req, res) => {
    assert.equal(req.headers.authorization, 'Bearer ct_oat_after_abort');
    sendJson(res, 200, { kind: 'oauth', token_id: 'tok-live' });
  });

  const ct = new CloudThinker({
    url: baseUrl,
    oauth: {
      access: 'ct_oat_expired_token',
      refresh: 'ct_ort_expired_refresh',
      client: 'cli-test',
      // Already expired so token() triggers refresh immediately.
      expires: new Date(Date.now() - 10_000),
    },
  });

  const abortController = new AbortController();
  const start = Date.now();
  setTimeout(() => abortController.abort(new Error('caller cancelled')), 15);

  // Start both lazy Calls concurrently so they share one single-flight refresh.
  const abortedPromise = ct.token.get({ signal: abortController.signal }).result();
  const livePromise = ct.token.get().result();

  await assert.rejects(
    async () => await abortedPromise,
    (err) => err instanceof Error && err.message === 'caller cancelled',
  );
  assert.ok(Date.now() - start < 100, 'aborted caller should reject promptly');

  const liveResult = await livePromise;
  assert.equal(liveResult.data.token_id, 'tok-live');
  assert.equal(refreshStarted, 1);
});

test('default and per-request timeoutMs throw APITimeoutError and defaultHeaders/headers merge properly', async () => {
  routes.clear();
  routes.set('GET /api/public/v1/token', (req, res) => {
    const parsed = new URL(req.url ?? '/', 'http://127.0.0.1');
    if (req.headers['x-slow'] === '1') {
      const timer = setTimeout(() => {
        if (!res.writableEnded) {
          sendJson(res, 200, { ok: true });
        }
      }, 400);
      req.on('close', () => clearTimeout(timer));
      return;
    }
    sendJson(res, 200, {
      defaultHdr: req.headers['x-client-default'],
      overrideHdr: req.headers['x-override'],
      perReqHdr: req.headers['x-per-request'],
      internalTimeout: req.headers['x-ct-sdk-timeout-ms'] ?? null,
      path: parsed.pathname,
    });
  });

  const ct = new CloudThinker({
    url: baseUrl,
    token: 'ct_sat_timeout',
    retries: 0,
    timeoutMs: 5_000,
    defaultHeaders: {
      'X-Client-Default': 'from-client',
      'X-Override': 'from-client',
    },
  });

  const merged = await ct.token.get({
    headers: {
      'X-Override': 'from-request',
      'X-Per-Request': 'only-request',
    },
  });
  assert.equal(merged.defaultHdr, 'from-client');
  assert.equal(merged.overrideHdr, 'from-request');
  assert.equal(merged.perReqHdr, 'only-request');
  assert.equal(merged.internalTimeout, null);

  await assert.rejects(
    async () =>
      await ct.token.get({
        timeoutMs: 40,
        headers: { 'X-Slow': '1' },
      }),
    (err) => {
      assert.ok(err instanceof APITimeoutError);
      assert.ok(err instanceof NetworkError);
      assert.ok(err instanceof CloudThinkerError);
      assert.equal(err.timedOut, true);
      return true;
    },
  );
});

test('204 No Content response resolves cleanly without JSON parse error', async () => {
  routes.clear();
  routes.set('GET /api/public/v1/token', (_req, res) => {
    res.statusCode = 204;
    res.setHeader('X-Request-ID', 'req-204');
    res.end();
  });

  const ct = new CloudThinker({
    url: baseUrl,
    token: 'ct_sat_204',
  });

  const { data, meta, response } = await ct.token.get().withResponse();
  assert.equal(response.status, 204);
  assert.equal(meta.status, 204);
  assert.equal(meta.requestId, 'req-204');
  assert.equal(data, undefined);
});

test('CR regressions: aborted OAuth flight resets cleanly, write headers dedupe case-insensitively, and SurfaceProfile beats defaultHeaders', async () => {
  let oauthCalls = 0;
  let capturedHeaders = null;
  const fetchImpl = async (input, init) => {
    const req = input instanceof Request ? input : new Request(input, init);
    const url = new URL(req.url);
    if (url.pathname === '/api/oauth/token') {
      oauthCalls += 1;
      if (oauthCalls === 1) {
        return await new Promise((_resolve, reject) => {
          req.signal.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        });
      }
      return new Response(
        JSON.stringify({
          access_token: 'ct_oat_second_flight',
          refresh_token: 'ct_ort_second_flight',
          expires_in: 3600,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }
    capturedHeaders = new Headers(req.headers);
    return new Response(JSON.stringify({ id: 'exec-1', status: 'succeeded' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const client = new CloudThinker({
    url: 'https://api.example.com/api/public',
    workspace: 'ws-1',
    surface: new SurfaceProfile('cli', { app: 'ct-cli', version: '1.0.0' }),
    defaultHeaders: {
      'X-CloudThinker-Surface': 'api',
      'User-Agent': 'override-attempt/0.0.0',
      'X-Custom-Default': 'kept',
    },
    oauth: {
      client: 'cid',
      access: 'ct_oat_expired',
      refresh: 'ct_ort_init',
      expires: new Date(Date.now() - 60_000),
    },
    fetch: fetchImpl,
  });

  // 1. First caller aborts immediately -> flight resets synchronously so next caller starts a fresh flight.
  const ac = new AbortController();
  const firstPromise = client.token.get({ signal: ac.signal }).result();
  ac.abort(new Error('cancel first'));
  await assert.rejects(() => firstPromise);

  // 2. Second caller immediately launches a fresh refresh and succeeds, with deduped Idempotency-Key & preserved SurfaceProfile.
  await client.connections.reads.create(
    { targets: ['aws'], script: 'aws sts get-caller-identity' },
    {
      key: 'write-key-canonical',
      headers: { 'idempotency-key': 'duplicate-lower' },
    },
  );

  assert.equal(oauthCalls, 2);
  assert.equal(capturedHeaders.get('x-cloudthinker-surface'), 'cli');
  assert.match(
    capturedHeaders.get('user-agent') ?? '',
    /^cloudthinker-sdk-ts\/.*\(surface=cli\)/,
  );
  assert.equal(capturedHeaders.get('x-custom-default'), 'kept');
  assert.equal(capturedHeaders.get('idempotency-key'), 'write-key-canonical');
});

test('execution cursor never regresses across missing and stale responses', async () => {
  const replies = ['9', '10', '09', null, '11', '1'];
  const seen = [];
  const updates = [];
  const result = await waitForExecution(
    async (cursor) => {
      seen.push(cursor);
      return {
        state: seen.length === replies.length ? 'succeeded' : 'running',
        cursor: replies[seen.length - 1],
        payload: seen.length,
      };
    },
    {
      initialIntervalMs: 0,
      maxPolls: replies.length,
      onUpdate: (update) => updates.push(update.cursor),
    },
  );
  assert.deepEqual(seen, [null, '9', '10', '10', '10', '11']);
  assert.deepEqual(updates, ['9', '10', '10', '10', '11', '11']);
  assert.equal(result.stopReason.kind, 'terminal');
  assert.equal(result.finalUpdate.cursor, '11');
});

test('execution deadline prevents a late poll at 25 ms', async () => {
  const seen = [];
  const result = await waitForExecution(
    async (cursor) => {
      seen.push(cursor);
      return { state: cursor === null ? 'running' : 'succeeded', cursor: '17', payload: seen.length };
    },
    { initialIntervalMs: 1_000, timeoutMs: 25 },
  );
  assert.equal(result.stopReason.kind, 'timed_out');
  assert.deepEqual(seen, [null]);
  assert.equal(result.finalUpdate?.cursor, '17');
});

test('waitForExecution rejects NaN, Infinity, non-positive timeoutMs, and invalid wait options with ConfigError', async () => {
  const invalidOptions = [
    { timeoutMs: Number.NaN },
    { timeoutMs: Number.POSITIVE_INFINITY },
    { timeoutMs: Number.NEGATIVE_INFINITY },
    { timeoutMs: -1 },
    { timeoutMs: 0 },
    { initialIntervalMs: Number.NaN },
    { initialIntervalMs: -1 },
    { maxIntervalMs: Number.POSITIVE_INFINITY },
    { maxIntervalMs: -5 },
    { maxPolls: Number.NaN },
    { maxPolls: -1 },
    { maxPolls: 1.5 },
  ];

  for (const opts of invalidOptions) {
    let called = false;
    await assert.rejects(
      () =>
        waitForExecution(async () => {
          called = true;
          return { state: 'succeeded', payload: 1 };
        }, opts),
      (err) => err instanceof ConfigError,
      `expected ConfigError for ${JSON.stringify(opts)}`,
    );
    assert.equal(called, false);
  }
});

test('writes.create and writes.resume default to no-auto-retry-unknown and honor explicit override', async () => {
  routes.clear();
  let createHits = 0;
  let resumeHits = 0;
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes',
    (_req, res) => {
      createHits += 1;
      sendJson(res, 503, {
        error: {
          code: 'dependency_unavailable',
          category: 'dependency_unavailable',
          message: 'indeterminate write outcome',
          outcome: 'unknown',
          retryable: true,
        },
      });
    },
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes/exec-1/resume',
    (_req, res) => {
      resumeHits += 1;
      if (resumeHits === 1) {
        sendJson(res, 503, {
          error: {
            code: 'dependency_unavailable',
            category: 'dependency_unavailable',
            message: 'indeterminate resume outcome',
            outcome: 'unknown',
            retryable: true,
          },
        });
        return;
      }
      sendJson(res, 200, makeExecution('exec-1', 'succeeded'));
    },
  );

  const ct = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    retries: 3,
  });

  // Default policy on writes.create refuses retry without options.
  await assert.rejects(
    () =>
      ct.connections.writes.create({
        targets: ['pg-main'],
        script: 'UPDATE t SET a = 1',
        reasoning: 'audit test',
      }),
    (err) => err instanceof InternalServerError && err.hasUnknownOutcome(),
  );
  assert.equal(createHits, 1);

  // Default policy on writes.resume refuses retry without options.
  await assert.rejects(
    () => ct.connections.writes.resume('exec-1'),
    (err) => err instanceof InternalServerError && err.hasUnknownOutcome(),
  );
  assert.equal(resumeHits, 1);

  // Explicit standard override allows retrying on writes.resume.
  resumeHits = 0;
  const resumed = await ct.connections.writes.resume(
    'exec-1',
    undefined,
    { retryPolicy: 'standard' },
  );
  assert.equal(resumed.status, 'succeeded');
  assert.equal(resumeHits, 2);
});

test('approved is a terminal execution state in waitForExecution', async () => {
  assert.equal(isTerminalExecutionState('approved'), true);
  assert.equal(isTerminalExecutionState('APPROVED'), true);
  let polls = 0;
  const result = await waitForExecution(
    async () => {
      polls += 1;
      return {
        state: polls === 1 ? 'awaiting_approval' : 'approved',
        cursor: String(polls),
        payload: { polls },
      };
    },
    { initialIntervalMs: 5, timeoutMs: 2_000 },
  );
  assert.equal(polls, 1);
  assert.deepEqual(result.stopReason, {
    kind: 'terminal',
    state: 'awaiting_approval',
  });

  const approvedRes = await waitForExecution(
    async () => ({
      state: 'approved',
      cursor: '42',
      payload: { ready: true },
    }),
    { initialIntervalMs: 5, timeoutMs: 2_000 },
  );
  assert.deepEqual(approvedRes.stopReason, {
    kind: 'terminal',
    state: 'approved',
  });
  assert.equal(approvedRes.finalUpdate?.cursor, '42');
});

test('sync connection execution operations apply timeout floor unless background or explicit timeoutMs', async () => {
  routes.clear();
  const slowReply = (_req, res, payload) => {
    const timer = setTimeout(() => {
      if (!res.writableEnded) {
        sendJson(res, 200, payload);
      }
    }, 120);
    res.on('close', () => clearTimeout(timer));
  };
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/reads',
    (req, res) => slowReply(req, res, makeExecution('exec-r1', 'succeeded')),
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes',
    (req, res) => slowReply(req, res, makeExecution('exec-w1', 'succeeded')),
  );
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes/exec-w1/resume',
    (req, res) => slowReply(req, res, makeExecution('exec-w1', 'succeeded')),
  );

  // Client default timeout is 40ms, shorter than the 120ms server delay.
  const ct = new CloudThinker({
    url: baseUrl,
    workspace: 'ws-1',
    token: 'ct_sat_abc',
    retries: 0,
    timeoutMs: 40,
  });

  // Sync reads.create, writes.create, and writes.resume get >= 150s floor so 120ms succeeds.
  const readRes = await ct.connections.reads.create({
    targets: ['pg-main'],
    script: 'SELECT 1',
  });
  assert.equal(readRes.id, 'exec-r1');

  const writeRes = await ct.connections.writes.create({
    targets: ['pg-main'],
    script: 'UPDATE t SET a = 1',
    reasoning: 'sync floor check',
  });
  assert.equal(writeRes.id, 'exec-w1');

  const resumeRes = await ct.connections.writes.resume('exec-w1');
  assert.equal(resumeRes.id, 'exec-w1');

  // Background execution does NOT apply sync timeout floor -> times out at client 40ms.
  await assert.rejects(
    () =>
      ct.connections.reads.create({
        targets: ['pg-main'],
        script: 'SELECT 1',
        run_in_background: true,
      }),
    (err) => err instanceof APITimeoutError,
  );

  // Explicit per-request timeoutMs overrides the floor -> times out at 40ms.
  await assert.rejects(
    () =>
      ct.connections.writes.resume('exec-w1', undefined, { timeoutMs: 40 }),
    (err) => err instanceof APITimeoutError,
  );
});

test('ConfirmHandler is fail-closed and receives canonical operationId for x-confirm operations', async () => {
  routes.clear();
  let networkHits = 0;
  routes.set(
    'POST /api/public/v1/workspaces/ws-1/connections/writes',
    (_req, res) => {
      networkHits += 1;
      sendJson(res, 202, makeExecution('exec-w1', 'awaiting_approval'));
    },
  );

  const seenOperations = [];
  for (const invalidDecision of [undefined, null, '', 'maybe', 'deny']) {
    const client = new CloudThinker({
      url: baseUrl,
      workspace: 'ws-1',
      token: 'ct_sat_abc',
      surface: new SurfaceProfile({
        surface: 'desktop',
        confirm: (req) => {
          seenOperations.push(req.operation);
          return /** @type {any} */ (invalidDecision);
        },
      }),
    });
    await assert.rejects(
      () =>
        client.connections.writes.create({
          targets: ['pg-main'],
          script: 'DELETE FROM t',
          reasoning: 'fail-closed check',
        }),
      (err) =>
        err instanceof ConfirmationDeclinedError &&
        err.operation === 'connections.writes.create',
    );
  }
  assert.equal(networkHits, 0);
  assert.deepEqual(seenOperations, [
    'connections.writes.create',
    'connections.writes.create',
    'connections.writes.create',
    'connections.writes.create',
    'connections.writes.create',
  ]);
});

test('waitForExecution aborts in-flight poll on timeout/cancel, uses monotonic clock, and preserves cursor/lastUpdate on poll error', async () => {
  // 1. In-flight deadline aborts poll signal promptly.
  let pollSignalAbortedOnTimeout = false;
  const startTimeout = performance.now();
  const timedOut = await waitForExecution(
    async (_cursor, signal) =>
      await new Promise((_resolve, reject) => {
        signal.addEventListener('abort', () => {
          pollSignalAbortedOnTimeout = true;
          reject(signal.reason);
        });
      }),
    { initialIntervalMs: 5, timeoutMs: 40 },
  );
  assert.equal(timedOut.stopReason.kind, 'timed_out');
  assert.equal(pollSignalAbortedOnTimeout, true);
  assert.ok(performance.now() - startTimeout < 500);

  // 2. In-flight caller signal aborts poll signal promptly.
  let pollSignalAbortedOnCancel = false;
  const ac = new AbortController();
  setTimeout(() => ac.abort(new Error('stop now')), 25);
  const cancelled = await waitForExecution(
    async (_cursor, signal) =>
      await new Promise((_resolve, reject) => {
        signal.addEventListener('abort', () => {
          pollSignalAbortedOnCancel = true;
          reject(signal.reason);
        });
      }),
    { initialIntervalMs: 5, timeoutMs: 5_000, signal: ac.signal },
  );
  assert.equal(cancelled.stopReason.kind, 'cancelled');
  assert.equal(pollSignalAbortedOnCancel, true);

  // 3. Transient poll error preserves lastUpdate and cursor for resumption.
  let attempt = 0;
  let caughtPollErr = null;
  try {
    await waitForExecution(
      async (cursor) => {
        attempt += 1;
        if (attempt === 1) {
          assert.equal(cursor, null);
          return { state: 'running', cursor: '10', payload: { lines: 1 } };
        }
        assert.equal(cursor, '10');
        throw new NetworkError('transient 503');
      },
      { initialIntervalMs: 5, timeoutMs: 2_000 },
    );
  } catch (err) {
    caughtPollErr = err;
  }
  assert.ok(caughtPollErr instanceof ExecutionPollError);
  assert.equal(caughtPollErr.poll, 2);
  assert.equal(caughtPollErr.cursor, '10');
  assert.equal(caughtPollErr.lastUpdate?.cursor, '10');
  assert.deepEqual(caughtPollErr.lastUpdate?.payload, { lines: 1 });
  assert.ok(caughtPollErr.cause instanceof NetworkError);

  // Resume from preserved cursor without regressing.
  const resumed = await waitForExecution(
    async (cursor) => {
      assert.equal(cursor, '10');
      return { state: 'succeeded', cursor: '12', payload: { lines: 2 } };
    },
    { initialCursor: caughtPollErr.cursor, initialIntervalMs: 5, timeoutMs: 2_000 },
  );
  assert.deepEqual(resumed.stopReason, { kind: 'terminal', state: 'succeeded' });
  assert.equal(resumed.finalUpdate?.cursor, '12');
});
