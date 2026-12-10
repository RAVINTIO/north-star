# Design - 0000079-ship-draft

## Feature
- Problem: P4 took 12 of the 50 responses in 0000078. The agent wrote the changelog, the build report, and the PR body by hand, though a like run held nearly the same text.
- Adoption mode: standard-iterative (signal: pack source beside the 0000091 archive)
- Feature ID: 0000079-ship-draft
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.30.0 to 0.31.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I draft the changelog and build report from a like run, so P4 takes fewer responses.
  - US-002: As the agent, I write the PR request with one command, so the checks and the body need no hand steps.
- Acceptance criteria confirmed: 3
  - AC-1: `ship-draft.mjs {id} --from {archive}` writes the changelog and the build report sections, with ids and versions swapped, and prints `Review:` lines.
  - AC-2: `ship-draft.mjs {id} --pr {file} --title {text}` writes the request JSON from the archive, and refuses on attribution or a credential pattern.
  - AC-3: Ship Steps 1, 6, and 9 name the script, and the skill bodies stay under their cap.
- Constraints: the skill bodies stay at or under 62,100 characters.
- Integrations: `check-attribution.mjs`.

## Architecture Layer
- Latency target: each mode ends in under 2 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The script writes only to `plan/` and the named request file. It never prints a matched credential. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the script prints each file it writes.
- Cost boundary: one new script, its tests, the ship skill text, and one overview sentence

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, which gains `scripts/ship-draft.mjs`.
- Data ownership: the ship phase owns the changelog, the build report, and the PR request.
- Deployment: ships in the pack. Setup copies the skill to `.claude/skills/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: `scripts/ship-draft.mjs` with draft and PR modes, its tests, ship Steps 1, 6, and 9, the local skill copy, one overview sentence, and ADR-0065.
- Out: drafts for P1 and P3 (row 33).
- Deferred: nothing deferred.

## Assumptions
- A like run's changelog sits at `plan/changelog/{old-id}-*.md`. Impact if wrong: the draft mode writes no changelog and says so.

## Risks
- A draft keeps a stale fact from the like run. Likelihood: medium. Impact: low. The script prints a `Review:` line for each line that names another id.

## Dependencies
- Upstream: `p0-draft.mjs` (ADR-0062), `run-archive.mjs`, and `check-attribution.mjs`.
- Downstream: rows 33 and 37 use the script.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - ship-draft | ravintio-implement | One script mode with node:test tests |
| REQ-002 - pr-request | ravintio-implement | One script mode with node:test tests |
| REQ-003 - ship-skill-text | ravintio-implement | Skill text under a size cap |

## Repo Instructions
None

## Confirmation



Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 04:53 AM UTC
