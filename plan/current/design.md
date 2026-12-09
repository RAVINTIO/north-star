# Design - 0000073-read-ranges

## Feature
- Problem: The agent reads whole files with `cat` and then uses a few lines. Whole-file reads made 32.3% of its Bash output (backlog 0000070).
- Adoption mode: standard-iterative (signal: pack source beside the 0000072 archive)
- Feature ID: 0000073-read-ranges
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.23.0 to 0.24.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I read a line range in place of a whole file, so that each response re-reads less context.
- Acceptance criteria confirmed: 3
  - AC-1: The boot template and `CLAUDE.md` hold a `Read ranges` rule that names `grep -n` and a copy through `sed`.
  - AC-2: The boot template stays under its 4,100-character cap.
  - AC-3: The full suite passes.
- Constraints: the boot template cap from ADR-0046.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (rule text)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: the boot template stays at or under 4,100 characters

## Engineering Layer
- Stack: markdown / node:test (existing suite) / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose boot template gains the rule and loses two lines.
- Data ownership: none.
- Deployment: ships in the pack. Setup copies the boot template to `CLAUDE.md`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- CLAUDE.md
- plan/
- docs/
- product.yml

## Scope
- In: the `Read ranges` rule, the two cuts, and one test (ADR-0059).
- Out: a hook that blocks a whole-file read, and backlog 0000075.
- Deferred: nothing deferred.

## Assumptions
- The agent follows a boot rule without a hook. Impact if wrong: row 24 shows no fall in Bash output, and a hook follows.

## Risks
- A cut removes a rule the agent still needs. Likelihood: low. Impact: low. Orchestrator Hard Limit 8 keeps the grouping rule.

## Dependencies
- Upstream: the boot cap test (0000057).
- Downstream: row 24 re-measures this rule.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - read-ranges | ravintio-implement | One rule and one test |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 09 Dec 2026 @ 09:10 PM UTC
