# Design - 0000066-remeasure-run-5

## Feature
- Problem: The agent has not measured a small run since the review fixes in rows 11 to 18. It cannot show what they did to the total.
- Adoption mode: standard-iterative (signal: pack source beside the 0000065 archive)
- Feature ID: 0000066-remeasure-run-5
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.19.0 to 0.20.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter one more one-line change, so that I can compare the review fixes with the baseline and with 0000058.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds this run's meter table, with and without `--until`, and its change from the baseline and from 0000058.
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
- In: one line in `ravintio-north-star/docs/token-meter.md`, and the comparison in `plan/token-baseline.md` after the merge (ADR-0039, ADR-0044, ADR-0056).
- Out: any further token cut, and backlogs 0000069 and 0000070.
- Deferred: nothing deferred.

## Assumptions
- The meter reads the current transcript format. Impact if wrong: phases read 0 responses. The run then records a failure, not a number.

## Risks
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.
- The session carries a compacted summary, so the mean reads high. Likelihood: high. Impact: medium. The record says so (ADR-0047 rule 2).

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` (0000043), the baseline (0000044), the fourth re-measure (0000058), and the fixes in rows 11 to 18.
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
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 08 Dec 2026 @ 12:33 AM UTC
