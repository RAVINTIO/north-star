# Design - 0000090-consumer-pack-tests

## Feature
- Problem: five pack tests read files of the pack's source repo, such as `docs/architecture-overview.md` and `product.yml`. In a repo that imports the pack, `pack-tests` fails on them.
- Adoption mode: standard-iterative (signal: pack source beside the 0000078 archive)
- Feature ID: 0000090-consumer-pack-tests
- Discovery: see `plan/current/discovery.md`
- Track: standard
- Version: 0.28.0 to 0.29.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As a human who imports the pack, I run `pack-tests` in my repo, so that CI goes green without the source repo's docs.
- Acceptance criteria confirmed: 3
  - AC-1: Outside the source repo, each test that reads a source-repo file skips and names the reason.
  - AC-2: In the source repo, those tests still run and pass.
  - AC-3: A test runs the full pack suite in a scratch repo with no `product.yml` or `docs/`, and the suite passes.
- Constraints: no test weakens its assertion in the source repo.
- Integrations: none.

## Architecture Layer
- Latency target: the consumer suite test ends in under 60 s.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The tests write only to temporary folders. Data classification: internal.
- Data privacy: no regulated data.
- Observability: standard defaults
- Cost boundary: one helper, six test files, one standard line, and ADR-0064

## Engineering Layer
- Stack: Node.js ES modules / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `tests/helpers.mjs` gains `SOURCE_REPO`.
- Data ownership: the pack owns its tests. The tests read `product.yml` and `docs/` and own no data.
- Deployment: ships in the pack.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the `SOURCE_REPO` helper, the skip on the five tests, the consumer suite test, one line in `testing-standards.md`, and ADR-0064.
- Out: moving the source-repo tests to a root `tests/` folder.
- Deferred: nothing deferred.

## Assumptions
- `product.yml` with `id: "ravintio-north-star"` marks only the source repo. Impact if wrong: a consumer repo with that id runs the source-repo tests and fails.

## Risks
- A renamed doc in the source repo would fail, not skip. Likelihood: low. Impact: low. This is the intended behaviour.
- The consumer suite test doubles the suite time. Likelihood: high. Impact: low. CI took 21 s in 0000078.

## Dependencies
- Upstream: `tests/helpers.mjs` and the `{ skip }` pattern in `ci-pack-tests.test.mjs`.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - source-repo-skip | ravintio-implement | One helper and five test guards |
| REQ-002 - consumer-suite-test | ravintio-implement | One node:test test that runs the suite in a scratch repo |

## Repo Instructions
None

## Requirement change

The human reported a sixth source-repo test and a defect in the archive log check (additive change in P1).

- `ci-pack-tests.test.mjs:39` compares the repo workflow with the pack file. A consumer may change its copy on purpose, so it is a source-repo test.
- `build-log-check.mjs` checks 10 and 13 search `plan/current/` paths from the commit that added the log to `HEAD`. For an archived log, later runs reuse those paths, so the search finds their commits. A squash-merged archive with no `Merged:` line fails this way.
- REQ-003 limits the search for an archived log to the commits up to the one that added the archive path.
- The CI run of the pack suite on `main` becomes roadmap row 29.

## Confirmation

Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 04:35 AM UTC
