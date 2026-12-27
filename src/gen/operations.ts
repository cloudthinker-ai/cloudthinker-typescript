import { type Core, Call, Pager } from '../core/api.js';
import type {
  BodyOf,
  Options,
  DataOf,
  ItemOf,
  QueryOf,
  WriteOptions,
} from '../core/types.js';
import type { paths } from './schema.js';

type Op<P extends keyof paths, M extends keyof paths[P]> = paths[P][M];

function modules(core: Core) {
  return {
    approvals: {
      requests: {
        /**
         * Answer an approval request: approve or deny it as yourself.
         *
         * Approves or denies one pending approval request with your rights. Sign in as yourself, for example with `cloudthinker login`; service account and MCP tokens are refused. You cannot answer a request you started, and a deny needs a reason. Only pending requests can be answered. After a Chat request is answered the conversation resumes, so its status can still read `pending` for a moment.
         */
        decide: (
          requestId: string,
          body: BodyOf<
            Op<
              '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}/decision',
              'post'
            >
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}/decision',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}/decision',
              pathParams: { request_id: requestId },
              query: undefined,
              body: body,
              options,
              operationId: 'approvals.requests.decide',
            }),
          ),
        /**
         * Get one approval request: the exact action, requester and expiry.
         *
         * Read one approval request from Chat, the Agent CLI, a subagent or a runbook.
         */
        get: (requestId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}',
              pathParams: { request_id: requestId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'approvals.requests.get',
            }),
          ),
        /**
         * List pending approval requests I can answer.
         *
         * Agent tool calls, Agent CLI writes, runbook steps and API writes waiting for a person, oldest first.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/approvals/requests', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<'/v1/workspaces/{workspace_id}/approvals/requests', 'get'>
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/approvals/requests',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'approvals.requests.list',
            }),
          ),
      },
    },
    chat: {
      conversations: {
        /**
         * List or search past conversations.
         *
         * Without `query`, lists conversations newest first. With `query`, returns conversations whose title, messages or tool calls match, each with a `match` snippet.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/chat/conversations', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<'/v1/workspaces/{workspace_id}/chat/conversations', 'get'>
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/chat/conversations',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'chat.conversations.list',
            }),
          ),
      },
      runs: {
        /**
         * Cancel an agent run that is still active.
         *
         * Answers 409 when the run has already ended.
         */
        cancel: (runId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/chat/runs/{run_id}/cancel',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/chat/runs/{run_id}/cancel',
              pathParams: { run_id: runId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'chat.runs.cancel',
            }),
          ),
        /**
         * Ask CloudThinker: start an agent run, or continue a conversation.
         *
         * Starts an agent run with your rights and returns at once with `status: pending`. Poll `chat.runs.get` until `status` is `succeeded`, `failed`, `cancelled` or `required_approval`. If `conversation_id` already has a running reply, the prompt joins that run and the answer carries `delivered: steer`. Runs cost credits. Agent tool calls inside the run go through the workspace Approval mode.
         */
        create: (
          body: BodyOf<Op<'/v1/workspaces/{workspace_id}/chat/runs', 'post'>>,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/chat/runs', 'post'>>
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/chat/runs',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'chat.runs.create',
            }),
          ),
        /**
         * Get a run's status and, when finished, its answer.
         *
         * `answer` is set only when `status` is `succeeded`. On `required_approval`, open `url`.
         */
        get: (runId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/chat/runs/{run_id}', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/chat/runs/{run_id}',
              pathParams: { run_id: runId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'chat.runs.get',
            }),
          ),
        /**
         * List my recent API runs, newest first.
         *
         * Only runs started through the public API by the caller.
         */
        list: (
          query?: QueryOf<Op<'/v1/workspaces/{workspace_id}/chat/runs', 'get'>>,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/chat/runs', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/chat/runs',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'chat.runs.list',
            }),
          ),
      },
      transcripts: {
        /**
         * Read a past conversation: messages, tool calls and totals.
         *
         * Returns the newest `limit` messages, oldest first. `truncated` says when text or tools were cut.
         */
        get: (
          conversationId: string,
          query?: QueryOf<
            Op<
              '/v1/workspaces/{workspace_id}/chat/transcripts/{conversation_id}',
              'get'
            >
          >,
          options?: Options,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/chat/transcripts/{conversation_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/chat/transcripts/{conversation_id}',
              pathParams: { conversation_id: conversationId },
              query: query,
              body: undefined,
              options,
              operationId: 'chat.transcripts.get',
            }),
          ),
      },
    },
    connections: {
      executions: {
        /**
         * Cancel a running background direct Connection execution.
         *
         * Cancels a running background execution owned by the caller in the workspace.
         */
        cancel: (executionId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}/cancel',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}/cancel',
              pathParams: { execution_id: executionId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'connections.executions.cancel',
            }),
          ),
        /**
         * Get a direct Connection execution and poll background output.
         *
         * Workspace- and requester-scoped lookup. For background runs, polls task output and preserves provenance and output references.
         */
        get: (
          executionId: string,
          query?: QueryOf<
            Op<
              '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}',
              'get'
            >
          >,
          options?: Options,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}',
              pathParams: { execution_id: executionId },
              query: query,
              body: undefined,
              options,
              operationId: 'connections.executions.get',
            }),
          ),
      },
      reads: {
        /**
         * Run a direct read-only script against explicit workspace Connections.
         *
         * Executes a read-only command directly in the sandbox against explicit target Connection prefixes without starting an agent run.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/connections/reads', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/connections/reads', 'post'>
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/connections/reads',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'connections.reads.create',
            }),
          ),
      },
      targets: {
        /**
         * List Connections eligible for direct execution and their read/write capabilities.
         *
         * Returns workspace Connections available for direct Connection execution along with read/write switch and read-only status.
         */
        list: (options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/connections/targets', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/connections/targets',
              pathParams: {},
              query: undefined,
              body: undefined,
              options,
              operationId: 'connections.targets.list',
            }),
          ),
      },
      writes: {
        /**
         * Request a direct write script against explicit workspace Connections.
         *
         * Evaluates workspace policy for a direct write script (governed by PUBLIC_API_CONNECTION_WRITE_ENABLED). When approval is required, returns awaiting_approval with approval_request_id.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/connections/writes', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/connections/writes', 'post'>
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/connections/writes',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'connections.writes.create',
              confirm: true,
              defaultRetryPolicy: 'no-auto-retry-unknown',
            }),
          ),
        /**
         * Resume an approved direct Connection write once as its requester.
         *
         * Requester-only resume after human approval. Rechecks live permissions, Connection switches, expiry, and frozen payload digest before single dispatch.
         */
        resume: (
          executionId: string,
          body?: BodyOf<
            Op<
              '/v1/workspaces/{workspace_id}/connections/writes/{execution_id}/resume',
              'post'
            >
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/connections/writes/{execution_id}/resume',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/connections/writes/{execution_id}/resume',
              pathParams: { execution_id: executionId },
              query: undefined,
              body: body,
              options,
              operationId: 'connections.writes.resume',
              defaultRetryPolicy: 'no-auto-retry-unknown',
            }),
          ),
      },
    },
    cyber: {
      apps: {
        /**
         * Get one pentest app.
         *
         * Targets, scope, coverage and open finding counts.
         */
        get: (appId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/cyber/apps/{app_id}', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/apps/{app_id}',
              pathParams: { app_id: appId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'cyber.apps.get',
            }),
          ),
        /**
         * List pentest apps with severity counts and coverage.
         *
         * Newest first.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/cyber/apps', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/cyber/apps', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/apps',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'cyber.apps.list',
            }),
          ),
      },
      audits: {
        /**
         * Start a static code audit from CI.
         *
         * For GitHub Actions and GitLab CI jobs. Call it with the workload token the job got from `POST /oauth/token`; other tokens get 403 `public_code_audit_workload_required`. `repository` and exactly one of `tag`, `branch`, or `pull_request` must match the repository and ref the job runs for, as its signed OIDC token states; GitLab tags must be protected. The server resolves the ref to one commit and audits only that commit's source: scanners and agents read files, never run repository code, never prove exploits and never reach the network. Returns at once with the audit id; poll `cyber.audits.get` until `status` is `complete`, `partial` or `failed`. A retry with the same `Idempotency-Key` returns the same audit and queues nothing new. Audits cost credits.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/cyber/audits', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/cyber/audits', 'post'>>
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/cyber/audits',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'cyber.audits.create',
            }),
          ),
        /**
         * Get one code audit run: status, outcome, top priorities.
         *
         * Status per lane (SAST, security review, exploit verification) and outcome counts.
         */
        get: (auditId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/cyber/audits/{audit_id}', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/audits/{audit_id}',
              pathParams: { audit_id: auditId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'cyber.audits.get',
            }),
          ),
      },
      branches: {
        /**
         * List code audit findings on a branch.
         *
         * Most recent first. Filter by status, severity or source. Needs `cyber:findings:read`. Until the next release `cyber:branches:read` still works; those responses carry `Deprecation: true` and `X-CloudThinker-Required-Scope: cyber:findings:read`.
         */
        findings: (
          branchId: string,
          query?: QueryOf<
            Op<
              '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}/findings',
              'get'
            >
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<
                '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}/findings',
                'get'
              >
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}/findings',
              pathParams: { branch_id: branchId },
              query: query,
              body: undefined,
              options,
              operationId: 'cyber.branches.findings',
            }),
          ),
        /**
         * Get one audited branch: latest audit and finding counts.
         *
         * Use `latest_audit.id` with `cyber.audits.get`.
         */
        get: (branchId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}',
              pathParams: { branch_id: branchId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'cyber.branches.get',
            }),
          ),
        /**
         * List audited branches and their security posture.
         *
         * Most recently audited first.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/cyber/branches', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/cyber/branches', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/branches',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'cyber.branches.list',
            }),
          ),
      },
      findings: {
        /**
         * Get one pentest finding with evidence.
         *
         * Takes the UUID `id`, not the display id.
         */
        get: (findingId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/cyber/findings/{finding_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/findings/{finding_id}',
              pathParams: { finding_id: findingId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'cyber.findings.get',
            }),
          ),
        /**
         * List pentest findings.
         *
         * Newest first. Filter by app, severity, status or OWASP category.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/cyber/findings', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/cyber/findings', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/cyber/findings',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'cyber.findings.list',
            }),
          ),
      },
    },
    events: {
      endpoints: {
        /**
         * Create an event endpoint: subscribe an HTTPS address to signed events.
         *
         * Returns the signing secret once. Each delivery is a POST with `CloudThinker-Event-Id`, `CloudThinker-Event-Type` and `CloudThinker-Signature: t=<unix>,v1=<hex>`, where `v1` is HMAC-SHA256 of `<t>.<body>` keyed by the secret.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/events/endpoints', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/events/endpoints', 'post'>>
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/events/endpoints',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'events.endpoints.create',
            }),
          ),
        /**
         * Delete an event endpoint: stop deliveries and remove their history.
         *
         * Pending deliveries are dropped.
         */
        delete: (endpointId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
                'delete'
              >
            >
          >(() =>
            core.call({
              method: 'delete',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
              pathParams: { endpoint_id: endpointId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'events.endpoints.delete',
            }),
          ),
        /**
         * List deliveries: recent events sent to an endpoint and their outcome.
         *
         * Newest first. A delivery that does not get a 2xx answer is retried with backoff for about a day, eight attempts in all.
         */
        deliveries: (
          endpointId: string,
          query?: QueryOf<
            Op<
              '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries',
              'get'
            >
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries',
                'get'
              >
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries',
              pathParams: { endpoint_id: endpointId },
              query: query,
              body: undefined,
              options,
              operationId: 'events.endpoints.deliveries',
            }),
          ),
        /**
         * Get an event endpoint: its address, events and state.
         *
         * Secrets are never returned.
         */
        get: (endpointId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
              pathParams: { endpoint_id: endpointId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'events.endpoints.get',
            }),
          ),
        /**
         * List event endpoints: every subscription in the workspace.
         *
         * Newest first. Secrets are never returned.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/events/endpoints', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/events/endpoints', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/events/endpoints',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'events.endpoints.list',
            }),
          ),
        /**
         * Send a delivery again: queue a delivered or failed delivery for a fresh round of attempts.
         *
         * Use it after fixing the receiver. The delivery keeps its `event_id`, so a receiver that deduplicates on it stays safe. A pending delivery answers `409` `event_delivery_pending`.
         */
        retryDelivery: (
          endpointId: string,
          deliveryId: string,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries/{delivery_id}/retries',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries/{delivery_id}/retries',
              pathParams: { endpoint_id: endpointId, delivery_id: deliveryId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'events.endpoints.retry_delivery',
            }),
          ),
        /**
         * Rotate the signing secret: issue a new one and keep the old one valid for 24 hours.
         *
         * Returns the new secret once. For 24 hours each event carries two `v1=` signatures in `CloudThinker-Signature`, one per secret, so receivers can switch without dropping events. Rotate again only after the receiver uses the new secret.
         */
        rotateSecret: (endpointId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/secret-rotations',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/secret-rotations',
              pathParams: { endpoint_id: endpointId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'events.endpoints.rotate_secret',
            }),
          ),
        /**
         * Send a test event: deliver a signed `ping` to the endpoint.
         *
         * The test event has no `data`. Follow its outcome in `events.deliveries.list`.
         */
        test: (endpointId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/tests',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/tests',
              pathParams: { endpoint_id: endpointId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'events.endpoints.test',
            }),
          ),
        /**
         * Update an event endpoint: change its address, events, description or state.
         *
         * Send only the fields to change. Set `enabled` to false to pause deliveries.
         */
        update: (
          endpointId: string,
          body: BodyOf<
            Op<
              '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
              'patch'
            >
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
                'patch'
              >
            >
          >(() =>
            core.call({
              method: 'patch',
              path: '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}',
              pathParams: { endpoint_id: endpointId },
              query: undefined,
              body: body,
              options,
              operationId: 'events.endpoints.update',
            }),
          ),
      },
      events: {
        /**
         * List retained workspace events
         *
         * One event per id, newest recorded delivery first. Reads retained delivery payloads only: no event is stored without a subscribed endpoint. Endpoint deletion cascades its deliveries; events disappear when their last delivery is removed. No age-based retention limit is applied. Cursors are signed and bound to workspace, operation, limit and filters.
         */
        list: (
          query?: QueryOf<Op<'/v1/workspaces/{workspace_id}/events', 'get'>>,
          options?: Options,
        ) =>
          new Pager<ItemOf<Op<'/v1/workspaces/{workspace_id}/events', 'get'>>>(
            (cursor) =>
              core.page(cursor, {
                method: 'get',
                path: '/v1/workspaces/{workspace_id}/events',
                pathParams: {},
                query: query,
                body: undefined,
                options,
                operationId: 'events.events.list',
              }),
          ),
      },
    },
    guardrails: {
      patterns: {
        /**
         * Add a custom pattern: mask matching values before agents see them.
         *
         * Returns an `ETag` for later updates.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/guardrails/patterns', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/guardrails/patterns', 'post'>
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/guardrails/patterns',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'guardrails.patterns.create',
            }),
          ),
        /**
         * Delete a custom pattern: stop masking its matches.
         *
         * Send `If-Match` with the ETag from `guardrails.patterns.get`. Returns the removed pattern.
         */
        delete: (patternId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
                'delete'
              >
            >
          >(() =>
            core.call({
              method: 'delete',
              path: '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
              pathParams: { pattern_id: patternId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'guardrails.patterns.delete',
            }),
          ),
        /**
         * Get one custom pattern.
         *
         * Returns an `ETag`; send it as `If-Match` to update or delete.
         */
        get: (patternId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
              pathParams: { pattern_id: patternId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'guardrails.patterns.get',
            }),
          ),
        /**
         * List custom patterns Guardrails masks.
         *
         * Built-in patterns are not listed.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/guardrails/patterns', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<'/v1/workspaces/{workspace_id}/guardrails/patterns', 'get'>
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/guardrails/patterns',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'guardrails.patterns.list',
            }),
          ),
        /**
         * Update a custom pattern: rename, change, or turn it off.
         *
         * Send `If-Match` with the ETag from `guardrails.patterns.get`.
         */
        update: (
          patternId: string,
          body: BodyOf<
            Op<
              '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
              'patch'
            >
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
                'patch'
              >
            >
          >(() =>
            core.call({
              method: 'patch',
              path: '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}',
              pathParams: { pattern_id: patternId },
              query: undefined,
              body: body,
              options,
              operationId: 'guardrails.patterns.update',
            }),
          ),
      },
    },
    library: {
      items: {
        /**
         * Create a Library folder, page or file.
         *
         * A page or file needs a `folder_id`. When its name is taken in that folder, the new one gets a number at the end, so search first and update an existing item instead of saving a copy. A folder that already exists is returned as it is. Returns an `ETag` for later updates.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/library/items', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/library/items', 'post'>>
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/library/items',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'library.items.create',
            }),
          ),
        /**
         * Read a Library item and its current text.
         *
         * Returns an `ETag` when the text can be replaced.
         */
        get: (itemId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/library/items/{item_id}', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/library/items/{item_id}',
              pathParams: { item_id: itemId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'library.items.get',
            }),
          ),
        /**
         * List or search Library items: folders, pages, files and Artifacts.
         *
         * Send `search` to look through names and text, or `folder_id` to open one folder. With neither, lists the top-level folders.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/library/items', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/library/items', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/library/items',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'library.items.list',
            }),
          ),
        /**
         * Replace the text of a page or file. History is kept.
         *
         * Send `If-Match` with the ETag from `library.items.get`. A folder, Artifact or binary file is refused.
         */
        update: (
          itemId: string,
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/library/items/{item_id}', 'patch'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/library/items/{item_id}',
                'patch'
              >
            >
          >(() =>
            core.call({
              method: 'patch',
              path: '/v1/workspaces/{workspace_id}/library/items/{item_id}',
              pathParams: { item_id: itemId },
              query: undefined,
              body: body,
              options,
              operationId: 'library.items.update',
            }),
          ),
      },
    },
    optimize: {
      issues: {
        /**
         * Get one Optimize Issue with its write-up.
         *
         * Accepts the Issue id or the id of the finding or anomaly it replaced. Includes the full write-up in `body`.
         */
        get: (issueId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/optimize/issues/{issue_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/optimize/issues/{issue_id}',
              pathParams: { issue_id: issueId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'optimize.issues.get',
            }),
          ),
        /**
         * List Optimize Issues: savings, cost changes, limits and setup gaps.
         *
         * Largest impact first. Open and in-progress Issues unless `state` says otherwise.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/optimize/issues', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/optimize/issues', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/optimize/issues',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'optimize.issues.list',
            }),
          ),
      },
      overview: {
        /**
         * Get month spend, forecast, top services and open Optimize Issues for a cloud Connection.
         *
         * Spend amounts are decimal strings in `currency`; Issue amounts (`savings`, `issues`) are US dollars.
         */
        get: (
          query: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/optimize/overview', 'get'>
          >,
          options?: Options,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/optimize/overview', 'get'>>
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/optimize/overview',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'optimize.overview.get',
            }),
          ),
      },
    },
    org: {
      audit: {
        /**
         * List audit events: who did what across the organization.
         *
         * Newest first. Needs a Business or Enterprise plan. Reports on the organization that owns the workspace; needs an organization-wide token and an owner or admin role.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/org/audit/events', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/org/audit/events', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/org/audit/events',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'org.audit.list',
            }),
          ),
      },
      usage: {
        /**
         * Get credit usage: credits per day, workspace and feature.
         *
         * Covers at most 92 days. Days are UTC. Reports on the organization that owns the workspace; needs an organization-wide token and an owner or admin role.
         */
        get: (
          query: QueryOf<Op<'/v1/workspaces/{workspace_id}/org/usage', 'get'>>,
          options?: Options,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/org/usage', 'get'>>
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/org/usage',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'org.usage.get',
            }),
          ),
      },
    },
    policy: {
      approvalMode: {
        /**
         * Get the approval mode: how agent actions get approved, per run type.
         *
         * Returns an `ETag`; send it as `If-Match` to `policy.settings.update`.
         */
        get: (options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/policy/approval-mode', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/policy/approval-mode',
              pathParams: {},
              query: undefined,
              body: undefined,
              options,
              operationId: 'policy.approval_mode.get',
            }),
          ),
        /**
         * Update the approval mode for one or more run types.
         *
         * Send `If-Match` with the ETag from `policy.settings.get`. Run types you omit keep their mode.
         */
        update: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/policy/approval-mode', 'patch'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/policy/approval-mode', 'patch'>
            >
          >(() =>
            core.call({
              method: 'patch',
              path: '/v1/workspaces/{workspace_id}/policy/approval-mode',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'policy.approval_mode.update',
            }),
          ),
      },
      rules: {
        /**
         * Get one Rule.
         *
         * Returns an `ETag`; send it as `If-Match` to `policy.rules.update`.
         */
        get: (ruleId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/policy/rules/{rule_id}', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/policy/rules/{rule_id}',
              pathParams: { rule_id: ruleId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'policy.rules.get',
            }),
          ),
        /**
         * List Rules: what agents may do, must ask for, or may not do.
         *
         * Agents propose new Rules; accept or dismiss them with `policy.rules.update`. There is no create.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/policy/rules', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/policy/rules', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/policy/rules',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'policy.rules.list',
            }),
          ),
        /**
         * Accept, dismiss, turn off, restore or edit a Rule.
         *
         * Send `status` to change state, or Rule fields to edit. Editing an active Rule returns a new Rule whose `replaces` names the old one. Send `If-Match` with the ETag from `policy.rules.get`.
         */
        update: (
          ruleId: string,
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/policy/rules/{rule_id}', 'patch'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/policy/rules/{rule_id}',
                'patch'
              >
            >
          >(() =>
            core.call({
              method: 'patch',
              path: '/v1/workspaces/{workspace_id}/policy/rules/{rule_id}',
              pathParams: { rule_id: ruleId },
              query: undefined,
              body: body,
              options,
              operationId: 'policy.rules.update',
            }),
          ),
      },
    },
    resolve: {
      fixes: {
        /**
         * Dismiss a fix: record that the remediation will not be carried out.
         *
         * Only for `incident_remediation` fixes; others answer 422. Answers 409 when the fix is already done or dismissed.
         */
        dismiss: (fixId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}/dismiss',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}/dismiss',
              pathParams: { fix_id: fixId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.fixes.dismiss',
            }),
          ),
        /**
         * Mark a fix as applied: record that the remediation was carried out.
         *
         * Only for `incident_remediation` fixes; others answer 422. Answers 409 when the fix is already done or dismissed.
         */
        done: (fixId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}/done',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}/done',
              pathParams: { fix_id: fixId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.fixes.done',
            }),
          ),
        /**
         * Get a fix.
         *
         * Use an `id` from `fixes.fixes.list`.
         */
        get: (fixId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<'/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}', 'get'>
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}',
              pathParams: { fix_id: fixId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.fixes.get',
            }),
          ),
        /**
         * List fixes: remediations from incidents and infrastructure changes.
         *
         * Newest activity first. Filter by `status` and `source`.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/resolve/fixes', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/resolve/fixes', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/fixes',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'resolve.fixes.list',
            }),
          ),
      },
      incidents: {
        /**
         * Cancel an investigation run that is still active.
         *
         * Answers 409 when the run has already ended.
         */
        cancelInvestigation: (
          incidentId: string,
          runId: string,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations/{run_id}/cancel',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations/{run_id}/cancel',
              pathParams: { incident_id: incidentId, run_id: runId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.incidents.cancel_investigation',
            }),
          ),
        /**
         * Get one incident.
         *
         * Returns an `ETag`; send it as `If-Match` to `resolve.incidents.update`.
         */
        get: (incidentId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}',
              pathParams: { incident_id: incidentId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.incidents.get',
            }),
          ),
        /**
         * Get an investigation run: its status and timing.
         *
         * Use it to follow a run started with `resolve.investigations.create`.
         */
        getInvestigation: (
          incidentId: string,
          runId: string,
          options?: Options,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations/{run_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations/{run_id}',
              pathParams: { incident_id: incidentId, run_id: runId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.incidents.get_investigation',
            }),
          ),
        /**
         * Start an investigation: run root cause analysis on an incident.
         *
         * Returns at once with the run. Poll `resolve.investigations.get` until `status` is `completed`, `failed` or `cancelled`, then read `resolve.incidents.investigation`. Answers 409 while a run is already active and 422 for an incident grouped under a parent.
         */
        investigate: (incidentId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations',
              pathParams: { incident_id: incidentId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.incidents.investigate',
            }),
          ),
        /**
         * Get an incident's root cause analysis: summary, causal graph, remediation.
         *
         * `investigation` is null when none has run. A GET never starts one.
         */
        investigation: (incidentId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigation',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigation',
              pathParams: { incident_id: incidentId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.incidents.investigation',
            }),
          ),
        /**
         * List incidents, newest first.
         *
         * Filter by status, queue bucket, severity, text or time.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/resolve/incidents', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/resolve/incidents', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'resolve.incidents.list',
            }),
          ),
        /**
         * List the source alerts behind an incident.
         *
         * The alert that opened the incident first, then correlated ones.
         */
        signals: (
          incidentId: string,
          query?: QueryOf<
            Op<
              '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/signals',
              'get'
            >
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/signals',
                'get'
              >
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/signals',
              pathParams: { incident_id: incidentId },
              query: query,
              body: undefined,
              options,
              operationId: 'resolve.incidents.signals',
            }),
          ),
        /**
         * Change an incident's status or severity.
         *
         * Send `If-Match` with the ETag from `resolve.incidents.get`.
         */
        update: (
          incidentId: string,
          body: BodyOf<
            Op<
              '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}',
              'patch'
            >
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}',
                'patch'
              >
            >
          >(() =>
            core.call({
              method: 'patch',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}',
              pathParams: { incident_id: incidentId },
              query: undefined,
              body: body,
              options,
              operationId: 'resolve.incidents.update',
            }),
          ),
        /**
         * Get the verdict of an incident investigation: root cause, confidence and the hypotheses weighed.
         *
         * The verdict is null until the investigation reaches one.
         */
        verdict: (incidentId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/verdict',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/verdict',
              pathParams: { incident_id: incidentId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.incidents.verdict',
            }),
          ),
      },
      signals: {
        /**
         * Send a signal: push an alert, deploy or change from your own systems.
         *
         * Accepted signals feed incident detection the same way connected sources do. Send `dedup_key` to merge repeats: a signal from the same `source` with a key CloudThinker already has returns that signal's id with `deduplicated: true`.
         */
        create: (
          body: BodyOf<
            Op<'/v1/workspaces/{workspace_id}/resolve/signals', 'post'>
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<Op<'/v1/workspaces/{workspace_id}/resolve/signals', 'post'>>
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/resolve/signals',
              pathParams: {},
              query: undefined,
              body: body,
              options,
              operationId: 'resolve.signals.create',
            }),
          ),
        /**
         * Get one production event.
         *
         * One Pulse signal with its resource, clusters and the incident it routed to.
         */
        get: (signalId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/resolve/signals/{signal_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/signals/{signal_id}',
              pathParams: { signal_id: signalId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'resolve.signals.get',
            }),
          ),
        /**
         * List production events (deploys, changes, alerts) in a time window.
         *
         * Pulse signals, newest first. Use `change=true` or `category=deploy` to answer "what changed in prod". Window defaults to the last 24 hours.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/resolve/signals', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/resolve/signals', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/resolve/signals',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'resolve.signals.list',
            }),
          ),
      },
    },
    review: {
      findings: {
        /**
         * Get one review finding with code context and suggested fix.
         *
         * Deprecated since 2026-12-19 and removed 180 days later, on 2027-06-17; responses carry `Deprecation` and `Sunset` headers. Read Review Issues with `review.issues.list` and `review.issues.get`; a finding's id is also its Issue id. Includes the original code and surrounding lines.
         * @deprecated This operation is deprecated in the CloudThinker API.
         */
        get: (findingId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/review/findings/{finding_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/findings/{finding_id}',
              pathParams: { finding_id: findingId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'review.findings.get',
            }),
          ),
      },
      issues: {
        /**
         * Get one Review Issue with its write-up.
         *
         * Accepts the Issue id. A review finding's id is also the id of its Issue. Includes the full write-up in `body`.
         */
        get: (issueId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/review/issues/{issue_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/issues/{issue_id}',
              pathParams: { issue_id: issueId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'review.issues.get',
            }),
          ),
        /**
         * List Review Issues: problems Review found in changes, pipelines and repositories.
         *
         * Most severe first. Open and in-progress Issues unless `state` says otherwise.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/review/issues', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/review/issues', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/issues',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'review.issues.list',
            }),
          ),
      },
      releases: {
        /**
         * Get one release: blockers, risk factors, next actions, decision.
         *
         * The Release Risk record for one release.
         */
        get: (releaseId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/review/releases/{release_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/releases/{release_id}',
              pathParams: { release_id: releaseId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'review.releases.get',
            }),
          ),
        /**
         * List releases and their risk status.
         *
         * Newest first. Filter by repository, track or status.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/review/releases', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/review/releases', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/releases',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'review.releases.list',
            }),
          ),
      },
      reviews: {
        /**
         * List a review's findings, most severe first.
         *
         * Deprecated since 2026-12-19 and removed 180 days later, on 2027-06-17; responses carry `Deprecation` and `Sunset` headers. Read Review Issues with `review.issues.list` and `review.issues.get`. Filter by `resolved` and `severity`.
         * @deprecated This operation is deprecated in the CloudThinker API.
         */
        findings: (
          reviewId: string,
          query?: QueryOf<
            Op<
              '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/findings',
              'get'
            >
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<
                '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/findings',
                'get'
              >
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/findings',
              pathParams: { review_id: reviewId },
              query: query,
              body: undefined,
              options,
              operationId: 'review.reviews.findings',
            }),
          ),
        /**
         * Get one review: verdict, score, summary, counts.
         *
         * Findings are listed by `review.reviews.findings`.
         */
        get: (reviewId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/review/reviews/{review_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/reviews/{review_id}',
              pathParams: { review_id: reviewId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'review.reviews.get',
            }),
          ),
        /**
         * List reviewed merge requests: find a PR's review, or what merged.
         *
         * Find one review with `provider` + `project` + `number`. List merged changes with `state=merged` and `merged`.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/review/reviews', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/review/reviews', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/review/reviews',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'review.reviews.list',
            }),
          ),
        /**
         * Run the review again on the merge request's latest commit.
         *
         * Queues a review run and returns at once. Costs credits. Poll `review.reviews.get`.
         */
        run: (
          reviewId: string,
          body?: BodyOf<
            Op<
              '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/runs',
              'post'
            >
          >,
          options?: WriteOptions,
        ) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/runs',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/runs',
              pathParams: { review_id: reviewId },
              query: undefined,
              body: body,
              options,
              operationId: 'review.reviews.run',
            }),
          ),
      },
    },
    token: {
      /**
       * Read the calling token: user, role, permissions, allowed workspaces, expiry.
       *
       * The only operation without a workspace in its path. Needs no permission. Returns only the caller's own token facts.
       */
      get: (options?: Options) =>
        new Call<DataOf<Op<'/v1/token', 'get'>>>(() =>
          core.call({
            method: 'get',
            path: '/v1/token',
            pathParams: {},
            query: undefined,
            body: undefined,
            options,
            operationId: 'token.get',
          }),
        ),
    },
    workspace: {
      agents: {
        /**
         * List agents in this workspace.
         *
         * Returns built-in and custom agents with their alias, active state, and availability. Pass an agent's alias to `chat.runs.create`.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/workspace/agents', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<Op<'/v1/workspaces/{workspace_id}/workspace/agents', 'get'>>
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/workspace/agents',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'workspace.agents.list',
            }),
          ),
      },
      connections: {
        /**
         * Get GCP keyless setup parameters for this workspace.
         *
         * Returns the non-secret Workload Identity Federation parameters needed to connect GCP without a service account key.
         */
        gcpKeylessSetupInfo: (options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/workspace/connections/gcp/keyless-setup-info',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/workspace/connections/gcp/keyless-setup-info',
              pathParams: {},
              query: undefined,
              body: undefined,
              options,
              operationId: 'workspace.connections.gcp_keyless_setup_info',
            }),
          ),
        /**
         * Get one Connection: status, status message, tools, latest test.
         *
         * Never returns credentials.
         */
        get: (connectionId: string, options?: Options) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/workspace/connections/{connection_id}',
                'get'
              >
            >
          >(() =>
            core.call({
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/workspace/connections/{connection_id}',
              pathParams: { connection_id: connectionId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'workspace.connections.get',
            }),
          ),
        /**
         * List installed Connections with their status.
         *
         * Built-in and MCP Connections. `product=optimize` keeps cost-capable ones.
         */
        list: (
          query?: QueryOf<
            Op<'/v1/workspaces/{workspace_id}/workspace/connections', 'get'>
          >,
          options?: Options,
        ) =>
          new Pager<
            ItemOf<
              Op<'/v1/workspaces/{workspace_id}/workspace/connections', 'get'>
            >
          >((cursor) =>
            core.page(cursor, {
              method: 'get',
              path: '/v1/workspaces/{workspace_id}/workspace/connections',
              pathParams: {},
              query: query,
              body: undefined,
              options,
              operationId: 'workspace.connections.list',
            }),
          ),
        /**
         * Start a new test of a Connection.
         *
         * Returns at once with `phase: queued`. Poll `workspace.connections.get` and read `test`.
         */
        test: (connectionId: string, options?: WriteOptions) =>
          new Call<
            DataOf<
              Op<
                '/v1/workspaces/{workspace_id}/workspace/connections/{connection_id}/tests',
                'post'
              >
            >
          >(() =>
            core.call({
              method: 'post',
              path: '/v1/workspaces/{workspace_id}/workspace/connections/{connection_id}/tests',
              pathParams: { connection_id: connectionId },
              query: undefined,
              body: undefined,
              options,
              operationId: 'workspace.connections.test',
            }),
          ),
      },
    },
  };
}

type Modules = ReturnType<typeof modules>;

export interface Operations extends Omit<Modules, 'workspace'> {
  readonly workspace: ((id: string) => Operations) & Modules['workspace'];
}

export function operations(core: Core): Operations {
  const all = modules(core);
  const scoped = new Map<string, Operations>();
  return {
    ...all,
    workspace: Object.assign((id: string) => {
      const existing = scoped.get(id);
      if (existing !== undefined) return existing;
      const built = operations(core.scoped(id));
      scoped.set(id, built);
      return built;
    }, all.workspace),
  };
}
