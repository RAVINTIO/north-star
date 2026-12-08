---
title: "Discovery - 0000064-bash-output"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000064-bash-output

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000063-inline-docs-pass-2026-12-08` |
| Git pre-flight | `feat/0000064-bash-output starts at origin/main (82c3053) plus the PR #20 squash record` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.17.0`.
- Source: roadmap row 17 and backlog `0000056-bash-output-size`.
- Ranking of the 294 Bash results in this session, 261,707 characters in all:

  | Source | Calls | Share | Mean characters |
  |--------|-------|-------|-----------------|
  | Whole-file reads with `cat` | 53 | 32.3% | 1,595 |
  | Range reads with `sed -n` | 39 | 24.8% | 1,662 |
  | The merge command | 13 | 12.2% | 2,465 |
  | `grep` | 51 | 10.8% | 552 |
  | Test runs | 45 | 10.2% | 591 |
  | All pack scripts together | 63 | under 6% | under 400 |

- The merge output is the largest pack-owned source. With `--delete-branch` on the current branch, gh checks out `main` and pulls it. The pull prints every changed file, about 50 lines for each run.
- The next step cuts the branch from `origin/main`, so the local pull of `main` serves no step.
- The repo has `delete_branch_on_merge` off, so the API merge shape would leave the remote branch.
- The pack scripts each print under 400 characters on average.
- `ravintio-north-star/skills/ravintio-north-star/SKILL.md` Step 5 item 4 names the merge. The skill bodies total 62,084 characters against the 62,100 cap.
- Repo instructions (`ravintio-overrides/instructions/`): none.
- Backlog: `0000056` is this row. `0000069` stays in the backlog.
