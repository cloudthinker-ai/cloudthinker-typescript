export interface paths {
  '/v1/workspaces/{workspace_id}/chat/runs': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List my recent API runs, newest first.
     * @description Only runs started through the public API by the caller.
     */
    get: operations['chat.runs.list'];
    put?: never;
    /**
     * Ask CloudThinker: start an agent run, or continue a conversation.
     * @description Starts an agent run with your rights and returns at once with `status: pending`. Poll `chat.runs.get` until `status` is `succeeded`, `failed`, `cancelled` or `required_approval`. If `conversation_id` already has a running reply, the prompt joins that run and the answer carries `delivered: steer`. Runs cost credits. Agent tool calls inside the run go through the workspace Approval mode.
     */
    post: operations['chat.runs.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/chat/runs/{run_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get a run's status and, when finished, its answer.
     * @description `answer` is set only when `status` is `succeeded`. On `required_approval`, open `url`.
     */
    get: operations['chat.runs.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/chat/runs/{run_id}/cancel': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Cancel an agent run that is still active.
     * @description Answers 409 when the run has already ended.
     */
    post: operations['chat.runs.cancel'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/chat/conversations': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List or search past conversations.
     * @description Without `query`, lists conversations newest first. With `query`, returns conversations whose title, messages or tool calls match, each with a `match` snippet.
     */
    get: operations['chat.conversations.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/chat/transcripts/{conversation_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read a past conversation: messages, tool calls and totals.
     * @description Returns the newest `limit` messages, oldest first. `truncated` says when text or tools were cut.
     */
    get: operations['chat.transcripts.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/signals': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List production events (deploys, changes, alerts) in a time window.
     * @description Pulse signals, newest first. Use `change=true` or `category=deploy` to answer "what changed in prod". Window defaults to the last 24 hours.
     */
    get: operations['resolve.signals.list'];
    put?: never;
    /**
     * Send a signal: push an alert, deploy or change from your own systems.
     * @description Accepted signals feed incident detection the same way connected sources do. Send `dedup_key` to merge repeats: a signal from the same `source` with a key CloudThinker already has returns that signal's id with `deduplicated: true`.
     */
    post: operations['resolve.signals.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/signals/{signal_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one production event.
     * @description One Pulse signal with its resource, clusters and the incident it routed to.
     */
    get: operations['resolve.signals.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List incidents, newest first.
     * @description Filter by status, queue bucket, severity, text or time.
     */
    get: operations['resolve.incidents.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one incident.
     * @description Returns an `ETag`; send it as `If-Match` to `resolve.incidents.update`.
     */
    get: operations['resolve.incidents.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Change an incident's status or severity.
     * @description Send `If-Match` with the ETag from `resolve.incidents.get`.
     */
    patch: operations['resolve.incidents.update'];
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigation': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get an incident's root cause analysis: summary, causal graph, remediation.
     * @description `investigation` is null when none has run. A GET never starts one.
     */
    get: operations['resolve.incidents.investigation'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/verdict': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get the verdict of an incident investigation: root cause, confidence and the hypotheses weighed.
     * @description The verdict is null until the investigation reaches one.
     */
    get: operations['resolve.incidents.verdict'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/signals': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List the source alerts behind an incident.
     * @description The alert that opened the incident first, then correlated ones.
     */
    get: operations['resolve.incidents.signals'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/reviews': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List reviewed merge requests: find a PR's review, or what merged.
     * @description Find one review with `provider` + `project` + `number`. List merged changes with `state=merged` and `merged`.
     */
    get: operations['review.reviews.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/reviews/{review_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one review: verdict, score, summary, counts.
     * @description Findings are listed by `review.reviews.findings`.
     */
    get: operations['review.reviews.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/findings': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List a review's findings, most severe first.
     * @deprecated
     * @description Deprecated since 2026-12-19 and removed 180 days later, on 2027-06-17; responses carry `Deprecation` and `Sunset` headers. Read Review Issues with `review.issues.list` and `review.issues.get`. Filter by `resolved` and `severity`.
     */
    get: operations['review.reviews.findings'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/reviews/{review_id}/runs': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Run the review again on the merge request's latest commit.
     * @description Queues a review run and returns at once. Costs credits. Poll `review.reviews.get`.
     */
    post: operations['review.reviews.run'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/findings/{finding_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one review finding with code context and suggested fix.
     * @deprecated
     * @description Deprecated since 2026-12-19 and removed 180 days later, on 2027-06-17; responses carry `Deprecation` and `Sunset` headers. Read Review Issues with `review.issues.list` and `review.issues.get`; a finding's id is also its Issue id. Includes the original code and surrounding lines.
     */
    get: operations['review.findings.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/issues': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List Review Issues: problems Review found in changes, pipelines and repositories.
     * @description Most severe first. Open and in-progress Issues unless `state` says otherwise.
     */
    get: operations['review.issues.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/issues/{issue_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one Review Issue with its write-up.
     * @description Accepts the Issue id. A review finding's id is also the id of its Issue. Includes the full write-up in `body`.
     */
    get: operations['review.issues.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/releases': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List releases and their risk status.
     * @description Newest first. Filter by repository, track or status.
     */
    get: operations['review.releases.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/review/releases/{release_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one release: blockers, risk factors, next actions, decision.
     * @description The Release Risk record for one release.
     */
    get: operations['review.releases.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/approvals/requests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List pending approval requests I can answer.
     * @description Agent tool calls, Agent CLI writes, runbook steps and API writes waiting for a person, oldest first.
     */
    get: operations['approvals.requests.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one approval request: the exact action, requester and expiry.
     * @description Read one approval request from Chat, the Agent CLI, a subagent or a runbook.
     */
    get: operations['approvals.requests.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/approvals/requests/{request_id}/decision': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Answer an approval request: approve or deny it as yourself.
     * @description Approves or denies one pending approval request with your rights. Sign in as yourself, for example with `cloudthinker login`; service account and MCP tokens are refused. You cannot answer a request you started, and a deny needs a reason. Only pending requests can be answered. After a Chat request is answered the conversation resumes, so its status can still read `pending` for a moment.
     */
    post: operations['approvals.requests.decide'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/workspace/connections': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List installed Connections with their status.
     * @description Built-in and MCP Connections. `product=optimize` keeps cost-capable ones.
     */
    get: operations['workspace.connections.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/workspace/connections/gcp/keyless-setup-info': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get GCP keyless setup parameters for this workspace.
     * @description Returns the non-secret Workload Identity Federation parameters needed to connect GCP without a service account key.
     */
    get: operations['workspace.connections.gcp_keyless_setup_info'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/workspace/connections/{connection_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one Connection: status, status message, tools, latest test.
     * @description Never returns credentials.
     */
    get: operations['workspace.connections.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/workspace/connections/{connection_id}/tests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Start a new test of a Connection.
     * @description Returns at once with `phase: queued`. Poll `workspace.connections.get` and read `test`.
     */
    post: operations['workspace.connections.test'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/workspace/agents': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List agents in this workspace.
     * @description Returns built-in and custom agents with their alias, active state, and availability. Pass an agent's alias to `chat.runs.create`.
     */
    get: operations['workspace.agents.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/optimize/overview': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get month spend, forecast, top services and open Optimize Issues for a cloud Connection.
     * @description Spend amounts are decimal strings in `currency`; Issue amounts (`savings`, `issues`) are US dollars.
     */
    get: operations['optimize.overview.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/optimize/issues': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List Optimize Issues: savings, cost changes, limits and setup gaps.
     * @description Largest impact first. Open and in-progress Issues unless `state` says otherwise.
     */
    get: operations['optimize.issues.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/optimize/issues/{issue_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one Optimize Issue with its write-up.
     * @description Accepts the Issue id or the id of the finding or anomaly it replaced. Includes the full write-up in `body`.
     */
    get: operations['optimize.issues.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/apps': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List pentest apps with severity counts and coverage.
     * @description Newest first.
     */
    get: operations['cyber.apps.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/apps/{app_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one pentest app.
     * @description Targets, scope, coverage and open finding counts.
     */
    get: operations['cyber.apps.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/findings': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List pentest findings.
     * @description Newest first. Filter by app, severity, status or OWASP category.
     */
    get: operations['cyber.findings.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/findings/{finding_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one pentest finding with evidence.
     * @description Takes the UUID `id`, not the display id.
     */
    get: operations['cyber.findings.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/branches': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List audited branches and their security posture.
     * @description Most recently audited first.
     */
    get: operations['cyber.branches.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one audited branch: latest audit and finding counts.
     * @description Use `latest_audit.id` with `cyber.audits.get`.
     */
    get: operations['cyber.branches.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/branches/{branch_id}/findings': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List code audit findings on a branch.
     * @description Most recent first. Filter by status, severity or source. Needs `cyber:findings:read`. Until the next release `cyber:branches:read` still works; those responses carry `Deprecation: true` and `X-CloudThinker-Required-Scope: cyber:findings:read`.
     */
    get: operations['cyber.branches.findings'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/audits': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Start a static code audit from CI.
     * @description For GitHub Actions and GitLab CI jobs. Call it with the workload token the job got from `POST /oauth/token`; other tokens get 403 `public_code_audit_workload_required`. `repository` and exactly one of `tag`, `branch`, or `pull_request` must match the repository and ref the job runs for, as its signed OIDC token states; GitLab tags must be protected. The server resolves the ref to one commit and audits only that commit's source: scanners and agents read files, never run repository code, never prove exploits and never reach the network. Returns at once with the audit id; poll `cyber.audits.get` until `status` is `complete`, `partial` or `failed`. A retry with the same `Idempotency-Key` returns the same audit and queues nothing new. Audits cost credits.
     */
    post: operations['cyber.audits.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/cyber/audits/{audit_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one code audit run: status, outcome, top priorities.
     * @description Status per lane (SAST, security review, exploit verification) and outcome counts.
     */
    get: operations['cyber.audits.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/policy/approval-mode': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get the approval mode: how agent actions get approved, per run type.
     * @description Returns an `ETag`; send it as `If-Match` to `policy.settings.update`.
     */
    get: operations['policy.approval_mode.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Update the approval mode for one or more run types.
     * @description Send `If-Match` with the ETag from `policy.settings.get`. Run types you omit keep their mode.
     */
    patch: operations['policy.approval_mode.update'];
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/policy/rules': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List Rules: what agents may do, must ask for, or may not do.
     * @description Agents propose new Rules; accept or dismiss them with `policy.rules.update`. There is no create.
     */
    get: operations['policy.rules.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/policy/rules/{rule_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one Rule.
     * @description Returns an `ETag`; send it as `If-Match` to `policy.rules.update`.
     */
    get: operations['policy.rules.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Accept, dismiss, turn off, restore or edit a Rule.
     * @description Send `status` to change state, or Rule fields to edit. Editing an active Rule returns a new Rule whose `replaces` names the old one. Send `If-Match` with the ETag from `policy.rules.get`.
     */
    patch: operations['policy.rules.update'];
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/guardrails/patterns': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List custom patterns Guardrails masks.
     * @description Built-in patterns are not listed.
     */
    get: operations['guardrails.patterns.list'];
    put?: never;
    /**
     * Add a custom pattern: mask matching values before agents see them.
     * @description Returns an `ETag` for later updates.
     */
    post: operations['guardrails.patterns.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/guardrails/patterns/{pattern_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get one custom pattern.
     * @description Returns an `ETag`; send it as `If-Match` to update or delete.
     */
    get: operations['guardrails.patterns.get'];
    put?: never;
    post?: never;
    /**
     * Delete a custom pattern: stop masking its matches.
     * @description Send `If-Match` with the ETag from `guardrails.patterns.get`. Returns the removed pattern.
     */
    delete: operations['guardrails.patterns.delete'];
    options?: never;
    head?: never;
    /**
     * Update a custom pattern: rename, change, or turn it off.
     * @description Send `If-Match` with the ETag from `guardrails.patterns.get`.
     */
    patch: operations['guardrails.patterns.update'];
    trace?: never;
  };
  '/v1/token': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read the calling token: user, role, permissions, allowed workspaces, expiry.
     * @description The only operation without a workspace in its path. Needs no permission. Returns only the caller's own token facts.
     */
    get: operations['token.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events/endpoints': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List event endpoints: every subscription in the workspace.
     * @description Newest first. Secrets are never returned.
     */
    get: operations['events.endpoints.list'];
    put?: never;
    /**
     * Create an event endpoint: subscribe an HTTPS address to signed events.
     * @description Returns the signing secret once. Each delivery is a POST with `CloudThinker-Event-Id`, `CloudThinker-Event-Type` and `CloudThinker-Signature: t=<unix>,v1=<hex>`, where `v1` is HMAC-SHA256 of `<t>.<body>` keyed by the secret.
     */
    post: operations['events.endpoints.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get an event endpoint: its address, events and state.
     * @description Secrets are never returned.
     */
    get: operations['events.endpoints.get'];
    put?: never;
    post?: never;
    /**
     * Delete an event endpoint: stop deliveries and remove their history.
     * @description Pending deliveries are dropped.
     */
    delete: operations['events.endpoints.delete'];
    options?: never;
    head?: never;
    /**
     * Update an event endpoint: change its address, events, description or state.
     * @description Send only the fields to change. Set `enabled` to false to pause deliveries.
     */
    patch: operations['events.endpoints.update'];
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List deliveries: recent events sent to an endpoint and their outcome.
     * @description Newest first. A delivery that does not get a 2xx answer is retried with backoff for about a day, eight attempts in all.
     */
    get: operations['events.endpoints.deliveries'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/tests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Send a test event: deliver a signed `ping` to the endpoint.
     * @description The test event has no `data`. Follow its outcome in `events.deliveries.list`.
     */
    post: operations['events.endpoints.test'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/org/audit/events': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List audit events: who did what across the organization.
     * @description Newest first. Needs a Business or Enterprise plan. Reports on the organization that owns the workspace; needs an organization-wide token and an owner or admin role.
     */
    get: operations['org.audit.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/org/usage': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get credit usage: credits per day, workspace and feature.
     * @description Covers at most 92 days. Days are UTC. Reports on the organization that owns the workspace; needs an organization-wide token and an owner or admin role.
     */
    get: operations['org.usage.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Start an investigation: run root cause analysis on an incident.
     * @description Returns at once with the run. Poll `resolve.investigations.get` until `status` is `completed`, `failed` or `cancelled`, then read `resolve.incidents.investigation`. Answers 409 while a run is already active and 422 for an incident grouped under a parent.
     */
    post: operations['resolve.incidents.investigate'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations/{run_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get an investigation run: its status and timing.
     * @description Use it to follow a run started with `resolve.investigations.create`.
     */
    get: operations['resolve.incidents.get_investigation'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/incidents/{incident_id}/investigations/{run_id}/cancel': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Cancel an investigation run that is still active.
     * @description Answers 409 when the run has already ended.
     */
    post: operations['resolve.incidents.cancel_investigation'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/fixes': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List fixes: remediations from incidents and infrastructure changes.
     * @description Newest activity first. Filter by `status` and `source`.
     */
    get: operations['resolve.fixes.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get a fix.
     * @description Use an `id` from `fixes.fixes.list`.
     */
    get: operations['resolve.fixes.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}/done': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Mark a fix as applied: record that the remediation was carried out.
     * @description Only for `incident_remediation` fixes; others answer 422. Answers 409 when the fix is already done or dismissed.
     */
    post: operations['resolve.fixes.done'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/resolve/fixes/{fix_id}/dismiss': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Dismiss a fix: record that the remediation will not be carried out.
     * @description Only for `incident_remediation` fixes; others answer 422. Answers 409 when the fix is already done or dismissed.
     */
    post: operations['resolve.fixes.dismiss'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/secret-rotations': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Rotate the signing secret: issue a new one and keep the old one valid for 24 hours.
     * @description Returns the new secret once. For 24 hours each event carries two `v1=` signatures in `CloudThinker-Signature`, one per secret, so receivers can switch without dropping events. Rotate again only after the receiver uses the new secret.
     */
    post: operations['events.endpoints.rotate_secret'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events/endpoints/{endpoint_id}/deliveries/{delivery_id}/retries': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Send a delivery again: queue a delivered or failed delivery for a fresh round of attempts.
     * @description Use it after fixing the receiver. The delivery keeps its `event_id`, so a receiver that deduplicates on it stays safe. A pending delivery answers `409` `event_delivery_pending`.
     */
    post: operations['events.endpoints.retry_delivery'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/events': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List retained workspace events
     * @description One event per id, newest recorded delivery first. Reads retained delivery payloads only: no event is stored without a subscribed endpoint. Endpoint deletion cascades its deliveries; events disappear when their last delivery is removed. No age-based retention limit is applied. Cursors are signed and bound to workspace, operation, limit and filters.
     */
    get: operations['events.events.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/connections/targets': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List Connections eligible for direct execution and their read/write capabilities.
     * @description Returns workspace Connections available for direct Connection execution along with read/write switch and read-only status.
     */
    get: operations['connections.targets.list'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/connections/reads': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Run a direct read-only script against explicit workspace Connections.
     * @description Executes a read-only command directly in the sandbox against explicit target Connection prefixes without starting an agent run.
     */
    post: operations['connections.reads.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get a direct Connection execution and poll background output.
     * @description Workspace- and requester-scoped lookup. For background runs, polls task output and preserves provenance and output references.
     */
    get: operations['connections.executions.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/connections/executions/{execution_id}/cancel': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Cancel a running background direct Connection execution.
     * @description Cancels a running background execution owned by the caller in the workspace.
     */
    post: operations['connections.executions.cancel'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/connections/writes': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Request a direct write script against explicit workspace Connections.
     * @description Evaluates workspace policy for a direct write script (governed by PUBLIC_API_CONNECTION_WRITE_ENABLED). When approval is required, returns awaiting_approval with approval_request_id.
     */
    post: operations['connections.writes.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/connections/writes/{execution_id}/resume': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Resume an approved direct Connection write once as its requester.
     * @description Requester-only resume after human approval. Rechecks live permissions, Connection switches, expiry, and frozen payload digest before single dispatch.
     */
    post: operations['connections.writes.resume'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/library/items': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List or search Library items: folders, pages, files and Artifacts.
     * @description Send `search` to look through names and text, or `folder_id` to open one folder. With neither, lists the top-level folders.
     */
    get: operations['library.items.list'];
    put?: never;
    /**
     * Create a Library folder, page or file.
     * @description A page or file needs a `folder_id`. When its name is taken in that folder, the new one gets a number at the end, so search first and update an existing item instead of saving a copy. A folder that already exists is returned as it is. Returns an `ETag` for later updates.
     */
    post: operations['library.items.create'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/v1/workspaces/{workspace_id}/library/items/{item_id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Read a Library item and its current text.
     * @description Returns an `ETag` when the text can be replaced.
     */
    get: operations['library.items.get'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Replace the text of a page or file. History is kept.
     * @description Send `If-Match` with the ETag from `library.items.get`. A folder, Artifact or binary file is refused.
     */
    patch: operations['library.items.update'];
    trace?: never;
  };
}
export interface webhooks {
  'incident.opened': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive incident.opened
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['IncidentOpenedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'investigation.completed': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive investigation.completed
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['InvestigationCompletedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'fix.proposed': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive fix.proposed
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['FixProposedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'incident.status_changed': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive incident.status_changed
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['IncidentStatusChangedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'incident.resolved': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive incident.resolved
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['IncidentResolvedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'approval.requested': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive approval.requested
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['ApprovalRequestedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'run.finished': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive run.finished
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['RunFinishedEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  'release.ready': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Receive release.ready
     * @description CloudThinker posts this signed event to subscribed endpoints. Verify CloudThinker-Signature against the raw request body; deduplicate by the event id. Return a 2xx status to acknowledge it.
     */
    post: {
      parameters: {
        query?: never;
        header?: never;
        path?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          'application/json': components['schemas']['ReleaseReadyEvent'];
        };
      };
      responses: {
        /** @description Event acknowledged. */
        '2XX': {
          headers: {
            [name: string]: unknown;
          };
          content?: never;
        };
      };
    };
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
}
export interface components {
  schemas: {
    /** AffectedService */
    AffectedService: {
      name: string;
      external_id?: string | null;
    };
    /**
     * ApiErrorAction
     * @enum {string}
     */
    ApiErrorAction:
      | 'fix_input'
      | 'open_settings'
      | 'contact_admin'
      | 'upgrade'
      | 'buy_credits'
      | 'reconnect'
      | 'retry'
      | 'reload'
      | 'sign_in'
      | 'sso_login'
      | 'copy_error_id'
      | (string & {});
    /**
     * ApiErrorCategory
     * @enum {string}
     */
    ApiErrorCategory:
      | 'invalid_input'
      | 'unauthenticated'
      | 'forbidden'
      | 'policy_blocked'
      | 'plan_limit'
      | 'not_found'
      | 'conflict'
      | 'reconnect_required'
      | 'rate_limited'
      | 'dependency_unavailable'
      | 'dependency_timeout'
      | 'internal'
      | (string & {});
    /**
     * ApiErrorCode
     * @enum {string}
     */
    ApiErrorCode:
      | 'validation_error'
      | 'unauthenticated'
      | 'forbidden'
      | 'not_found'
      | 'conflict'
      | 'rate_limited'
      | 'dependency_unavailable'
      | 'dependency_timeout'
      | 'internal_error'
      | (string & {});
    /** ApiErrorDetail */
    ApiErrorDetail: {
      code: components['schemas']['ApiErrorCode'] | string;
      category: components['schemas']['ApiErrorCategory'];
      message: string;
      action?: components['schemas']['ApiErrorAction'] | null;
      action_target?: string | null;
      retryable?: boolean;
      field_errors?: components['schemas']['ApiFieldError'][] | null;
      owner?: components['schemas']['FailureOwner'] | null;
      recovery?: components['schemas']['FailureRecovery'] | null;
      outcome?: components['schemas']['FailureOutcome'] | null;
    };
    /**
     * ApiErrorResponse
     * @description Every non-2xx response. Read `error.code` and `error.action`; quote `request_id` to support.
     */
    ApiErrorResponse: {
      error: components['schemas']['ApiErrorDetail'];
      request_id: string;
    };
    /** ApiFieldError */
    ApiFieldError: {
      path: (string | number)[];
      code: string;
      message: string;
    };
    /**
     * ApprovalAction
     * @description The exact action that runs on approval.
     */
    ApprovalAction: {
      /** @description Agent tool, for chat and Agent CLI requests. */
      tool: string | null;
      /** @description One line: what runs if approved. */
      summary: string;
    };
    /**
     * ApprovalDecision
     * @enum {string}
     */
    ApprovalDecision: 'approve' | 'deny' | (string & {});
    /** ApprovalDecisionCreate */
    ApprovalDecisionCreate: {
      decision: components['schemas']['ApprovalDecision'];
      /** @description Why. Required to deny. */
      reason?: string | null;
    };
    /**
     * ApprovalRequest
     * @description One approval request.
     */
    ApprovalRequest: {
      /** Format: uuid */
      id: string;
      kind: components['schemas']['ApprovalRequestKind'];
      status: components['schemas']['ApprovalRequestStatus'];
      title: string;
      action: components['schemas']['ApprovalAction'];
      /** Format: uuid */
      conversation_id: string | null;
      /** Format: uuid */
      incident_id: string | null;
      /** Format: uuid */
      requested_by_user_id: string;
      /** @description Display name. */
      requester: string | null;
      /** @description Why the gate asked, for example the matching Rule. */
      reason: string | null;
      two_person: boolean;
      /** @description Display name. */
      decider: string | null;
      /** Format: date-time */
      decided_at: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      expires_at: string;
      /** @description Where a person answers it. */
      url: string;
    };
    /**
     * ApprovalRequestKind
     * @description What asks for approval.
     * @enum {string}
     */
    ApprovalRequestKind:
      | 'agent_cli_write'
      | 'connection_exec_write'
      | 'chat_tool_call'
      | 'subagent'
      | 'runbook_execution'
      | (string & {});
    /**
     * ApprovalRequestPage
     * @description Pending approval requests I can answer, oldest first.
     */
    ApprovalRequestPage: {
      items: components['schemas']['ApprovalRequest'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ApprovalRequestStatus
     * @enum {string}
     */
    ApprovalRequestStatus:
      | 'pending'
      | 'approved'
      | 'denied'
      | 'expired'
      | 'stale'
      | 'executed'
      | 'failed'
      | (string & {});
    /** CausalGraph */
    CausalGraph: {
      nodes: components['schemas']['CausalGraphNode'][];
      edges: components['schemas']['CausalGraphEdge'][];
    };
    /** CausalGraphEdge */
    CausalGraphEdge: {
      source_node_id: string;
      target_node_id: string;
      /** @enum {string} */
      relation:
        | 'triggered'
        | 'exposed'
        | 'caused'
        | 'resulted_in'
        | 'recovered_by'
        | (string & {});
    };
    /** CausalGraphNode */
    CausalGraphNode: {
      node_id: string;
      /** @enum {string} */
      kind:
        | 'trigger'
        | 'contributing_factor'
        | 'root_cause'
        | 'impact'
        | 'recovery'
        | (string & {});
      label: string;
    };
    /**
     * ChatRun
     * @description One agent run started through the API.
     */
    ChatRun: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      conversation_id: string | null;
      status: components['schemas']['ChatRunStatus'];
      /** @description Final answer. Set only when `status` is `succeeded`. */
      answer: string | null;
      /** @description Status message, for example why the run failed. */
      message: string | null;
      failure_kind: string | null;
      /** @description The conversation in the browser. Open it when `status` is `required_approval`. */
      url: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      started_at: string | null;
      /** Format: date-time */
      ended_at: string | null;
      /** @description `steer` when the prompt joined this run while it was already working; null otherwise. */
      delivered?: 'steer' | null;
    };
    /** ChatRunCreate */
    ChatRunCreate: {
      /** @description What to ask CloudThinker. */
      prompt: string;
      /**
       * Format: uuid
       * @description Continue this conversation. Omit to start a new one.
       */
      conversation_id?: string | null;
      /** @description What to do when a reply is already running in `conversation_id`. `steer` adds the prompt to that run and returns it. Omitting the field does the same. `fail` returns `conversation_busy`. If the run ends before it reads the prompt, a new run starts and is returned. A running reply that you did not start with the same token role always returns `conversation_busy`. */
      when_busy?: ('steer' | 'fail') | null;
      /** @description Run a custom agent of this workspace, by its id or alias. Omit to use the default agent. */
      agent?: string | null;
    };
    /**
     * ChatRunPage
     * @description My recent API runs, newest first.
     */
    ChatRunPage: {
      items: components['schemas']['ChatRunSummary'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ChatRunStatus
     * @enum {string}
     */
    ChatRunStatus:
      | 'pending'
      | 'running'
      | 'succeeded'
      | 'failed'
      | 'required_approval'
      | 'cancelled'
      | (string & {});
    /** ChatRunSummary */
    ChatRunSummary: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      conversation_id: string | null;
      status: components['schemas']['ChatRunStatus'];
      prompt_preview: string | null;
      url: string | null;
      /** Format: date-time */
      created_at: string;
    };
    /**
     * ChatTranscript
     * @description A past conversation: messages, tool calls and totals, oldest first.
     */
    ChatTranscript: {
      /** Format: uuid */
      conversation_id: string;
      /** Format: date-time */
      captured_at: string;
      messages: components['schemas']['TranscriptMessage'][];
      summary: components['schemas']['TranscriptSummary'];
      /** @description True when messages, tools or text were cut to fit the response. */
      truncated: boolean;
      /** @description True when older messages exist. */
      older: boolean;
    };
    /**
     * CloudProvider
     * @enum {string}
     */
    CloudProvider: 'AWS' | 'GCP' | 'AZURE' | (string & {});
    /**
     * CodeAudit
     * @description One code audit run: status per lane, outcome counts and top priorities.
     */
    CodeAudit: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      branch_id: string | null;
      /** Format: uuid */
      conversation_id: string | null;
      source: components['schemas']['CodeAuditSource'];
      head_sha: string;
      base_sha: string | null;
      status: components['schemas']['CodeAuditStatus'];
      /** @description Static analysis status. */
      sast: components['schemas']['CodeAuditLaneStatus'];
      /** @description Security review status. */
      review: components['schemas']['CodeAuditLaneStatus'];
      /** @description Exploit verification status. */
      verification: components['schemas']['CodeAuditJevStatus'];
      candidate_count: number;
      outcome: components['schemas']['CodeAuditOutcome'] | null;
      priorities: components['schemas']['CodeAuditPriority'][];
      failure_message: string | null;
      /** Format: date-time */
      published_at: string | null;
      /** Format: date-time */
      started_at: string;
      /** Format: date-time */
      finished_at: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * CodeAuditBranch
     * @description One audited branch and its security posture.
     */
    CodeAuditBranch: {
      /** Format: uuid */
      id: string;
      provider: string;
      /** @description Repository path. */
      repository: string;
      branch: string;
      ref_kind: components['schemas']['CodeAuditSourceRefKind'];
      release: boolean;
      state: components['schemas']['CodeAuditBranchState'] | null;
      posture: components['schemas']['CodeAuditBranchPosture'];
      /** Format: uuid */
      latest_audit_id: string | null;
      /** Format: date-time */
      latest_audit_at: string | null;
      /** Format: date-time */
      last_full_scan_at: string | null;
      severity_counts: components['schemas']['SeverityCounts'];
      confirmed_count: number;
      needs_verification_count: number;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * CodeAuditBranchDetail
     * @description One branch: latest audit, active audit and finding counts.
     */
    CodeAuditBranchDetail: {
      /** Format: uuid */
      id: string;
      provider: string;
      /** @description Repository path. */
      repository: string;
      branch: string;
      ref_kind: components['schemas']['CodeAuditSourceRefKind'];
      release: boolean;
      state: components['schemas']['CodeAuditBranchState'] | null;
      posture: components['schemas']['CodeAuditBranchPosture'];
      /** Format: uuid */
      latest_audit_id: string | null;
      /** Format: date-time */
      latest_audit_at: string | null;
      /** Format: date-time */
      last_full_scan_at: string | null;
      severity_counts: components['schemas']['SeverityCounts'];
      confirmed_count: number;
      needs_verification_count: number;
      /** Format: date-time */
      updated_at: string;
      baseline_sha: string | null;
      open_count: number;
      on_push: boolean;
      active_audit: components['schemas']['CodeAuditSummary'] | null;
      latest_audit: components['schemas']['CodeAuditSummary'] | null;
      status_counts: components['schemas']['CodeAuditStatusCounts'];
    };
    /**
     * CodeAuditBranchPage
     * @description Audited branches, most recent first.
     */
    CodeAuditBranchPage: {
      items: components['schemas']['CodeAuditBranch'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * CodeAuditBranchPosture
     * @enum {string}
     */
    CodeAuditBranchPosture:
      | 'confirmed'
      | 'incomplete'
      | 'needs_verification'
      | 'never_scanned'
      | 'stale'
      | 'no_findings'
      | (string & {});
    /**
     * CodeAuditBranchState
     * @enum {string}
     */
    CodeAuditBranchState:
      | 'running'
      | 'complete'
      | 'failed'
      | 'partial'
      | 'verification_pending'
      | (string & {});
    /**
     * CodeAuditDetectionState
     * @enum {string}
     */
    CodeAuditDetectionState: 'detected' | 'not_detected' | (string & {});
    /**
     * CodeAuditDismissReason
     * @enum {string}
     */
    CodeAuditDismissReason:
      | 'false_positive'
      | 'acceptable_risk'
      | 'out_of_scope'
      | (string & {});
    /**
     * CodeAuditFinding
     * @description One tracked code audit finding on a branch.
     */
    CodeAuditFinding: {
      /** Format: uuid */
      id: string;
      title: string;
      description: string;
      severity: components['schemas']['Severity'];
      category: string;
      file_path: string;
      start_line: number;
      end_line: number;
      status: components['schemas']['CodeAuditFindingStatus'];
      detection: components['schemas']['CodeAuditDetectionState'];
      triage: components['schemas']['CyberTriageState'];
      dismiss_reason: components['schemas']['CodeAuditDismissReason'] | null;
      dismiss_note: string | null;
      assessed_sha: string;
      /** Format: date-time */
      first_seen_at: string;
      /** Format: date-time */
      last_seen_at: string;
      /** Format: uuid */
      first_audit_id: string;
      /** Format: uuid */
      last_audit_id: string;
      sources: components['schemas']['CodeAuditFindingSourceRef'][];
    };
    /**
     * CodeAuditFindingPage
     * @description Findings on the branch, most recent first.
     */
    CodeAuditFindingPage: {
      items: components['schemas']['CodeAuditFinding'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * CodeAuditFindingSource
     * @enum {string}
     */
    CodeAuditFindingSource: 'sast' | 'security_review' | (string & {});
    /** CodeAuditFindingSourceRef */
    CodeAuditFindingSourceRef: {
      source: components['schemas']['CodeAuditFindingSource'];
      engine_id: string | null;
      rule_id: string | null;
    };
    /**
     * CodeAuditFindingStatus
     * @enum {string}
     */
    CodeAuditFindingStatus:
      | 'needs_verification'
      | 'confirmed'
      | 'false_positive'
      | 'fixed_undetected'
      | 'fixed'
      | 'dismissed'
      | (string & {});
    /**
     * CodeAuditJevStatus
     * @enum {string}
     */
    CodeAuditJevStatus:
      | 'disabled'
      | 'pending'
      | 'running'
      | 'succeeded'
      | 'failed'
      | (string & {});
    /**
     * CodeAuditLaneStatus
     * @enum {string}
     */
    CodeAuditLaneStatus:
      | 'pending'
      | 'running'
      | 'succeeded'
      | 'failed'
      | 'partial'
      | (string & {});
    /** CodeAuditOutcome */
    CodeAuditOutcome: {
      confirmed: number;
      needs_verification: number;
      false_positive: number;
      fixed: number;
      fixed_undetected: number;
      dismissed: number;
      /** @description Confirmed findings by severity. */
      confirmed_severity: components['schemas']['SeverityCounts'];
    };
    /** CodeAuditPriority */
    CodeAuditPriority: {
      /** Format: uuid */
      finding_id: string;
      title: string;
      severity: components['schemas']['Severity'];
      recommended_change: string | null;
    };
    /** CodeAuditSource */
    CodeAuditSource: {
      provider: string;
      /** @description Repository path. */
      repository: string;
      branch: string;
      ref_kind: components['schemas']['CodeAuditSourceRefKind'];
      head_sha: string;
    };
    /**
     * CodeAuditSourceRefKind
     * @enum {string}
     */
    CodeAuditSourceRefKind: 'branch' | 'tag' | 'pull_request' | (string & {});
    /**
     * CodeAuditStatus
     * @enum {string}
     */
    CodeAuditStatus:
      | 'static_running'
      | 'static_complete'
      | 'verification_running'
      | 'complete'
      | 'failed'
      | 'partial'
      | 'verification_pending'
      | (string & {});
    /** CodeAuditStatusCounts */
    CodeAuditStatusCounts: {
      confirmed: number;
      needs_verification: number;
      false_positive: number;
      fixed: number;
      fixed_undetected: number;
      dismissed: number;
      total: number;
    };
    /** CodeAuditSummary */
    CodeAuditSummary: {
      /** Format: uuid */
      id: string;
      status: components['schemas']['CodeAuditStatus'];
      head_sha: string;
      base_sha: string | null;
      candidate_count: number;
      confirmed_count: number | null;
      failure_message: string | null;
      /** Format: date-time */
      started_at: string;
      /** Format: date-time */
      finished_at: string | null;
      /** Format: date-time */
      published_at: string | null;
    };
    /**
     * Connection
     * @description One installed Connection.
     */
    Connection: {
      /** Format: uuid */
      id: string;
      kind: components['schemas']['ConnectionKind'];
      name: string;
      prefix: string;
      alias: string | null;
      description: string | null;
      category: components['schemas']['ConnectionCategory'] | null;
      environment: components['schemas']['ConnectionEnvironment'] | null;
      status: components['schemas']['ConnectionStatus'];
      status_message: string;
      /** @description True when Optimize can read cost data through it. */
      cost_capable: boolean;
      tools: components['schemas']['ConnectionTool'][];
      /** @description Saved URL, host, region and tenant values. Never credentials. */
      locations: components['schemas']['ConnectionLocation'][];
      /** Format: date-time */
      updated_at: string | null;
    };
    /**
     * ConnectionCategory
     * @enum {string}
     */
    ConnectionCategory:
      | 'cloud_platform'
      | 'infrastructure_automation'
      | 'container_platform'
      | 'app_platform'
      | 'database'
      | 'ai_engineering'
      | 'monitoring'
      | 'log_analytics'
      | 'incident_management'
      | 'software_delivery'
      | 'security_identity'
      | 'compliance'
      | 'soc'
      | 'work_management'
      | 'product_insight'
      | 'data_streaming'
      | (string & {});
    /**
     * ConnectionDetail
     * @description One installed Connection with its latest test.
     */
    ConnectionDetail: {
      /** Format: uuid */
      id: string;
      kind: components['schemas']['ConnectionKind'];
      name: string;
      prefix: string;
      alias: string | null;
      description: string | null;
      category: components['schemas']['ConnectionCategory'] | null;
      environment: components['schemas']['ConnectionEnvironment'] | null;
      status: components['schemas']['ConnectionStatus'];
      status_message: string;
      /** @description True when Optimize can read cost data through it. */
      cost_capable: boolean;
      tools: components['schemas']['ConnectionTool'][];
      /** @description Saved URL, host, region and tenant values. Never credentials. */
      locations: components['schemas']['ConnectionLocation'][];
      /** Format: date-time */
      updated_at: string | null;
      /** @description Latest test. Null when never tested. */
      test: components['schemas']['ConnectionTest'] | null;
      /** @description True when it runs on CloudThinker's shared demo environment. */
      demo: boolean;
    };
    /**
     * ConnectionEnvironment
     * @enum {string}
     */
    ConnectionEnvironment:
      | 'production'
      | 'staging'
      | 'development'
      | (string & {});
    /**
     * ConnectionFailureKind
     * @enum {string}
     */
    ConnectionFailureKind:
      | 'auth_failed'
      | 'host_key_mismatch'
      | 'unreachable'
      | 'remote_exit_code'
      | (string & {});
    /**
     * ConnectionKind
     * @enum {string}
     */
    ConnectionKind: 'builtin' | 'mcp' | (string & {});
    /** ConnectionLocation */
    ConnectionLocation: {
      key: string;
      value: string;
    };
    /** GcpKeylessSetupInfo */
    GcpKeylessSetupInfo: {
      available: boolean;
      aws_account_id?: string | null;
      pool_id?: string | null;
      provider_id?: string | null;
      service_account_id?: string | null;
      session_arn?: string | null;
      subject?: string | null;
      attribute_mapping?: string | null;
      attribute_condition?: string | null;
    };
    /**
     * ConnectionPage
     * @description Installed Connections, by name.
     */
    ConnectionPage: {
      items: components['schemas']['Connection'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ConnectionStatus
     * @enum {string}
     */
    ConnectionStatus:
      | 'connected'
      | 'testing'
      | 'disconnecting'
      | 'error'
      | (string & {});
    /**
     * ConnectionTest
     * @description Latest connection test.
     */
    ConnectionTest: {
      /** Format: uuid */
      connection_id: string;
      phase: components['schemas']['ConnectionTestPhase'];
      /** Format: date-time */
      started_at: string | null;
      elapsed_ms: number | null;
      last_error: string | null;
      failure_kind: components['schemas']['ConnectionFailureKind'] | null;
    };
    /**
     * ConnectionTestPhase
     * @enum {string}
     */
    ConnectionTestPhase:
      | 'queued'
      | 'starting_sandbox'
      | 'running_script'
      | 'succeeded'
      | 'failed'
      | 'timeout'
      | 'cancelled'
      | (string & {});
    /** ConnectionTool */
    ConnectionTool: {
      name: string;
      enabled: boolean;
      /** @description True when each call needs a person's approval. */
      approval: boolean;
    };
    /** Conversation */
    Conversation: {
      /** Format: uuid */
      id: string;
      title: string | null;
      /** @description For example `chat`, `rca` or `headless`. */
      type: string | null;
      /** Format: date-time */
      created_at: string | null;
      /** Format: date-time */
      updated_at: string | null;
      /** @description Set only when the request has `query`. */
      match: components['schemas']['ConversationMatch'] | null;
    };
    /**
     * ConversationMatch
     * @description Where `query` matched inside the conversation.
     */
    ConversationMatch: {
      record_type: components['schemas']['ConversationMatchRecord'];
      field: components['schemas']['ConversationMatchField'];
      snippet: string;
      snippet_truncated: boolean;
      role: string | null;
      tool: string | null;
      /** Format: date-time */
      at: string | null;
    };
    /**
     * ConversationMatchField
     * @enum {string}
     */
    ConversationMatchField:
      | 'title'
      | 'text'
      | 'name'
      | 'input'
      | 'output'
      | (string & {});
    /**
     * ConversationMatchRecord
     * @enum {string}
     */
    ConversationMatchRecord:
      | 'conversation'
      | 'message'
      | 'tool'
      | 'attachment'
      | (string & {});
    /**
     * ConversationPage
     * @description Conversations, newest first; with `query`, the matching ones.
     */
    ConversationPage: {
      items: components['schemas']['Conversation'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * CostMonth
     * @description This month so far.
     */
    CostMonth: {
      /** @description Spend so far. */
      spend: string;
      /** @description Decimal amount as a string, in `currency`. */
      forecast: string | null;
      /** @description Credits applied. */
      credits: string;
      /** @description Net billed. */
      billed: string;
    };
    /**
     * CostOverview
     * @description Month spend, forecast, top services and open Optimize Issues for one cloud Connection.
     */
    CostOverview: {
      /** Format: uuid */
      connection_id: string;
      provider: components['schemas']['CloudProvider'];
      /** @description ISO 4217 currency of the spend amounts in `month` and `services`. */
      currency: string;
      /** @description True once cost data has arrived. */
      ready: boolean;
      month: components['schemas']['CostMonth'];
      /** @description Monthly amount, in US dollars, that open Saving Issues can cut. */
      savings: string;
      /** @description Open Saving Issues. */
      actionable: number;
      /** Format: date-time */
      updated_at: string | null;
      services: components['schemas']['CostTopServices'];
      /** @description Open Optimize Issues on this Connection, one row per kind. */
      issues: components['schemas']['OptimizeKindTotal'][];
    };
    /** CostServiceRow */
    CostServiceRow: {
      service: string;
      /** @description Decimal amount as a string, in `currency`. */
      spend_last_month: string;
      percent_of_bill: number;
      mom_delta_pct: number | null;
    };
    /** CostTopServices */
    CostTopServices: {
      /** Format: date */
      year_month: string;
      /** @description Decimal amount as a string, in `currency`. */
      total_last_month: string;
      rows: components['schemas']['CostServiceRow'][];
    };
    /**
     * OptimizeImpactUnit
     * @description `usd_month` saved each month (Saving), `usd_extra` spent above normal (Change), `usd_over` above the limit (Limit), `usd_affected` spend the gap touches (Setup). Only `usd_month` adds up to savings.
     * @enum {string}
     */
    OptimizeImpactUnit:
      | 'usd_month'
      | 'usd_extra'
      | 'usd_over'
      | 'usd_affected'
      | (string & {});
    /**
     * OptimizeIssue
     * @description One Optimize Issue.
     */
    OptimizeIssue: {
      /**
       * Format: uuid
       * @description Issue id.
       */
      id: string;
      /** @description Issue reference, such as `ISS-42`. */
      ref: string;
      /** @description Kind of Issue. */
      kind: components['schemas']['OptimizeIssueKind'] | null;
      /** @description Short summary. */
      title: string;
      state: components['schemas']['OptimizeIssueState'];
      /** @description Why the Issue was closed, once closed. */
      close_reason: components['schemas']['OptimizeIssueCloseReason'] | null;
      /** @description How urgent the Issue is. */
      severity: components['schemas']['Severity'] | null;
      /** @description Decimal amount as a string. Size of the impact, in `unit`. */
      amount: string | null;
      /** @description Unit of `amount`. */
      unit: components['schemas']['OptimizeImpactUnit'] | null;
      /** @description `amount` as readable text. */
      impact: string | null;
      /**
       * Format: uuid
       * @description Cloud Connection the Issue is on.
       */
      connection_id: string | null;
      /** @description Cloud resource or scope the Issue is about. */
      subject: string | null;
      /** @description Link to the Issue in CloudThinker. */
      url: string;
      /**
       * Format: date-time
       * @description When the Issue was opened.
       */
      created_at: string;
      /**
       * Format: date-time
       * @description When the Issue last changed.
       */
      updated_at: string;
      /**
       * Format: date-time
       * @description When the Issue was closed.
       */
      closed_at: string | null;
    };
    /**
     * OptimizeIssueCloseReason
     * @enum {string}
     */
    OptimizeIssueCloseReason:
      | 'fixed'
      | 'gone'
      | 'duplicate'
      | 'not_a_problem'
      | 'accepted_risk'
      | 'expected'
      | 'wont_fix'
      | 'source_removed'
      | (string & {});
    /**
     * OptimizeIssueDetail
     * @description One Optimize Issue with its write-up.
     */
    OptimizeIssueDetail: {
      /**
       * Format: uuid
       * @description Issue id.
       */
      id: string;
      /** @description Issue reference, such as `ISS-42`. */
      ref: string;
      /** @description Kind of Issue. */
      kind: components['schemas']['OptimizeIssueKind'] | null;
      /** @description Short summary. */
      title: string;
      state: components['schemas']['OptimizeIssueState'];
      /** @description Why the Issue was closed, once closed. */
      close_reason: components['schemas']['OptimizeIssueCloseReason'] | null;
      /** @description How urgent the Issue is. */
      severity: components['schemas']['Severity'] | null;
      /** @description Decimal amount as a string. Size of the impact, in `unit`. */
      amount: string | null;
      /** @description Unit of `amount`. */
      unit: components['schemas']['OptimizeImpactUnit'] | null;
      /** @description `amount` as readable text. */
      impact: string | null;
      /**
       * Format: uuid
       * @description Cloud Connection the Issue is on.
       */
      connection_id: string | null;
      /** @description Cloud resource or scope the Issue is about. */
      subject: string | null;
      /** @description Link to the Issue in CloudThinker. */
      url: string;
      /**
       * Format: date-time
       * @description When the Issue was opened.
       */
      created_at: string;
      /**
       * Format: date-time
       * @description When the Issue last changed.
       */
      updated_at: string;
      /**
       * Format: date-time
       * @description When the Issue was closed.
       */
      closed_at: string | null;
      /** @description Full write-up with evidence, in Markdown. */
      body: string;
    };
    /**
     * OptimizeIssueKind
     * @description `saving` cuts cost, `change` is spend that moved, `limit` is spend over a set limit, `setup` is a gap in cost setup.
     * @enum {string}
     */
    OptimizeIssueKind: 'saving' | 'change' | 'limit' | 'setup' | (string & {});
    /**
     * OptimizeIssuePage
     * @description Optimize Issues, largest impact first.
     */
    OptimizeIssuePage: {
      items: components['schemas']['OptimizeIssue'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * OptimizeIssueState
     * @enum {string}
     */
    OptimizeIssueState:
      | 'open'
      | 'in_progress'
      | 'resolved'
      | 'dismissed'
      | (string & {});
    /**
     * OptimizeIssueStateFilter
     * @enum {string}
     */
    OptimizeIssueStateFilter: 'open' | 'closed' | 'all' | (string & {});
    /**
     * OptimizeKindTotal
     * @description Open Optimize Issues of one kind.
     */
    OptimizeKindTotal: {
      kind: components['schemas']['OptimizeIssueKind'];
      /** @description Open Issues of this kind. */
      count: number;
      /** @description Decimal amount as a string. Sum of their impact, in `unit`. */
      amount: string;
      unit: components['schemas']['OptimizeImpactUnit'];
      /** @description `amount` as readable text. */
      impact: string;
    };
    /** CyberApiCapture */
    CyberApiCapture: {
      caption: string;
      request: string;
      response: string;
      request_truncated: boolean;
      response_truncated: boolean;
    };
    /**
     * CyberApp
     * @description One pentest app with severity counts and coverage.
     */
    CyberApp: {
      /** Format: uuid */
      id: string;
      name: string;
      target_type: components['schemas']['CyberTargetType'];
      target_ref: string;
      targets: components['schemas']['CyberAppTarget'][];
      scope: components['schemas']['CyberScope'];
      frameworks: components['schemas']['OwaspFramework'][];
      coverage_score: number;
      setup_status: components['schemas']['CyberAppSetupStatus'];
      surface_mapped: boolean;
      run_in_flight: boolean;
      auth_configured: boolean;
      severity_counts: components['schemas']['SeverityCounts'];
      open_findings_count: number;
      /** Format: date-time */
      last_completed_run_at: string | null;
      /** Format: date-time */
      created_at: string;
    };
    /**
     * CyberAppPage
     * @description Pentest apps, newest first.
     */
    CyberAppPage: {
      items: components['schemas']['CyberApp'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * CyberAppSetupStatus
     * @enum {string}
     */
    CyberAppSetupStatus: 'draft' | 'complete' | (string & {});
    /** CyberAppTarget */
    CyberAppTarget: {
      /** Format: uuid */
      id: string;
      target_type: components['schemas']['CyberTargetType'];
      target_ref: string;
      verification_status: components['schemas']['CyberVerificationStatus'];
    };
    /** CyberEvidence */
    CyberEvidence: {
      kind: string;
      caption: string;
      url: string | null;
    };
    /** CyberFixPullRequest */
    CyberFixPullRequest: {
      url: string;
      provider: string;
      repository_name: string;
      branch: string;
      commit_sha: string | null;
    };
    /** CyberScope */
    CyberScope: {
      include: string[];
      exclude: string[];
    };
    /** CyberSurfaceItem */
    CyberSurfaceItem: {
      /** Format: uuid */
      id: string;
      asset_type: string;
      locator: string;
      source: components['schemas']['SurfaceSource'];
      surface_status: components['schemas']['SurfaceStatus'];
    };
    /**
     * CyberTargetType
     * @enum {string}
     */
    CyberTargetType: 'domain' | 'ip' | 'cidr' | 'connection' | (string & {});
    /**
     * CyberTriageState
     * @enum {string}
     */
    CyberTriageState:
      | 'none'
      | 'in_progress'
      | 'awaiting_retest'
      | (string & {});
    /**
     * CyberVerificationStatus
     * @enum {string}
     */
    CyberVerificationStatus:
      | 'not_required'
      | 'unclaimed'
      | 'pending'
      | 'verified'
      | 'failed'
      | (string & {});
    /**
     * DeclarationMode
     * @enum {string}
     */
    DeclarationMode: 'active_response' | 'retrospective' | (string & {});
    /**
     * EvidenceStatus
     * @enum {string}
     */
    EvidenceStatus: 'confirmed' | 'probable' | 'possible' | (string & {});
    /**
     * FindingPublicationStatus
     * @enum {string}
     */
    FindingPublicationStatus:
      | 'pending'
      | 'posted'
      | 'failed'
      | 'unknown'
      | (string & {});
    /**
     * Incident
     * @description One incident. GET returns an `ETag`; send it as `If-Match` on update.
     */
    Incident: {
      /** Format: uuid */
      id: string;
      title: string;
      description: string | null;
      severity: components['schemas']['Severity'];
      status: components['schemas']['IncidentStatus'];
      queue: components['schemas']['IncidentQueueState'] | null;
      investigation_phase: components['schemas']['InvestigationPhase'];
      triage_assessment: components['schemas']['TriageAssessment'];
      triage_reason: string | null;
      response_level: components['schemas']['ResponseLevel'] | null;
      declaration_mode: components['schemas']['DeclarationMode'];
      /** Format: date-time */
      declared_at: string | null;
      source: components['schemas']['IncidentSource'];
      platform_type: string | null;
      /** Format: uuid */
      conversation_id: string | null;
      /** Format: uuid */
      incident_room_id: string | null;
      /** Format: uuid */
      parent_incident_id: string | null;
      child_count: number;
      affected_services: components['schemas']['AffectedService'][];
      correlated_alert_count: number;
      /** Format: date-time */
      first_alert_at: string | null;
      /** Format: date-time */
      last_alert_at: string | null;
      /** Format: date-time */
      occurred_at: string;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
      /** Format: date-time */
      resolved_at: string | null;
      /** Format: date-time */
      closed_at: string | null;
    };
    /** IncidentInvestigation */
    IncidentInvestigation: {
      /** @description Null when no investigation has run yet. A GET never starts one. */
      investigation: components['schemas']['Investigation'] | null;
    };
    /**
     * IncidentPage
     * @description Incidents, newest first.
     */
    IncidentPage: {
      items: components['schemas']['Incident'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * IncidentQueueBucket
     * @enum {string}
     */
    IncidentQueueBucket:
      | 'ai_handling'
      | 'needs_decision'
      | 'not_started'
      | 'resolved'
      | 'dismissed'
      | 'triaged'
      | (string & {});
    /**
     * IncidentQueueReason
     * @enum {string}
     */
    IncidentQueueReason:
      | 'no_action_needed'
      | 'issue'
      | 'inconclusive'
      | 'investigating'
      | 'verdict_ready'
      | 'human_input_required'
      | 'on_hold'
      | 'investigation_failed'
      | 'investigation_cancelled'
      | 'result_ready'
      | 'queued'
      | 'ready_to_investigate'
      | 'missing_run'
      | 'resolved'
      | 'auto_resolved'
      | 'false_alarm'
      | (string & {});
    /** IncidentQueueState */
    IncidentQueueState: {
      bucket: components['schemas']['IncidentQueueBucket'];
      reason: components['schemas']['IncidentQueueReason'];
      /** Format: date-time */
      since_at: string;
    };
    /** IncidentRef */
    IncidentRef: {
      /** Format: uuid */
      id: string;
      title: string;
      status: string;
      severity: string;
    };
    /**
     * IncidentSignal
     * @description One source alert or Pulse signal behind an incident.
     */
    IncidentSignal: {
      /** Format: uuid */
      id: string;
      /** @description `origin` opened the incident; `correlated` joined it later. */
      role: components['schemas']['IncidentSignalRole'];
      source: string;
      type: string;
      title: string | null;
      severity: string | null;
      status: string;
      /** Format: date-time */
      occurred_at: string | null;
      /** Format: date-time */
      received_at: string;
    };
    /**
     * IncidentSignalPage
     * @description Alerts behind the incident, origin first.
     */
    IncidentSignalPage: {
      items: components['schemas']['IncidentSignal'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * IncidentSignalRole
     * @enum {string}
     */
    IncidentSignalRole: 'origin' | 'correlated' | (string & {});
    /**
     * IncidentSource
     * @enum {string}
     */
    IncidentSource: 'webhook' | 'manual' | 'api' | (string & {});
    /**
     * IncidentStatus
     * @enum {string}
     */
    IncidentStatus:
      | 'OPEN'
      | 'ACKNOWLEDGED'
      | 'INVESTIGATING'
      | 'IDENTIFIED'
      | 'ON_HOLD'
      | 'NOT_FOUND'
      | 'FALSE_ALARM'
      | 'RESOLVED'
      | 'AUTO_RESOLVED'
      | (string & {});
    /**
     * IncidentUpdate
     * @description Send `status`, `severity` or both.
     */
    IncidentUpdate: {
      status?: components['schemas']['IncidentStatus'];
      severity?: components['schemas']['Severity'];
    };
    /**
     * Investigation
     * @description Root cause analysis for one incident.
     */
    Investigation: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      incident_id: string;
      summary_md: string | null;
      evidence_status: components['schemas']['EvidenceStatus'] | null;
      analysis_md: string | null;
      causal_graph: components['schemas']['CausalGraph'] | null;
      steps: components['schemas']['InvestigationStep'][];
      remediation_suggestions: components['schemas']['RemediationSuggestion'][];
      affected_services: components['schemas']['AffectedService'][];
      severity_suggestion: components['schemas']['SeveritySuggestion'] | null;
      /** Format: date-time */
      root_cause_identified_at: string | null;
      report_status: components['schemas']['ReportStatus'];
      /** Format: date-time */
      report_generated_at: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * InvestigationPhase
     * @enum {string}
     */
    InvestigationPhase:
      | 'quiet'
      | 'active_response'
      | 'retrospective'
      | (string & {});
    /** InvestigationStep */
    InvestigationStep: {
      source: string;
      checked: string;
      found: string;
      label: components['schemas']['StepLabel'];
      proof: components['schemas']['InvestigationStepProof'][];
    };
    /** InvestigationStepProof */
    InvestigationStepProof: {
      tool_call_id: string;
      tool: string;
      /** Format: date-time */
      ran_at: string;
    };
    /**
     * MRState
     * @enum {string}
     */
    MRState:
      | 'open'
      | 'merged'
      | 'closed'
      | 'locked'
      | 'unknown'
      | (string & {});
    /**
     * OwaspFramework
     * @enum {string}
     */
    OwaspFramework: 'owasp_web' | 'owasp_api' | (string & {});
    /**
     * PentestFinding
     * @description One pentest finding.
     */
    PentestFinding: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      app_id: string;
      /** @description Short label such as `APP-12`. Display only; the API takes `id`. */
      display_id: string | null;
      title: string;
      severity: components['schemas']['Severity'];
      status: components['schemas']['PentestFindingStatus'];
      triage: components['schemas']['CyberTriageState'];
      owasp: string | null;
      /** Format: date-time */
      created_at: string;
    };
    /**
     * PentestFindingDetail
     * @description One pentest finding with evidence.
     */
    PentestFindingDetail: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      app_id: string;
      /** @description Short label such as `APP-12`. Display only; the API takes `id`. */
      display_id: string | null;
      title: string;
      severity: components['schemas']['Severity'];
      status: components['schemas']['PentestFindingStatus'];
      triage: components['schemas']['CyberTriageState'];
      owasp: string | null;
      /** Format: date-time */
      created_at: string;
      type: string;
      description_md: string;
      cwe: string | null;
      cve: string | null;
      agent_confidence_score: number | null;
      manually_resolved: boolean;
      affected_surfaces: components['schemas']['CyberSurfaceItem'][];
      evidence: components['schemas']['CyberEvidence'][];
      api_captures: components['schemas']['CyberApiCapture'][];
      fix_pr: components['schemas']['CyberFixPullRequest'] | null;
      /** Format: uuid */
      first_seen_run: string;
      /** Format: uuid */
      last_confirmed_run: string;
    };
    /**
     * PentestFindingPage
     * @description Pentest findings, newest first.
     */
    PentestFindingPage: {
      items: components['schemas']['PentestFinding'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * PentestFindingStatus
     * @enum {string}
     */
    PentestFindingStatus:
      | 'confirmed'
      | 'fixed'
      | 'dismissed'
      | 'needs_verification'
      | (string & {});
    /**
     * Release
     * @description One release and its risk status.
     */
    Release: {
      /** Format: uuid */
      id: string;
      provider: components['schemas']['ReviewProvider'];
      /** @description Repository path, for example `group/project`. */
      project: string;
      track: string;
      ref_kind: components['schemas']['ReleaseRefKind'];
      head_ref: string;
      base_ref: string | null;
      status: components['schemas']['ReleaseStatus'];
      status_label: string;
      analysis_status: components['schemas']['ReleaseAnalysisStatus'];
      decision: components['schemas']['ReleaseDecision'];
      blocking_count: number;
      open_blocking_count: number;
      top_blocker: string | null;
      watch_count: number;
      quality: number | null;
      merge_requests_total: number | null;
      merge_requests_reviewed: number | null;
      unresolved_high: number | null;
      open_findings: number | null;
      superseded: boolean;
      /** Format: date-time */
      created_at: string;
    };
    /**
     * ReleaseActionState
     * @enum {string}
     */
    ReleaseActionState: 'open' | 'done' | 'dismissed' | (string & {});
    /**
     * ReleaseActionTiming
     * @enum {string}
     */
    ReleaseActionTiming: 'blocking' | 'recommended' | 'monitor' | (string & {});
    /**
     * ReleaseAnalysisStatus
     * @enum {string}
     */
    ReleaseAnalysisStatus:
      | 'pending'
      | 'analyzing'
      | 'ready'
      | 'failed'
      | (string & {});
    /**
     * ReleaseChangelogGroup
     * @enum {string}
     */
    ReleaseChangelogGroup:
      | 'breaking'
      | 'feature'
      | 'fix'
      | 'dependency'
      | 'infrastructure'
      | 'maintenance'
      | (string & {});
    /** ReleaseChangelogItem */
    ReleaseChangelogItem: {
      iid: string;
      title: string;
      url: string;
      /** Format: uuid */
      review_id: string | null;
    };
    /** ReleaseChangelogSection */
    ReleaseChangelogSection: {
      group: components['schemas']['ReleaseChangelogGroup'];
      label: string;
      count: number;
      items: components['schemas']['ReleaseChangelogItem'][];
    };
    /**
     * ReleaseDecision
     * @enum {string}
     */
    ReleaseDecision: 'pending' | 'approved' | 'held' | (string & {});
    /**
     * ReleaseDetail
     * @description One release: blockers, risk factors, next actions, changelog and decision.
     */
    ReleaseDetail: {
      /** Format: uuid */
      id: string;
      provider: components['schemas']['ReviewProvider'];
      /** @description Repository path, for example `group/project`. */
      project: string;
      track: string;
      ref_kind: components['schemas']['ReleaseRefKind'];
      head_ref: string;
      base_ref: string | null;
      status: components['schemas']['ReleaseStatus'];
      analysis_status: components['schemas']['ReleaseAnalysisStatus'];
      decision: components['schemas']['ReleaseDecision'];
      blocking_count: number;
      open_blocking_count: number;
      top_blocker: string | null;
      watch_count: number;
      quality: number | null;
      merge_requests_total: number | null;
      merge_requests_reviewed: number | null;
      unresolved_high: number | null;
      open_findings: number | null;
      superseded: boolean;
      /** Format: date-time */
      created_at: string;
      base_sha: string | null;
      head_sha: string;
      summary: components['schemas']['ReleaseSummaryText'] | null;
      factors: components['schemas']['ReleaseRiskFactor'][];
      next_actions: components['schemas']['ReleaseNextAction'][];
      changelog: components['schemas']['ReleaseChangelogSection'][];
      gate: components['schemas']['ReleaseGateState'] | null;
      gate_detail: string | null;
      limitations: string[];
      failure_reason: string | null;
      /** Format: uuid */
      conversation_id: string | null;
      /** Format: date-time */
      decision_at: string | null;
      decision_note: string | null;
      /** @description True when the range was too large to analyze in full. */
      truncated: boolean;
      /** @description Size of the release range; null until it is measured. */
      scope: components['schemas']['ReleaseScope'] | null;
      /** @description Latest CI pipeline on the released ref. */
      pipeline: components['schemas']['ReleasePipeline'] | null;
      /** @description The newer release analysis that replaced this one. */
      successor_id: string | null;
      /** @description Notable changes; null until the analysis publishes. */
      changes: components['schemas']['ReleaseChange'][] | null;
      /** @description Whether the analysis read the whole range. */
      coverage: components['schemas']['ReleaseAssessmentCoverage'] | null;
    };
    /**
     * ReleaseFactorKey
     * @enum {string}
     */
    ReleaseFactorKey:
      | 'security_and_access'
      | 'payment_and_entitlements'
      | 'data_and_migrations'
      | 'review_assurance'
      | 'rollback_safety'
      | 'blast_radius'
      | 'public_api_contract'
      | 'infrastructure_and_deployment'
      | 'dependency_change'
      | (string & {});
    /**
     * ReleaseFactorLevel
     * @enum {string}
     */
    ReleaseFactorLevel: 'blocking' | 'watch' | (string & {});
    /**
     * ReleaseGateState
     * @enum {string}
     */
    ReleaseGateState:
      | 'pending'
      | 'success'
      | 'failed'
      | 'error'
      | 'unavailable'
      | 'unsupported'
      | (string & {});
    /** ReleaseNextAction */
    ReleaseNextAction: {
      action_key: string;
      tier: components['schemas']['ReleaseActionTiming'];
      label: string;
      action: string;
      reason: string;
      factor_key: components['schemas']['ReleaseFactorKey'] | null;
      state: components['schemas']['ReleaseActionState'];
    };
    /**
     * ReleasePage
     * @description Releases, newest first.
     */
    ReleasePage: {
      items: components['schemas']['Release'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ReleaseRefKind
     * @enum {string}
     */
    ReleaseRefKind: 'tag' | 'branch' | 'commit' | 'environment' | (string & {});
    /** ReleaseRiskFactor */
    ReleaseRiskFactor: {
      key: components['schemas']['ReleaseFactorKey'];
      label: string;
      level: components['schemas']['ReleaseFactorLevel'];
      evidence: string;
      mitigation: string;
      settled: boolean;
      cited_merge_requests: string[];
    };
    /**
     * ReleaseStatus
     * @enum {string}
     */
    ReleaseStatus:
      | 'analyzing'
      | 'failed'
      | 'blocked'
      | 'clear'
      | 'shipped_anyway'
      | 'superseded'
      | (string & {});
    /** ReleaseSummaryText */
    ReleaseSummaryText: {
      headline: string;
      details: string[];
    };
    /**
     * RemediationPriority
     * @enum {string}
     */
    RemediationPriority: 'critical' | 'high' | 'medium' | 'low' | (string & {});
    /** RemediationSuggestion */
    RemediationSuggestion: {
      title: string;
      description: string;
      priority: components['schemas']['RemediationPriority'];
      /** @enum {string|null} */
      causal_relationship:
        | 'mitigation'
        | 'addresses_root_cause'
        | 'follow_up'
        | (string & {});
    };
    /**
     * ReportStatus
     * @enum {string}
     */
    ReportStatus:
      | 'not_started'
      | 'generating'
      | 'completed'
      | 'failed'
      | (string & {});
    /**
     * ResponseLevel
     * @enum {string}
     */
    ResponseLevel: 'page_responders' | 'track_only' | (string & {});
    /**
     * Review
     * @description One reviewed merge request or pull request.
     */
    Review: {
      /** Format: uuid */
      id: string;
      /** @description Merge request or pull request number. */
      number: number;
      title: string;
      url: string | null;
      repository_name: string;
      /** @description Repository path, for example `group/project`. */
      project: string | null;
      provider: components['schemas']['ReviewProvider'];
      state: components['schemas']['MRState'];
      status: components['schemas']['ReviewStatus'];
      verdict: components['schemas']['ReviewVerdict'];
      source_branch: string | null;
      target_branch: string | null;
      /** @description Author username. */
      author: string | null;
      author_name: string | null;
      conflicts: boolean | null;
      pipeline_failed: boolean;
      files_changed: number;
      lines_added: number;
      lines_deleted: number;
      findings_count: number;
      unresolved_findings_count: number;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
      /** Format: date-time */
      merged_at: string | null;
    };
    /**
     * ReviewDepth
     * @enum {string}
     */
    ReviewDepth: 'standard' | 'ultra' | (string & {});
    /**
     * ReviewDetail
     * @description One review: verdict, score, summary and counts. Findings: `review.reviews.findings`.
     */
    ReviewDetail: {
      /** Format: uuid */
      id: string;
      /** @description Merge request or pull request number. */
      number: number;
      title: string;
      url: string | null;
      repository_name: string;
      /** @description Repository path, for example `group/project`. */
      project: string | null;
      provider: components['schemas']['ReviewProvider'];
      state: components['schemas']['MRState'];
      status: components['schemas']['ReviewStatus'];
      verdict: components['schemas']['ReviewVerdict'];
      source_branch: string | null;
      target_branch: string | null;
      /** @description Author username. */
      author: string | null;
      author_name: string | null;
      conflicts: boolean | null;
      files_changed: number;
      lines_added: number;
      lines_deleted: number;
      findings_count: number;
      unresolved_findings_count: number;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
      /** Format: date-time */
      merged_at: string | null;
      description: string | null;
      score: number | null;
      summary: string | null;
      effort: components['schemas']['ReviewEffort'] | null;
      ticket_key: string | null;
      ticket_compliance: components['schemas']['TicketComplianceStatus'] | null;
      ticket_compliance_notes: string | null;
      commit_count: number | null;
      severity_counts: components['schemas']['ReviewSeverityCounts'];
      /** Format: uuid */
      conversation_id: string | null;
      /** Format: date-time */
      closed_at: string | null;
      /** @description When the change was opened on the code host. */
      opened_at: string | null;
    };
    /**
     * ReviewEffort
     * @enum {string}
     */
    ReviewEffort: 'light' | 'moderate' | 'heavy' | (string & {});
    /**
     * ReviewFinding
     * @description One review finding.
     */
    ReviewFinding: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      review_id: string | null;
      index: number;
      /** @description `critical`, `high`, `medium` or `low`. */
      severity: string;
      category: string | null;
      specialist: string | null;
      file_path: string | null;
      line_number: number | null;
      side: string | null;
      title: string;
      description: string;
      suggested_fix: string | null;
      resolved: boolean;
      /** Format: date-time */
      resolved_at: string | null;
      /** @description The agent accepted a rebuttal and retracted this finding. */
      withdrawn: boolean;
      /** @description The developer accepted the finding and kept the code as it is. */
      acknowledged: boolean;
      publication_status:
        | components['schemas']['FindingPublicationStatus']
        | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * ReviewFindingDetail
     * @description One finding with its code context and suggested fix.
     */
    ReviewFindingDetail: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      review_id: string | null;
      index: number;
      /** @description `critical`, `high`, `medium` or `low`. */
      severity: string;
      category: string | null;
      file_path: string | null;
      line_number: number | null;
      side: string | null;
      title: string;
      description: string;
      suggested_fix: string | null;
      resolved: boolean;
      /** Format: date-time */
      resolved_at: string | null;
      /** @description The agent accepted a rebuttal and retracted this finding. */
      withdrawn: boolean;
      /** @description The developer accepted the finding and kept the code as it is. */
      acknowledged: boolean;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
      original_code: string | null;
      original_start_line: number | null;
      original_end_line: number | null;
      context_before: string | null;
      context_after: string | null;
      file_change_type: components['schemas']['SnapshotFileChangeType'] | null;
      /** Format: date-time */
      comment_posted_at: string | null;
      /** @description True when only the headline is listed. Get the finding to read it in full. */
      omitted: boolean;
      /** @description Why the finding was withdrawn or acknowledged; null otherwise. */
      reason: string | null;
    };
    /**
     * ReviewFindingPage
     * @description Findings of one review, most severe first.
     */
    ReviewFindingPage: {
      items: components['schemas']['ReviewFinding'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ReviewIssue
     * @description One Review Issue.
     */
    ReviewIssue: {
      /**
       * Format: uuid
       * @description Issue id.
       */
      id: string;
      /** @description Issue reference, such as `ISS-42`. */
      ref: string;
      /** @description Kind of Issue. */
      kind: components['schemas']['ReviewIssueKind'] | null;
      /** @description Short summary. */
      title: string;
      state: components['schemas']['ReviewIssueState'];
      /** @description Why the Issue was closed, once closed. */
      close_reason: components['schemas']['ReviewIssueCloseReason'] | null;
      /** @description How urgent the Issue is. */
      severity: components['schemas']['Severity'] | null;
      /** @description File and line, or repository, the Issue is about. */
      subject: string | null;
      /** @description Link to the Issue in CloudThinker. */
      url: string;
      /**
       * Format: date-time
       * @description When the Issue was opened.
       */
      created_at: string;
      /**
       * Format: date-time
       * @description When the Issue last changed.
       */
      updated_at: string;
      /**
       * Format: date-time
       * @description When the Issue was closed.
       */
      closed_at: string | null;
    };
    /**
     * ReviewIssueCloseReason
     * @enum {string}
     */
    ReviewIssueCloseReason:
      | 'fixed'
      | 'gone'
      | 'duplicate'
      | 'not_a_problem'
      | 'accepted_risk'
      | 'expected'
      | 'wont_fix'
      | 'source_removed'
      | (string & {});
    /**
     * ReviewIssueDetail
     * @description One Review Issue with its write-up.
     */
    ReviewIssueDetail: {
      /**
       * Format: uuid
       * @description Issue id.
       */
      id: string;
      /** @description Issue reference, such as `ISS-42`. */
      ref: string;
      /** @description Kind of Issue. */
      kind: components['schemas']['ReviewIssueKind'] | null;
      /** @description Short summary. */
      title: string;
      state: components['schemas']['ReviewIssueState'];
      /** @description Why the Issue was closed, once closed. */
      close_reason: components['schemas']['ReviewIssueCloseReason'] | null;
      /** @description How urgent the Issue is. */
      severity: components['schemas']['Severity'] | null;
      /** @description File and line, or repository, the Issue is about. */
      subject: string | null;
      /** @description Link to the Issue in CloudThinker. */
      url: string;
      /**
       * Format: date-time
       * @description When the Issue was opened.
       */
      created_at: string;
      /**
       * Format: date-time
       * @description When the Issue last changed.
       */
      updated_at: string;
      /**
       * Format: date-time
       * @description When the Issue was closed.
       */
      closed_at: string | null;
      /** @description Full write-up, in Markdown. */
      body: string;
    };
    /**
     * ReviewIssueKind
     * @description `change` is a finding on a merge request, `pipeline` a failed pipeline, and `pattern`, `hotspot`, `risk`, `debt` and `test_gap` are problems seen across a repository.
     * @enum {string}
     */
    ReviewIssueKind:
      | 'change'
      | 'pipeline'
      | 'pattern'
      | 'hotspot'
      | 'risk'
      | 'debt'
      | 'test_gap'
      | (string & {});
    /**
     * ReviewIssuePage
     * @description Review Issues, most severe first.
     */
    ReviewIssuePage: {
      items: components['schemas']['ReviewIssue'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ReviewIssueState
     * @enum {string}
     */
    ReviewIssueState:
      | 'open'
      | 'in_progress'
      | 'resolved'
      | 'dismissed'
      | (string & {});
    /**
     * ReviewIssueStateFilter
     * @enum {string}
     */
    ReviewIssueStateFilter: 'open' | 'closed' | 'all' | (string & {});
    /**
     * ReviewPage
     * @description Reviewed merge requests, newest first.
     */
    ReviewPage: {
      items: components['schemas']['Review'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ReviewProvider
     * @enum {string}
     */
    ReviewProvider:
      | 'gitlab'
      | 'github'
      | 'bitbucket'
      | 'azure_devops'
      | 'aws_codecommit'
      | (string & {});
    /**
     * ReviewRun
     * @description The review run was queued. Poll `review.reviews.get` until `status` is `review_complete`.
     */
    ReviewRun: {
      /** Format: uuid */
      review_id: string;
      /** Format: uuid */
      conversation_id: string;
      number: number;
      message: string;
    };
    /**
     * ReviewRunCreate
     * @description Optional. Default depth: `standard`.
     */
    ReviewRunCreate: {
      depth?: components['schemas']['ReviewDepth'];
    };
    /** ReviewSeverityCounts */
    ReviewSeverityCounts: {
      critical: number;
      high: number;
      medium: number;
      low: number;
    };
    /**
     * ReviewStatus
     * @enum {string}
     */
    ReviewStatus:
      | 'queued'
      | 'in_review'
      | 'review_complete'
      | 'filtered'
      | 'failed'
      | 'stopped'
      | (string & {});
    /**
     * ReviewVerdict
     * @enum {string}
     */
    ReviewVerdict:
      | 'in_review'
      | 'approved'
      | 'review_suggested'
      | 'changes_requested'
      | 'failed'
      | 'filtered'
      | 'stopped'
      | (string & {});
    /**
     * Severity
     * @enum {string}
     */
    Severity: 'critical' | 'high' | 'medium' | 'low' | 'info' | (string & {});
    /** SeverityCounts */
    SeverityCounts: {
      critical: number;
      high: number;
      medium: number;
      low: number;
      info: number;
    };
    /** SeveritySuggestion */
    SeveritySuggestion: {
      suggested_severity: components['schemas']['Severity'];
      reason: string;
      status: components['schemas']['SeveritySuggestionStatus'];
    };
    /**
     * SeveritySuggestionStatus
     * @enum {string}
     */
    SeveritySuggestionStatus:
      | 'pending'
      | 'accepted'
      | 'dismissed'
      | (string & {});
    /**
     * Signal
     * @description One production event collected by Pulse.
     */
    Signal: {
      /** Format: uuid */
      id: string;
      /** @description Where the event came from, for example `cloudtrail.<account>` or a webhook name. */
      source: string;
      type: string;
      /** @description For example `deploy`, `alert`, `security`. */
      category: string;
      severity: string | null;
      /** Format: date-time */
      timestamp: string;
      title: string;
      resource: components['schemas']['SignalResource'] | null;
      clusters: components['schemas']['SignalClusterRef'][];
      routed_incident_ids: string[];
      /** @description The incident this signal routed to, if any. */
      incident: components['schemas']['IncidentRef'] | null;
      dedup_count: number;
      suppressed: boolean;
      suppressed_reason: string | null;
      /** Format: date-time */
      created_at: string;
      /** @description CloudThinker's reading of the signal; null until it is classified. */
      analysis: components['schemas']['SignalAnalysis'] | null;
    };
    /** SignalClusterRef */
    SignalClusterRef: {
      /** Format: uuid */
      cluster_id: string;
      technique: string;
      confidence: number;
      signal_count: number;
    };
    /**
     * SignalPage
     * @description Signals in the window, newest first.
     */
    SignalPage: {
      items: components['schemas']['Signal'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * SignalResource
     * @description The resource the signal is about.
     */
    SignalResource: {
      provider: string | null;
      service: string | null;
      id: string | null;
      name?: string | null;
      parent_id?: string | null;
      tags?: {
        [key: string]: string;
      } | null;
    };
    /**
     * SnapshotFileChangeType
     * @enum {string}
     */
    SnapshotFileChangeType: 'added' | 'modified' | (string & {});
    /**
     * StepLabel
     * @enum {string}
     */
    StepLabel: 'found' | 'suspect' | 'ruled_out' | 'no_data' | (string & {});
    /**
     * SurfaceSource
     * @enum {string}
     */
    SurfaceSource: 'documented' | 'shadow' | (string & {});
    /**
     * SurfaceStatus
     * @enum {string}
     */
    SurfaceStatus: 'findings' | 'tested_clean' | 'untested' | (string & {});
    /**
     * TicketComplianceStatus
     * @enum {string}
     */
    TicketComplianceStatus:
      | 'fully'
      | 'partially'
      | 'not_compliant'
      | (string & {});
    /**
     * Token
     * @description The calling token: user, client, role, permissions, allowed workspaces, expiry. Never a secret.
     */
    Token: {
      /**
       * Format: uuid
       * @description Null for a browser session.
       */
      token_id: string | null;
      /** Format: uuid */
      user_id: string;
      /** @enum {string} */
      client: 'mcp' | 'cli' | 'sdk' | 'web' | 'machine' | (string & {});
      /** @enum {string} */
      role: 'VIEWER' | 'DEVELOPER' | 'ADMIN' | (string & {});
      /** @description Workspace permissions this token can use now: its role's permissions that your workspace role also holds. */
      permissions: string[];
      /**
       * @deprecated
       * @description Same as permissions.
       */
      scopes: string[];
      /** @description Workspaces this token may name in a path. */
      workspace_ids: string[];
      /** Format: date-time */
      expires_at: string | null;
      /**
       * Format: uuid
       * @description Machine account identity; null for a human token.
       */
      service_account_id?: string | null;
    };
    /** TranscriptMessage */
    TranscriptMessage: {
      /** Format: uuid */
      id: string;
      role: string;
      /** Format: date-time */
      created_at: string;
      text: string;
      text_truncated: boolean;
      finish_reason: string | null;
      tokens: number | null;
      credits: number | null;
      tools: components['schemas']['TranscriptToolCall'][];
      tools_omitted: number;
    };
    /**
     * TranscriptSummary
     * @description Totals over the returned messages.
     */
    TranscriptSummary: {
      messages: number;
      tool_calls: number;
      failed_messages: number;
      tokens: number | null;
      credits: number | null;
    };
    /** TranscriptToolCall */
    TranscriptToolCall: {
      /** Format: uuid */
      id: string;
      tool_call_id: string | null;
      position: number;
      name: string;
      runtime_seconds: number | null;
      completed: boolean;
      approval_status: string | null;
    };
    /**
     * TriageAssessment
     * @enum {string}
     */
    TriageAssessment:
      | 'pending'
      | 'no_action_needed'
      | 'issue'
      | 'incident_warranted'
      | 'inconclusive'
      | (string & {});
    /** SignalAnalysisV1 */
    SignalAnalysis: {
      /** @description One or two sentences on what happened; null for noise. */
      summary: string | null;
      /** @description True when the signal is a real issue worth investigating. */
      actionable: boolean | null;
      /** @description The few fields that matter most in the signal. */
      fields: components['schemas']['SignalKeyField'][];
      /** @description Short next steps to investigate the signal. */
      actions: string[];
    };
    /** SignalKeyFieldV1 */
    SignalKeyField: {
      /** @description Field name, such as `Source IP`. */
      label: string;
      /** @description Field value taken from the signal. */
      value: string;
    };
    /** ReleaseScopeV1 */
    ReleaseScope: {
      /** @description Commits in the release range. */
      commits: number;
      /** @description Merged changes in the range; null when the code host did not say. */
      merge_requests: number | null;
      /** @description Files changed in the range. */
      files: number;
      /** @description Lines added; null when the code host did not say. */
      lines_added: number | null;
      /** @description Lines deleted; null when the code host did not say. */
      lines_deleted: number | null;
      /** @description True when the range was too large to read in full. */
      truncated: boolean;
    };
    /** ReleasePipelineV1 */
    ReleasePipeline: {
      /**
       * Format: uuid
       * @description CI pipeline id in CloudThinker.
       */
      id: string;
      /** @description Pipeline status as the code host reports it. */
      status: string;
      /** @description Link to the pipeline on the code host. */
      url: string | null;
      /** @description How long the pipeline ran, in seconds. */
      duration_seconds: number | null;
    };
    /** ReleaseChangeV1 */
    ReleaseChange: {
      /** @description Kind of change. */
      category: components['schemas']['ReleaseChangeCategory'];
      /** @description What changed, in a few words. */
      title: string;
      /** @description Who or what the change affects. */
      impact: string;
      /** @description Where in the release this change shows. */
      evidence: string;
    };
    /**
     * ReleaseChangeCategory
     * @enum {string}
     */
    ReleaseChangeCategory:
      | 'feature'
      | 'fix'
      | 'breaking_change'
      | 'data_change'
      | 'dependency_change'
      | 'infrastructure_change'
      | 'internal_change'
      | (string & {});
    /**
     * ReleaseAssessmentCoverage
     * @enum {string}
     */
    ReleaseAssessmentCoverage: 'complete' | 'partial' | (string & {});
    /**
     * EventType
     * @enum {string}
     */
    EventType:
      | 'incident.opened'
      | 'incident.status_changed'
      | 'incident.resolved'
      | 'investigation.completed'
      | 'fix.proposed'
      | 'approval.requested'
      | 'run.finished'
      | (string & {});
    /**
     * EventRef
     * @description The resource the event is about.
     */
    EventRef: {
      /** Format: uuid */
      id: string;
      /** @description API path of the resource, relative to the server URL. GET it for the details. */
      path: string;
    };
    /**
     * Event
     * @description Body of every delivery.
     */
    Event: {
      /**
       * Format: uuid
       * @description Stable per event; use it to drop duplicate deliveries.
       */
      id: string;
      /** @description One of `EventType`, or `ping` for a test. */
      type: string;
      /** Format: date-time */
      created_at: string;
      /** Format: uuid */
      workspace_id: string;
      data: components['schemas']['EventRef'] | null;
    };
    /**
     * EventEndpoint
     * @description A subscription that receives signed events.
     */
    EventEndpoint: {
      /** Format: uuid */
      id: string;
      /** @description HTTPS address that receives events. */
      url: string;
      description: string | null;
      /** @description Events sent to this endpoint. */
      event_types: components['schemas']['EventType'][];
      enabled: boolean;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * EventEndpointCreated
     * @description The new endpoint and its signing secret.
     */
    EventEndpointCreated: {
      /** Format: uuid */
      id: string;
      /** @description HTTPS address that receives events. */
      url: string;
      description: string | null;
      /** @description Events sent to this endpoint. */
      event_types: components['schemas']['EventType'][];
      enabled: boolean;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
      /** @description Signing secret, starting `whsec_`. Shown only once. */
      secret: string;
    };
    /**
     * EventEndpointCreate
     * @description Address and events to subscribe.
     */
    EventEndpointCreate: {
      /** @description Public HTTPS address. */
      url: string;
      description?: string | null;
      event_types: components['schemas']['EventType'][];
      /** @default true */
      enabled: boolean;
    };
    /**
     * EventEndpointUpdate
     * @description Send only the fields to change.
     */
    EventEndpointUpdate: {
      url?: string;
      description?: string | null;
      event_types?: components['schemas']['EventType'][];
      enabled?: boolean;
    };
    /**
     * EventEndpointPage
     * @description Event endpoints, newest first.
     */
    EventEndpointPage: {
      items: components['schemas']['EventEndpoint'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * EventDeliveryStatus
     * @enum {string}
     */
    EventDeliveryStatus: 'pending' | 'delivered' | 'failed' | (string & {});
    /**
     * EventDelivery
     * @description One event sent to one endpoint.
     */
    EventDelivery: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      event_id: string;
      event_type: string;
      status: components['schemas']['EventDeliveryStatus'];
      attempts: number;
      /**
       * Format: date-time
       * @description Next try while the delivery is pending.
       */
      next_attempt_at: string | null;
      last_status_code: number | null;
      last_error: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * EventDeliveryPage
     * @description Deliveries, newest first.
     */
    EventDeliveryPage: {
      items: components['schemas']['EventDelivery'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * AuditActorType
     * @enum {string}
     */
    AuditActorType:
      | 'USER'
      | 'AGENT'
      | 'SYSTEM'
      | 'SERVICE_ACCOUNT'
      | (string & {});
    /**
     * AuditActionCategory
     * @enum {string}
     */
    AuditActionCategory:
      | 'AGENT'
      | 'AGENT_POLICY'
      | 'ALERT'
      | 'APPROVAL'
      | 'ARTIFACT'
      | 'APPSEC'
      | 'ASSESSMENT'
      | 'BILLING'
      | 'CHAT'
      | 'CLOUDKEEPERS'
      | 'CODE_REVIEW'
      | 'COMMAND'
      | 'CONNECTION'
      | 'COSTOPS'
      | 'INCIDENT'
      | 'KNOWLEDGE'
      | 'NOTIFICATION'
      | 'PLAN'
      | 'PULSE'
      | 'RECOMMENDATION'
      | 'RESOURCE'
      | 'SECURITY'
      | 'SKILL'
      | 'TASK'
      | 'TOPOLOGY'
      | 'USER_MANAGEMENT'
      | 'WEBHOOK'
      | 'WORKSPACE'
      | (string & {});
    /**
     * AuditOutcome
     * @enum {string}
     */
    AuditOutcome: 'SUCCESS' | 'FAILURE' | 'PENDING' | (string & {});
    /**
     * AuditSeverity
     * @enum {string}
     */
    AuditSeverity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | (string & {});
    /**
     * AuditEvent
     * @description One recorded action in the organization.
     */
    AuditEvent: {
      /** Format: uuid */
      id: string;
      /**
       * Format: uuid
       * @description Null for an organization-level event.
       */
      workspace_id: string | null;
      actor_type: components['schemas']['AuditActorType'];
      /** Format: uuid */
      actor_id: string | null;
      actor_name: string;
      action_category: components['schemas']['AuditActionCategory'];
      action: string;
      outcome: components['schemas']['AuditOutcome'];
      severity: components['schemas']['AuditSeverity'];
      resource_type: string;
      resource_id: string | null;
      resource_name: string | null;
      summary: string;
      ip_address: string | null;
      /** Format: date-time */
      created_at: string;
    };
    /**
     * AuditEventPage
     * @description Audit events, newest first.
     */
    AuditEventPage: {
      items: components['schemas']['AuditEvent'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /** UsageDay */
    UsageDay: {
      /**
       * Format: date
       * @description UTC day.
       */
      day: string;
      /** Format: uuid */
      workspace_id: string;
      workspace_name: string;
      /** @description Feature that spent the credits, such as `Chat` or `CodeReview`. */
      feature: string;
      credits_used: number;
    };
    /**
     * Usage
     * @description Credits spent per day, workspace and feature. Days with no spend are left out.
     */
    Usage: {
      /** Format: date */
      since: string;
      /** Format: date */
      until: string;
      items: components['schemas']['UsageDay'][];
    };
    /**
     * AssessmentEvidence
     * @enum {string}
     */
    AssessmentEvidence:
      | 'confirmed'
      | 'probable'
      | 'possible'
      | 'undetermined'
      | (string & {});
    /**
     * HypothesisStatus
     * @enum {string}
     */
    HypothesisStatus: 'supported' | 'ruled_out' | 'open' | (string & {});
    /** InvestigationHypothesis */
    InvestigationHypothesis: {
      /** @description Hypothesis id, stable within the investigation. */
      id: string;
      /** @description What the hypothesis claims. */
      statement: string;
      status: components['schemas']['HypothesisStatus'];
    };
    /** InvestigationVerdict */
    InvestigationVerdict: {
      /** @description The root cause in one short sentence. */
      root_cause: string | null;
      confidence: components['schemas']['AssessmentEvidence'];
      /** @description The evidence the confidence rests on. */
      confidence_basis: string | null;
      hypotheses: components['schemas']['InvestigationHypothesis'][];
    };
    /**
     * InvestigationRunStatus
     * @enum {string}
     */
    InvestigationRunStatus:
      | 'queued'
      | 'running'
      | 'completed'
      | 'failed'
      | 'cancelled'
      | (string & {});
    /** InvestigationRun */
    InvestigationRun: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      incident_id: string;
      status: components['schemas']['InvestigationRunStatus'];
      /** Format: date-time */
      started_at: string | null;
      /** Format: date-time */
      ended_at: string | null;
      /** @description Link to the investigation in CloudThinker. */
      url: string;
    };
    /** SignalCreateResource */
    SignalCreateResource: {
      /** @description Provider id of the resource, such as an ARN. */
      id: string;
      /** @description Kind of resource, such as `ec2` or `deployment`. */
      type?: string | null;
      /** @description Readable resource name. */
      name?: string | null;
    };
    /** SignalCreate */
    SignalCreate: {
      /** @description System that raised the signal, such as `datadog` or `ci`. */
      source: string;
      /** @description Event type as the source names it, such as `alert` or `deploy`. */
      type: string;
      title: string;
      severity: components['schemas']['Severity'];
      /**
       * Format: date-time
       * @description When the event happened at the source, with a time zone.
       */
      occurred_at: string;
      /** @description The resource the signal is about. */
      resource?: components['schemas']['SignalCreateResource'] | null;
      description?: string | null;
      /** @description Signals from the same source with the same key are merged into one. */
      dedup_key?: string | null;
      /** @description Extra key-value details about the event. */
      attributes?: {
        [key: string]: string;
      } | null;
    };
    /** SignalAccepted */
    SignalAccepted: {
      /**
       * Format: uuid
       * @description Id of the stored signal, or of the signal this one merged into.
       */
      id: string | null;
      /** @description True when the signal merged into one CloudThinker already had. */
      deduplicated: boolean;
    };
    /**
     * FixSource
     * @enum {string}
     */
    FixSource: 'incident_remediation' | 'infra_change' | (string & {});
    /**
     * FixStatus
     * @enum {string}
     */
    FixStatus:
      | 'proposed'
      | 'approved'
      | 'applying'
      | 'applied'
      | 'verified'
      | 'declined'
      | 'failed'
      | 'cancelled'
      | (string & {});
    /** Fix */
    Fix: {
      id: string;
      source: components['schemas']['FixSource'];
      title: string;
      description: string;
      status: components['schemas']['FixStatus'];
      /**
       * Format: uuid
       * @description Set for `incident_remediation` fixes.
       */
      incident_id: string | null;
      /**
       * Format: uuid
       * @description Set for `infra_change` fixes.
       */
      drift_id: string | null;
      /** @description Merge or pull request that carries the change, when there is one. */
      change_request_url: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
      /** @description Link to the fix in CloudThinker. */
      url: string;
    };
    /** FixPage */
    FixPage: {
      items: components['schemas']['Fix'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * ApprovalMode
     * @enum {string}
     */
    ApprovalMode:
      | 'manual'
      | 'auto_rules_ask_me'
      | 'auto_rules_refuse'
      | 'auto_rules_ai_ask_me'
      | 'auto_rules_ai_refuse'
      | (string & {});
    /**
     * RunType
     * @enum {string}
     */
    RunType:
      | 'chat'
      | 'resolve'
      | 'optimize'
      | 'automations'
      | 'review'
      | (string & {});
    /**
     * RunTypeModes
     * @description Approval mode per run type.
     */
    RunTypeModes: {
      /** @description Mode for Chat runs. Null follows the default. */
      chat?: components['schemas']['ApprovalMode'] | null;
      /** @description Mode for Resolve runs. Null follows the default. */
      resolve?: components['schemas']['ApprovalMode'] | null;
      /** @description Mode for Optimize runs. Null follows the default. */
      optimize?: components['schemas']['ApprovalMode'] | null;
      /** @description Mode for Automations. Null uses `auto_rules_ai_refuse`. */
      automations?: components['schemas']['ApprovalMode'] | null;
      /** @description Mode for Review runs. Null follows the default. */
      review?: components['schemas']['ApprovalMode'] | null;
    };
    /**
     * ApprovalModeSettings
     * @description How agent actions get approved, per run type.
     */
    ApprovalModeSettings: {
      /** @description Approval mode set per run type. */
      run_types: components['schemas']['RunTypeModes'];
      /** @description Whether a conversation may pick a mode that uses AI judgment. */
      ai_judgment_in_conversations: boolean;
    };
    /**
     * ApprovalModeSettingsUpdate
     * @description Send `run_types`, `ai_judgment_in_conversations` or both.
     */
    ApprovalModeSettingsUpdate: {
      /** @description Run types to change. Omit a run type to keep it; send null to reset it. */
      run_types?: components['schemas']['RunTypeModes'] | null;
      /** @description Whether a conversation may pick a mode that uses AI judgment. */
      ai_judgment_in_conversations?: boolean | null;
    };
    /**
     * PolicyRuleStatus
     * @enum {string}
     */
    PolicyRuleStatus:
      | 'proposed'
      | 'active'
      | 'dismissed'
      | 'withdrawn'
      | 'replaced'
      | (string & {});
    /**
     * PolicyRuleEffect
     * @enum {string}
     */
    PolicyRuleEffect: 'allow' | 'require_approval' | 'deny' | (string & {});
    /**
     * PolicyRuleSource
     * @enum {string}
     */
    PolicyRuleSource:
      | 'human'
      | 'agent_proposal'
      | 'runbook'
      | 'legacy'
      | 'system'
      | 'grant'
      | 'template'
      | (string & {});
    /**
     * PolicyRuleStatusChange
     * @enum {string}
     */
    PolicyRuleStatusChange: 'active' | 'dismissed' | (string & {});
    /**
     * PolicyRule
     * @description A Rule that decides whether an agent action is allowed, needs approval or is refused.
     */
    PolicyRule: {
      /** Format: uuid */
      id: string;
      status: components['schemas']['PolicyRuleStatus'];
      effect: components['schemas']['PolicyRuleEffect'];
      /** @description The Rule in one plain sentence. */
      sentence: string;
      description: string;
      /** @description Connection prefix, or `*` for any. */
      connector: string;
      operations: string[];
      access_classes: string[];
      connection_aliases: string[];
      /** @description Run types this Rule covers. Empty covers all. */
      applies_to: components['schemas']['RunType'][];
      /** Format: date-time */
      expires_at: string | null;
      source: components['schemas']['PolicyRuleSource'];
      /** @description Why an agent proposed this Rule, if one did. */
      proposal_reason: string | null;
      /**
       * Format: uuid
       * @description The Rule this one replaced, if any.
       */
      replaces: string | null;
      /** Format: uuid */
      accepted_by: string | null;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /**
     * PolicyRulePage
     * @description Rules, newest first.
     */
    PolicyRulePage: {
      items: components['schemas']['PolicyRule'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * PolicyRuleUpdate
     * @description Send `status`, or Rule fields to edit. Not both. Editing an active Rule replaces it with a new id.
     */
    PolicyRuleUpdate: {
      /** @description `active` accepts a proposed Rule or restores a dismissed one; `dismissed` dismisses or turns off. */
      status?: components['schemas']['PolicyRuleStatusChange'] | null;
      /**
       * @description Confirm restoring a Rule that allows risky writes.
       * @default false
       */
      confirm_risky: boolean;
      effect?: components['schemas']['PolicyRuleEffect'] | null;
      connector?: string | null;
      operations?: string[] | null;
      access_classes?: string[] | null;
      connection_aliases?: string[] | null;
      applies_to?: components['schemas']['RunType'][] | null;
      description?: string | null;
      /** @description New lifetime from now. Omit to keep the current window. */
      expires_in_hours?: number | null;
    };
    /**
     * GuardrailPattern
     * @description A custom pattern Guardrails masks before agents see the value.
     */
    GuardrailPattern: {
      id: string;
      label: string;
      /** @description The category agents see in place of a matched value: lowercase words joined by single hyphens. Built-in kinds are refused. */
      kind: string;
      regex: string;
      /** @description Whether detection uses this pattern. */
      enabled: boolean;
      /** Format: uuid */
      created_by: string;
      /** Format: date-time */
      created_at: string;
    };
    /**
     * GuardrailPatternPage
     * @description Custom patterns, oldest first.
     */
    GuardrailPatternPage: {
      items: components['schemas']['GuardrailPattern'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * GuardrailPatternCreate
     * @description A new custom pattern.
     */
    GuardrailPatternCreate: {
      label: string;
      /** @description The category agents see in place of a matched value: lowercase words joined by single hyphens. Built-in kinds are refused. */
      kind: string;
      regex: string;
    };
    /**
     * GuardrailPatternUpdate
     * @description Send `label`, `regex`, `enabled` or any mix.
     */
    GuardrailPatternUpdate: {
      label?: string | null;
      regex?: string | null;
      /** @description Turn the pattern off or back on. */
      enabled?: boolean | null;
    };
    /** IncidentVerdict */
    IncidentVerdict: {
      /** @description The typed verdict of the investigation; null until one is reached. */
      verdict: components['schemas']['InvestigationVerdict'] | null;
    };
    /**
     * EventEndpointSecret
     * @description The rotated signing secret.
     */
    EventEndpointSecret: {
      /** Format: uuid */
      id: string;
      /** @description New signing secret, starting `whsec_`. Shown only once. */
      secret: string;
      /**
       * Format: date-time
       * @description Until this time each event is also signed with the previous secret.
       */
      previous_secret_expires_at: string;
    };
    EventHistoryPage: {
      items: components['schemas']['EventHistoryItem'][];
      next_cursor: string | null;
    };
    /** PublicEventRef */
    PublicEventRef: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /** Path */
      path: string;
      /** @description Incident title, severity, status and link when the event happened. Sent only when Include a summary is on for the endpoint. */
      summary?: components['schemas']['PublicEventSummary'] | null;
    };
    /** IncidentOpenedEvent */
    IncidentOpenedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'incident.opened';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** InvestigationCompletedEvent */
    InvestigationCompletedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'investigation.completed';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** FixProposedEvent */
    FixProposedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'fix.proposed';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** ApprovalRequestedEvent */
    ApprovalRequestedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'approval.requested';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** RunFinishedEvent */
    RunFinishedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'run.finished';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** EventHistoryItem */
    EventHistoryItem: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @enum {string}
       */
      type:
        | 'incident.opened'
        | 'incident.status_changed'
        | 'incident.resolved'
        | 'investigation.completed'
        | 'fix.proposed'
        | 'approval.requested'
        | 'run.finished'
        | (string & {});
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /**
     * AgentType
     * @description `default` for a built-in CloudThinker agent, `custom` for a workspace agent.
     * @enum {string}
     */
    AgentType: 'default' | 'custom' | (string & {});
    /**
     * Agent
     * @description Workspace agent metadata.
     */
    Agent: {
      /**
       * Format: uuid
       * @description Agent id.
       */
      id: string;
      /** @description Short handle to pass in `chat.runs.create.agent`. */
      alias: string;
      /** @description Display name. */
      title: string;
      /** @description What this agent specializes in. */
      role: string;
      type: components['schemas']['AgentType'];
      /** @description True for the primary workspace manager agent. */
      is_manager: boolean;
      /** @description True when the agent is enabled in this workspace. */
      active: boolean;
      /** @description True when the agent can currently run in this workspace. */
      available: boolean;
      /** @description Why the agent cannot run right now; null when available. */
      unavailable_reason: string | null;
    };
    /**
     * AgentPage
     * @description Workspace agents, manager first.
     */
    AgentPage: {
      items: components['schemas']['Agent'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /** CodeAuditStart */
    CodeAuditStart: {
      /** @description Repository path as the provider shows it: `owner/name` on GitHub, `group/project` on GitLab. It must be the repository the CI job runs in. */
      repository: string;
      /** @description Tag to audit, such as `v0.2.0`. It must be the tag the CI job runs for. Provide exactly one of `tag`, `branch`, or `pull_request`. */
      tag?: string | null;
      /** @description Branch to audit, such as `main` or `feat/login`. It must be the branch the CI job runs for. Provide exactly one of `tag`, `branch`, or `pull_request`. */
      branch?: string | null;
      /** @description Pull request number (GitHub) or merge request IID (GitLab) to audit. It must match the PR or MR the CI job runs for. Provide exactly one of `tag`, `branch`, or `pull_request`. */
      pull_request?: number | null;
    };
    /** CodeAuditStarted */
    CodeAuditStarted: {
      /**
       * Format: uuid
       * @description Audit id. Poll `cyber.audits.get` with it.
       */
      id: string;
      status: components['schemas']['CodeAuditStatus'];
      /** @description Commit the ref resolved to; the audit reads only this commit. */
      head_sha: string;
    };
    /**
     * FailureOwner
     * @enum {string}
     */
    FailureOwner:
      | 'user'
      | 'admin'
      | 'agent'
      | 'platform'
      | 'provider'
      | (string & {});
    /**
     * FailureRecovery
     * @enum {string}
     */
    FailureRecovery:
      | 'none'
      | 'retry_after'
      | 'failover'
      | 'retire_target'
      | 'reconcile_first'
      | 'user_action'
      | (string & {});
    /**
     * FailureOutcome
     * @enum {string}
     */
    FailureOutcome:
      | 'not_started'
      | 'pending'
      | 'failed'
      | 'partial'
      | 'unknown'
      | 'cancelled'
      | 'skipped'
      | (string & {});
    /** ReleaseReadyEvent */
    ReleaseReadyEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'release.ready';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** @enum {string} */
    ConnectionExecMode: 'read' | 'write' | (string & {});
    /** @enum {string} */
    ConnectionExecStatus:
      | 'running'
      | 'awaiting_approval'
      | 'approved'
      | 'denied'
      | 'declined'
      | 'expired'
      | 'outcome_unknown'
      | 'succeeded'
      | 'failed'
      | 'cancelled'
      | (string & {});
    ConnectionTarget: {
      /** Format: uuid */
      connection_id: string;
      prefix: string;
      alias: string;
      execution_method: string;
      read_enabled: boolean;
      write_enabled: boolean;
      read_only: boolean;
      read_only_reason?: string | null;
      disabled_read_tool?: string | null;
      disabled_write_tool?: string | null;
      status: string;
    };
    ConnectionTargetList: {
      items: components['schemas']['ConnectionTarget'][];
    };
    ConnectionReadCreate: {
      /** @description Explicit Connection prefixes to read from. */
      targets: string[];
      /** @description Read-only command or script to run in the sandbox. */
      script: string;
      /** @default 120 */
      timeout: number;
      /** @default false */
      run_in_background: boolean;
    };
    ConnectionWriteCreate: {
      /** @description Explicit Connection prefixes to modify. */
      targets: string[];
      /** @description Write command or script to run in the sandbox. */
      script: string;
      /** @description Why this write is needed. Shown to workspace approvers. */
      reasoning: string;
      /** @default 120 */
      timeout: number;
      /** @default false */
      run_in_background: boolean;
    };
    ConnectionWriteResume: {
      /** @description Optional digest check matching the approved write payload. */
      payload_digest?: string | null;
    };
    ConnectionExecution: {
      /** Format: uuid */
      id: string;
      /** Format: uuid */
      workspace_id: string;
      /** Format: uuid */
      scope_id: string;
      /** Format: uuid */
      requested_by_user_id: string;
      client_surface: string;
      caller_channel: string;
      mode: components['schemas']['ConnectionExecMode'];
      targets: string[];
      payload_digest?: string;
      status: components['schemas']['ConnectionExecStatus'];
      timeout: number;
      run_in_background: boolean;
      task_id?: string | null;
      return_code?: number | null;
      stdout?: string | null;
      stderr?: string | null;
      output?: string | null;
      next_cursor?: number | null;
      truncated: boolean;
      output_expired: boolean;
      connection_provenance: {
        [key: string]: string;
      }[];
      output_reference?: string | null;
      connection_failures: {
        [key: string]: unknown;
      }[];
      termination_reason?: string | null;
      verdict?: string | null;
      verdict_reason?: string | null;
      access_class?: string | null;
      /** Format: uuid */
      approval_request_id?: string | null;
      /** Format: uuid */
      decided_by_user_id?: string | null;
      /** Format: date-time */
      decided_at?: string | null;
      decline_reason?: string | null;
      /** Format: date-time */
      executed_at?: string | null;
      /** Format: date-time */
      expires_at: string;
      /** Format: date-time */
      created_at: string;
      /** Format: date-time */
      updated_at: string;
    };
    /** PublicEventSummary */
    PublicEventSummary: {
      /** Title */
      title: string;
      /** Severity */
      severity: string;
      /** Status */
      status: string;
      /** Url */
      url: string;
    };
    /** IncidentStatusChangedEvent */
    IncidentStatusChangedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'incident.status_changed';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /** IncidentResolvedEvent */
    IncidentResolvedEvent: {
      /**
       * Id
       * Format: uuid
       */
      id: string;
      /**
       * Type
       * @constant
       */
      type: 'incident.resolved';
      /**
       * Created At
       * Format: date-time
       */
      created_at: string;
      /**
       * Workspace Id
       * Format: uuid
       */
      workspace_id: string;
      data: components['schemas']['PublicEventRef'];
    };
    /**
     * LibraryItemKind
     * @description What a Library item is. An `artifact` is an output an agent saved.
     * @enum {string}
     */
    LibraryItemKind: 'folder' | 'page' | 'file' | 'artifact' | (string & {});
    /**
     * LibraryItem
     * @description A folder, page, file or Artifact in Library.
     */
    LibraryItem: {
      /** Format: uuid */
      id: string;
      kind: components['schemas']['LibraryItemKind'];
      name: string;
      /** @description Folder names and the item name, joined by `/`. */
      path: string;
      /**
       * Format: uuid
       * @description Parent folder. Null at the top level.
       */
      folder_id: string | null;
      /** Format: date-time */
      updated_at: string;
      /** @description Page that opens the item in CloudThinker. */
      url: string | null;
      /** @description Text around the first match. Null without `search`. */
      snippet: string | null;
    };
    /**
     * LibraryItemDetail
     * @description A Library item with its current text.
     */
    LibraryItemDetail: {
      /** Format: uuid */
      id: string;
      kind: components['schemas']['LibraryItemKind'];
      name: string;
      /** @description Folder names and the item name, joined by `/`. */
      path: string;
      /**
       * Format: uuid
       * @description Parent folder. Null at the top level.
       */
      folder_id: string | null;
      /** Format: date-time */
      updated_at: string;
      /** @description Page that opens the item in CloudThinker. */
      url: string | null;
      /** @description Text around the first match. Null without `search`. */
      snippet: string | null;
      /** @description Null for a folder. */
      media_type: string | null;
      /** @description Current text. Null for a folder or a binary file. */
      text: string | null;
      /** @description Whether `library.items.update` can replace the text. */
      can_edit: boolean;
    };
    /**
     * LibraryItemPage
     * @description Library items. A folder listing starts with its folders, a search with the closest names.
     */
    LibraryItemPage: {
      items: components['schemas']['LibraryItem'][];
      /** @description Pass back as `cursor` for the next page. Null on the last page. */
      next_cursor: string | null;
    };
    /**
     * LibraryItemCreate
     * @description A new folder, page or file.
     */
    LibraryItemCreate: {
      /**
       * @description `page` is a Markdown page people edit in Library. `file` keeps its own text type.
       * @enum {string}
       */
      kind: 'folder' | 'page' | 'file' | (string & {});
      name: string;
      /**
       * Format: uuid
       * @description Parent folder. Required for a page or file. A folder without it is top level.
       */
      folder_id?: string | null;
      /**
       * @description Text of the page or file, up to 2 MB. Leave empty for a folder.
       * @default
       */
      text: string;
    };
    /**
     * LibraryItemUpdate
     * @description The new text of a page or file.
     */
    LibraryItemUpdate: {
      /** @description The whole new text. The part that changes may be up to 256 KB. */
      text: string;
    };
  };
  responses: {
    /** @description The request is malformed. */
    BadRequest: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description Missing, expired or revoked token. */
    Unauthenticated: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description The token role or your workspace role lacks the permission. */
    Forbidden: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description Not found in this workspace, or you are not a member. */
    NotFound: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description The Idempotency-Key was reused with a different body, or the first call is still running. */
    Conflict: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description If-Match does not match the current ETag. Read the resource again. */
    PreconditionFailed: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description A parameter or body field is invalid. See `error.field_errors`. */
    ValidationError: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description Too many requests. Wait `Retry-After` seconds. */
    RateLimited: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        'RateLimit-Limit': components['headers']['RateLimit-Limit'];
        'RateLimit-Remaining': components['headers']['RateLimit-Remaining'];
        'RateLimit-Reset': components['headers']['RateLimit-Reset'];
        'Retry-After': components['headers']['Retry-After'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description The organization's plan does not include this feature. */
    PlanRequired: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
    /** @description The change is too large. */
    PayloadTooLarge: {
      headers: {
        'X-Request-ID': components['headers']['X-Request-ID'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiErrorResponse'];
      };
    };
  };
  parameters: {
    /** @description Workspace to act in. Every call names it. */
    WorkspaceId: string;
    /** @description Items per page. */
    Limit: number;
    /** @description `next_cursor` from the previous page. */
    Cursor: string;
    /** @description Unique per logical write. A retry with the same key and body returns the first result. */
    IdempotencyKey: string;
    /** @description Unique per logical write. A retry with the same key and body returns the first result. */
    IdempotencyKeyOptional: string;
    /** @description The `ETag` from the last GET. A mismatch returns 412. */
    IfMatch: string;
  };
  requestBodies: never;
  headers: {
    /** @description Request id. Quote it to support. */
    'X-Request-ID': string;
    /** @description Strong entity tag of the returned resource. Send it as `If-Match`. */
    ETag: string;
    /** @description Requests allowed in the current window. */
    'RateLimit-Limit': number;
    /** @description Requests left in the current window. */
    'RateLimit-Remaining': number;
    /** @description Seconds until the window resets. */
    'RateLimit-Reset': number;
    /** @description Seconds to wait before retrying. */
    'Retry-After': number;
  };
  pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
  'chat.runs.list': {
    parameters: {
      query?: {
        /** @description Only runs in this conversation. */
        conversation_id?: string;
        /** @description Only runs in these statuses. */
        status?: components['schemas']['ChatRunStatus'][];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ChatRunPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'chat.runs.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['ChatRunCreate'];
      };
    };
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ChatRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'chat.runs.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Run id. */
        run_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ChatRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'chat.runs.cancel': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Run id. */
        run_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ChatRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'chat.conversations.list': {
    parameters: {
      query?: {
        /** @description Text to find in titles, messages, tool names, inputs and outputs. */
        query?: string;
        /** @description How `query` matches. */
        match?: 'literal' | 'regex' | 'fuzzy';
        /** @description Only conversations at or after this time. */
        since?: string;
        /** @description Only conversations before this time. */
        until?: string;
        /** @description Only these types, for example `chat` or `rca`. */
        type?: string[];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConversationPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'chat.transcripts.get': {
    parameters: {
      query?: {
        /** @description Newest messages to return. */
        limit?: number;
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Conversation id. */
        conversation_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ChatTranscript'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.signals.list': {
    parameters: {
      query?: {
        /** @description Window start, inclusive. Default: 24 hours before `to`. */
        from?: string;
        /** @description Window end, exclusive. Default: now. */
        to?: string;
        /** @description Only these categories, for example `deploy`. */
        category?: string[];
        /** @description Only these sources. */
        source?: string[];
        /** @description Only these severities. */
        severity?: string[];
        /** @description Only signals about this resource id (for example an ARN). */
        resource_id?: string;
        /** @description Only change events: deploys, config and scaling changes. */
        change?: boolean;
        /** @description Text in the title. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['SignalPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.signals.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['SignalCreate'];
      };
    };
    responses: {
      /** @description Accepted */
      202: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['SignalAccepted'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.signals.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Signal id. */
        signal_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Signal'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.list': {
    parameters: {
      query?: {
        /** @description Only these statuses. */
        status?: components['schemas']['IncidentStatus'][];
        /** @description Only these queue buckets. */
        bucket?: components['schemas']['IncidentQueueBucket'][];
        /** @description Only these severities. */
        severity?: components['schemas']['Severity'][];
        /** @description Text in the title or description. */
        search?: string;
        /** @description Only incidents that occurred at or after this time. */
        from?: string;
        /** @description Only incidents that occurred before this time. */
        to?: string;
        /** @description Only incidents with a runbook step waiting for approval. */
        awaiting?: boolean;
        /** @description Also list child incidents. */
        children?: boolean;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['IncidentPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Incident'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.update': {
    parameters: {
      query?: never;
      header: {
        /** @description The `ETag` from the last GET. A mismatch returns 412. */
        'If-Match': components['parameters']['IfMatch'];
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['IncidentUpdate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Incident'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      412: components['responses']['PreconditionFailed'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.investigation': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['IncidentInvestigation'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.verdict': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['IncidentVerdict'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.signals': {
    parameters: {
      query?: {
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['IncidentSignalPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.reviews.list': {
    parameters: {
      query?: {
        /** @description Only these merge request states. */
        state?: components['schemas']['MRState'][];
        /** @description Only merge requests merged at or after this time. */
        merged?: string;
        /** @description Only these review statuses. */
        status?: components['schemas']['ReviewStatus'][];
        /** @description Only these verdicts. */
        verdict?: components['schemas']['ReviewVerdict'][];
        /** @description Code host. */
        provider?: components['schemas']['ReviewProvider'];
        /** @description Repository path, for example `group/project`. */
        project?: string;
        /** @description Merge request or pull request number. Use with `provider` and `project`. */
        number?: number;
        /** @description Only these authors; `me` is the caller. */
        author?: string[];
        /** @description Text in the title, repository path or number. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.reviews.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Review id. */
        review_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.reviews.findings': {
    parameters: {
      query?: {
        /** @description Only resolved (`true`) or open (`false`) findings. */
        resolved?: boolean;
        /** @description Only these severities. */
        severity?: ('critical' | 'high' | 'medium' | 'low')[];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Review id. */
        review_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewFindingPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.reviews.run': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Review id. */
        review_id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': components['schemas']['ReviewRunCreate'];
      };
    };
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.findings.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Finding id. */
        finding_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewFindingDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.issues.list': {
    parameters: {
      query?: {
        /** @description Only this kind. */
        kind?: components['schemas']['ReviewIssueKind'];
        /** @description `open` (open and in progress, the default), `closed`, or `all`. */
        state?: components['schemas']['ReviewIssueStateFilter'];
        /** @description Only this severity. */
        severity?: components['schemas']['Severity'];
        /** @description Text in the title or legacy reference. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewIssuePage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.issues.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Issue id, or the id of the review finding it holds. */
        issue_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReviewIssueDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.releases.list': {
    parameters: {
      query?: {
        /** @description Repository path. */
        project?: string;
        /** @description Release track. */
        track?: string;
        /** @description Only these statuses. */
        status?: components['schemas']['ReleaseStatus'][];
        /** @description Text in the head or base ref. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReleasePage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'review.releases.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Release id. */
        release_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ReleaseDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'approvals.requests.list': {
    parameters: {
      query?: {
        /** @description Only these kinds. */
        kind?: components['schemas']['ApprovalRequestKind'][];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ApprovalRequestPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'approvals.requests.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Approval request id. */
        request_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ApprovalRequest'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'approvals.requests.decide': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Approval request id. */
        request_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['ApprovalDecisionCreate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ApprovalRequest'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'workspace.connections.list': {
    parameters: {
      query?: {
        /** @description Text in the name, prefix or alias. */
        search?: string;
        /** @description Only this kind. */
        kind?: components['schemas']['ConnectionKind'];
        /** @description Only these statuses. */
        status?: components['schemas']['ConnectionStatus'][];
        /** @description Only Connections this product can use. */
        product?: 'optimize';
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'workspace.connections.gcp_keyless_setup_info': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['GcpKeylessSetupInfo'];
        };
      };
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  'workspace.connections.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Connection id. */
        connection_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'workspace.connections.test': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Connection id. */
        connection_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionTest'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'workspace.agents.list': {
    parameters: {
      query?: {
        /** @description Text in the alias, title, or role. */
        search?: string;
        /** @description Only agents of this type. */
        type?: components['schemas']['AgentType'];
        /** @description When set, return only active or only inactive agents. */
        active?: boolean;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['AgentPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'optimize.overview.get': {
    parameters: {
      query: {
        /** @description Cloud Connection with cost data. Find one with `workspace.connections.list?product=optimize`. */
        connection_id: string;
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CostOverview'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'optimize.issues.list': {
    parameters: {
      query?: {
        /** @description Only Issues on this cloud Connection. Find one with `workspace.connections.list?product=optimize`. */
        connection_id?: string;
        /** @description Only this kind. */
        kind?: components['schemas']['OptimizeIssueKind'];
        /** @description `open` (open and in progress, the default), `closed`, or `all`. */
        state?: components['schemas']['OptimizeIssueStateFilter'];
        /** @description Only this severity. */
        severity?: components['schemas']['Severity'];
        /** @description Text in the title. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['OptimizeIssuePage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'optimize.issues.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Issue id, or the id of the old finding or anomaly. */
        issue_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['OptimizeIssueDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.apps.list': {
    parameters: {
      query?: {
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CyberAppPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.apps.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description App id. */
        app_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CyberApp'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.findings.list': {
    parameters: {
      query?: {
        /** @description Only this app. */
        app_id?: string;
        /** @description Only this severity. */
        severity?: components['schemas']['Severity'];
        /** @description Only this status. */
        status?: components['schemas']['PentestFindingStatus'];
        /** @description OWASP category, for example `A01`. */
        owasp?: string;
        /** @description Only this triage state. */
        triage?: components['schemas']['CyberTriageState'];
        /** @description Text in the title. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['PentestFindingPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.findings.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Finding id. */
        finding_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['PentestFindingDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.branches.list': {
    parameters: {
      query?: {
        /** @description Text in the repository path or branch. */
        search?: string;
        /** @description Only this audit state. */
        state?: components['schemas']['CodeAuditBranchState'];
        /** @description Only this posture. */
        posture?: components['schemas']['CodeAuditBranchPosture'];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CodeAuditBranchPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.branches.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Branch id. */
        branch_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CodeAuditBranchDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.branches.findings': {
    parameters: {
      query?: {
        /** @description Only these statuses. */
        status?: components['schemas']['CodeAuditFindingStatus'][];
        /** @description Only this severity. */
        severity?: components['schemas']['Severity'];
        /** @description Only findings from this source. */
        source?: components['schemas']['CodeAuditFindingSource'];
        /** @description Only this triage state. */
        triage?: components['schemas']['CyberTriageState'];
        /** @description Text in the title or file path. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Branch id. */
        branch_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CodeAuditFindingPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.audits.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['CodeAuditStart'];
      };
    };
    responses: {
      /** @description Accepted */
      202: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CodeAuditStarted'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'cyber.audits.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Audit id. */
        audit_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['CodeAudit'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'policy.approval_mode.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ApprovalModeSettings'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'policy.approval_mode.update': {
    parameters: {
      query?: never;
      header: {
        /** @description The `ETag` from the last GET. A mismatch returns 412. */
        'If-Match': components['parameters']['IfMatch'];
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['ApprovalModeSettingsUpdate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ApprovalModeSettings'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      412: components['responses']['PreconditionFailed'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'policy.rules.list': {
    parameters: {
      query?: {
        /** @description Only these statuses. */
        status?: components['schemas']['PolicyRuleStatus'][];
        /** @description Only these effects. */
        effect?: components['schemas']['PolicyRuleEffect'][];
        /** @description Only these sources. */
        source?: components['schemas']['PolicyRuleSource'][];
        /** @description Text in the Rule. */
        search?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['PolicyRulePage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'policy.rules.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Rule id. */
        rule_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['PolicyRule'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'policy.rules.update': {
    parameters: {
      query?: never;
      header: {
        /** @description The `ETag` from the last GET. A mismatch returns 412. */
        'If-Match': components['parameters']['IfMatch'];
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Rule id. */
        rule_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['PolicyRuleUpdate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['PolicyRule'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      412: components['responses']['PreconditionFailed'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'guardrails.patterns.list': {
    parameters: {
      query?: {
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['GuardrailPatternPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'guardrails.patterns.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['GuardrailPatternCreate'];
      };
    };
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['GuardrailPattern'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'guardrails.patterns.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Pattern id. */
        pattern_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['GuardrailPattern'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'guardrails.patterns.delete': {
    parameters: {
      query?: never;
      header: {
        /** @description The `ETag` from the last GET. A mismatch returns 412. */
        'If-Match': components['parameters']['IfMatch'];
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Pattern id. */
        pattern_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description The deleted resource. */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['GuardrailPattern'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      412: components['responses']['PreconditionFailed'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'guardrails.patterns.update': {
    parameters: {
      query?: never;
      header: {
        /** @description The `ETag` from the last GET. A mismatch returns 412. */
        'If-Match': components['parameters']['IfMatch'];
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Pattern id. */
        pattern_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['GuardrailPatternUpdate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['GuardrailPattern'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      412: components['responses']['PreconditionFailed'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'token.get': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Token'];
        };
      };
      401: components['responses']['Unauthenticated'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.list': {
    parameters: {
      query?: {
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventEndpointPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['EventEndpointCreate'];
      };
    };
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventEndpointCreated'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventEndpoint'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.delete': {
    parameters: {
      query?: never;
      header?: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description The deleted resource. */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventEndpoint'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.update': {
    parameters: {
      query?: never;
      header?: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['EventEndpointUpdate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventEndpoint'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.deliveries': {
    parameters: {
      query?: {
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventDeliveryPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.test': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventDelivery'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'org.audit.list': {
    parameters: {
      query?: {
        /** @description Only events at or after this time. */
        since?: string;
        /** @description Only events at or before this time. */
        until?: string;
        /** @description Only events in this workspace. */
        workspace_id?: string;
        /** @description Only events by this actor. */
        actor_id?: string;
        /** @description Only this action. */
        action?: string;
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['AuditEventPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      402: components['responses']['PlanRequired'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'org.usage.get': {
    parameters: {
      query: {
        /** @description First day, inclusive. */
        since: string;
        /** @description Last day, inclusive. */
        until: string;
        /** @description Only this workspace. */
        workspace_id?: string;
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Usage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.investigate': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Accepted */
      202: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['InvestigationRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.get_investigation': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
        /** @description Investigation run id. */
        run_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['InvestigationRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.incidents.cancel_investigation': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Incident id. */
        incident_id: string;
        /** @description Investigation run id. */
        run_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['InvestigationRun'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.fixes.list': {
    parameters: {
      query?: {
        /** @description Only fixes in these statuses. */
        status?: components['schemas']['FixStatus'][];
        /** @description Only fixes from these sources. */
        source?: components['schemas']['FixSource'][];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['FixPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.fixes.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Fix id. */
        fix_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Fix'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.fixes.done': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Fix id. */
        fix_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Fix'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'resolve.fixes.dismiss': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Fix id. */
        fix_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Fix'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.rotate_secret': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventEndpointSecret'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.endpoints.retry_delivery': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Event endpoint id. */
        endpoint_id: string;
        /** @description Delivery id from `events.endpoints.deliveries`. */
        delivery_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventDelivery'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'events.events.list': {
    parameters: {
      query?: {
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
        type?:
          | 'incident.opened'
          | 'incident.status_changed'
          | 'incident.resolved'
          | 'investigation.completed'
          | 'fix.proposed'
          | 'approval.requested'
          | 'run.finished';
        /** @description Exclusive lower bound on the earliest retained delivery creation time. Must include a timezone. */
        created_after?: string;
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['EventHistoryPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'connections.targets.list': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionTargetList'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'connections.reads.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['ConnectionReadCreate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionExecution'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'connections.executions.get': {
    parameters: {
      query?: {
        /** @description Byte/chunk cursor for polling background execution output. */
        since?: number;
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Direct Connection execution id. */
        execution_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionExecution'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'connections.executions.cancel': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Direct Connection execution id. */
        execution_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionExecution'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'connections.writes.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['ConnectionWriteCreate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionExecution'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'connections.writes.resume': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Direct Connection execution id. */
        execution_id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': components['schemas']['ConnectionWriteResume'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['ConnectionExecution'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'library.items.list': {
    parameters: {
      query?: {
        /** @description Words to find in names and text. An item matches when it holds every word. */
        search?: string;
        /** @description Only items directly in this folder. Without it or `search`, the top-level folders. */
        folder_id?: string;
        /** @description Only this kind. Pages, files and Artifacts live in folders, so add `search` or `folder_id`. */
        kind?: components['schemas']['LibraryItemKind'];
        /** @description Items per page. */
        limit?: components['parameters']['Limit'];
        /** @description `next_cursor` from the previous page. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['LibraryItemPage'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'library.items.create': {
    parameters: {
      query?: never;
      header: {
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key': components['parameters']['IdempotencyKey'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['LibraryItemCreate'];
      };
    };
    responses: {
      /** @description Created */
      201: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['LibraryItem'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'library.items.get': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Library item id. */
        item_id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['LibraryItemDetail'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  'library.items.update': {
    parameters: {
      query?: never;
      header: {
        /** @description The `ETag` from the last GET. A mismatch returns 412. */
        'If-Match': components['parameters']['IfMatch'];
        /** @description Unique per logical write. A retry with the same key and body returns the first result. */
        'Idempotency-Key'?: components['parameters']['IdempotencyKeyOptional'];
      };
      path: {
        /** @description Workspace to act in. Every call names it. */
        workspace_id: components['parameters']['WorkspaceId'];
        /** @description Library item id. */
        item_id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['LibraryItemUpdate'];
      };
    };
    responses: {
      /** @description OK */
      200: {
        headers: {
          'X-Request-ID': components['headers']['X-Request-ID'];
          ETag: components['headers']['ETag'];
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['LibraryItem'];
        };
      };
      400: components['responses']['BadRequest'];
      401: components['responses']['Unauthenticated'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      412: components['responses']['PreconditionFailed'];
      413: components['responses']['PayloadTooLarge'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
}
