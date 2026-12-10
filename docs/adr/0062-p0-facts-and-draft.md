---
title: "ADR 0062: P0 facts and draft"
summary: "run-start.mjs prints the P0 facts, and p0-draft.mjs drafts P0 from a matching earlier run."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0062 - P0 facts and draft

**Skill:** plan
**Feature:** 0000077-p0-response-cut
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

P0 of the small run took 28 responses in 0000074. Eight read the 0000072 archive to copy its artifacts. Seven looked up pack rules or script usage. Each response read about 87,000 input tokens.

## Decision

1. `run-start.mjs` prints the P0 facts after its start lines:
   - the version and the next minor
   - the last archive
   - the open backlog ids
   - the skills inbox state
2. If an archive shares the row's slug stem, `run-start.mjs` also prints a `Like run:` line and the `p0-draft.mjs` command.
3. `p0-draft.mjs` copies the discovery, design, and brief of the like run. It sets the new id and versions. It drops the confirmation line and lists each line that names another feature id.
4. `build-log-phase.mjs` prints the argument form of each command in its usage message.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Draft P0 to P1 in one script | Cuts P1 responses too | P1 holds more run-specific text, so the review list grows | The goal names P0 |
| A skill rule to batch reads | No new script | The agent still reads the archive | The reads are the cost |
| A template per row kind | No archive read | A new file set to keep current | The last run is the best template |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two script changes, one new script, and one reference line |

## Consequences

**Positive:**
- A run like an earlier one starts P0 from a draft.

**Negative:**
- A draft can carry a stale fact. The `Review:` lines and the new confirmation reduce the risk.

## Related ADRs

- ADR-0029 - related-to: `build-log-phase.mjs`
- ADR-0033 - related-to: `run-start.mjs`
- ADR-0060 - related-to: the roadmap row
