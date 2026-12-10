---
title: "ADR 0066: Run facts"
summary: "One module reads the run facts, orders archives by start, and feeds both drafts."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0066 - Run facts

**Skill:** plan
**Feature:** 0000080-p0-draft-facts
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

`p0-draft.mjs` copies a like run's facts, and a later run makes some of them stale. In 0000078, P0 spent 4 responses on them. `run-start.mjs` also sorts archives by name. Row ids no longer follow ship order, so it named the wrong last archive in 0000080.

## Decision

1. Add `scripts/run-facts.mjs`. It orders archives by the `Pipeline start` in each build log, and reads the last PR, the backlog, and the roadmap row.
2. `run-start.mjs`, `p0-draft.mjs`, and `ship-draft.mjs` read their facts from it.
3. `p0-draft.mjs` swaps the named fact lines and runs the prose check on its drafts.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Order archives by git commit time | No log parse | A squash gives every archive the merge time, and a clone may lack history | The log holds the start already |
| Order by folder date, then name | No log parse | Runs on one day still sort by id | It misses the case found |
| Keep the facts in each script | No new file | Three copies of the same reads | One module keeps them in step |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | A new module and three script changes |

## Consequences

**Positive:**
- P0 drafts need fixes only for facts no script can read.

**Negative:**
- The draft swaps only the lines it knows. A new fact line needs a code change.

## Related ADRs

- ADR-0062 - related-to: the P0 facts and draft
- ADR-0065 - related-to: the ship draft
