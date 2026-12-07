# Verification Report - 0000059-ack-session-id

## Setup

- The agent built a throwaway repo in a temp folder with a north star, a one-row roadmap, and `product.yml`.
- It ran `run-start.mjs` there twice and removed the folder after.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| AC-1 A valid id | `CLAUDE_CODE_SESSION_ID=abc-123 node run-start.mjs 0000999-demo` | verified | Exit 0. The ack held `abc-123` |
| AC-2 No valid id | The same run with `CLAUDE_CODE_SESSION_ID='bad id'` | verified | Exit 0. The ack held the run time |
| AC-3 The rule and the suite | File read, prose check, clean-clone suite | verified | `orchestrator-p0-start-actions.md:53` names `run-start.mjs`. The suite passed |
| NFR-001 No banner | The next run started by `run-start.mjs` | not-verifiable | This run started before the fix. Row 12 shows it |
| NFR-002 Allowlist | AC-2 test cases | verified | 5 malformed values fell back to the time |
