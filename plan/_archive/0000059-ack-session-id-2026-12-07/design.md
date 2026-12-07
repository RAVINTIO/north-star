# Design - 0000059-ack-session-id

## Feature
- Problem: `run-start.mjs` writes a time to the ack. The strict-mode banner then fires once in each run and costs a response.
- Adoption mode: standard-iterative (signal: pack source beside the 0000058 archive)
- Feature ID: 0000059-ack-session-id
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.11.0 to 0.12.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I start a run with an ack that holds the session id, so that the strict-mode banner stays silent.
- Acceptance criteria confirmed: 3
  - AC-1: With `CLAUDE_CODE_SESSION_ID` set to a valid id, `run-start.mjs` writes that id to `plan/.orchestrator-ack`.
  - AC-2: With the variable unset, empty, or malformed, the script writes the run time, as before.
  - AC-3: The rule `p0-start-strict-ack` says that `run-start.mjs` writes the ack, and the full suite passes.
- Constraints: the ack still holds one line.
- Integrations: the Claude Code Bash environment.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: the script accepts only letters, digits, and hyphens, up to 80 characters. Any other value falls back to the time. Data classification: internal.
- Data privacy: a session id is not personal data. 0000058 already committed one in the ack.
- Observability: standard defaults
- Cost boundary: one script, one test file, one rule in two copies

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `scripts/run-start.mjs` changes.
- Data ownership: `run-start.mjs` owns the content of `plan/.orchestrator-ack` at run start.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the ack write in `run-start.mjs`, its tests, rule `p0-start-strict-ack` in both copies, and ADR-0049.
- Out: the presence hook, which already reads the ack correctly.
- Deferred: nothing deferred.

## Assumptions
- Claude Code sets `CLAUDE_CODE_SESSION_ID` in the Bash environment to the hook's `session_id`. Impact if wrong: the banner still fires, as today.

## Risks
- Another host lacks the variable. Likelihood: medium. Impact: low. The script falls back to the time.

## Dependencies
- Upstream: `run-start.mjs` (ADR-0033).
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - ack-session-id | ravintio-implement | One script change with a node:test test |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 11:08 p.m. UTC
