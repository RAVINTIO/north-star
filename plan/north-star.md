---
title: "North Star"
status: "achieved"
speed: "standard"
---
# North Star

> The human writes this file. A few loose lines are enough. The agent plans, builds, and merges features towards it without a human gate. The agent stops only for a real risk or a north-star conflict.

## Goal

Reduce the input tokens of a run.

Measure a baseline first with a very small run, such as a one-line text change. Count the input tokens from the session transcript, including cache reads and cache writes. Measure the same small run again after each change, and compare it with the baseline.

Then lower the context that each response re-reads. The second re-measure showed a mean of 108,875 tokens per response, 7.5% above the baseline. Cut the largest source of that context the pack owns, and measure the same small run again.

Then cut the overexplanation from `CLAUDE.md` and the skill bodies: waffle, change history, and descriptions of what a script or hook already does. Remove the tests that pin that text. Measure the same small run again.

## Limits

None.

## Quality bar

Pack defaults.

## Status

`status` in the front matter takes `active` or `achieved`. The agent sets `achieved` when the roadmap holds no planned feature. Set it back to `active`, and extend the goal, to restart the loop.

`speed` takes `standard` or `fast`. A missing or unknown value counts as `standard`.
