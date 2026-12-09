---
title: "Discovery - 0000073-read-ranges"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000073-read-ranges

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000072-remeasure-run-7-2026-12-09` |
| Git pre-flight | `feat/0000073-read-ranges starts at origin/main plus the PR #28 merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.23.0`.
- Backlog 0000070: whole-file reads with `cat` made 32.3% of the agent's Bash output, with a mean of 1,595 characters.
- Every response re-reads `CLAUDE.md`, which setup copies from `ravintio-north-star/templates/standard-boot.md`. A rule there reaches every phase.
- `tests/body-trim.test.mjs` caps the boot template at 4,100 characters. It holds 4,013, so a new rule needs a cut.
- Cut candidates in the boot template:
  - The `Be succinct` line takes 72 characters to say "minimal prose".
  - The commit section repeats the grouping rule that orchestrator Hard Limit 8 already holds.
- No test pins either cut text.
- Constraining ADRs: ADR-0046 sets the body caps. ADR-0057 adds this row.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: this row pulls in `0000070`. `0000075` serves no row.
