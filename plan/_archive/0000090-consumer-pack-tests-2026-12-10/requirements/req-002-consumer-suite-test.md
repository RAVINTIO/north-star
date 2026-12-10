---
title: "Requirement: REQ-002 - consumer-suite-test"
summary: "A test runs the full pack suite in a scratch consumer repo."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - consumer-suite-test

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000090-consumer-pack-tests
**Source:** US-001
**Priority:** must-have

## User Story

As a human who imports the pack, I run `pack-tests` in my repo, so that CI goes green without the source repo's docs.

## Functional Requirements
- `tests/consumer-suite.test.mjs` copies the pack to a temporary git repo with no `product.yml` or `docs/`.
- It runs `node --test` over the copied test files there, and expects exit 0.
- The environment variable `RAVINTIO_CONSUMER_RUN` stops the test from running itself inside the copy.

## Acceptance Criteria
- [ ] AC-1: Consumer suite
  - Given the pack copied to a scratch repo
  - When the test runs the copied suite
  - Then it exits 0
- [ ] AC-2: No recursion
  - Given the environment holds `RAVINTIO_CONSUMER_RUN`
  - When the suite runs
  - Then the consumer suite test skips
- [ ] AC-3: The standard
  - Given `ravintio-north-star/standards/testing-standards.md`
  - When the agent reads it
  - Then it says a source-repo test takes the `SOURCE_REPO` skip

## Dependencies
- REQ-001.
