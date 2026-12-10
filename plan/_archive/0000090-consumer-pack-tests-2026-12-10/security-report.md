# Security Report - consumer-pack-tests

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000090-consumer-pack-tests
**Version:** 0.29.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/build-log-check.mjs`, `tests/`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | injection | `scripts/build-log-check.mjs:268` | `rangeEnd` passes the log's base name to `git` as an argument array after `--`, with no shell | None | mitigated |
| S-002 | informational | path traversal | `tests/consumer-suite.test.mjs:29` | The test writes only under a `mkdtemp` folder that `tempDir` removes | None | mitigated |
| S-003 | informational | credential handling | `tests/consumer-suite.test.mjs:29` | The copy's git runs with `GIT_CONFIG_GLOBAL=/dev/null` and a fake identity, so no user config or credential loads | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A crafted log path runs a command | A file name with shell characters | `build-log-check.mjs` | low | medium | `execFileSync` with an argument array | none |

## Risk register cross-check

- R-001 (later source-repo test): mitigated. `consumer-suite.test.mjs` fails on it.
- R-002 (suite time): accepted. The consumer run adds about 12 seconds.
- R-003 (archive with no own commit): accepted. Both checks skip, as for a merged log.

## Recommendations

1. None before production.
