# Design - 0000061-post-merge-traps

## Feature
- Problem: Three post-merge traps each cost a response in this session. The text that leads the agent into them sits in north-star Step 5 and the merge-guard message.
- Adoption mode: standard-iterative (signal: pack source beside the 0000060 archive)
- Feature ID: 0000061-post-merge-traps
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.13.0 to 0.14.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I pass the right SHA and a bare merge command after CI, so that no post-merge step fails.
  - AC-2: The guard message and rule `ob-hook-merge-guard` name two search routes: the Grep tool, or a read that names no merge command.
- Acceptance criteria confirmed: 3
  - AC-1: North-star Step 5 says that `{sha}` is the PR head commit from the create call, never the squash commit. Item 4 bans a pipe or a redirect on the merge.
  - AC-2: The guard message and rule `ob-hook-merge-guard` say to use the Grep tool, or a read whose text names no merge command.
  - AC-3: The tests pin the new text, and the full suite passes.
- Constraints: the guard still allows only the two shapes.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: the guard logic stays the same. Only its message changes. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: skill text, one hook message, one standard rule, and two test assertions

## Engineering Layer
- Stack: Markdown and Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `skills/ravintio-north-star/SKILL.md`, `hooks/enforcement/merge-guard.mjs`, `standards/hook-enforcement.md`.
- Data ownership: none.
- Deployment: ships in the pack. Setup copies the skill and the hook to `.claude/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: Step 5 text, the guard message, the hook rule, their tests, and ADR-0051.
- Out: the guard's match logic.
- Deferred: nothing deferred.

## Assumptions
- The PR create call returns `head.sha`. Impact if wrong: Step 5 names a field that the agent cannot read.

## Risks
- A message change breaks a pinned test that the scan missed. Likelihood: low. Impact: low. The full suite runs before P3.

## Dependencies
- Upstream: `merge-guard.mjs` and `post-squash.mjs`.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - step-five-text | ravintio-implement | Skill text, checked by a rule test |
| REQ-002 - guard-search-route | ravintio-implement | One message string and its pins |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 11:25 p.m. UTC
