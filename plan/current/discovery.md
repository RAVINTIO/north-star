---
title: "Discovery - 0000045-first-token-cut"
summary: "Raw discovery-pass findings: what the orchestrator knew before coaching began."
---
# Discovery - 0000045-first-token-cut

> Created at the start of discovery (P0), before the first coaching question, in every adoption mode.
> Raw findings only. Decisions belong in `design.md`, the Q&A audit trail in `build-log.md`.
> Unreadable signal: say so, and coaching proceeds.

## Header (all modes)

| Field | Value |
|-------|-------|
| Adoption mode detected | `standard-iterative` |
| Detection signal | `the pack source sits beside two archived features` |
| Git pre-flight | `feat/0000045-first-token-cut, cut from origin/main at b313eac after the PR 3 merge` |
| Skills inbox | `empty` |
| Track | `light` |

## Mode Findings

### Standard Iterative

- Current version: `product.yml` reads `0.3.0`.
- Prior features: `0000043-token-meter` (the meter) and `0000044-baseline-run` (the baseline).
- Constraining ADRs: ADR-0035 (roadmap), ADR-0037 (baseline record).
- Baseline (`plan/token-baseline.md`): 6,180,115 input tokens over 61 responses. Cache reads make 97.8%.
- Repo instructions: none. Backlog: 0000046 open, a script fix outside this row.
- Suite: 169 tests, 169 pass.

### Where the baseline tokens go

The agent weighted each item in the baseline transcript by its size and by the count of responses after it. Each response re-reads the whole context, so an early item costs more.

| Source | Owner | Weighted tokens | Share of 6.18M |
|--------|-------|-----------------|----------------|
| Context at the first response, re-read by each of 56 responses | the harness | about 2.8M | about 45% |
| Tool output (scripts, file reads) | mixed | about 830k | about 13% |
| Pack instruction text (phase skill bodies, references, templates) | the pack | about 950k | about 15% |
| Agent tool input (commands, written files) | the agent | about 345k | about 6% |

- The harness owns the first-response context: system prompt, tool schemas, and the skill list. The pack cannot shrink it.
- The four phase skill bodies (plan, implement, validate-and-accept, ship) hold 59,864 characters, about 15,000 tokens.
- Several sections apply only on a trigger that a light local run never meets. Examples are the Docker build target, fast speed, and waved features.
- Tests pin some rule ids to each `SKILL.md`. The pinned sections stay.
