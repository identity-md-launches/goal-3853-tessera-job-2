import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parseVerificationResult } from "../dist/contracts/index.js";
import { TOOL_ID } from "../dist/version.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const cli = "dist/cli/verify.js";
// Carry the check runner's network guard into each subprocess.
const imports = process.execArgv.filter((arg, i, argv) =>
  arg === "--import" || argv[i - 1] === "--import" || arg.startsWith("--import="));

function run(args, code) {
  const child = spawnSync(process.execPath, ["--disable-warning=UNDICI-EHPA", ...imports, cli, ...args], {
    cwd: root, encoding: "utf8", timeout: 15000,
  });
  assert.ifError(child.error);
  assert.equal(child.status, code, child.stderr + child.stdout);
  return child;
}

function parseHuman(report) {
  const result = { expected: {}, observed: {} };
  const lines = report.trimEnd().split("\n");
  assert.equal(lines.length, 12);
  for (const line of lines) {
    const [, label, raw] = /^([\w.]+): (.+)$/.exec(line);
    const [group, key] = label.split(".");
    const target = key ? result[group] : result;
    const field = key ?? group;
    assert.ok(!Object.hasOwn(target, field));
    target[field] = raw === "null" || raw.startsWith('"') || ["exitCode", "byteLength"].includes(field)
      ? JSON.parse(raw) : raw;
  }
  return result;
}

const ref = (name) => ["--reference", `fixtures/files/${name}.reference.json`];
const file = (name) => ["--file", `fixtures/files/${name}.bin`];
const sample = ref("sample");
const original = file("sample");
const absent = file("absent");
const cases = [
  [0, "match", "bytes-match", [...sample, ...original]],
  [0, "match", "bytes-match", ["--reference", "fixtures/cli/quoted.json", ...original]],
  [0, "match", "bytes-match", [...ref("empty"), ...file("empty"), "--scope", "whole-file"]],
  [1, "mismatch", "digest-mismatch", [...sample, ...file("modified")]],
  [1, "mismatch", "length-exceeded", [...sample, ...file("appended")]],
  [2, "partial", "truncated", [...sample, ...file("truncated")]],
  [3, "unverifiable", "missing-reference", original],
  [3, "unverifiable", "missing-reference", [...ref("absent"), ...absent]],
  [3, "unverifiable", "unsupported-algorithm", [...ref("unsupported-algorithm"), ...absent]],
  [4, "invalid", "malformed-reference", [...ref("malformed"), ...absent]],
  [4, "invalid", "malformed-reference", ["--reference", "fixtures/cli/broken.txt", ...original]],
  [4, "invalid", "malformed-reference", ["--reference", "fixtures/cli/null.json", ...original]],
  [4, "invalid", "scope-mismatch", [...ref("scope-mismatch"), ...absent]],
  [4, "invalid", "scope-mismatch", [...sample, ...absent, "--scope", "component"]],
  [4, "invalid", "scope-mismatch", [...ref("scope-mismatch"), ...absent, "--scope", "component"]],
  [4, "invalid", "bad-usage", sample],
  [4, "invalid", "bad-usage", [...sample, ...original, "--unknown"]],
  [4, "invalid", "bad-usage", [...sample, ...original, ...original]],
  [4, "invalid", "bad-usage", [...sample, "--file"]],
  [5, "error", "io-error", [...sample, ...absent]],
  [5, "error", "io-error", ["--reference", "fixtures/cli", ...original]],
];

for (const [code, outcome, reason, args] of cases) {
  test(`${code} ${reason} ${args.join(" ")}`, () => {
    const json = run([...args, "--json"], code);
    const human = run(args, code);
    const result = parseVerificationResult(JSON.parse(json.stdout));
    assert.equal(result.outcome, outcome);
    assert.equal(result.reasonCode, reason);
    assert.equal(result.exitCode, code);
    assert.equal(json.status === 0, result.outcome === "match");
    assert.deepEqual(parseHuman(human.stdout), result);
    assert.equal(human.stderr, json.stderr);
    if (code < 3) assert.equal(json.stderr, "");
    else assert.ok(json.stderr.includes(reason === "bad-usage" ? "Usage:" : reason));
  });
}

test("built bin, help and version", () => {
  assert.ok(readFileSync(new URL("../" + cli, import.meta.url), "utf8").startsWith("#!/usr/bin/env node\n"));
  const help = run(["--help"], 0);
  assert.equal(help.stderr, "");
  for (const flag of ["--file", "--reference", "--json", "--scope", "--help", "--version"]) {
    assert.ok(help.stdout.includes(flag));
  }
  ["match", "mismatch", "partial", "unverifiable", "invalid", "error"].forEach((name, code) => {
    assert.ok(help.stdout.includes(`${code} ${name}`));
  });
  const version = run(["--version"], 0);
  assert.equal(version.stderr, "");
  assert.equal(version.stdout.trim(), TOOL_ID);
});
