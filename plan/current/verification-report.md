# Verification Report - 0000045-first-token-cut

## Setup

- No service to start. The agent ran each check in the working tree and in a clean clone of the branch.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| AC-1 Shorter bodies | `wc -c` on the four bodies, against `git show origin/main` | verified | 59,864 to 47,764 characters, a 20.2% cut. 13 reference files, each named in a Pack Index row |
| AC-1 Verbatim move | Each line removed from a body, searched in that skill's references with `grep -F` | verified | Every removed line is in a reference, apart from two edited cross-references and the rework rule that stays in the body |
| AC-2 One home per rule | Rule ids listed before and after with `grep -o`, `uniq -d`, and `diff` | verified | 52 moved or kept ids match the ids on `origin/main`. No id repeats |
| AC-2 Local copies | `diff -rq ravintio-north-star/skills .claude/skills` | verified | Only `.ravintio-manifest` differs |
| AC-3 Suite | Clean-clone run with the TAP reporter | verified | 172 passed, 0 failed |
| NFR-001 Size | Same as AC-1 | verified | 47,764 against the cap of 47,891 |

## Token effect

Row 4 (`0000049-remeasure-run`) measures the token change with a second small run.
