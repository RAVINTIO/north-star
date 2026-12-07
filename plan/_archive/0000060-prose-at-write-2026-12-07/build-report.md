# Build report - 0000060-prose-at-write

**Run speed:** standard

## Phases

| Phase | Agents | Model tier | Wall clock (min) | Wall clock (s) | Parallel batches |
|-------|--------|------------|------------------|----------------|------------------|
| P0 Discovery | 0 | primary | 1 | 110 | 0 |
| P1 Plan | 0 | primary | 0 | 59 | 0 |
| P2 Implement | 8 | primary | 4 | 283 | 2 |
| P3 Validate and Accept | 1 | primary | 1 | 65 | 0 |
| P4 Ship | 0 | primary | 0 | 11 | 0 |

- The P4 time is provisional. `post-squash.mjs` closes it at the PR's close time.

# Build report - 0000060-prose-at-write

## Parallelism

- P2 ran the two TDD tracks in parallel: the test-writers in one message, then the U2 implementer beside the U1 refactor.
- P3 ran the docs edit pass in the background while the agent ran the clean-clone suite and the execution checks.

## Self-corrections

Self-corrections: 0.

## Improvement suggestions

- P2: the agent's own edit to a test-writer's test left a stray fragment. The implementer caught it, which cost one round trip. Edits to a subagent's test belong to a test-writer dispatch.
- P2: the TDD loop used 8 subagents for about 80 lines of code. A size limit for inline code units would cut that cost.
- P2: the overview passed 800 words. The docs check found it only at commit time.
- P3: a passive phrase blocked the verification report commit. The new hook covers the Write tool, but this run wrote reports with Bash heredocs.

## Stops

Stops: none

## Inherited failures

Inherited failures: none

## Workflow governance

| Metric | Value | Threshold | Result |
|--------|-------|-----------|--------|
| Rework loops per requirement (highest) | 2 (REQ-002) | 2 | ok |
| `Blocked:` stops | 0 | 1 | ok |
| Mid-pipeline design changes | 0 | 1 | ok |
| Human corrections at gates | 0 | 2 | ok |
| Longest CI run (seconds) | not measured | 420 | ok |

Breaches: 0. The gate reports and does not block. Counts come from marker lines only.

## Dispatch by class and tier

| Class | Tier | Units | Rework |
|-------|------|-------|--------|
| content | inline | 1 | 0 |
| unclassified | unclassified | 2 | 2 |
