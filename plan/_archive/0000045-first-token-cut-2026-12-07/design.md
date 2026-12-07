# Design - 0000045-first-token-cut

## Feature
- Problem: Each phase skill loads in full, including rules a light local run never uses, and each later response re-reads that text.
- Adoption mode: standard-iterative (signal: pack source beside two archived features)
- Feature ID: 0000045-first-token-cut
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.3.0 to 0.4.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As the agent, I load phase skills that hold only the rules a light local run needs, so that each response re-reads fewer tokens.
- Acceptance criteria confirmed: 3
  - AC-1: The four bodies shrink by at least 20% in characters. Each moved section sits verbatim in a reference with a Pack Index row.
  - AC-2: Every rule id in the four skills exists once across the body and its references. The `.claude/` copies match.
  - AC-3: The full suite passes.
- Constraints: no rule changes meaning. Test-pinned sections stay in the body.
- Integrations: none.

## Architecture Layer
- Latency target: not applicable (text move)
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth, no data. Data classification: public pack text.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: the four bodies shrink by at least 20% in characters

## Engineering Layer
- Stack: markdown / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose plan, implement, validate-and-accept, and ship skills gain `references/` files.
- Data ownership: none.
- Deployment: ships in the pack. Setup copies each skill folder to `.claude/skills/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the text move, the Pack Index rows, the `.claude/` copies, and a guard test.
- Out: rule wording, other skills, the response count.
- Deferred: the response count cut, after row 4 measures this one.

## Assumptions
- A light local run never meets the moved triggers - impact if wrong: the run reads one more file.

## Risks
- An agent misses a moved rule when its trigger holds. Likelihood: low. Impact: medium. Each Pack Index row names the trigger.
- A test reads a moved rule from the body. Likelihood: medium. Impact: low. The full suite shows it, and the section stays.

## Dependencies
- Upstream: `plan/token-baseline.md`.
- Downstream: `0000049-remeasure-run` measures the cut.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - skill-text-move | ravintio-implement | A guard test first, then the text move |

## Repo Instructions
None

## Confirmation
Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 07 Dec 2026 @ 12:43 AM UTC
