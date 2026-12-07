# Design - 0000057-body-trim

## Feature
- Problem: Every response re-reads `CLAUDE.md`, and each loaded skill body stays in context. Both hold waffle, change history, and descriptions of what scripts already do.
- Adoption mode: standard-iterative (signal: pack source beside the 0000054 archive)
- Feature ID: 0000057-body-trim
- Discovery: see `plan/current/discovery.md`
- Track: full
- Version: 0.9.0 to 0.10.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I load a boot file and skill bodies without overexplanation, so that each response re-reads less text.
- Acceptance criteria confirmed: 3
  - AC-1: The 11 bodies hold at most 62,100 characters, down from 69,711. `standard-boot.md` holds at most 4,100, down from 4,826.
  - AC-2: Every rule id in the bodies before the trim is still in its body.
  - AC-3: No test pins cut text, the full suite passes, and the `.claude/skills` copies match the pack.
- Constraints: no rule changes meaning. Text loses waffle, history, and script descriptions only.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (text change)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: skill text and tests only

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose 11 skill bodies and boot template shrink.
- Data ownership: not applicable.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the 11 skill bodies, `ravintio-north-star/templates/standard-boot.md`, the local `CLAUDE.md` and `.claude/skills` copies, the four tests that pin cut text, and one cap test.
- Out: reference files, standards, other templates, and backlogs 0000055 and 0000056.
- Deferred: nothing deferred.

## Assumptions
- A step that a script or hook does needs no prose - impact if wrong: the agent skips a step the script leaves out. Each script keeps its own test.

## Risks
- A cut drops a rule along with its reason. Likelihood: medium. Impact: medium. The rule-id check and the suite guard it.
- A test pins cut text. Likelihood: high. Impact: low. The trial run found four, and P1 lists them.

## Dependencies
- Upstream: ADR-0043 (the context cut), ADR-0045 (this row).
- Downstream: row 10 measures the trim.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - body-trim | ravintio-implement | Text cuts checked by the suite, a rule-id diff, and a cap test |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 07:04 p.m. UTC
