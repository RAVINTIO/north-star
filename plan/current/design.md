# Design - 0000088-light-context

## Feature
- Problem: Each P1 to P4 response of a light-track run re-reads the four phase skill bodies, 35,567 characters. The run uses a small part of each.
- Adoption mode: standard-iterative (signal: pack source beside the 0000087 archive)
- Feature ID: 0000088-light-context
- Discovery: see `plan/current/discovery.md`
- Track: light. The change edits two reference files, adds one test, and adds no component or schema.
- Version: 0.39.0 to 0.40.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent on a light run, I read one short section for P1 to P4, so that each later response re-reads less.
- Acceptance criteria confirmed: 3
  - AC-1: `orchestrator-light-discovery.md` holds a `## Light run: P1 to P4` section of at most 7,000 characters. It names the draft, marker, check, archive, PR, and merge commands.
  - AC-2: `orchestrator-phase-invocation.md` tells a light run to read that section in place of the four phase skills. If a check fails, a hook blocks, or the run needs a subagent, the agent loads that phase's skill.
  - AC-3: The full suite passes with the body caps unchanged.
- Constraints: the change adds no skill body text, because `body-trim.test.mjs` leaves 9 characters.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (doc change)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The section holds commands and rules only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the build log records `ravintio-orchestrator (light run)` under Skills loaded from P1 to P4.
- Cost boundary: the light-run section stays at most 7,000 characters, under 20% of the four phase bodies.

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose orchestrator references gain the light-run section and the exception.
- Data ownership: none.
- Deployment: ships in the pack. The `.claude/skills` copy gets the same two files.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the light-run section, the phase invocation exception, a test, the `.claude` copies, and one line in `docs/architecture-overview.md`.
- Out: a cut to the P0 bodies or `CLAUDE.md`. The re-measure, which row 40 runs.
- Deferred: nothing deferred.

## Assumptions
- A light run on the happy path needs no phase body rule beyond the section. Impact if wrong: the run misses a step. The fallback loads the phase skill on any failure, and the build-log check still runs at ship.

## Risks
- The section drifts from the phase skills when a later run changes them. Likelihood: medium. Impact: medium. The test pins the commands the section names.
- A light run misses a rule that only the phase body holds. Likelihood: low. Impact: medium. The checks and hooks still run, and a failure loads the phase skill.

## Dependencies
- Upstream: the draft scripts `p0-draft.mjs` and `ship-draft.mjs` (0000079 to 0000082), and `build-log-phase.mjs next` (0000083).
- Downstream: row 40 measures this cut.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - light-run section | ravintio-implement | Two reference edits and one test |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 10:42 PM UTC
