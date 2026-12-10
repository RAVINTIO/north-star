---
title: "ADR 0069: Phase next"
summary: "build-log-phase.mjs next closes one phase and opens the next in one call."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0069 - Phase next

**Skill:** plan
**Feature:** 0000083-phase-next
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

Each phase change runs `close`, a commit, and `open`. The north star asks for one command.

## Decision

1. Add `build-log-phase.mjs next {n} --skills {s}`. It closes P{n} and opens P{n+1} with one clock read.
2. It checks both steps before it writes.
3. The phase-invocation rules name `next`. The `open` and `close` commands stay for P0 and P4.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Let `open` close any open block | No new command | `open` would change a block it did not name | A named phase is safer |
| Remove `open` and `close` | One command | `run-start.mjs` and `summary` need them | Both still serve P0 and P4 |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | One script command and one rule |

## Consequences

**Positive:**
- A phase change takes one call and one commit.

**Negative:**
- The script holds a third way to change blocks.

## Related ADRs

- ADR-0067 - related-to: the `confirm` command in the same script
