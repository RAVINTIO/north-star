---
title: "Backlog Entry: 0000052 - Further token cuts"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "token-cuts"
---
# Backlog Entry: 0000052 - Further token cuts

**Source feature:** none (human request)

**Source phase:** none (human request)

**Deferral source:** human request

**Date filed:** 2026-12-07

---

## Problem

A small run still uses about 5.6 million input tokens (`plan/token-baseline.md`, re-measure 0000049). Roadmap row 5 targets the response count only. Other input sources stay as they are:

- The context at the first response, which the harness owns, made about 45% of the baseline (ADR-0038).
- Pack instruction text made about 15%, and tool output about 13%.
- P4 rose by 226,587 tokens in the re-measure, and P0 stays the largest phase.

## Suggested Action

After the second re-measure (row 6), rank the remaining input sources by weighted size. Add a roadmap row for the largest source the pack owns, with a re-measure row after it.

## Why Deferred

Row 5 needs to land and be measured first, so the next cut can target the driver that remains.
