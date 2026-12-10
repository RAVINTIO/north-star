# Design - 0000085-subagent-live-check

## Feature
- Problem: the subagent wait from 0000076 has never met a real transcript.
- Adoption mode: standard-iterative (signal: pack source beside the 0000084 archive)
- Feature ID: 0000085-subagent-live-check
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.36.0 to 0.37.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I end a turn while a background subagent works, so the wait costs no response.
- Acceptance criteria confirmed: 3
  - AC-1: The run launches a background subagent for the docs edit pass and ends its turn while it works.
  - AC-2: Fed this session's transcript during the wait, the hook exits 0 and writes no block.
  - AC-3: A regression test holds the real line shapes from this session, with no message text.
- Constraints: the skill bodies stay at or under 62,100 characters.
- Integrations: the Agent tool.

## Architecture Layer
- Latency target: the hook ends in under 1 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The fixture keeps line shapes and drops message text. Data classification: internal.
- Data privacy: no transcript text enters the repo.
- Observability: the build log records the launch, the hook result, and the notification.
- Cost boundary: one live check, one test fixture, and ADR-0071

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`.
- Data ownership: the hook reads the transcript and writes nothing.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the live subagent wait, a regression test from the real line shapes, and ADR-0071.
- Out: a change to the hook, unless the live check finds a defect.
- Deferred: nothing deferred.

## Assumptions
- The host writes the launch result and the notification to the session transcript. Impact if wrong: the hook blocks, and the run fixes it.

## Risks
- The hook blocks the wait and costs one response. Likelihood: low. Impact: low. The run then fixes the hook in this row.

## Dependencies
- Upstream: `loop-continue.mjs` (ADR-0061).
- Downstream: any later run that dispatches a subagent.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - live-wait | ravintio-implement | A live check with a node:test regression test |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 05:35 AM UTC
