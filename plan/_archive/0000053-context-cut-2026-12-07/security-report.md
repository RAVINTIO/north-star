# Security Report - context-cut

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000053-context-cut
**Version:** 0.8.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (six skill bodies, 17 new reference files, three tests), `docs/`
**Review Scope:** diff review, threat model

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | config | ravintio-north-star | The credential rule (hard limit 6) left the orchestrator body. `CLAUDE.md` still holds it in every session, and `references/orchestrator-hard-limits.md` holds the full text | None | mitigated |
| S-002 | low | config | ravintio-north-star | The security stop moved to `references/validate-security-stop.md`. The body keeps the condition and points to the file | None | mitigated |
| S-003 | informational | config | ravintio-north-star | The diff adds no code, no dependency, no workflow, and no hook | None | false-positive |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A safety rule stops applying | The agent skips a reference it needs | ravintio-north-star | low | medium | `CLAUDE.md` repeats the hard limits. Each index row names its trigger | none |

## Risk register cross-check

- R-001 (missed trigger): open. Each index row names its trigger.
- R-002 (wrong range): mitigated. 30 of 30 ranges sit verbatim in their references, and the suite passes.
- R-003 (copy drift): mitigated. `diff -rq` shows only `.ravintio-manifest`.

## Recommendations

1. None before production.
