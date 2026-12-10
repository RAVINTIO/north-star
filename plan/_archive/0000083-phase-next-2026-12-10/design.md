# Design - 0000083-phase-next

## Feature
- Problem: each phase change takes two script calls, `close` and `open`, with a commit between them.
- Adoption mode: standard-iterative (signal: pack source beside the 0000082 archive)
- Feature ID: 0000083-phase-next
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.34.0 to 0.35.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I close one phase and open the next in one command.
- Acceptance criteria confirmed: 3
  - AC-1: `build-log-phase.mjs next {n} --skills {s}` closes P{n} and opens P{n+1} at one time.
  - AC-2: `next` takes the `close` count flags and the `open` flags.
  - AC-3: The phase-invocation rules name `next`.
- Constraints: the skill bodies stay at or under 62,100 characters.
- Integrations: none.

## Architecture Layer
- Latency target: the script ends in under 2 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The script writes the build log only. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the script prints the complete line and the new block heading.
- Cost boundary: one script command, one reference rule, tests, and one overview clause

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`.
- Data ownership: the script writes `plan/current/build-log.md`.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: a `next` command in `build-log-phase.mjs`, the phase-invocation rule, tests, the overview, and ADR-0069.
- Out: removing `open` and `close`. P0 still opens from `run-start.mjs`, and P4 closes from `summary`.
- Deferred: nothing deferred.

## Assumptions
- One commit can hold both the close and the open. Impact if wrong: the start check fails, and the agent commits the close first.

## Risks
- A failed `open` leaves the closed block alone. Likelihood: low. Impact: low. The script checks both before it writes.

## Dependencies
- Upstream: `build-log-phase.mjs`.
- Downstream: every later run.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - phase-next | ravintio-implement | One script command and one rule with node:test tests |

## Repo Instructions
None

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 05:24 AM UTC
