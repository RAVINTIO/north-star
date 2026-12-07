---
title: "Discovery - 0000057-body-trim"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000057-body-trim

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000054-remeasure-run-3-2026-12-07` |
| Git pre-flight | `feat/0000057-body-trim starts at origin/main (8b5ac5c). 0000054-remeasure-run-3 merged as PR 10, and the report as PR 11` |
| Skills inbox | `empty` |
| Track | `full` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.9.0`. `docs/about.md` does not exist.
- Prior features (`plan/_archive/`):
  - `0000053-context-cut` (2026-12-07): trigger-only text moved from six skill bodies into reference files.
  - `0000054-remeasure-run-3` (2026-12-07): a mean of 95,249 tokens per response, 6.0% below the baseline.
- Constraining ADRs: ADR-0043 sets the six-body cap of 53,286 characters and one home per rule id. ADR-0045 adds this row.
- Component map: one component, `ravintio-north-star`.
- Trim targets:
  - The 11 skill bodies under `ravintio-north-star/skills/` hold 69,711 characters.
  - `ravintio-north-star/templates/standard-boot.md` holds 4,826 characters. Setup copies it to `CLAUDE.md`.
  - `CLAUDE.md` and `.claude/skills/` are local setup output that git ignores.
- Overexplanation found in the review after 0000054:
  - waffle, such as role paragraphs that restate the steps
  - change history, such as "rules moved from this file" and ADR cites in bodies
  - descriptions of what a script or hook already does, mainly in north-star Step 5 and ship Steps 5, 6, 8, and 9
  - stale lines, such as "One question at a time" in validate-and-accept
- A trial trim on a scratch clone cut the bodies to 62,014 characters and the boot template to 4,013. Four tests failed, and each pins cut text:
  - `north-star.test.mjs:40` pins the manual branch-reset commands in Step 5.
  - `run-metrics.test.mjs:45` pins `build-log-close.mjs`, `closed_at`, and "provisional".
  - `run-scripts.test.mjs:157` pins `run-archive.mjs` in ship Step 8.
  - `ship-order.test.mjs:49` pins the CI marker text in Step 5.
- `post-squash.test.mjs` covers the merge records, and a bare-remote test covers `branch-reset.mjs`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000055-ack-session-id` and `0000056-bash-output-size` are open. Neither cuts body text.
- Baseline: started 2026-12-07T19:01:05Z in a clean clone. 179 tests, 178 pass, 0 fail, 1 skipped.
