# Design - 0000071-loop-continue

## Feature
- Problem: the agent ends its turn while a roadmap row is still open. The loop then sits idle until the human asks (backlog 0000069).
- Adoption mode: standard-iterative (signal: pack source beside the 0000067 archive)
- Feature ID: 0000071-loop-continue
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.21.0 to 0.22.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the human, I want the loop to go on after a status reply, so that no planned row sits idle.
- Acceptance criteria confirmed: 4
  - AC-1: With `status: active` and a `planned` or `active` roadmap row, `loop-continue.mjs` prints a block decision that names the row.
  - AC-2: The hook prints nothing when the north star reads `achieved`, when no row is open, or when `stop_hook_active` is true.
  - AC-3: The hook prints nothing when the last reply's first line holds `Blocked:` or `Question:`, or when `plan/current/pause.md` or `park.md` exists.
  - AC-4: `setup.sh` and `setup.ps1` wire the hook under Stop, and north-star Step 3 names the status-line rule and the `/clear` stop.
- Constraints: the skill bodies stay under 62,100 characters.
- Integrations: the Claude Code Stop hook payload.

## Architecture Layer
- Latency target: the hook decides in under 1 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The hook reads two plan files and the transcript, and writes nothing. Data classification: internal.
- Data privacy: the block reason holds a feature id and no message text.
- Observability: standard defaults
- Cost boundary: one hook, its wiring, one test file, and one skill line

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, which gains `hooks/enforcement/loop-continue.mjs`.
- Data ownership: the hook reads `plan/north-star.md` and `plan/roadmap.md` and owns no data.
- Deployment: ships in the pack. Setup copies it to `.claude/hooks/enforcement/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the hook, its wiring in both setup scripts and the install list, and the local settings entry.
- In: tests, the Step 3 line, the hook standard, and ADR-0058.
- Out: a stop the human asks for in chat with no pause or park file. `stop_hook_active` lets the second stop through.
- Deferred: nothing deferred.

## Assumptions
- Claude Code sets `stop_hook_active` on a stop that follows a Stop hook block. Impact if wrong: the hook blocks again until the agent writes a Question: line.

## Risks
- The hook blocks a stop the human wanted. Likelihood: low. Impact: low. The second stop passes through `stop_hook_active`.

## Dependencies
- Upstream: `guard-run.mjs` in advisory mode.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - loop-continue | ravintio-implement | One hook with node:test tests and setup wiring |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 09 Dec 2026 @ 03:43 a.m. UTC
