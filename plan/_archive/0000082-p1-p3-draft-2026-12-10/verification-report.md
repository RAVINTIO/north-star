# Verification Report - 0000082-p1-p3-draft

## Setup

- No service to start. The agent ran the suite in a clean clone.
- The agent copied `plan/` and `product.yml` to a scratch folder. It drafted P1 and P3 for row 37, `0000086-remeasure-run-10`, from the 0000078 archive.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 P1 | Live `--phase 1` | verified | Five P1 files and `requirements/req-001-remeasure-run-10.md`, each with the new id and `0.34.0`, and 3 Review lines |
| REQ-001 AC-2 P3 | Live `--phase 3` | verified | The three reports, with the new id and no Review line |
| REQ-001 AC-3 Refusal | `p0-draft.test.mjs` | verified | `--phase 2`, or no P3 file, exits 2 and writes nothing |
| REQ-002 AC-1 Print | `run-scripts.test.mjs` | verified | The `Draft P1 and P3:` line names both flags |
| REQ-002 AC-2 Skills | `run-scripts.test.mjs` and `body-trim.test.mjs` | verified | Both skills name the phase. The bodies stay under 62,100 characters |
| NFR-001 Script time | TAP durations | verified | Each test ran under 0.3 seconds |

## Self-correction

The first live draft kept the old slug in a requirement file name. The agent pinned it with a failing assertion, then fixed it.
