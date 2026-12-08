# Security Report - remeasure-docs-unit

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000062-remeasure-docs-unit
**Version:** 0.16.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/consistency-check.mjs`, `skills/ravintio-plan/SKILL.md`, `docs/token-meter.md`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | injection | `scripts/consistency-check.mjs` | The check reads a plan cell as text and runs a fixed regex. It runs no shell and opens no path from the cell | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A plan skips a needed doc with `none` | A `none` docs unit | check 10 | low | medium | `docs-check.mjs ship` at P2 and P4 | none |

## Risk register cross-check

- R-001 (`none` to dodge a doc): mitigated by `docs-check.mjs ship`. This run's own ship check caught the overview.
- R-002 (body size cap): mitigated. The line kept its length.

## Recommendations

1. None before production.
