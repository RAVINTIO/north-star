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

Then fix every outstanding item from the 0000058 review and the backlog, and measure the same small run twice:

- Write the session id to the ack, so the strict-mode banner stops costing a response.
- Run the prose check when the agent writes a line, not only at commit.
- Document the two post-merge traps: the PR head SHA for `post-squash.mjs`, and a merge command with no pipe.
- Give each re-measure run a living docs unit by default.
- Keep the docs edit pass inline for a small diff.
- Shorten the Bash output of the pack scripts and the agent's own reads.
- Meter the loop end as well as P0 to P4.
- Repeat the re-measure, so two runs show the normal spread.

Then stop the loop from ending a turn while a planned or active roadmap row remains (backlog 0000069). Re-measure the same small run in a session started after `/clear`, so the mean compares with 0000058. Then read file ranges in place of whole files (backlog 0000070), and re-measure again after `/clear`.

Then let the `loop-continue` hook allow a turn that waits on a subagent (backlog 0000075). Then cut the responses that P0 takes in the small run. In 0000074, P0 took 28 of the 62 responses. Re-measure the same small run after `/clear`.

First make `pack-tests` pass in a repo that imports the pack. Three of its tests fail there.

Then cut the responses the small run still takes. In 0000078, P4 took 12 of the 50 responses, and five responses fixed avoidable errors:

- Draft the P4 changelog, build report, and PR body from a like run.
- Fill the P0 draft from the facts that `run-start.mjs` prints, and run the prose check on the draft.
- Remove the avoidable errors: the confirmation stamp format, `git add` with a shell variable, the same-second GREEN, and the zsh word split.
- Draft the P1 and P3 artifacts from a like run.
- Close one phase and open the next in one command.
- Meter the loop end through its final merge.
- Run the subagent wait from 0000076 live once.

Re-measure the same small run after `/clear`, twice, so the pair shows the spread. Then lower the fixed context that each response of a light-track run re-reads, and re-measure once more after `/clear`.

Then re-measure the same small run once more after `/clear`, with no pack change since 0000089, so the record adds a point to the spread.

## Limits

None.

## Quality bar

Pack defaults.

## Status

`status` in the front matter takes `active` or `achieved`. The agent sets `achieved` when the roadmap holds no planned feature. Set it back to `active`, and extend the goal, to restart the loop.

`speed` takes `standard` or `fast`. A missing or unknown value counts as `standard`.
