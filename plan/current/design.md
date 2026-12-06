# Design - 0000043-token-meter

## Feature
- Problem: The agent cannot tell how many input tokens a pipeline run uses, so it cannot show that a change cuts them.
- Adoption mode: standard-iterative (signal: pack source and ADRs in the repo, empty archive after the import)
- Feature ID: 0000043-token-meter
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.1.0 to 0.2.0 (minor, a new script)

## Product Layer
- User stories:
  - US-001: As the agent, I run one script on a build log, so that I get a run's input tokens per phase.
- Acceptance criteria confirmed: 5
  - AC-1: The script sums uncached, cache-read, and cache-write input tokens apart, and prints a total.
  - AC-2: It places each response in the phase whose build-log Start and End hold its timestamp.
  - AC-3: It reads subagent transcripts in `{session}/subagents/` as well as the main session files.
  - AC-4: It counts each `message.id` once, and leaves out responses outside the run window.
  - AC-5: It exits 2 with one stderr line if the build log or the transcript folder cannot be read.
- Constraints: Node built-ins only, as in every pack script.
- Integrations: the Claude Code transcript files under `~/.claude/projects/`.

## Architecture Layer
- Latency target: under 5 s for a 10 MB transcript folder on a laptop
- Availability target: not applicable (local script)
- Scalability target: not applicable
- Security: no auth. The script reads local transcripts and prints counts only. It never prints message text. Data classification: internal.
- Data privacy: no regulated data. Output holds token counts only.
- Observability: standard defaults (stdout table, stderr on refusal)
- Cost boundary: not constrained

## Engineering Layer
- Stack: javascript / node / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, which gains `scripts/token-meter.mjs`.
- Data ownership: the script reads transcripts and the build log and writes nothing.
- Deployment: ships in the pack.
- API versioning: not applicable
- Command: `node ravintio-north-star/scripts/token-meter.mjs {build-log} [--transcripts {dir}] [--json]`
  - The default folder is `~/.claude/projects/{slug}`. The slug is the working directory with each `/` and `.` replaced by `-`.
  - The run window runs from the Pipeline start to the latest phase End. A `pending` End reads as now.
  - A response inside the window but outside every phase block counts under `between phases`.

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the meter script, its test, its doc page, and the component manifest entry.
- Out: a baseline measurement (row 2), any token cut (row 3), cost in currency.
- Deferred: nothing deferred.

## Assumptions
- Claude Code keeps the transcript format seen on 2026-12-06 - impact if wrong: counts read zero, and the test fixtures no longer match real files.

## Risks
- Transcript format change. Likelihood: medium. Impact: medium. The script reports zero responses rather than a wrong number.
- Clock skew between build-log times and transcript times. Likelihood: low. Impact: low. Both come from the same machine clock in UTC.

## Dependencies
- Upstream: Claude Code transcript files.
- Downstream: `0000044-baseline-run` and `0000045-first-token-cut` use the meter.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - token-meter | ravintio-implement | One script with a node:test suite through the TDD loop |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 06 Dec 2026 @ 11:51 PM UTC
