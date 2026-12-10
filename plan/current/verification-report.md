# Verification Report - 0000081-error-cuts

## Setup

- No service to start. The agent ran the suite in a clean clone.
- The agent ran both scripts live on a scratch log and design under `LC_ALL=fi_FI.UTF-8`.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Stamp | Live `confirm` | verified | `10 Dec 2026 @ 05:14 AM UTC` and `Design confirmed: agent (2026-12-10T05:14:14Z)` |
| REQ-001 AC-2 Refusal | `phase-block.test.mjs` | verified | No design, or a confirmed one, exits 2 with the log unchanged |
| REQ-001 AC-3 Locale | Live `confirm` and `date` | verified | `date -u "+%p"` printed `ap.` in the same locale, and the script printed `AM` |
| REQ-002 AC-1 Wait | Live RED then GREEN | verified | RED at `05:14:14Z`, GREEN at `05:14:15Z`, both exit 0 |
| REQ-002 AC-2 Test clock | `log-fidelity.test.mjs` | verified | Exit 2 and the log unchanged |
| REQ-003 AC-1 Shell line | `read-ranges.test.mjs` | verified | The `**Shell:**` line names literal `git add` paths, zsh, and `$VAR` |
| REQ-003 AC-2 Cap | `body-trim.test.mjs` | verified | 4,095 of 4,100 characters |
| NFR-001 Script time | TAP durations | verified | The wait test took under 1.2 seconds, and the rest under 0.3 |
