// req-001-source-repo-skip and req-002-consumer-suite-test: pack tests that read
// the source repo skip elsewhere, and the pack suite passes in a consumer repo
// (feature 0000090, ADR-0064).
import { test } from "node:test";
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { isSourceRepo, tempDir } from "./helpers.mjs";

test("req-001-source-repo-skip: only the source product id marks the source repo", (t) => {
  const dir = tempDir(t);
  assert.equal(isSourceRepo(dir), false, "no product.yml");
  writeFileSync(join(dir, "product.yml"), 'id: "my-game"\nbaselineCommand: "pnpm test"\n');
  assert.equal(isSourceRepo(dir), false, "another id");
  writeFileSync(join(dir, "product.yml"), 'id: "ravintio-north-star"\n');
  assert.equal(isSourceRepo(dir), true, "the source id");
});
