---
title: "ADR 0046: Body trim cuts"
summary: "Which text leaves the skill bodies and the boot template, how tests change, and the new size cap."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0046 - Body trim cuts

**Skill:** plan
**Feature:** 0000057-body-trim
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

ADR-0045 adds a trim of the skill bodies and `CLAUDE.md`. The human asked the agent to remove the tests that pin the cut text. Setup copies `templates/standard-boot.md` to `CLAUDE.md`, so the template is the tracked source. A trial on a scratch clone found four tests that pin cut text.

## Decision

1. Cut four kinds of text from the 11 skill bodies and the boot template:
   - role paragraphs and lines that restate a rule nearby
   - change history and ADR cites
   - descriptions of what a script or hook does
   - stale lines that no step uses
2. Keep every `<!-- rule: ... -->` marker and every step the agent runs.
3. A test that pins cut text drops that assertion. It keeps a check of the rule that remains, such as the script name in its step.
4. A new test, `body-trim.test.mjs`, caps the 11 bodies at 62,100 characters and the boot template at 4,100.
5. One script applies every cut and writes the local `.claude/skills` and `CLAUDE.md` copies.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Move the text to reference files | Keeps every sentence | The agent still reads it, and the pins stay | The human asked for a cut |
| Delete the four tests whole | Fewer test lines | Loses the checks of rules that remain | Each test still guards a live rule |
| No cap test | No new pin | The text can grow back unseen | A size cap pins no phrase |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Skill bodies, the boot template, and five test files change |

## Consequences

**Positive:**
- Each response re-reads less text.
- The 11 bodies fell from 69,711 to 62,094 characters, 10.9% fewer. The boot template fell from 4,826 to 4,013, 16.8% fewer.
- The tests check rules, not phrasing.

**Negative:**
- A reader of a body no longer sees why a rule exists. The ADRs and the scripts' own tests keep that.

**Risks:**
- A cut can drop a rule along with its reason. The rule-id diff and the suite guard it.

## Related ADRs

- ADR-0043 - related-to: the context cut this trim extends
- ADR-0045 - related-to: adds the roadmap row this ADR serves
