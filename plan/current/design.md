# Design - 0000084-meter-loop-tail

## Feature
- Problem: no meter covers the loop end, from the last record through the final merge.
- Adoption mode: standard-iterative (signal: pack source beside the 0000083 archive)
- Feature ID: 0000084-meter-loop-tail
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.35.0 to 0.36.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter the loop end through its final merge, so the report shows its cost.
- Acceptance criteria confirmed: 3
  - AC-1: `token-meter.mjs --until now` reads the clock, so no one types a time.
  - AC-2: The review report template holds a `## Loop tail` section with the meter command after the final merge.
  - AC-3: The section takes the last run's post-merge row as the loop tail.
- Constraints: the skill bodies stay at or under 62,100 characters.
- Integrations: none.

## Architecture Layer
- Latency target: the meter keeps its current speed.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The meter prints counts only. Data classification: internal.
- Data privacy: no message text leaves the transcripts.
- Observability: the meter prints its table.
- Cost boundary: one flag value, one template section, tests, and one meter doc line

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`.
- Data ownership: the meter reads transcripts and writes nothing.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: `--until now`, the `## Loop tail` template section, tests, the meter doc, and ADR-0070.
- Out: a repo record of the loop tail. The final merge leaves no PR to carry one.
- Deferred: nothing deferred.

## Assumptions
- The loop end runs in the same transcript folder as the last run. Impact if wrong: the tail row reads 0.

## Risks
- The tail row counts a later session. Likelihood: low. Impact: low. The meter runs at once after the merge.

## Dependencies
- Upstream: `token-meter.mjs` (ADR-0036, ADR-0056).
- Downstream: the loop end after row 40.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - until-now | ravintio-implement | One flag value with node:test tests |
| REQ-002 - loop-tail | ravintio-implement | One template section with a test |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 05:29 AM UTC
