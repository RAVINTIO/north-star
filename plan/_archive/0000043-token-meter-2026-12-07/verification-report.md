# Verification Report - 0000043-token-meter

## Setup

- The agent built a fixture in a temporary folder. It held a build log with P0 and P1 blocks and a main transcript. It also held a subagent transcript in `s1/subagents/`.
- The main transcript held these lines:
  - a response before the Pipeline start
  - one `message.id` written twice
  - a response between P0 and P1
  - a `user` line and a line that is not JSON
- Every response carried the text `SECRET-MARKER`.
- A trap removed the folder on exit.
- The agent also ran the script on this run's own build log and transcript folder.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| AC-1 Phase split | CLI run, table and `--json` | verified | P0 read 111 and P1 read 333. The total row read 666, the sum of all rows. Exit 0 |
| AC-2 Subagents and duplicates | CLI run, `--json` | verified | P1 held the subagent response. The repeated id counted once. The response before the Pipeline start was absent from every row |
| AC-3 Empty and unreadable input | CLI run on an empty folder and on a missing log | verified | The empty folder gave 0 in every row with exit 0. The missing log gave exit 2, one `token-meter:` stderr line, and empty stdout |
| Missing folder | CLI run with `--transcripts` on a missing folder | verified | Exit 2 and one stderr line |
| `--transcripts` with no value | CLI run | verified | Exit 2 and `token-meter: --transcripts needs a folder` |
| NFR-001 Speed | CLI run on the real 5.2 MB transcript folder | verified | 0.09 s wall clock against a 5 s target |
| NFR-002 No message text | `grep -c SECRET-MARKER` on the table output | verified | 0 matches |

## Real run

On this run's own build log, the script read 56 responses across P0 to P2. The total read 5,104,632 input tokens. Cache reads made 96% of them.
