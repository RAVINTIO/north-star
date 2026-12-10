---
title: "ADR 0068: Phase drafts"
summary: "p0-draft.mjs drafts the P1 files and the P3 reports with a --phase flag."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0068 - Phase drafts

**Skill:** plan
**Feature:** 0000082-p1-p3-draft
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

P1 and P3 write their files by hand. A like run's files fit a re-measure row with id and version swaps, as the P0 files do (ADR-0062).

## Decision

1. `p0-draft.mjs` takes `--phase 1` or `--phase 3`. Each copies that phase's files with the same swaps and `Review:` lines.
2. `run-start.mjs` prints the phase form after its `Draft:` line.
3. The plan and validate skills name the phase form.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A new `phase-draft.mjs` script | A clear name | A second copy of the swap code | One script keeps the swaps in step |
| Draft every phase at run start | One command | P1 and P3 drafts land before P0 settles the design | Each phase drafts at its own start |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One script change, one print line, and two skill lines |

## Consequences

**Positive:**
- A re-measure row writes its P1 and P3 files from drafts.

**Negative:**
- The script name says P0 but drafts P1 and P3 too.

## Related ADRs

- ADR-0062 - related-to: the P0 draft
- ADR-0066 - related-to: the current facts
