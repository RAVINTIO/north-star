---
title: "Discovery - 0000079-ship-draft"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000079-ship-draft

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000091-pack-suite-on-main-2026-12-10` |
| Git pre-flight | `feat/0000079-ship-draft starts at origin/main (PR #39) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.30.0`.
- Prior features: `0000091-pack-suite-on-main` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0062 adds `p0-draft.mjs`. ADR-0063 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - In 0000078, P4 took 12 of the 50 responses. The agent copied the changelog, build report, and PR body from 0000074 by hand.
  - `ravintio-north-star/scripts/p0-draft.mjs` swaps ids and versions in P0 drafts, and prints `Review:` lines.
  - `run-archive.mjs` appends the workflow governance to `build-report.md`. The agent's sections sit before `## Workflow governance`.
  - Ship Step 9 builds the PR body from the changelog, the acceptance evidence, and the governance section. It then runs `check-attribution.mjs` and a credential scan.
  - The skill bodies hold 62,022 characters against a cap of 62,100, so the ship skill text must not grow.
  - `host-commands.test.mjs:19` and `housekeeping.test.mjs:69` pin the Step 9 rules.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 245 passed, 0 failed, 1 skipped.
