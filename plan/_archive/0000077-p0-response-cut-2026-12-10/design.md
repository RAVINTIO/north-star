# Design - 0000077-p0-response-cut

## Feature
- Problem: P0 of the small run took 28 responses in 0000074. Most of them read an earlier archive or looked up script usage.
- Adoption mode: standard-iterative (signal: pack source beside the 0000076 archive)
- Feature ID: 0000077-p0-response-cut
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.26.0 to 0.27.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I get the P0 facts from `run-start.mjs`, so that I skip the version, archive, and backlog reads.
  - US-002: As the agent, I draft P0 from a matching earlier run, so that I edit what differs and skip the archive reads.
  - US-003: As the agent, I read the argument form of each `build-log-phase.mjs` command from its usage, so that one call shows it.
- Acceptance criteria confirmed: 5
  - AC-1: `run-start.mjs` prints the version and the next minor, the last archive, the open backlog ids, and the skills inbox state.
  - AC-2: When an archive shares the row's slug stem, `run-start.mjs` prints a `Like run:` line and the `p0-draft.mjs` command.
  - AC-3: `p0-draft.mjs` writes `discovery.md`, `design.md`, and `feature-brief.md` with the new id and versions. It drops the confirmation line and keeps any file that exists.
  - AC-4: `p0-draft.mjs` prints each draft line that names another feature id, so the agent reviews it.
  - AC-5: `build-log-phase.mjs` with no or an unknown command prints the argument form of each command.
- Constraints: the skill bodies stay under their cap. The new output stays under 12 lines.
- Integrations: none.

## Architecture Layer
- Latency target: each script ends in under 2 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The scripts read and write files under `plan/` only. Data classification: internal.
- Data privacy: the output holds paths, ids, and versions only.
- Observability: standard defaults
- Cost boundary: two script changes, one new script, tests, and one reference line

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `scripts/` gain `p0-draft.mjs`.
- Data ownership: the orchestrator owns `plan/current/`. The scripts write there for it.
- Deployment: ships in the pack. Scripts run from `ravintio-north-star/scripts/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the `run-start.mjs` facts, `p0-draft.mjs`, the `build-log-phase.mjs` usage, tests, the P0 start reference line, the overview, and ADR-0062.
- Out: drafts for P1 to P4 artifacts. A P1 draft needs its own design.
- Deferred: nothing deferred.

## Assumptions
- Archive folders sort by feature id, so the last name is the newest run. Impact if wrong: `Last archive:` names an older run.

## Risks
- A draft carries a stale fact from the earlier run. Likelihood: medium. Impact: medium. `p0-draft.mjs` lists each line that names another feature id.

## Dependencies
- Upstream: `run-start.mjs` (ADR-0033), `build-log-phase.mjs` (ADR-0029).
- Downstream: the ninth re-measure, row 27, measures the cut.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - run-start-facts | ravintio-implement | One script change with node:test tests |
| REQ-002 - p0-draft | ravintio-implement | One new script with node:test tests |
| REQ-003 - phase-usage | ravintio-implement | One usage message with a test |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 02:20 AM UTC
