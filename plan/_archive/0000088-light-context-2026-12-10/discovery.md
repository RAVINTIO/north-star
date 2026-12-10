---
title: "Discovery - 0000088-light-context"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000088-light-context

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000087-remeasure-run-11-2026-12-10` |
| Git pre-flight | `feat/0000088-light-context starts at origin/main (PR #48) plus its merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.39.0`.
- Row 39 asks for a cut to the fixed context that each response of a light-track run re-reads.
- Fixed context the pack loads in a light run, by `String.length`:
  - `CLAUDE.md`: 4,034
  - `ravintio-north-star` and `ravintio-orchestrator` bodies: 11,099, loaded at P0
  - `ravintio-plan`, `ravintio-implement`, `ravintio-validate-and-accept`, and `ravintio-ship` bodies: 35,567, loaded one per phase from P1 to P4
- The four phase bodies are the largest source. Each stays in context for every later response of the run.
- In 0000087, the light run used only the draft commands, the marker script, the checks, and the ship steps from those bodies.
- Caps that bind the change:
  - `body-trim.test.mjs` caps all skill bodies at 62,100. They hold 62,091, so a new skill body does not fit.
  - `context-cut.test.mjs` asks that each orchestrator reference has a row in the body's Pack Index.
  - `orchestrator-light-discovery.md` already has a Pack Index row for a fix or a small change.
- Constraining ADRs: ADR-0038 and ADR-0043 move trigger-only text into references. ADR-0063 plans this row.
- Mean of the last two clean re-measures: 88,503 (0000086) and 80,821 (0000087). The spread is 8.7%.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
