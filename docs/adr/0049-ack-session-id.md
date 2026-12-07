---
title: "ADR 0049: The session id in the ack"
summary: "run-start.mjs writes CLAUDE_CODE_SESSION_ID to the ack, so the strict-mode banner stays silent for the run."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0049 - The session id in the ack

**Skill:** plan
**Feature:** 0000059-ack-session-id
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The presence hook stays silent only when `plan/.orchestrator-ack` holds the prompt's `session_id`. `run-start.mjs` writes the run time there. The banner therefore fires once in each run, and the agent spends a response and a commit on the ack. Claude Code sets `CLAUDE_CODE_SESSION_ID` in the Bash environment, and its value equals the hook's `session_id`.

## Decision

1. `run-start.mjs` writes `CLAUDE_CODE_SESSION_ID` to the ack when the value matches `^[A-Za-z0-9-]{1,80}$`.
2. Otherwise it writes the run time, as before.
3. Rule `p0-start-strict-ack` names `run-start.mjs` as the writer. The agent writes the ack by hand only after a session change.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| The hook records each session id, and the script reads that record | Works on any host that sends `session_id` to hooks | A second file to keep out of git, and a race on the first prompt | The variable gives the same id with no new file |
| The hook accepts any ack while a run is active | No id needed | Strict mode then checks nothing | It defeats the purpose of strict mode |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `scripts/run-start.mjs` and one orchestrator rule change |

## Consequences

**Positive:**
- A run started in one session costs no banner response.

**Negative:**
- The ack commits a session id, as the hand-written ack already did.

**Risks:**
- A host without the variable keeps the old cost. The fallback keeps the run working.

## Related ADRs

- ADR-0033 - related-to: sets `run-start.mjs`
- ADR-0048 - related-to: adds the roadmap row this ADR serves
