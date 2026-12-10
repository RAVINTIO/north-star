---
title: "ADR 0065: Ship draft"
summary: "A script drafts the changelog and build report from a like run, and writes the PR request with its checks."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0065 - Ship draft

**Skill:** plan
**Feature:** 0000079-ship-draft
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

In 0000078, P4 took 12 of the 50 responses. The agent copied the changelog, the build report, and the PR body from a like run by hand. Step 9 also asks for an attribution check and a credential scan as separate steps. The skill bodies sit 78 characters under their cap.

## Decision

1. Add `scripts/ship-draft.mjs` with two modes:
   - `--from {archive}` drafts the changelog and the build report sections, as `p0-draft.mjs` drafts P0.
   - `--pr {file} --title {text}` writes the PR request from the archive, after both checks.
2. Ship Step 1 runs the draft mode when `run-start.mjs` printed a `Like run:` line.
3. Ship Step 9 uses the PR mode. Its text shrinks, because the script holds the checks.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Fold the drafts into `run-archive.mjs` | One script fewer | The changelog lands before the archive, so the order breaks | Ship writes the changelog first |
| PR mode only | Smaller change | The changelog and report still cost responses | The goal names all three |
| A template with blanks | No like run needed | The agent fills each blank by hand | A like run holds the facts already |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | A new script, its tests, and the ship skill text |

## Consequences

**Positive:**
- P4 needs fewer responses, and the PR checks run in one place.

**Negative:**
- A draft can carry a stale fact. The `Review:` lines name each suspect line.

## Related ADRs

- ADR-0062 - related-to: the P0 draft
- ADR-0063 - related-to: the roadmap row
