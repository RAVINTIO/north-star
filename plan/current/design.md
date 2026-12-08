# Design - 0000062-remeasure-docs-unit

## Feature
- Problem: A re-measure run changes no doc. Check 10 in `consistency-check.mjs` still demands a unit that writes under `docs/`. Runs 0000054 and 0000058 each wrote an ADR only to pass it.
- Adoption mode: standard-iterative (signal: pack source beside the 0000068 archive)
- Feature ID: 0000062-remeasure-docs-unit
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.15.0 to 0.16.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I plan a re-measure run with a living docs unit that writes `none`, so that the consistency check passes first time.
- Acceptance criteria confirmed: 3
  - AC-1: A plan whose living docs unit writes `none` passes check 10.
  - AC-2: A plan with no living docs unit, and no unit that writes under `docs/`, still fails check 10.
  - AC-3: The plan skill and `token-meter.md` name the `none` form, and the full suite passes.
- Constraints: the skill bodies stay under the 62,100-character cap.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: no change to inputs. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one check, two tests, one skill line, one doc line

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `scripts/consistency-check.mjs`, `skills/ravintio-plan/SKILL.md`, `docs/token-meter.md`.
- Data ownership: none.
- Deployment: ships in the pack. The `.claude/` copy of the skill matches.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: check 10, its tests, the plan skill line, the re-measure rule in `token-meter.md`, and ADR-0053.
- Out: removing check 10.
- Deferred: nothing deferred.

## Assumptions
- `docs-check.mjs ship` still fails a run that leaves a needed doc unchanged. Impact if wrong: a run could skip a doc with `none`.

## Risks
- A planner writes `none` to dodge a real doc update. Likelihood: low. Impact: medium. `docs-check.mjs ship` at P2 and P4 still catches it.

## Dependencies
- Upstream: check 10 (feature 0000384).
- Downstream: every P1 run.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - none-docs-unit | ravintio-implement | One check change with node:test cases |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 08 Dec 2026 @ 12:10 a.m. UTC
