# Build report - 0000061-post-merge-traps

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 82 | 0 |
| P1 Plan | 0 | primary | 0 | 54 | 0 |
| P2 Implement | 0 | primary | 1 | 80 | 0 |
| P3 Validate and Accept | 1 | primary | 0 | 48 | 0 |
| P4 Ship | 0 | primary | 0 | 37 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000061-post-merge-traps

## Parallelism

- P2 ran U1 and U2 inline in one batch, then U3.
- P3 ran the docs edit pass in the background while the agent ran the clean-clone suite.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P2: the skill bodies sit 3 characters under the cap. The next skill edit needs a cut first.
- P3: a check command that quoted the merge command tripped the guard. The new message gave the route at once.

## Stops

Stops: none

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
| content | inline | 3 | 1 |
