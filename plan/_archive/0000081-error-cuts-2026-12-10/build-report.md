# Build report - 0000081-error-cuts

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 66 | 0 |
| P1 Plan | 0 | primary | 0 | 58 | 0 |
| P2 Implement | 0 | primary | 2 | 155 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 41 | 0 |
| P4 Ship | 0 | primary | 0 | 21 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000081-error-cuts

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: no like run exists for an error-cut row, so the draft came from 0000080 and needed full rewrites of the row sections.
- P2: a `sed` insert put a comment line between `summary` and its note. The agent moved it in a second commit.
- P2: the boot template and the overview each went over their caps. Each cap cost one trim cycle.
- Git ignores this repo's `CLAUDE.md`, so it keeps the old boot text until setup runs again.

## Stops

- Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 0 | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 2 | 0 |
| content | inline | 2 | 0 |
