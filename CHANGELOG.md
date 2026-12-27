# Changelog

All notable changes to `@cloudthinker/sdk` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this package adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Library: `library.items.list`, `library.items.get`, `library.items.create` and `library.items.update` list, search, read and save Library pages and files.

## [0.1.0] - 2026-12-22

### Added

- Initial official CloudThinker TypeScript SDK (`@cloudthinker/sdk`) with dual ESM (`import`) and CommonJS (`require`) builds, source maps, and declaration maps targeting Node.js 18+, Bun, Deno, and edge runtimes.
- Full coverage of all 79 Public API v1 operations (including direct Connection execution: `connections.targets.list`, `connections.reads.create`, `connections.executions.get`, `connections.executions.cancel`, `connections.writes.create`, `connections.writes.resume`).
- Single-flight OAuth token refresh with `AbortSignal` support, HTTPS-only URL enforcement (with loopback HTTP exemption), default per-request timeouts, and `defaultHeaders` / per-request `headers`.
- Multi-client `SurfaceProfile` seam (`api`, `cli`, `mcp`, `desktop`, `cicd`, `embed`, `mobile`) with optional interactive `confirm` hook and `no-auto-retry-unknown` write safety policy.
- Promise-compatible `Call` / `Pager` (`.then()`, `.catch()`, `.finally()`, `.withResponse()`), `AsyncIterable` `Page` (`for await`, `hasNextPage()`, `iterPages()`), and cursor-streaming `waitForExecution`.
- Structured `CloudThinkerError` hierarchy with typed HTTP status subclasses (`BadRequestError`, `AuthenticationError`, `PermissionDeniedError`, `NotFoundError`, `ConflictError`, `UnprocessableEntityError`, `RateLimitError`, `InternalServerError`, `APITimeoutError`) and response `headers`.
