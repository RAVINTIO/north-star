// req-002-p0-draft: p0-draft.mjs drafts the P0 artifacts from a matching earlier run (0000077, ADR-0062).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { PACK, runScript, tempDir, SOURCE_ONLY } from "./helpers.mjs";

const OLD = "0000004-demo-run-2";
const NEW = "0000009-demo-run-3";
const ARCHIVE = `plan/_archive/${OLD}-2026-12-01`;

function repo(t, { current = true, version = "0.7.0" } = {}) {
  const dir = tempDir(t);
  mkdirSync(join(dir, ARCHIVE), { recursive: true });
  writeFileSync(join(dir, "product.yml"), `id: "x"\nversion: "${version}"\n`);
  writeFileSync(join(dir, ARCHIVE, "discovery.md"),
    `# Discovery - ${OLD}\n\n| Git pre-flight | \`feat/${OLD} starts at origin/main\` |\n- Current version: \`product.yml\` reads \`0.4.0\`.\n- Comparison run: 0000002 with a mean of 5.\n`);
  writeFileSync(join(dir, ARCHIVE, "design.md"),
    `# Design - ${OLD}\n\n- Feature ID: ${OLD}\n- Version: 0.4.0 to 0.5.0 (minor)\n\n## Confirmation\nAgent confirmed against plan/north-star.md: yes // Date and Time confirmed: 01 Dec 2026 @ 01:00 AM UTC\n`);
  writeFileSync(join(dir, ARCHIVE, "feature-brief.md"),
    `# Feature Brief - demo-run-2\n\n**Feature ID:** ${OLD}\n\n| demo-run-2 | story | must-have | 1 |\n`);
  if (current) mkdirSync(join(dir, "plan/current"), { recursive: true });
  return dir;
}

const draft = (dir, args = [NEW, "--from", ARCHIVE]) => runScript("scripts/p0-draft.mjs", args, { cwd: dir });
const read = (dir, f) => readFileSync(join(dir, "plan/current", f), "utf8");

test("req-002-p0-draft: the drafts name the new id and versions and drop the confirmation", (t) => {
  const dir = repo(t);
  const r = draft(dir);
  assert.equal(r.status, 0, r.stderr);
  for (const f of ["discovery.md", "design.md", "feature-brief.md"]) {
    const text = read(dir, f);
    assert.doesNotMatch(text, /0000004|demo-run-2\b/, `${f} still names the old run`);
    assert.doesNotMatch(text, /Agent confirmed against/, `${f} keeps the confirmation`);
    assert.match(r.stdout, new RegExp(`wrote plan/current/${f}`));
  }
  assert.match(read(dir, "design.md"), /- Feature ID: 0000009-demo-run-3\n- Version: 0\.7\.0 to 0\.8\.0 \(minor\)/);
  assert.match(read(dir, "discovery.md"), /feat\/0000009-demo-run-3 starts/);
  assert.match(read(dir, "discovery.md"), /reads `0\.7\.0`/);
  assert.match(read(dir, "feature-brief.md"), /\| demo-run-3 \| story/);
});

test("req-002-p0-draft: a line with another feature id gets a Review line, and an existing file stays", (t) => {
  const dir = repo(t);
  writeFileSync(join(dir, "plan/current/design.md"), "mine\n");
  const r = draft(dir);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(read(dir, "design.md"), "mine\n");
  assert.match(r.stdout, /kept plan\/current\/design\.md/);
  assert.match(r.stdout, /^Review: plan\/current\/discovery\.md:5: - Comparison run: 0000002/m);
  assert.doesNotMatch(r.stdout, /Review: [^\n]*0000009-demo-run-3 starts/);
});

test("req-002-p0-draft: each refusal exits 2 and writes no file", (t) => {
  const cases = [
    [repo(t), ["bad-id", "--from", ARCHIVE], "a bad feature id"],
    [repo(t), [NEW, "--from", "plan/_archive/none"], "a missing archive"],
    [repo(t), [NEW], "no --from"],
    [repo(t, { current: false }), [NEW, "--from", ARCHIVE], "no plan/current"],
  ];
  for (const [dir, args, why] of cases) {
    const r = draft(dir, args);
    assert.equal(r.status, 2, `${why}: ${r.stdout}`);
    assert.match(r.stderr, /^p0-draft: /, why);
    if (existsSync(join(dir, "plan/current"))) assert.deepEqual(readdirSync(join(dir, "plan/current")), [], why);
  }
});

test("req-002-p0-draft: the script ends in under 2 s", (t) => {
  const dir = repo(t);
  const start = Date.now();
  assert.equal(draft(dir).status, 0);
  assert.ok(Date.now() - start < 2000);
});

test("req-002-p0-draft: the P0 start reference and the overview name the draft", SOURCE_ONLY, () => {
  const ref = readFileSync(join(PACK, "skills/ravintio-orchestrator/references/orchestrator-p0-start-actions.md"), "utf8");
  const step = ref.split("\n").find((l) => l.includes("rule: p0-start-discovery-md")) ?? "";
  assert.match(step, /Like run:/);
  assert.match(step, /p0-draft\.mjs|Draft:/);
  const overview = readFileSync(join(PACK, "..", "docs/architecture-overview.md"), "utf8");
  assert.match(overview, /p0-draft\.mjs/);
});
