---
title: "ADR 0038: First token cut"
summary: "The first cut moves trigger-only sections of the four phase skill bodies into reference files."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0038 - First token cut

**Skill:** orchestrator
**Feature:** 0000045-first-token-cut
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The baseline run (`plan/token-baseline.md`) used 6,180,115 input tokens over 61 responses. Each response re-reads the whole context, so text that enters early costs once per later response. The agent weighted each transcript item by its size and the responses after it:

- The context at the first response makes about 45%. The harness owns it.
- Pack instruction text makes about 15%. That covers phase skill bodies, references, and templates.
- Tool output makes about 13%, and agent tool input about 6%.

Pack instruction text is the largest source the pack owns. The four phase skill bodies hold about 15,000 tokens, and each loads in full at its phase start.

## Decision

1. Move each section of the plan, implement, validate-and-accept, and ship skill bodies that applies only on a trigger into `references/` of that skill. The text moves verbatim.
2. Leave a Pack Index row in the body that names the trigger and the file, as the orchestrator does.
3. Keep every section that a test pins, and every section that each run needs.
4. Add roadmap row 4, `0000049-remeasure-run`. It runs the same kind of small run and compares it with the baseline.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Cut the response count, such as by merging commits and phase steps | Each response re-reads the whole context, so it has the largest effect | Changes the commit cadence rules and many hooks at once | Too wide for the first cut. A later row can take it |
| Shorten the P0 start actions reference | It is the largest single pack item in the baseline | Tests pin several of its rules | The text move gives more with less test churn |
| Rewrite the skill text shorter | Cuts every run | Changes rule wording that tests and hooks read | A verbatim move keeps each rule's meaning |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Four phase skills move text into new reference files. The `.claude/` copies match |

## Consequences

**Positive:**
- A light local run loads less skill text at each phase start.

**Negative:**
- A run that meets a trigger reads one more file.

**Risks:**
- An agent can miss a moved rule when its trigger holds. Each Pack Index row names the trigger.

## Related ADRs

- ADR-0035 - related-to: sets the roadmap row this ADR serves
- ADR-0037 - related-to: the baseline this cut compares against
