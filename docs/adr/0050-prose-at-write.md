---
title: "ADR 0050: Prose checks at write time"
summary: "build-log-phase.mjs line refuses a prose breach, and an advisory PostToolUse hook reports breaches after a Write or Edit."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0050 - Prose checks at write time

**Skill:** plan
**Feature:** 0000060-prose-at-write
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The prose rules run at commit. A block there stops the rest of a chained command. The agent then spends one response to read the state and one to retry. 0000058 and 0000059 lost five responses this way. Two writers cause most breaches: `build-log-phase.mjs line` and the Write and Edit tools.

## Decision

1. `build-log-phase.mjs line` runs `checkText` on the line it would write. On a breach it exits 2, names each breach, and writes nothing.
2. A new advisory hook, `prose-on-write.mjs`, runs after each Write or Edit. It checks an in-scope Markdown file and prints each breach above the baseline as context.
3. `setup.sh` wires the hook under PostToolUse with the matcher `Write|Edit`.
4. The commit hooks stay as the final gate.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A blocking PreToolUse hook on Write and Edit | Stops the breach before it lands | A block also costs a response, and it can stop a draft halfway | The agent can fix an advisory finding in the same call as its commit |
| A PostToolUse hook on every Bash call that checks changed files | Covers heredoc writes | Runs git and the rules after each call, and repeats the commit hook | The commit hook already checks the same files in the same call |
| Only the line check | Smallest change | The Write and Edit tools stay unchecked | Subagents write most docs with those tools |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `build-log-phase.mjs`, a new hook, and `setup.sh` change |

## Consequences

**Positive:**
- The agent sees a breach before it chains a commit.

**Negative:**
- One more hook runs after each Write and Edit.

**Risks:**
- The hook reads a file on each write. It stays silent on a clean file and exits 0 on any error.

## Related ADRs

- ADR-0048 - related-to: adds the roadmap row this ADR serves
