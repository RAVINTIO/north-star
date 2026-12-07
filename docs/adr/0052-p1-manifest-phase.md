---
title: "ADR 0052: The P1 manifest is not a P2 artifact"
summary: "Check 10 in build-log-check.mjs leaves src/*/component.yml and src/*/docs/** out of the P2 paths, and the roadmap runs the fix as row 14."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0052 - The P1 manifest is not a P2 artifact

**Skill:** plan
**Feature:** 0000068-p1-manifest-phase
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The human filed a bug from another repo. The plan skill has P1 write `src/{component-id}/component.yml` and `src/{component-id}/docs/data-contract.md`. Check 10 in `build-log-check.mjs` counts every path outside `plan/`, `docs/`, and `product.yml` as a P2 artifact. A P1 that writes the manifest more than 60 s before P2 opens then fails the check. `run-archive.mjs` refuses that log, so ship stops.

## Decision

1. The P2 path list excludes `src/*/component.yml` and `src/*/docs/**`, as it already excludes `product.yml`.
2. A test covers a P1 manifest commit 90 s before the P2 `Start`. The existing early-code test stays.
3. The roadmap runs the fix as row 14, before the remaining fixes, because the bug stops ship in other repos.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Count the files as P1 paths | Check 10 also times P1 by them | P2 also updates the files at close-out, so P1 would misread them | Two owners make a P1 path wrong too |
| Move the writes to P2 | One owner for each file | Changes skill text and more tests | The report names it as the costliest option |
| Run the fix after the remaining rows | Keeps the planned order | Other repos stay stopped at ship meanwhile | The bug has high severity |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `scripts/build-log-check.mjs` check 10 |

## Consequences

**Positive:**
- A run that follows the plan skill can archive.

**Negative:**
- A P2 that only updates the manifest gets no start-time check.

**Risks:**
- A repo with an old copy keeps the bug until setup copies the fix.

## Related ADRs

- ADR-0048 - related-to: the roadmap this row joins
