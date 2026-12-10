# Build report - 0000086-remeasure-run-10

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 67 | 0 |
| P1 Plan | 0 | primary | 0 | 31 | 0 |
| P2 Implement | 0 | primary | 0 | 53 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 50 | 0 |
| P4 Ship | 0 | primary | 0 | 18 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000086-remeasure-run-10

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: `p0-draft.mjs` copied 7 stale facts from 0000078, such as the comparison runs and the P0 target. The agent fixed them in one scripted edit.
- P1: the requirement draft copied 4 stale facts from 0000078. The agent fixed them in one scripted edit.
- P2: the agent called `prose-check.mjs` with a file path and no subcommand, and it printed its usage. The implement skill could name `check --files`.
- P2: the `loop-continue` Stop hook blocked the end of a turn while the full suite ran under a Monitor. The agent then waited on the end marker in the foreground.
- P3: the block-forced-add hook stopped a commit that staged paths through a shell loop variable. The agent staged each path by name.

## Stops

Stops: none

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
| content | inline | 2 | 0 |
