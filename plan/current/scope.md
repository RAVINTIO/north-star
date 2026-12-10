---
title: "Scope - consumer-pack-tests"
summary: "Defines explicit boundaries of what is in scope and out of scope."
status: "active"
version: "0.1.0"
---
# Scope - consumer-pack-tests

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000090-consumer-pack-tests
**Version:** 0.29.0

## In Scope

- The `SOURCE_REPO` helper and the skip on the six source-repo tests.
- The commit range of checks 10 and 13 in `build-log-check.mjs` for an archived log.
- `tests/consumer-suite.test.mjs`, which runs the pack suite in a scratch consumer repo.
- One line in `ravintio-north-star/standards/testing-standards.md`, and ADR-0064.

## Out of Scope

- Moving source-repo tests to a root `tests/` folder.
- A pack suite run on `main`. Roadmap row 29 covers it.

## Deferred

Nothing deferred.
