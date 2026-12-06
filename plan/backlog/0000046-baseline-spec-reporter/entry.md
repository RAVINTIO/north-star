---
title: "Backlog Entry: 0000046 - Baseline record reads the spec reporter"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "low"
theme: "run-scripts"
---
# Backlog Entry: 0000046 - Baseline record reads the spec reporter

**Source feature:** 0000043-token-meter

**Source phase:** P0

**Deferral source:** discovered mid-flight

**Date filed:** 2026-12-06

---

## Problem

`ravintio-north-star/scripts/baseline-failures.mjs record` exits 2 on the pack's own baseline output. The `node --test` spec reporter prints `ℹ tests 163`, and the script looks for `# tests` or `Feature suites:` only. The agent wrote `plan/current/baseline-failures.md` by hand.

## Suggested Action

Accept the `ℹ tests` totals line and the `✖` failure lines of the spec reporter. The other option is to run the baseline with `--test-reporter=tap`.

## Why Deferred

The token-meter feature does not touch the baseline scripts. The hand-written file gives P3 the same input.
