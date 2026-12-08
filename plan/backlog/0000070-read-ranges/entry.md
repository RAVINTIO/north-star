---
title: "Backlog Entry: 0000070 - Read a range, not the whole file"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "medium"
theme: "token-cuts"
---
# Backlog Entry: 0000070 - Read a range, not the whole file

**Source feature:** 0000064-bash-output

**Source phase:** P0

**Deferral source:** deliberate scope decision

**Date filed:** 2026-12-08

---

## Problem

The agent's own file reads made 57% of the Bash output in the session of 2026-12-07 and 2026-12-08. Whole-file reads with `cat` made 32.3%, with a mean of 1,595 characters. Range reads with `sed -n` made 24.8%. Many reads printed whole templates or archived plans, then used a few lines.

## Suggested Action

Add one rule where every phase reads it: find the line with `grep -n` first, then read a range around it. A file read to copy text into a new file goes through a script, not the context. The rule needs a cut elsewhere, because the skill bodies and the boot template sit at their caps.

## Why Deferred

Feature 0000064 cut the merge output, the largest source the pack owns. ADR-0055 records the split.
