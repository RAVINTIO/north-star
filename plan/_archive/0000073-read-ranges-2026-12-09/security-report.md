# Security Report - read-ranges

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000073-read-ranges
**Version:** 0.24.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`templates/standard-boot.md`, `tests/read-ranges.test.mjs`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | data exposure | `templates/standard-boot.md` | The rule adds no command that reads secrets. A range read prints less than a whole-file read | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A credential printed by a file read | A whole-file read of a config file | agent context | low | medium | The rule narrows each read to a range | none |

## Risk register cross-check

- R-001 (missed rule): open. Row 24 measures the reads.
- R-002 (cut rule): mitigated. Orchestrator Hard Limit 8 holds the grouping rule.

## Recommendations

1. None before production.
