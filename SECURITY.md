# Security Policy

## Scope

This policy covers the official CloudThinker open-source Public API contract and SDK repositories under `github.com/cloudthinker-ai`:

- `cloudthinker-api`
- `cloudthinker-typescript` (`@cloudthinker/sdk`)
- `cloudthinker-python` (`cloudthinker`)
- `cloudthinker-rust` (`cloudthinker-sdk`)
- `cloudthinker-go` (`github.com/cloudthinker-ai/cloudthinker-go`)

## Supported Versions

Security fixes are released on the latest minor version of each SDK.

| Version | Supported |
| --- | --- |
| `0.1.x` | Yes |

## Reporting a Vulnerability

**Do not open a public GitHub issue for security vulnerabilities.**

Email **security@cloudthinker.io** with:

- The affected repository and version.
- A clear description of the vulnerability and potential impact.
- Minimal reproduction steps or proof-of-concept.

### Response Timeline

- **Acknowledgment:** within 2 business days.
- **Triage & severity assessment:** within 5 business days.
- **Coordinated disclosure:** we will work with you on remediation and release timing before public disclosure.

## Credential Safety

- Never commit `CLOUDTHINKER_TOKEN`, OAuth tokens, or `.env` files to source control.
- All official CloudThinker SDKs enforce HTTPS (allowing HTTP only on loopback hosts), refuse to forward credentials off-origin or across redirects, and redact tokens in debug/log output.
