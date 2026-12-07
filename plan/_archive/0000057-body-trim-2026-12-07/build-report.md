# Build report - 0000057-body-trim

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 3 | 236 | 0 |
| P1 Plan | 0 | primary | 1 | 74 | 0 |
| P2 Implement | 0 | primary | 1 | 87 | 0 |
| P3 Validate and Accept | 1 | primary | 2 | 156 | 0 |
| P4 Ship | 0 | primary | 0 | 10 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000057-body-trim

## Parallelism

- P2 ran 2 inline units in 2 batches. U2 needed the sizes from U1, so nothing ran in parallel.
- P3 ran the docs edit pass in the background while the agent wrote the verification and security reports.

## Self-corrections

Self-corrections: 1.

- P3: the docs edit pass found two cuts that took a live instruction. The trim script treated them as reasons. It was avoidable: a rule that bans an action needs its full scope before a cut.

## Improvement suggestions

- P0: a trial run of the trim on a scratch clone found the four pinned tests before the plan. This gave P1 its test impact table at once.
- P1: the plan again had no `docs/` write until the consistency check asked. The docs check later asked for `docs/architecture-overview.md` as well.
- P0 to P2: the commit hook blocked three sentences of 26 words or more. Each block cost a response.
- P3: the cap test held only 6 characters of margin after the restore.

## Stops

Stops: none

- Rework: REQ-001 (U2): the docs check asked for `docs/architecture-overview.md`.
- Rework: REQ-001 (U1): the docs edit pass found two lost instructions.

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 2 (REQ-001) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| content | inline | 2 | 2 |
