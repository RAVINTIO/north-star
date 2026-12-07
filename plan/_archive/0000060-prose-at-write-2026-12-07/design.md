# Design - 0000060-prose-at-write

## Feature
- Problem: The prose rules run only at commit. A breach then stops the rest of a chained command and costs a response.
- Adoption mode: standard-iterative (signal: pack source beside the 0000059 archive)
- Feature ID: 0000060-prose-at-write
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.12.0 to 0.13.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I see a prose breach in a build-log line before the script writes it, so that no commit block follows.
  - US-002: As the agent, I see the prose breaches of a Markdown file right after I write it, so that I fix them first.
- Acceptance criteria confirmed: 4
  - AC-1: `build-log-phase.mjs line` exits 2 and names each breach when the written line breaks a prose rule. The log stays unchanged.
  - AC-2: A clean line writes as before.
  - AC-3: After a Write or Edit of an in-scope Markdown file, the hook `prose-on-write.mjs` prints each breach above the file's baseline as context. A clean file prints nothing.
  - AC-4: `setup.sh` wires the hook for Write and Edit, and the full suite passes.
- Constraints: the hook is advisory and never blocks.
- Integrations: the Claude Code PostToolUse hook event.

## Architecture Layer
- Latency target: the hook ends in under 1 second for a file of 1,000 lines
- Availability target: not applicable
- Scalability target: not applicable
- Security: the hook reads only the file the tool wrote, and only inside the project root. It prints rule names, line numbers, and the rule detail. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one script change, one new hook, the setup wiring, and tests

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`: `scripts/build-log-phase.mjs`, `hooks/enforcement/prose-on-write.mjs`, and `setup.sh`.
- Data ownership: none. Both checks read and write no new data.
- Deployment: ships in the pack. Setup copies the hook to `.claude/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the line check, the new hook, its setup wiring, the local settings entry, tests, and ADR-0050.
- Out: the commit subject length, which the `commit-msg` hook already checks at the earliest point. Text written by a Bash heredoc, which the commit hook still checks.
- Deferred: nothing deferred.

## Assumptions
- Claude Code sends `tool_input.file_path` to PostToolUse hooks for Write and Edit. Impact if wrong: the hook prints nothing.

## Risks
- A noisy hook adds context on each write. Likelihood: low. Impact: low. It prints only on a breach.

## Dependencies
- Upstream: `prose-rules.mjs` and `prose-check.mjs`.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - line-check | ravintio-implement | One script change with node:test tests |
| REQ-002 - prose-on-write | ravintio-implement | One new advisory hook with node:test tests |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 11:15 p.m. UTC
