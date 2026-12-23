import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { EXIT_CODES, parseVerificationResult } from "../dist/contracts/index.js";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const guide = read("docs/verifier/README.md");

test("guide outcomes and reasons agree with the contracts", () => {
  const schema = JSON.parse(read("schemas/verification-result.v1.schema.json"));
  const rows = [...guide.matchAll(/^\| (\w+) \| (\d+) \| ([a-z, -]+) \|/gm)];
  assert.equal(rows.length, Object.keys(EXIT_CODES).length);
  assert.deepEqual(Object.fromEntries(rows.map(([, name, code]) => [name, Number(code)])), EXIT_CODES);
  for (const [, name, code, reasons] of rows) {
    const rule = schema.oneOf.find(r => r.properties.outcome.const === name).properties;
    assert.equal(rule.exitCode.const, Number(code));
    assert.deepEqual(reasons.split(", ").sort(), [...(rule.reasonCode.enum ?? [rule.reasonCode.const])].sort());
  }
});

test("replay every documented verification and compare stdout and status", () => {
  const examples = guide.matchAll(/^### (\w+) \(exit (\d+)\)\n\n```sh\nnode (.+)\n```\n\n```json\n([\s\S]*?)\n```/gm);
  const imports = process.execArgv.filter((arg, i, args) =>
    arg === "--import" || args[i - 1] === "--import" || arg.startsWith("--import="));
  const outcomes = [];
  for (const [, name, code, command, json] of examples) {
    outcomes.push(name);
    const args = command.split(" ");
    assert.equal(args[0], "dist/cli/verify.js");
    const child = spawnSync(process.execPath, [...imports, ...args], { cwd: root, encoding: "utf8" });
    assert.ifError(child.error);
    assert.equal(child.status, Number(code), command + "\n" + child.stderr);
    const result = parseVerificationResult(JSON.parse(child.stdout));
    assert.equal(result.outcome, name);
    assert.equal(result.exitCode, child.status);
    assert.deepEqual(result, JSON.parse(json));
  }
  assert.deepEqual(outcomes.sort(), Object.keys(EXIT_CODES).sort());
});

test("each acceptance criterion names a test in its rerun suite", () => {
  const rows = read("docs/verifier/acceptance.md").matchAll(
    /^\| AC-(\d+) \| `([^`]+)` \| `npm run check -- (test\/[\w-]+\.test\.mjs)` \|$/gm);
  const criteria = [];
  for (const [, id, title, suite] of rows) {
    criteria.push(Number(id));
    const names = [...read(suite).matchAll(/^\s*test\("([^"]+)",/gm)].map(m => m[1]);
    assert.ok(names.includes(title), `AC-${id} missing "${title}" in ${suite}`);
  }
  assert.deepEqual(criteria, Array.from({ length: 13 }, (_, i) => i + 1));
});
