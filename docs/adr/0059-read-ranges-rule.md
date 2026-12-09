---
title: "ADR 0059: Read ranges rule"
summary: "The boot template tells the agent to read a line range in place of a whole file."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0059 - Read ranges rule

**Skill:** plan
**Feature:** 0000073-read-ranges
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-09

## Context

Whole-file reads with `cat` made up 32.3% of the agent's Bash output (backlog 0000070). In many of them, the agent printed a whole template or archive and then used a few lines. Each printed line stays in the context of every later response.

The boot template loads in every response, so a rule there reaches every phase. Its cap is 4,100 characters (ADR-0046), and it holds 4,013.

## Decision

1. The boot template gains a `Read ranges` line under `Operational Directives`. It tells the agent to find a line with `grep -n` and read a range around it. To copy a file, the agent pipes it through `sed` into the new file and does not read it.
2. Two cuts make room:
   - The `Be succinct` line shrinks to "Minimal markdown prose."
   - The commit section drops the sentence on how coaching records group, and its pointer to the reference file. Orchestrator Hard Limit 8 holds the same rule.
3. A test checks that the template holds the rule.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| A hook that blocks `cat` of a long file | The rule holds every time | Each block costs a response of about 90,000 tokens | A block costs more than most reads it stops |
| The rule in each phase skill | Phase-local | Six copies, and the bodies sit at their cap | One boot line reaches every phase |
| Raise the boot cap | No cut | The cap exists to hold the boot cost down | A cut keeps the cost flat |

## Affected Components

- `ravintio-north-star/templates/standard-boot.md`
- `ravintio-north-star/tests/read-ranges.test.mjs`

## Consequences

- Positive: each whole-file read that the rule prevents keeps its output out of every later response.
- Negative: no hook enforces the rule. A miss goes unseen until roadmap row 24 measures it.
