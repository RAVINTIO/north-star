---
title: "ADR 0054: Run a small docs edit pass inline"
summary: "The P3 docs edit pass runs inline when the changed docs add fewer than 30 lines. A larger pass keeps the fresh-context subagent."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0054 - Run a small docs edit pass inline

**Skill:** plan
**Feature:** 0000063-inline-docs-pass
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-08

## Context

P3 dispatches a fresh-context subagent for every docs edit pass. Most runs change a few lines across an ADR and the docs index. Each such pass costs about 40,000 subagent tokens. `prose-check.mjs` still runs on every changed doc, whoever edits it.

## Decision

1. The agent counts the lines the changed docs add, with `git diff --numstat origin/{base}`.
2. Below 30 lines, the agent runs the pass in its own context.
3. At 30 lines or more, the agent dispatches the fresh-context subagent, as before.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Always inline | The lowest token cost | A large doc loses the fresh reader | A fresh reader finds more in a long doc |
| A limit of 60 lines | Most ADR runs go inline | A full new ADR loses the fresh reader | An ADR is the doc most read later |
| Count files, not lines | One number per run | One file can be one line or 200 | Lines track the review effort |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | `skills/ravintio-validate-and-accept/SKILL.md` docs edit pass |

## Consequences

**Positive:**
- A re-measure or a small fix runs the pass with no subagent.

**Negative:**
- The agent reviews its own prose below the limit.

**Risks:**
- The agent misses its own habits. `prose-check.mjs` still catches the rules a script can test.

## Related ADRs

- ADR-0048 - related-to: the roadmap row this ADR serves
