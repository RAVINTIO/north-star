---
title: "Discovery - 0000053-context-cut"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000053-context-cut

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside plan/_archive/0000051-remeasure-run-2-2026-12-07` |
| Git pre-flight | `feat/0000053-context-cut starts at origin/main (5f45c48). The north star report merged as PR 8` |
| Skills inbox | `empty` |
| Track | `standard` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.7.0`.
- The human extended the north star: lower the context that each response re-reads.
- Constraining ADRs: ADR-0038 moved trigger-only text out of four phase skill bodies. ADR-0042 adds this row.
- Backlog: `0000052-further-token-cuts` asks for a ranking of the input sources. This row pulls it in.

## Source ranking of the 0000051 run

The agent weighted each transcript item by its size and by the count of responses after it. The main session made 34 responses in the window.

| Source | Share of the run total | Owner |
|--------|------------------------|-------|
| Context at the first response (86,928 tokens) | 75.3% | mixed |
| Bash tool output | 8.9% | the agent's commands and the pack scripts |
| Bash tool input | 3.3% | the agent |
| Hook output after each Bash call | 1.8% | harness and pack hooks |

The context at the first response holds these items:

| Item | Tokens | Owner |
|------|--------|-------|
| Six skill bodies (north-star, orchestrator, plan, implement, validate-and-accept, ship) | 16,837 | the pack |
| Skill listing | 7,993 | harness, with pack descriptions |
| Compaction summary | 2,940 | harness |
| `CLAUDE.md` files | 2,657 | the human and the pack |
| System prompt and tool definitions | the rest | harness |

The six skill bodies are the largest source the pack owns. Each response re-reads them, so they make about 14.6% of the run total. They hold 66,608 characters on disk.

## Other findings

- `run-start.mjs` writes a time to `plan/.orchestrator-ack`, not the session id. The strict-mode banner then fires once in each run, and the agent spends a commit on the ack.
- Baseline: 176 tests, 175 pass, 0 fail, 1 skipped.
