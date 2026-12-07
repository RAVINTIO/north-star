---
title: "Backlog Entry: 0000056 - Shorter Bash output"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "token-cuts"
---
# Backlog Entry: 0000056 - Shorter Bash output

**Source feature:** 0000053-context-cut

**Source phase:** P0

**Deferral source:** deliberate scope decision

**Date filed:** 2026-12-07

---

## Problem

Bash tool output made 8.9% of the 0000051 run total. It is the second largest source after the context at the first response. Long outputs came from merge file lists, archive reads, and log lines that echo back.

## Suggested Action

Rank the Bash outputs of one small run by weighted size. Make the pack scripts quieter where a long output adds nothing, and add a rule for the agent's own reads.

## Why Deferred

Row 7 cuts the six skill bodies, the largest source the pack owns.
