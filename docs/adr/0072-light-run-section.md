---
title: "ADR 0072: Light run section"
summary: "A light run reads one short section for P1 to P4 in place of the four phase skills."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0072 - Light run section

**Skill:** plan
**Feature:** 0000088-light-context
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

The north star asks for a cut to the fixed context of a light-track run. Each response re-reads that context. A light run loads four phase skill bodies, one per phase. Together they hold 35,567 characters. Each body stays in context for every later response. A light run on the happy path uses a small part of each body. The skill body cap in `body-trim.test.mjs` leaves 9 characters of room. The cut therefore adds no skill body text.

## Decision

1. `orchestrator-light-discovery.md` gains a `## Light run: P1 to P4` section of at most 7,000 characters. The orchestrator already reads that reference at P0 of a light run.
2. A `phase-light-run` rule in `orchestrator-phase-invocation.md` tells a light run to use that section in place of the four phase skills.
3. If a check fails, a hook blocks, or the run needs a subagent, the agent loads that phase's skill and follows it.
4. The build log records `ravintio-orchestrator (light run)` under Skills loaded from P1 to P4.
5. `light-run.test.mjs` pins the size and the commands the section names.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A new `ravintio-light-track` skill | The harness lists it | Its body breaks the skill body cap, and the listing adds a description to every response | The cap binds |
| Trim each phase body | Full runs gain too | The four bodies already sit under their own cap, and each rule has one home | The light run would still load all four |
| Load the phase skills only at a failure, with no section | The smallest context | The run has no steps to follow | The happy path needs the steps |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two orchestrator references and one test |

## Consequences

**Positive:**
- Each P1 to P4 response of a light run re-reads up to 35,567 fewer characters of skill body.

**Negative:**
- The section repeats commands from the phase skills, so a change to one needs a change to the other.

## Related ADRs

- ADR-0038 and ADR-0043 move trigger-only text into references.
- ADR-0063 plans this row.
