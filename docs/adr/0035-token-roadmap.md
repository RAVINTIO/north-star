---
title: "ADR 0035: Token roadmap"
summary: "The input-token north star splits into a meter, a measured baseline run, and a first cut, in that order."
status: "accepted"
component: "ravintio-north-star"
version: "0.1.0"
---
# ADR-0035 - Token roadmap

**Skill:** north star
**Feature:** 0000043-token-meter
**Component:** ravintio-north-star
**Decided by:** agent
**Date:** 2026-12-06

## Context

The north star asks for fewer input tokens per run. It asks for a baseline from a very small run first, such as a one-line text change. Claude Code writes each session to a JSONL transcript. Each assistant entry carries `usage` with `input_tokens`, `cache_read_input_tokens`, and `cache_creation_input_tokens`. Subagents write their own transcripts.

## Decision

The roadmap holds three features in this order:

1. `0000043-token-meter`: a pack script that sums input tokens from a run's transcripts, subagents included, and splits them by build-log phase.
2. `0000044-baseline-run`: a one-line text change through P0 to P4, measured with the meter. The result becomes the baseline.
3. `0000045-first-token-cut`: a cut aimed at the largest input source in the baseline, then the same small run measured again.

Later cuts become new rows once the baseline shows where the tokens go.

## Alternatives Considered

| Alternative | Pros | Cons | Why Rejected |
|-------------|------|------|-------------|
| Measure the baseline by hand first, then build the meter | Gives a number sooner | Each later run repeats the hand count, and counts drift | The north star measures after every change |
| Plan several cuts up front | Longer roadmap | Picks cuts before any data | The baseline decides the order |
| Count file sizes in the pack instead of transcripts | No transcript access needed | Misses tool output, history, and cache effects | The goal is run input, not pack size |

## Affected Components

| Component | Impact |
|-----------|--------|
| ravintio-north-star | A new meter script and test, a baseline record, then skill and standards changes |

## Consequences

**Positive:**
- Every cut has a before and after number.

**Negative:**
- The meter depends on the Claude Code transcript format, which can change.

**Risks:**
- Prompt caching changes the cost of a token but not its count. The meter reports uncached, cache-read, and cache-write tokens apart.

## Related ADRs

- ADR-0019 - related-to: an earlier roadmap split from a north star
