# Build report - 0000076-subagent-wait

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 93 | 0 |
| P1 Plan | 0 | primary | 1 | 61 | 0 |
| P2 Implement | 0 | primary | 1 | 100 | 2 |
| P3 Validate and Accept | 1 | primary | 1 | 68 | 0 |
| P4 Ship | 0 | primary | 0 | 7 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000076-subagent-wait

## Parallelism

- U1 and U2 ran inline in two batches.
- P3 dispatched one fresh-context subagent for the docs edit pass. The agent wrote two reports while it ran.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P1: the block-forced-add hook stopped a command that staged a path through a variable. The whole command did not run, so the agent wrote the files again.
- P2: the overview sits at its 800-word cap, so each new hook line needs a cut in the same line.

## Stops

- Rework: REQ-001 (U2): the overview line took the doc to 809 words. The agent cut the line.

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-001) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 1 | 0 |
| content | inline | 1 | 1 |
