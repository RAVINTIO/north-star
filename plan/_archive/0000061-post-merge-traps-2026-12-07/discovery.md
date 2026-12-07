---
title: "Discovery - 0000061-post-merge-traps"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000061-post-merge-traps

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000060-prose-at-write-2026-12-07` |
| Git pre-flight | `feat/0000061-post-merge-traps starts at origin/main (ec0958d) plus the 0000060 merge record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.13.0`.
- Constraining ADRs: ADR-0048 adds this row.
- Traps seen in this session:
  - 0000058: `post-squash.mjs` got the squash commit and exited 2 with `PR 13 head is not ...`. North-star Step 5 says `{sha}` but never defines it.
  - 0000058: `merge-guard` blocked a merge command piped to `tail`. Step 5 item 4 says "as a command on its own" but does not name pipes.
  - 0000061: `merge-guard` blocked a read whose grep pattern named the merge command. Its message says to use the Grep tool, which this host does not offer.
- Text that pins the guard message: `ravintio-north-star/tests/host-commands.test.mjs:39` and `:45`, and rule `ob-hook-merge-guard` in `standards/hook-enforcement.md`.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000056-bash-output-size` serves row 16.
- Baseline: 0 failures in a clean clone.
