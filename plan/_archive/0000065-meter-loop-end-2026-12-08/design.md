# Design - 0000065-meter-loop-end

## Feature
- Problem: the token meter ends its window at the latest phase End, the merge time. It skips the close-run wait, the merge records, and the loop-end report.
- Adoption mode: standard-iterative (signal: pack source beside the 0000064 archive)
- Feature ID: 0000065-meter-loop-end
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.18.0 to 0.19.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I meter the post-merge work with `--until`, so that a re-measure counts the whole run.
- Acceptance criteria confirmed: 3
  - AC-1: With `--until {time}`, a response after the latest End and before that time counts under a `post-merge` row.
  - AC-2: Without `--until`, the meter counts as before.
  - AC-3: An `--until` with no value, a bad time, or a time before the latest End refuses with exit 2.
- Constraints: the output holds counts only.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: the new flag takes a time only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one flag, its tests, and one doc line

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `scripts/token-meter.mjs`, `docs/token-meter.md`.
- Data ownership: none.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- plan/
- docs/
- product.yml

## Scope
- In: the `--until` flag, the `post-merge` row, tests, the meter doc, and ADR-0056.
- Out: reading the next run's start by itself.
- Deferred: nothing deferred.

## Assumptions
- The agent knows when the post-merge work ends. Impact if wrong: the row holds too much or too little.

## Risks
- A late `--until` counts the next run's work. Likelihood: medium. Impact: medium. The doc names the next run's Pipeline start as the bound.

## Dependencies
- Upstream: `token-meter.mjs` (0000043).
- Downstream: the re-measure records in `plan/token-baseline.md`.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - until-flag | ravintio-implement | One flag with node:test cases |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 08 Dec 2026 @ 12:27 a.m. UTC
