---
title: "ADR 0041: Join steps into fewer responses"
summary: "Four rules join pipeline steps that need no answer between them, and the baseline command prints TAP."
status: "proposed"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0041 - Join steps into fewer responses

**Skill:** plan
**Feature:** 0000050-response-cut
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-07

## Context

The re-measure run used 56 responses, and each one re-read the whole context (ADR-0040). The agent listed the tool calls of each response in the 0000049 main session. Four kinds of step took a response of their own with no need:

- Each phase start loaded its skill one response after the open command. That cost 4 responses.
- P3 wrote its three reports in three responses. That cost 2.
- P4 waited for CI in the background, then read the result. That cost 2.
- P0 wrote `baseline-failures.md` by hand, because the spec reporter output has no totals line that `record` reads (backlog 0000046). That cost 2.

## Decision

1. Rule `phase-load-skill`: load the phase skill in the same response as the `open` command.
2. Rule `p3-commit-reports`: write the three reports in one response when no check is pending. Commit each by its path, one commit per report, in one command.
3. Rule `ship-ci-wait` and north-star Step 5: run `ci-wait.mjs checks` in the foreground with a 600000 ms timeout. If the call ends on the limit, run it again.
4. Rule `p0-start-baseline` and `baselineCommand`: the pack's command prints TAP. The background baseline command ends with `baseline-failures.mjs record {output}`.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Join commits, such as one commit per phase | Fewer responses and fewer hook runs | Breaks the commit cadence rules and the resume model | The cadence protects a run that stops early |
| A script that runs a whole phase transition, skill load included | One call per transition | A script cannot load a skill | The skill load is a tool call of the agent |
| Teach `record` to read the spec reporter | No config change | Parser code for a second format | A TAP command reaches the same result with one line |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Four rules change. `product.yml` gains `--test-reporter=tap`. The `.claude/` copies match |

## Consequences

**Positive:**
- A small run needs about 10 fewer responses.
- The baseline record needs no hand-written file.

**Negative:**
- TAP output is harder for a human to read than the spec reporter.

**Risks:**
- An agent can read a joined step as leave to skip a commit. Each rule keeps its commit wording.

## Related ADRs

- ADR-0040 - related-to: adds the roadmap row this ADR serves
- ADR-0025 - related-to: sets `ci-wait.mjs`
- ADR-0017 - related-to: sets the TAP format of `baseline-failures.mjs`
