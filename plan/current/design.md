# Design - 0000078-remeasure-run-9

## Feature
- Problem: 0000076 added the subagent wait and 0000077 cut the P0 responses. This run measures both after `/clear`, against 0000074, 0000072, and 0000058.
- Adoption mode: standard-iterative (signal: pack source beside the 0000077 archive)
- Feature ID: 0000078-remeasure-run-9
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.27.0 to 0.28.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter a one-line change in a session started after `/clear`, so its mean shows the effect of both changes.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds this run's meter table, with and without `--until`, and its change from the baseline, from 0000058, 0000072, and 0000074. It also holds the P0 response count against the 28 in 0000074.
- Constraints: one session in the project folder during the run.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (doc change)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The baseline file holds token counts only, never message text. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one changed line outside `plan/` and `docs/adr/`

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose meter doc gains one line.
- Data ownership: the north-star loop owns `plan/token-baseline.md`.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: one line in `ravintio-north-star/docs/token-meter.md`, and the comparison in `plan/token-baseline.md` after the merge (ADR-0039, ADR-0044, ADR-0056, ADR-0060, ADR-0062).
- Out: any further token cut.
- Deferred: nothing deferred.

## Assumptions
- The meter reads the current transcript format. Impact if wrong: phases read 0 responses. The run then records a failure, not a number.

## Risks
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.
- The `loop-continue` hook adds a response at a stop. Likelihood: low. Impact: low. The record names any such response.

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` (0000043) and the baseline (0000044). Also the re-measures 0000058, 0000072, and 0000074, the subagent wait (0000076), and the P0 cut (0000077).
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - remeasure-run | ravintio-implement | One doc line, checked by the prose check and the existing suite |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 04:14 a.m. UTC
