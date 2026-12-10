# Design - 0000080-p0-draft-facts

## Feature
- Problem: `p0-draft.mjs` copies facts that a later run made stale, and `run-start.mjs` names the wrong last archive. In 0000078, P0 spent 4 responses on stale facts.
- Adoption mode: standard-iterative (signal: pack source beside the 0000079 archive)
- Feature ID: 0000080-p0-draft-facts
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.31.0 to 0.32.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I get P0 drafts with the current facts, so P0 needs no fix of a stale fact.
- Acceptance criteria confirmed: 3
  - AC-1: `run-start.mjs` orders archives by their `Pipeline start`, so `Last archive:` and `Like run:` name the newest run.
  - AC-2: `p0-draft.mjs` fills the last archive, its PR, the version, the backlog, and the roadmap row, and runs the prose check on its drafts.
  - AC-3: `ship-draft.mjs` takes the `**Feature:**` title from the roadmap row.
- Constraints: the skill bodies stay at or under 62,100 characters.
- Integrations: `prose-check.mjs`.

## Architecture Layer
- Latency target: each script ends in under 2 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The scripts read `plan/` and write drafts only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: each script prints what it writes and each `Review:` line.
- Cost boundary: one shared module, three script changes, their tests, and one overview sentence

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, which gains `scripts/run-facts.mjs`.
- Data ownership: the scripts read the roadmap, the archives, and the changelogs, and own no data.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: `scripts/run-facts.mjs`, the archive order in `run-start.mjs`, the facts and prose check in `p0-draft.mjs`, the title in `ship-draft.mjs`, tests, one overview sentence, and ADR-0066.
- Out: facts a script can't read, such as comparison runs and constraining ADRs. The `Review:` lines still name them.
- Deferred: nothing deferred.

## Assumptions
- Every archived build log holds a `Pipeline start` line. Impact if wrong: that archive sorts by name, as before.

## Risks
- A fact swap hits a line that names the old archive on purpose. Likelihood: low. Impact: low. The script swaps only the lines it knows.

## Dependencies
- Upstream: `run-start.mjs` and `p0-draft.mjs` (ADR-0062), and `ship-draft.mjs` (ADR-0065).
- Downstream: rows 33 and 37 use the drafts.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - archive-order | ravintio-implement | One shared module with node:test tests |
| REQ-002 - draft-facts | ravintio-implement | One script change with node:test tests |
| REQ-003 - ship-title | ravintio-implement | One script change with node:test tests |

## Repo Instructions
None

## Confirmation




Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 05:01 AM UTC
