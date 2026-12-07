---
title: "Backlog Entry: 0000055 - Write the session id to the ack"
summary: "A discovered-but-out-of-scope item deferred for pickup at a future discovery run."
status: "open"
priority: "low"
theme: "token-cuts"
---
# Backlog Entry: 0000055 - Write the session id to the ack

**Source feature:** 0000053-context-cut

**Source phase:** P0

**Deferral source:** deliberate scope decision

**Date filed:** 2026-12-07

---

## Problem

`run-start.mjs` writes a time to `plan/.orchestrator-ack`, not the session id. The strict-mode banner then fires once in each run, and the agent spends a commit on the ack.

## Suggested Action

Have `run-start.mjs` write the session id when the host gives one, as the banner asks.

## Why Deferred

Row 7 cuts context per response. This fix cuts a response, so it fits a response cut.
