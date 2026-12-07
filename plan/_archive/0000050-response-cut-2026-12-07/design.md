# Design - 0000050-response-cut

## Feature
- Problem: A small run spends about 56 responses, and each response re-reads the whole context. Some steps take a response of their own with no need.
- Adoption mode: standard-iterative (signal: pack source beside the 0000049 archive)
- Feature ID: 0000050-response-cut
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.5.0 to 0.6.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I join steps that need no answer between them, so that a run spends fewer responses.
- Acceptance criteria confirmed: 3
  - AC-1: The four rules name the joined steps, and the `.claude/` copies match.
  - AC-2: `baselineCommand` prints TAP, and `baseline-failures.mjs record` reads its output with exit 0.
  - AC-3: A new test pins each rule, and the full suite passes.
- Constraints: the commit cadence rules stay as they are. Each artifact still gets its own commit.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (rule text)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. No new command reads input from outside the repo. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: about 10 fewer responses in a small run. Row 6 measures it.

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`. Four skill or reference files, their `.claude/` copies, `product.yml`, and one new test.
- Data ownership: no data.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In:
  - Rule `phase-load-skill` in `orchestrator-phase-invocation.md`.
  - Rule `p3-commit-reports` in the validate-and-accept skill.
  - Rule `ship-ci-wait` in the ship skill, and Step 5 item 1 of the north-star skill.
  - Rule `p0-start-baseline` in `orchestrator-p0-start-actions.md`, and `baselineCommand` in `product.yml`.
  - One new test file.
- Out: the commit cadence rules, hooks, and the ship step order. Backlog 0000052.
- Deferred: nothing deferred.

## Assumptions
- A Skill call can share a response with a Bash call - impact if wrong: the phase start saves no response.

## Risks
- A foreground CI wait reaches the 10-minute tool limit on a slow CI. Likelihood: low. Impact: low. The rule says to run it again.
- An agent reads a joined step as leave to skip a commit. Likelihood: low. Impact: medium. Each rule keeps its commit wording.

## Dependencies
- Upstream: `ci-wait.mjs` (ADR-0025), `baseline-failures.mjs` (TAP support, ADR-0017).
- Downstream: `0000051-remeasure-run-2` measures the effect.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - response-cut | ravintio-implement | Rule text and one config line, pinned by a new node:test file |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 02:24 PM UTC
