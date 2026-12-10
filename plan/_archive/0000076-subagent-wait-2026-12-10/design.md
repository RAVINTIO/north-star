# Design - 0000076-subagent-wait

## Feature
- Problem: the agent ends a turn to wait on a background subagent. The `loop-continue` hook blocks that stop, and each block costs one response (backlog 0000075).
- Adoption mode: standard-iterative (signal: pack source beside the 0000074 archive)
- Feature ID: 0000076-subagent-wait
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.25.0 to 0.26.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I end a turn while a subagent runs, so that the wait costs no extra response.
- Acceptance criteria confirmed: 3
  - AC-1: With an open row, a launched subagent with no task notification lets the stop through.
  - AC-2: With an open row, the hook still blocks once each launched subagent has its notification, or when no subagent launched.
  - AC-3: The hook standard and the architecture overview name the pending subagent pass.
- Constraints: the skill bodies stay under their cap. The hook reads the transcript once.
- Integrations: the Claude Code Stop hook payload and the session transcript.

## Architecture Layer
- Latency target: the hook decides in under 1 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The hook reads two plan files and the transcript, and writes nothing. Data classification: internal.
- Data privacy: the block reason holds a feature id and no message text.
- Observability: standard defaults
- Cost boundary: one hook change, its tests, and two doc lines

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `hooks/enforcement/loop-continue.mjs` gains the pending subagent pass.
- Data ownership: the hook reads `plan/north-star.md`, `plan/roadmap.md`, and the transcript, and owns no data.
- Deployment: ships in the pack. Setup copies it to `.claude/hooks/enforcement/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the pending subagent pass in the hook and its local copy, tests, the hook standard line, the overview line, and ADR-0061.
- Out: background Bash commands. A long-lived server would let every stop through.
- Deferred: nothing deferred.

## Assumptions
- A finished subagent always adds a `<task-notification>` that names its tool-use id. Impact if wrong: the hook lets stops through for the rest of the session.

## Risks
- A stopped subagent leaves no notification, so the loop may stop early. Likelihood: low. Impact: medium. The human restarts the loop with one message.

## Dependencies
- Upstream: `loop-continue.mjs` (0000071).
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - subagent-wait | ravintio-implement | One hook change with node:test tests |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 02:13 AM UTC
