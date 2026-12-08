# Design - 0000063-inline-docs-pass

## Feature
- Problem: P3 dispatches a fresh-context subagent for every docs edit pass. A pass over one ADR and an index row costs about 40,000 tokens.
- Adoption mode: standard-iterative (signal: pack source beside the 0000062 archive)
- Feature ID: 0000063-inline-docs-pass
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.16.0 to 0.17.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I run a small docs edit pass inline, so that a small diff spends no subagent tokens.
- Acceptance criteria confirmed: 3
  - AC-1: The validate skill runs the pass inline when the changed docs add fewer than 30 lines, by `git diff --numstat`.
  - AC-2: A larger pass still dispatches the fresh-context subagent.
  - AC-3: The skill bodies stay under the cap, and the full suite passes.
- Constraints: the skill bodies stay under the 62,100-character cap.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable
- Availability target: not applicable
- Scalability target: not applicable
- Security: no change to inputs. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one skill rule and one test

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `skills/ravintio-validate-and-accept/SKILL.md`.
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
- In: the docs edit pass rule, a test that pins it, and ADR-0054.
- Out: dropping the pass.
- Deferred: nothing deferred.

## Assumptions
- An inline pass catches most of what a fresh reader catches in under 30 lines. Impact if wrong: small docs keep a few more style faults.

## Risks
- The agent reviews its own prose and misses its own habits. Likelihood: medium. Impact: low. `prose-check.mjs` still runs on every changed doc.

## Dependencies
- Upstream: the docs edit pass rule (p3-docs-edit-pass).
- Downstream: every P3 run.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - inline-small-pass | ravintio-implement | One skill rule with a node:test pin |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 08 Dec 2026 @ 12:16 a.m. UTC
