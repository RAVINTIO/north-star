# Design - 0000053-context-cut

## Feature
- Problem: Each response re-reads six pack skill bodies, about 16,800 tokens. They are the largest source of context per response that the pack owns.
- Adoption mode: standard-iterative (signal: pack source beside the 0000051 archive)
- Feature ID: 0000053-context-cut
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.7.0 to 0.8.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I load shorter skill bodies, so that each response re-reads less text.
- Acceptance criteria confirmed: 3
  - AC-1: The six bodies hold at most 53,296 characters in total, 80% of 66,620.
  - AC-2: Each moved section sits verbatim in a `references/` file of its skill, and a Pack Index row names its trigger and file.
  - AC-3: The full suite passes, and the `.claude/skills` copies match the pack.
- Constraints: no rule changes meaning. Text moves or loses repeats only.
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
- Components: `ravintio-north-star`, whose six skill bodies shrink.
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
- In: the bodies of ravintio-north-star, ravintio-orchestrator, ravintio-plan, ravintio-implement, ravintio-validate-and-accept, and ravintio-ship. Their new reference files. Tests that read a moved rule. One cap test.
- Out: the skill listing and the harness context. The ack fix in `run-start.mjs` goes to the backlog.
- Deferred: Bash output size, the second largest source.

## Assumptions
- A section that applies only on a trigger can wait for its trigger - impact if wrong: the agent misses a rule. Each Pack Index row names the trigger.

## Risks
- A test reads a rule from the body file. Likelihood: high. Impact: low. The P1 test impact scan lists each one.
- Moved text loses its trigger. Likelihood: medium. Impact: medium. Each move gets a Pack Index row.

## Dependencies
- Upstream: ADR-0038 (the first move), ADR-0042 (this row).
- Downstream: row 8 measures the cut.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - context-cut | ravintio-implement | Text moves checked by the suite and a cap test |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 04:48 p.m. UTC
