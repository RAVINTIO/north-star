# Security Report - prose-at-write

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000060-prose-at-write
**Version:** 0.13.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/build-log-phase.mjs`, `hooks/enforcement/prose-on-write.mjs`, `setup.sh`)
**Review Scope:** diff review, threat model, P2 reviewer finding

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | medium | path-traversal | `hooks/enforcement/prose-on-write.mjs` | The first hook version followed a symlink out of `cwd` and printed breaches of an outside file. The P2 review found it | Resolve real paths before the scope check | mitigated |
| S-002 | low | data-exposure | `hooks/enforcement/prose-on-write.mjs` | The context quotes a rule detail, such as a word count or a passive phrase, from the written file | None. The agent wrote the file | mitigated |
| S-003 | informational | config | `setup.sh` | The wiring adds one advisory hook. The launcher keeps it from blocking | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| The hook reads a file outside the project | A symlink or a `..` path in `file_path` | prose-on-write | low | medium | Real-path check and scope check | none |
| A hook crash blocks the agent | Bad JSON or an unreadable file | prose-on-write | low | medium | Exit 0 on every path, advisory launcher | none |

## Risk register cross-check

- R-001 (line check differs from commit): mitigated. Both use `checkText`.
- R-002 (outside read): mitigated by S-001.
- R-003 (hook blocks): mitigated. Exit 0 on every tested path.

## Recommendations

1. None before production.
