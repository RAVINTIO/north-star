# Verification Report - 0000061-post-merge-traps

## Setup

- No service to start. The agent read the changed text and ran the installed guard copy.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 The SHA | File read | verified | North-star `SKILL.md:64` defines `{sha}` as the PR head, never the squash commit |
| REQ-001 AC-2 The bare merge | File read | verified | `SKILL.md:69` asks for no pipe. It names no redirect, to stay under the body cap |
| REQ-002 AC-1 The message | A live block in this run | verified | The guard blocked a P3 check command and printed the new search route |
| REQ-002 AC-2 The rule and the suite | Rule read, clean-clone suite | verified | Rule `ob-hook-merge-guard` matches. 190 passed, 0 failed, 1 skipped |
| NFR-001 Guard shapes | `git diff origin/main -- tests/merge-guard.test.mjs` | verified | No change |
