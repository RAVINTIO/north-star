# Design - 0000068-p1-manifest-phase

## Feature
- Problem: Check 10 in `build-log-check.mjs` counts the P1 component manifest and data contract as P2 artifacts. A P1 that writes them more than 60 s before P2 opens then fails ship.
- Adoption mode: standard-iterative (signal: pack source beside the 0000061 archive)
- Feature ID: 0000068-p1-manifest-phase
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.14.0 to 0.15.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I archive a run whose P1 wrote a component manifest, so that ship ends without a false finding.
- Acceptance criteria confirmed: 3
  - AC-1: A commit of `src/demo/component.yml` 90 s before the P2 `Start` gives no P2 finding.
  - AC-2: A commit of `src/app.js` before the P2 `Start` still gives the finding.
  - AC-3: The full suite passes.
- Constraints: P2 always writes code or tests outside the two carved-out paths.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: no change to inputs. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one path list, its comment, and one test

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `scripts/build-log-check.mjs`.
- Data ownership: none.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the P2 path list, its comment, a test, and ADR-0052.
- Out: moving the manifest writes to P2, which the report's option 3 names.
- Deferred: nothing deferred.

## Assumptions
- P2 always commits code or tests outside `src/*/component.yml` and `src/*/docs/`. Impact if wrong: check 10 skips P2 for a docs-only P2.

## Risks
- A P2 that only updates the manifest loses the start-time check. Likelihood: low. Impact: low. The check is a timing guard only.

## Dependencies
- Upstream: `build-log-check.mjs` check 10 (0000576).
- Downstream: `run-archive.mjs`, which gates on the check.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - p2-paths | ravintio-implement | One path list with node:test cases |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 11:31 p.m. UTC
