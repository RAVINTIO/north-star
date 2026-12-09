---
title: "ADR 0059: Read ranges rule"
summary: "The boot template tells the agent to read a line range in place of a whole file."
status: "proposed"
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

Whole-file reads with `cat` made 32.3% of the agent's Bash output (backlog 0000070). Many reads printed a whole template or archive, then used a few lines. Each printed line stays in the context of every later response.

The boot template loads in every response, so a rule there reaches every phase. Its cap is 4,100 characters (ADR-0046), and it holds 4,013.

## Decision

1. The boot template gains a `Read ranges` line under `Operational Directives`. It tells the agent to find a line with `grep -n` and read a range around it. To copy a file into a new one, the agent pipes it through `sed` and leaves it unread.
2. Two cuts make room:
   - The `Be succinct` line shrinks to "Minimal markdown prose."
   - The commit section drops its grouping sentence and pointer. Orchestrator Hard Limit 8 holds the same rule.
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

- Positive: each whole-file read the rule stops saves its output in every later response.
- Negative: the agent follows a text rule with no hook, so a miss goes unseen until row 24 measures it.
