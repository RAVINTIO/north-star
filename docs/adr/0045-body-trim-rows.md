---
title: "ADR 0045: Body trim rows"
summary: "The roadmap gains a trim of overexplanation in CLAUDE.md and the skill bodies, and a fourth re-measure after it."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0045 - Body trim rows

**Skill:** north-star
**Feature:** 0000057-body-trim
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The human asked the agent to cut the overexplanation from `CLAUDE.md` and the skill bodies, and to remove the tests that pin that text. A review after 0000054 found three kinds:

- waffle that restates the step after it
- change history, such as text that says a rule moved
- descriptions of what a script or hook already does

Every response re-reads `CLAUDE.md`, and each skill body stays in context after it loads. The agent extended the north star with the request and set it to `active`.

## Decision

1. Add roadmap row 9, `0000057-body-trim`. It trims `CLAUDE.md`, its setup template, and the skill bodies. It drops each test assertion that pins the cut text.
2. Add roadmap row 10, `0000058-remeasure-run-4`. It repeats the small run and records it in `plan/token-baseline.md`, as ADR-0039 and ADR-0044 set.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Move the text to reference files | Keeps every sentence | The agent still reads it on demand, and the tests still pin it | The human asked for a cut, not a move |
| Trim without a re-measure | One feature fewer | No number shows the effect | The north star measures each change |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Skill bodies, the boot template, and tests change |

## Consequences

**Positive:**
- Each response re-reads less text.

**Negative:**
- A reader loses the reasons behind some rules. The ADRs keep them.

**Risks:**
- A cut can drop a rule along with its reason. The suite and a rule-id check guard it.

## Related ADRs

- ADR-0042 - related-to: the context cut this trim extends
- ADR-0039 - related-to: sets the re-measure record
