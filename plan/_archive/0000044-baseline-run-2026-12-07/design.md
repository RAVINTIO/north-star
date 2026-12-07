# Design - 0000044-baseline-run

## Feature
- Problem: The agent has no baseline of input tokens for a very small run, so it cannot show that a later cut helps.
- Adoption mode: standard-iterative (signal: pack source beside the 0000043 archive)
- Feature ID: 0000044-baseline-run
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.2.0 to 0.3.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I run a one-line text change through the pipeline and meter it, so that later cuts have a number to beat.
- Acceptance criteria confirmed: 3
  - AC-1: `ravintio-north-star/docs/token-meter.md` holds the new line, and the prose check passes.
  - AC-2: The full suite passes.
  - AC-3: After the merge, `plan/token-baseline.md` holds the meter table for the whole run with a non-zero response count in each phase.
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
- In: one line in `ravintio-north-star/docs/token-meter.md`, and `plan/token-baseline.md` after the merge (ADR-0037).
- Out: any token cut (row 3), backlog 0000046.
- Deferred: nothing deferred.

## Assumptions
- The meter reads the current transcript format - impact if wrong: phases read 0 responses. The run then records a failure, not a number.

## Risks
- A second session in the project folder inflates the count. Likelihood: low. Impact: medium. The run uses one session.
- The meter misses P4 if run before the merge. Likelihood: low. Impact: medium. ADR-0037 runs it on the archived log after the merge.

## Dependencies
- Upstream: `ravintio-north-star/scripts/token-meter.mjs` (0000043).
- Downstream: `0000045-first-token-cut` compares against the baseline.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - baseline-run | ravintio-implement | One doc line, checked by the prose check and the existing suite |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 12:35 AM UTC
