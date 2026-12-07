---
title: "ADR 0051: Post-merge trap text"
summary: "North-star Step 5 names the PR head SHA and a bare merge, and the merge guard names a search route that works with no Grep tool."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0051 - Post-merge trap text

**Skill:** plan
**Feature:** 0000061-post-merge-traps
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

Three traps each cost a response in this session:

- North-star Step 5 says `{sha}` but never defines it. The agent passed the squash commit, and `post-squash.mjs` exited 2.
- Step 5 says to run the merge on its own, but names no pipe. The guard blocked a merge piped to `tail`.
- The guard message says to search with the Grep tool. This host offers none. The guard then blocked a grep in Bash that named the merge command.

## Decision

1. Step 5 defines `{sha}` as the PR head commit. That value is `head.sha` from the create call, never the squash commit.
2. Step 5 item 4 bans a pipe or a redirect on the merge command.
3. The guard message and rule `ob-hook-merge-guard` name two search routes: the Grep tool, or a read whose text names no merge command.
4. The guard match logic stays the same.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Let `post-squash.mjs` take the squash commit too | One input fewer to get right | The script reads the PR by its head, and the change touches tested logic | Text fixes the trap with no logic change |
| Let the guard allow a pipe to `tail` | The merge output stays short | Any pipe widens the allowed shapes | The guard keeps two exact shapes |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Skill text, one hook message, and one standard rule change |

## Consequences

**Positive:**
- The agent avoids three known retries.

**Negative:**
- Step 5 grows by two sentences.

**Risks:**
- If a future host renames `head.sha`, the script still exits 2 with a clear message.

## Related ADRs

- ADR-0048 - related-to: adds the roadmap row this ADR serves
