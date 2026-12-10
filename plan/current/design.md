# Design - 0000082-p1-p3-draft

## Feature
- Problem: P1 and P3 write their files by hand, even when a like run holds files that fit with swaps.
- Adoption mode: standard-iterative (signal: pack source beside the 0000081 archive)
- Feature ID: 0000082-p1-p3-draft
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.33.0 to 0.34.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I get P1 and P3 drafts from a like run, so each phase writes fewer files by hand.
- Acceptance criteria confirmed: 3
  - AC-1: `p0-draft.mjs --phase 1` drafts the story map, the requirements, the plan, the scope, the risks, and the glossary.
  - AC-2: `p0-draft.mjs --phase 3` drafts the three P3 reports.
  - AC-3: `run-start.mjs` prints the phase form, and the plan and validate skills name it.
- Constraints: the skill bodies stay at or under 62,100 characters.
- Integrations: `prose-check.mjs`.

## Architecture Layer
- Latency target: the script ends in under 2 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The script writes `plan/current/` drafts only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the script prints each file it writes and each `Review:` line.
- Cost boundary: one script change, one print line, two skill lines, tests, and one overview sentence

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`.
- Data ownership: the script reads archives and writes drafts.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: a `--phase` flag in `p0-draft.mjs`, a `run-start.mjs` line, the plan and validate skill lines, tests, the overview, and ADR-0068.
- Out: drafts for P2 code. Code differs per run.
- Deferred: nothing deferred.

## Assumptions
- A like run's requirement names fit the new run. Impact if wrong: the agent renames the files.

## Risks
- A draft report claims a result this run did not observe. Likelihood: medium. Impact: medium. Each draft line that names an old id prints a `Review:` line, and P3 rewrites each outcome.

## Dependencies
- Upstream: `p0-draft.mjs` (ADR-0062, ADR-0066).
- Downstream: rows 37, 38, and 40 use the drafts.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - phase-drafts | ravintio-implement | One script change with node:test tests |
| REQ-002 - phase-rules | ravintio-implement | One print line and two skill lines with tests |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 05:17 AM UTC
