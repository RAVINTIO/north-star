# Design - 0000054-remeasure-run-3

## Feature
- Problem: The agent has not measured a small run since the context cut, so it cannot show whether that cut lowered the mean per response.
- Adoption mode: standard-iterative (signal: pack source beside the 0000053 archive)
- Feature ID: 0000054-remeasure-run-3
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.8.0 to 0.9.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter one more one-line change, so that I can compare the context cut with the baseline and with 0000051.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds this run's meter table and its change from the baseline total and from 0000051, with the mean per response. Each phase shows a non-zero response count.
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
- In: one line in `ravintio-north-star/docs/token-meter.md`, and the comparison in `plan/token-baseline.md` after the merge (ADR-0039, ADR-0042).
- Out: any further token cut, and backlogs 0000055 and 0000056.
- Deferred: nothing deferred.

## Assumptions
- The meter reads the current transcript format - impact if wrong: phases read 0 responses. The run then records a failure, not a number.

## Risks
- The strict-mode banner fired during P0 and cost one extra response. Likelihood: high. Impact: low. The record notes it.
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` (0000043), the baseline (0000044), the second re-measure (0000051), and the context cut (0000053).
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
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 05:50 p.m. UTC
