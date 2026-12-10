# Build report - 0000079-ship-draft

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 101 | 0 |
| P1 Plan | 0 | primary | 0 | 56 | 0 |
| P2 Implement | 0 | primary | 2 | 159 | 0 |
| P3 Validate and Accept | 0 | primary | 0 | 40 | 0 |
| P4 Ship | 0 | primary | 0 | 14 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000079-ship-draft

## Parallelism

- Every unit ran inline. The run dispatched no subagent.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P0: a build-log line over 25 words stopped a chain of log writes partway. The agent wrote the rest again.
- P2: the skill bodies went 37 characters over the cap. The agent cut a row list from Step 3.
- P2: the overview went 12 words over its cap. The agent cut one sentence on the version step.
- P3: the live draft kept the like run's `**Feature:**` title, and no `Review:` line flagged it. Row 31 can take the title from the roadmap row.

## Stops

- Rework: REQ-002 (U1): the refusal fixtures put the bad line outside the body.
- Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 1 (REQ-002) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| code | inline | 1 | 1 |
| content | inline | 2 | 0 |
