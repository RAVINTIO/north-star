---
title: "Discovery - 0000089-remeasure-run-12"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000089-remeasure-run-12

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000088-light-context-2026-12-10` |
| Git pre-flight | `feat/0000089-remeasure-run-12 starts at origin/main (PR #49) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.40.0`.
- Comparison runs, by mean tokens per response:
  - `0000058-remeasure-run-4`: 89,526
  - `0000072-remeasure-run-7`: 92,060
  - `0000074-remeasure-run-8`: 86,889
  - `0000078-remeasure-run-9`: 87,662
  - `0000086-remeasure-run-10`: 88,503
  - `0000087-remeasure-run-11`: 80,821
- All six began after `/clear`. In 0000087, P0 took 15 responses.
- Prior re-measures 0000066 and 0000067 did not begin after `/clear`, so their means do not compare.
- Constraining ADRs: ADR-0039 sets the record. ADR-0044 adds the mean. ADR-0047 asks for a start after `/clear`. ADR-0053 lets the docs unit write `none`. ADR-0056 adds `--until`. ADR-0059 adds the read-range rule. ADR-0060 adds this row. ADR-0061 adds the subagent wait. ADR-0062 adds the P0 draft. ADR-0064 to ADR-0071 add the changes from roadmap rows 28 to 36. ADR-0063 adds the repeat in 0000087. ADR-0072 adds the light-run section that this run measures.
- Comparability findings:
  - Each earlier re-measure changed one line in `ravintio-north-star/docs/token-meter.md`. This run does the same.
  - This session began after `/clear`, so it carries no compacted summary.
  - The light-run section from 0000088 landed after 0000087. The change in the mean shows its effect within the spread.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
