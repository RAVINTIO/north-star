---
title: "ADR 0067: Error cuts"
summary: "A confirm command, a GREEN wait, and a boot shell line remove four avoidable errors."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0067 - Error cuts

**Skill:** plan
**Feature:** 0000081-error-cuts
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-10

## Context

In 0000078, four avoidable errors each cost a response. The `date` stamp printed `a.m.` under a non-C locale. `build-log-mark.mjs` refused a GREEN in its RED's second (ADR-0027). The forced-add hook blocked a `git add` with a variable. A zsh loop over an unquoted `$VAR` did not split.

## Decision

1. `build-log-phase.mjs confirm` writes the design stamp and the `Design confirmed: agent` line. It builds the time in code.
2. Under the real clock, `build-log-mark.mjs` waits for the next second instead of refusing. A test clock still refuses.
3. The boot template names literal `git add` paths and the zsh word split.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Name `LC_ALL=C` in the gate rule | No code | The agent still builds the stamp by hand | A command can't get it wrong |
| Drop the same-second refusal | No wait | Tests lose the pin on the order | The wait keeps the order with no refusal |
| Let the forced-add hook pass a variable | No block | The hook can't read a hidden `-f` | The hook guards a real failure |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | Two script changes and two text changes |

## Consequences

**Positive:**
- None of the four errors needs a fix response.

**Negative:**
- A GREEN can take up to 1 s longer.

## Related ADRs

- ADR-0027 - amends: the same-second GREEN refusal
