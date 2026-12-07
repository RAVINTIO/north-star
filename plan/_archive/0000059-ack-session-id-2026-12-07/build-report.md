# Build report - 0000059-ack-session-id

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 74 | 0 |
| P1 Plan | 0 | primary | 0 | 56 | 0 |
| P2 Implement | 0 | primary | 1 | 63 | 0 |
| P3 Validate and Accept | 1 | primary | 1 | 72 | 0 |
| P4 Ship | 0 | primary | 0 | 30 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000059-ack-session-id

## Parallelism

- P2 ran 1 batch with two inline units, so nothing ran in parallel.
- P3 ran the docs edit pass in the background while the agent ran the clean-clone suite and the temp-repo check.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P2: U1 ran inline although it is a code unit. A one-line code change with its tests could have an inline class of its own.
- P2: the docs check passed before the rule edit landed, so the overview gap showed only in P4. Running the docs check after the last docs commit would catch it in P2.
- P3 and P4: commit hooks blocked a subject of 78 characters and a passive phrase. Row 12 covers write-time checks.
- P3: the docs edit pass found a count gap in ADR-0048 that no script checks.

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
| code | inline | 1 | 0 |
| content | inline | 1 | 0 |
