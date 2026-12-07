---
title: "ADR 0043: Context cut moves"
summary: "Trigger-only text and text that CLAUDE.md repeats leave six skill bodies for reference files, under a cap of 53,286 characters."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0043 - Context cut moves

**Skill:** plan
**Feature:** 0000053-context-cut
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

Six skill bodies hold 66,608 characters, and every response re-reads them after they load. ADR-0038 moved trigger-only text out of four of them. This row cuts all six to at most 53,286 characters, 80% of the current total.

A test run on a scratch copy showed that 10 tests pin the north-star Step 5 and Step 6 text. Those steps run in every feature, so their text stays in the body.

## Decision

1. Move these sections verbatim into `references/` files of their skill, each with a Pack Index row that names its trigger:
   - north-star: Step 2 (roadmap), the loop diagram, the Files table, and the missing north star case.
   - orchestrator: hard limits 1 to 7, the phase table, the status examples, the reporting rule, and subagent dispatch. `CLAUDE.md` holds the same rules.
   - plan: ADR rules, dependency checks, retrofit input, and the OpenAPI rule.
   - implement: living docs, schema and data rules, deviation, scratch files, quirks, multi-component order, domain context, and pack edits.
   - validate-and-accept: the self-correct loop, the ambiguity rule, the security stop, and pack edits.
   - ship: the PR exceptions, and the CI and merge detail that north-star Step 5 repeats.
2. Delete the orchestrator pointer lines that repeat its Pack Index rows.
3. A new test caps the six bodies at 53,286 characters. It also checks each reference has an index row and each rule id has one home.
4. Tests that read a moved rule read its reference file.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Move north-star Step 5 and Step 6 detail | About 2,600 more characters | 10 tests pin the text, and every feature runs Step 5 | The text runs in each feature, so a move saves little |
| Rewrite the bodies in shorter words | No new files | Changes rule text that tests and the human rely on | The design keeps each rule's meaning and wording |
| Drop the loop diagram | Same saving as a move | Loses a picture the human may read | A reference keeps it |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Six skill bodies shrink. New reference files hold the moved text |

## Consequences

**Positive:**
- Each response re-reads about 3,300 fewer tokens once the six skills load.

**Negative:**
- A run that meets a trigger reads one more file.

**Risks:**
- The agent misses a trigger and skips a rule. Each Pack Index row names the trigger in the words of the moved text.

## Related ADRs

- ADR-0038 - related-to: moved trigger-only text out of four bodies
- ADR-0042 - related-to: adds this roadmap row
