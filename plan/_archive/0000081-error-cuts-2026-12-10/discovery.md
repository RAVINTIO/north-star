---
title: "Discovery - 0000081-error-cuts"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000081-error-cuts

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000080-p0-draft-facts-2026-12-10` |
| Git pre-flight | `feat/0000081-error-cuts starts at origin/main (PR #41) plus its merge record` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.32.0`.
- Prior features: `0000080-p0-draft-facts` (2026-12-10) shipped the last row.
- Constraining ADRs: ADR-0063 adds this row. ADR-0027 adds the same-second GREEN refusal. The forced-add hook blocks a `git add` with a variable.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - In 0000078, five responses fixed avoidable errors. Row 31 cut the stale facts.
  - The P0 gate reference asks for a stamp in `{DD MMM YYYY} @ {HH:MM AM/PM}` form. Under a non-C locale, `date -u "+%p"` printed `a.m.`.
  - `build-log-mark.mjs` refuses a GREEN in the same second as its RED. A fast check met the refusal in 0000078.
  - `block-forced-add.mjs` blocks a `git add` with a shell variable. The agent met it in 0000074 and 0000078.
  - The Bash tool runs zsh, where an unquoted `$VAR` does not split into words.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: none open.
- Baseline: clean clone, 252 passed, 0 failed, 1 skipped.
