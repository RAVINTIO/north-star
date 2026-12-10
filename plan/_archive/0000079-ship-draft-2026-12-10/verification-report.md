# Verification Report - 0000079-ship-draft

## Setup

- No service to start. The agent ran the suite in a clean clone.
- The agent copied `plan/` to a scratch folder and ran the draft mode for a made-up row `0000099-remeasure-run-10` from the 0000078 archive.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Changelog draft | Live draft from 0000078 | verified | The changelog named `0000099-remeasure-run-10`, `10 Dec 2026`, version `0.32.0`, and a pending PR line |
| REQ-001 AC-2 Build report draft | Live draft from 0000078 | verified | `build-report.md` held the agent sections and no governance section |
| REQ-001 AC-3 Keep and review | Live draft and `ship-draft.test.mjs` | verified | Four `Review:` lines named 0000074, 0000076, and 0000077 |
| REQ-002 AC-1 Request file | `ship-draft.test.mjs` | verified | Title, head, base, and five body sections |
| REQ-002 AC-2 Attribution refusal | `ship-draft.test.mjs` | verified | Exit 1, the attribution check named, and no file |
| REQ-002 AC-3 Credential refusal | `ship-draft.test.mjs` | verified | Exit 1, and the value stayed unprinted |
| REQ-003 AC-1 to AC-3 | `ship-draft.test.mjs`, `body-trim.test.mjs`, and a tree diff | verified | Both rules name the script. The bodies hold 62,070 of 62,100 characters. Only `.ravintio-manifest` differs |
| NFR-001 Script time | TAP durations | verified | Each test ran under 0.2 seconds |
