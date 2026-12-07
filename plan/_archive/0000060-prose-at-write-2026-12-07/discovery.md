---
title: "Discovery - 0000060-prose-at-write"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000060-prose-at-write

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000059-ack-session-id-2026-12-07` |
| Git pre-flight | `feat/0000060-prose-at-write starts at origin/main (8677e6b) plus the 0000059 merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.12.0`.
- Prior features: 0000058 and 0000059 each lost responses to prose blocks at commit time.
- Constraining ADRs: ADR-0048 adds this row.
- Component map: one component, `ravintio-north-star`.
- Code findings:
  - The `commit-msg` and pre-commit hooks run `prose-check.mjs` on staged Markdown. A block stops the rest of a chained command.
  - `build-log-phase.mjs line` writes any text with no prose check. A long line then blocks the next commit.
  - `em-dash-guard.mjs` checks one rule at write time for the Write and Edit tools. No hook checks the other rules at write time.
  - `prose-rules.mjs` exports `checkText`, which both new checks can share.
  - `plan/state/prose-baseline.json` does not exist, so every baseline count is 0.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000056-bash-output-size` serves row 16.
- Baseline: started in a clean clone, in the background.
