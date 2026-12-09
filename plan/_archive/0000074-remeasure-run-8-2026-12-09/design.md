# Design - 0000074-remeasure-run-8

## Feature
- Problem: 0000073 added the read-range rule. This run measures its effect after `/clear`, against 0000072 and 0000058.
- Adoption mode: standard-iterative (signal: pack source beside the 0000073 archive)
- Feature ID: 0000074-remeasure-run-8
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.24.0 to 0.25.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter a one-line change in a session started after `/clear`, so that its mean shows the read-range effect.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds this run's meter table, with and without `--until`, and its change from the baseline, from 0000058, and from 0000072.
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
- In: one line in `ravintio-north-star/docs/token-meter.md`, and the comparison in `plan/token-baseline.md` after the merge (ADR-0039, ADR-0044, ADR-0056, ADR-0057, ADR-0059).
- Out: any further token cut, and backlogs 0000070 and 0000075.
- Deferred: nothing deferred.

## Assumptions
- The meter reads the current transcript format. Impact if wrong: phases read 0 responses. The run then records a failure, not a number.

## Risks
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.
- The `loop-continue` hook adds a response at a stop. Likelihood: low. Impact: low. The record names any such response.

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` (0000043), the baseline (0000044), the fourth re-measure (0000058), the seventh re-measure (0000072), and the read-range rule (0000073).
- Downstream: row 24 compares with this run.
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
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 09 Dec 2026 @ 10:58 PM UTC
