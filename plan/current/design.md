# Design - 0000081-error-cuts

## Feature
- Problem: four avoidable errors each cost a response in 0000078. They are the stamp format, the same-second GREEN, a `git add` with a variable, and the zsh word split.
- Adoption mode: standard-iterative (signal: pack source beside the 0000080 archive)
- Feature ID: 0000081-error-cuts
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.32.0 to 0.33.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meet none of the four errors, so no response goes to a fix.
- Acceptance criteria confirmed: 3
  - AC-1: `build-log-phase.mjs confirm` writes the design stamp and the `Design confirmed: agent` line in any locale.
  - AC-2: `build-log-mark.mjs` waits for the next second, under the real clock, when a GREEN would share its RED's second.
  - AC-3: The boot template names literal `git add` paths and the zsh word split.
- Constraints: the skill bodies stay at or under 62,100 characters, and the boot template at or under 4,100.
- Integrations: none.

## Architecture Layer
- Latency target: each script ends in under 2 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The forced-add hook stays as it is. Data classification: internal.
- Data privacy: no regulated data.
- Observability: each script prints what it writes.
- Cost boundary: two script changes, two text changes, their tests, and one overview sentence

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`.
- Data ownership: the scripts write `plan/current/` files only.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: a `confirm` command in `build-log-phase.mjs`, the wait in `build-log-mark.mjs`, the boot line, the gate and implement rule text, tests, the overview, and ADR-0067.
- Out: a change to the forced-add hook. It blocks a variable on purpose.
- Deferred: nothing deferred.

## Assumptions
- A wait of under 1 s per GREEN costs less than a refused call. Impact if wrong: a slower P2.

## Risks
- The wait hides a GREEN marked with no check run. Likelihood: low. Impact: low. The implement rule still asks for the check.

## Dependencies
- Upstream: `build-log-phase.mjs`, `build-log-mark.mjs` (ADR-0027), and the boot template.
- Downstream: rows 33 and 37 use the scripts.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - confirm-stamp | ravintio-implement | One script command with node:test tests |
| REQ-002 - green-wait | ravintio-implement | One script change with node:test tests |
| REQ-003 - shell-rules | ravintio-implement | One boot text change with a test |

## Repo Instructions
None

## Confirmation





Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 05:10 AM UTC
