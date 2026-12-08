# Design - 0000064-bash-output

## Feature
- Problem: the merge command prints about 50 lines for each run, because gh pulls `main` into the local checkout. That output is 12.2% of this session's Bash output and the largest source the pack owns.
- Adoption mode: standard-iterative (signal: pack source beside the 0000063 archive)
- Feature ID: 0000064-bash-output
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.17.0 to 0.18.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I detach HEAD before the merge, so that gh prints no pulled file list.
- Acceptance criteria confirmed: 3
  - AC-1: North-star Step 5 item 4 runs `git checkout -q --detach` before the merge.
  - AC-2: The merge of this run's PR prints no file list.
  - AC-3: The skill bodies stay under the cap, and the full suite passes.
- Constraints: the skill bodies stay under the 62,100-character cap.
- Integrations: GitHub through `gh`.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: no change to inputs. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one Step 5 line, one test, one backlog entry

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `skills/ravintio-north-star/SKILL.md`.
- Data ownership: none.
- Deployment: ships in the pack. The `.claude/` copy matches.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: Step 5 item 4, a test, ADR-0055, and a backlog entry for a read rule.
- Out: a rule for the agent's own file reads, which hold 57% of the Bash output. It needs room in a capped body.
- Deferred: the read rule, as a backlog entry.

## Assumptions
- gh pulls `main` only when the PR branch is the current branch. Impact if wrong: the output stays long. The P4 merge of this run checks it.

## Risks
- A detached HEAD confuses a later step. Likelihood: low. Impact: low. Step 5 item 6 checks out the next branch at once.

## Dependencies
- Upstream: north-star Step 5.
- Downstream: every merge.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - detach-before-merge | ravintio-implement | One skill line with a node:test pin |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 08 Dec 2026 @ 12:22 a.m. UTC
