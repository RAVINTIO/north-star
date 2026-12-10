# Verification Report - 0000080-p0-draft-facts

## Setup

- No service to start. The agent ran the suite in a clean clone.
- The agent copied `plan/` and `product.yml` to a scratch folder. It ran `p0-draft.mjs` for row 37, `0000086-remeasure-run-10`, from the 0000078 archive.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Start order | Live draft and `run-scripts.test.mjs` | verified | The draft named `0000079-ship-draft` as the last archive, not `0000091` |
| REQ-001 AC-2 Like run | `run-scripts.test.mjs` | verified | The like run that started last won |
| REQ-001 AC-3 No start | `run-scripts.test.mjs` | verified | An archive with no log sorted first, and the facts printed |
| REQ-002 AC-1 Facts | Live draft | verified | PR #40, version `0.31.0`, and roadmap row 37 |
| REQ-002 AC-2 Backlog | Live draft | verified | `- Backlog: none open.` |
| REQ-002 AC-3 Prose | `p0-draft.test.mjs` | verified | A 30-word line printed a `sentence-length` Review line |
| REQ-003 AC-1 and AC-2 | `ship-draft.test.mjs` | verified | The roadmap title, or a Review line with no row |
| NFR-001 Script time | TAP durations | verified | Each test ran under 0.3 seconds |

## Self-correction

The live draft printed a Review line for the swapped adoption line. The agent fixed it with a failing assertion first. The rerun printed 8 Review lines, all on facts no script reads.
