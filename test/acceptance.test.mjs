import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  closeSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, openSync,
  readFileSync, readdirSync, rmSync, statSync, writeFileSync, writeSync,
} from "node:fs";
import net from "node:net";
import path from "node:path";
import { after, before, describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { parseVerificationResult } from "../dist/contracts/index.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const CLI = path.join(ROOT, "dist/cli/verify.js");
const MiB = 1024 * 1024;
// Independent acceptance oracle: do not derive expected codes from production.
const CODES = { match: 0, mismatch: 1, partial: 2, unverifiable: 3, invalid: 4, error: 5 };
const readJson = (relative) => JSON.parse(readFileSync(path.join(ROOT, relative), "utf8"));
const file = (name) => `fixtures/files/${name}.bin`;
const reference = (name) => `fixtures/files/${name}.reference.json`;
const acceptance = (name) => `fixtures/acceptance/${name}`;
const ABSENT = acceptance("intentionally-absent.bin");
const ABSENT_REFERENCE = acceptance("intentionally-absent.reference.json");
const offlineCheck = process.env.TESSERA_OFFLINE_CHECK === "1";
// spawnSync does not inherit execArgv. Forward the check runner's preloads,
// without forwarding node:test flags into the CLI or the network probe.
const preloads = process.execArgv.filter((arg, index, argv) =>
  arg === "--import" || argv[index - 1] === "--import" || arg.startsWith("--import="));

let scratch;
before(() => {
  const directory = path.join(ROOT, "test/scratch");
  mkdirSync(directory, { recursive: true });
  scratch = mkdtempSync(path.join(directory, "acceptance-"));
  assert.equal(existsSync(path.join(ROOT, ABSENT)), false);
  assert.equal(existsSync(path.join(ROOT, ABSENT_REFERENCE)), false);
});
after(() => {
  if (scratch) rmSync(scratch, { recursive: true, force: true });
});

function node(args, nodeOptions = []) {
  const child = spawnSync(process.execPath, [
    "--disable-warning=UNDICI-EHPA", ...preloads, ...nodeOptions, ...args,
  ], { cwd: ROOT, encoding: "utf8", timeout: 30_000, maxBuffer: MiB });
  assert.ifError(child.error);
  assert.equal(child.signal, null, child.stderr);
  assert.notEqual(child.status, null, child.stderr);
  return child;
}

function cli(args, nodeOptions = []) {
  return node([CLI, ...args], nodeOptions);
}

function vector(name, criterion, ref, bytes, outcome, reason, flags = []) {
  return {
    name, criterion, outcome, reason, ref, bytes,
    args: [
      ...(ref === undefined ? [] : ["--reference", ref]),
      ...(bytes === undefined ? [] : ["--file", bytes]),
      ...flags,
    ],
  };
}

const vectors = [
  vector("original abc", 4, reference("sample"), file("sample"), "match", "bytes-match"),
  vector("empty original", 4, reference("empty"), file("empty"), "match", "bytes-match"),
  vector("original binary bytes", 4, acceptance("binary.reference.json"), acceptance("binary.bin"), "match", "bytes-match"),
  vector("second artifact identity", 9, reference("sample-second-identity"), file("sample"), "match", "bytes-match"),
  vector("quoted opaque identity", 10, "fixtures/cli/quoted.json", file("sample"), "match", "bytes-match"),
  vector("numeric opaque identity", 10, acceptance("numeric-id.reference.json"), file("sample"), "match", "bytes-match"),
  vector("literal null identity", 10, acceptance("null-id.reference.json"), file("sample"), "match", "bytes-match"),
  vector("modified abc", 5, reference("sample"), file("modified"), "mismatch", "digest-mismatch"),
  vector("modified binary byte", 5, acceptance("binary.reference.json"), acceptance("binary-modified.bin"), "mismatch", "digest-mismatch"),
  vector("appended byte", 5, reference("sample"), file("appended"), "mismatch", "length-exceeded"),
  vector("overrun despite equal digest", 5, acceptance("overrun-digest.reference.json"), file("sample"), "mismatch", "length-exceeded"),
  vector("nonempty file against empty reference", 5, reference("empty"), file("sample"), "mismatch", "length-exceeded"),
  vector("truncated abc", 6, reference("sample"), file("truncated"), "partial", "truncated"),
  vector("truncated binary bytes", 6, acceptance("binary.reference.json"), acceptance("binary-truncated.bin"), "partial", "truncated"),
  vector("empty prefix of nonempty file", 6, reference("sample"), file("empty"), "partial", "truncated"),
  vector("truncated despite equal digest", 6, acceptance("prefix-digest.reference.json"), file("truncated"), "partial", "truncated"),
  vector("omitted reference", 7, undefined, file("sample"), "unverifiable", "missing-reference"),
  vector("missing reference path", 7, ABSENT_REFERENCE, file("sample"), "unverifiable", "missing-reference"),
  vector("missing reference and file", 7, ABSENT_REFERENCE, ABSENT, "unverifiable", "missing-reference"),
  vector("unsupported sha-512", 7, reference("unsupported-algorithm"), file("sample"), "unverifiable", "unsupported-algorithm"),
  vector("algorithm alias with equal digest", 7, acceptance("alias.reference.json"), file("sample"), "unverifiable", "unsupported-algorithm"),
  vector("uppercase algorithm with equal digest", 7, acceptance("uppercase-algorithm.reference.json"), file("sample"), "unverifiable", "unsupported-algorithm"),
  vector("unsupported algorithm with equal digest", 7, acceptance("unsupported-matching-digest.reference.json"), file("sample"), "unverifiable", "unsupported-algorithm"),
  vector("unsupported algorithm and missing file", 7, reference("unsupported-algorithm"), ABSENT, "unverifiable", "unsupported-algorithm"),
  vector("reference scope differs", 8, reference("scope-mismatch"), file("sample"), "invalid", "scope-mismatch"),
  vector("requested scope differs", 8, reference("sample"), file("sample"), "invalid", "scope-mismatch", ["--scope", "component"]),
  vector("equal unsupported scopes", 8, reference("scope-mismatch"), file("sample"), "invalid", "scope-mismatch", ["--scope", "component"]),
  vector("scope mismatch and missing file", 8, reference("scope-mismatch"), ABSENT, "invalid", "scope-mismatch"),
  vector("missing artifact", 11, reference("sample"), ABSENT, "error", "io-error"),
  vector("reference is a directory", 11, "fixtures/cli", file("sample"), "error", "io-error"),
  vector("missing file flag", 11, reference("sample"), undefined, "invalid", "bad-usage"),
  vector("unknown flag", 11, reference("sample"), file("sample"), "invalid", "bad-usage", ["--unknown"]),
  vector("repeated file flag", 11, reference("sample"), file("sample"), "invalid", "bad-usage", ["--file", file("modified")]),
  vector("missing flag value", 11, reference("sample"), undefined, "invalid", "bad-usage", ["--file"]),
  ...[
    reference("malformed"), "fixtures/cli/broken.txt", "fixtures/cli/null.json",
    acceptance("invalid-utf8.reference.json"),
    ...readdirSync(path.join(ROOT, "fixtures/references/invalid")).sort()
      .filter((name) => name.endsWith(".json")).map((name) => `fixtures/references/invalid/${name}`),
  ].map((ref) => vector(`malformed ${ref}`, 3, ref, file("sample"), "invalid", "malformed-reference")),
];

function jsonResult(args, nodeOptions = []) {
  const child = cli([...args, "--json"], nodeOptions);
  // Exactly one object on stdout, including for errors. Diagnostics belong on stderr.
  const lines = child.stdout.trimEnd().split("\n");
  assert.equal(lines.length, 1, child.stdout);
  const result = parseVerificationResult(JSON.parse(lines[0]));
  assert.equal(child.status, result.exitCode, child.stderr + child.stdout);
  return { child, result };
}

function checkVector(v, nodeOptions = []) {
  const { child, result } = jsonResult(v.args, nodeOptions);
  assert.equal(child.status, CODES[v.outcome], `${v.name}: ${child.stderr}${child.stdout}`);
  assert.equal(result.outcome, v.outcome, v.name);
  assert.equal(result.reasonCode, v.reason, v.name);
  assert.equal(result.exitCode, CODES[v.outcome], v.name);
  assert.equal(result.schemaVersion, "1");
  assert.equal(result.toolId, `tessera/${readJson("package.json").version}`);
  if (result.exitCode < 3) assert.equal(child.stderr, "");
  else assert.ok(child.stderr.includes(v.reason === "bad-usage" ? "Usage:" : v.reason), child.stderr);
  return { child, result };
}

function named(name) {
  const v = vectors.find((candidate) => candidate.name === name);
  assert.ok(v, `unknown vector: ${name}`);
  return v;
}

function humanResult(report) {
  const result = { expected: {}, observed: {} };
  const labels = new Set([
    "schemaVersion", "outcome", "reasonCode", "exitCode", "artifactId", "scope", "algorithm", "toolId",
    "expected.digest", "expected.byteLength", "observed.digest", "observed.byteLength",
  ]);
  for (const line of report.trimEnd().split("\n")) {
    const match = /^([\w.]+): (.+)$/.exec(line);
    assert.ok(match, `not a human field: ${line}`);
    const [, label, raw] = match;
    assert.ok(labels.delete(label), `unexpected or repeated human field: ${label}`);
    const [group, field] = label.split(".");
    const target = field ? result[group] : result;
    const key = field ?? group;
    // Opaque strings such as artifactId "123" stay strings; null and quoted
    // multiline IDs must remain distinguishable from the literal ID "null".
    target[key] = raw === "null" || raw.startsWith('"') || key === "exitCode" || key === "byteLength"
      ? JSON.parse(raw) : raw;
  }
  assert.equal(labels.size, 0, `missing human fields: ${[...labels].join(", ")}`);
  return parseVerificationResult(result);
}

// Watch only the artifact path, leaving schema and reference reads intact.
// A premature read fails even if the CLI catches the thrown error and reports
// invalid anyway. syncBuiltinESMExports covers named node:fs imports too.
function forbidArtifactReads(relative) {
  const source = `
    import fs from "node:fs";
    import fsp from "node:fs/promises";
    import path from "node:path";
    import { fileURLToPath } from "node:url";
    import { syncBuiltinESMExports } from "node:module";
    const artifact = ${JSON.stringify(path.resolve(ROOT, relative))};
    let attempts = 0;
    for (const [api, names] of [
      [fs, ["createReadStream", "open", "openSync", "readFile", "readFileSync"]],
      [fsp, ["open", "readFile"]],
    ]) {
      for (const name of names) {
        const original = api[name];
        api[name] = function (input, ...args) {
          const value = input instanceof URL ? fileURLToPath(input) : Buffer.isBuffer(input) ? input.toString() : input;
          if (typeof value === "string" && path.resolve(value) === artifact) {
            attempts++;
            throw new Error("acceptance: premature artifact I/O");
          }
          return original.call(this, input, ...args);
        };
      }
    }
    syncBuiltinESMExports();
    process.on("exit", () => {
      if (attempts > 0) {
        process.stderr.write("acceptance: premature artifact I/O\\n");
        process.exitCode = 97;
      }
    });
  `;
  return ["--import", `data:text/javascript,${encodeURIComponent(source)}`];
}

describe("AC-1: reproducible install and build inputs", () => {
  test("required scripts exist and every locked package resolves to a vendored file", () => {
    const pkg = readJson("package.json");
    for (const name of ["install:offline", "build", "typecheck", "test", "check"]) {
      assert.equal(typeof pkg.scripts?.[name], "string", `${name} script`);
      assert.ok(pkg.scripts[name].trim().length > 0, `${name} script is empty`);
    }
    assert.match(pkg.scripts["install:offline"], /\bci\b/);
    assert.match(pkg.scripts["install:offline"], /--offline\b/);
    const lock = readJson("package-lock.json");
    assert.equal(lock.lockfileVersion, 3);
    const packages = Object.entries(lock.packages).filter(([name]) => name !== "");
    assert.ok(packages.length > 0, "lockfile contains no dependencies");
    for (const [name, entry] of packages) {
      assert.match(entry.resolved ?? "", /^file:vendor\/npm\/[A-Za-z0-9._-]+\.tgz$/, name);
      assert.ok(!entry.link, `${name} is linked instead of vendored`);
      assert.ok(statSync(path.join(ROOT, entry.resolved.slice(5))).isFile(), name);
      assert.match(entry.integrity ?? "", /^sha512-[A-Za-z0-9+/]+={0,2}$/, name);
    }
    const pinned = readFileSync(path.join(ROOT, ".nvmrc"), "utf8").trim();
    assert.match(pinned, /^\d+\.\d+\.\d+$/);
    assert.equal(pkg.engines.node, pinned);
    assert.equal(lock.packages[""].engines.node, pinned);
    assert.ok(statSync(CLI).isFile(), "check must build the CLI before testing");
  });
});

describe("AC-2: offline checks refuse outbound connections", () => {
  // Match the existing toolchain suite's direct-node:test behavior. The required
  // npm run check invocation runs both probes (no skips); npm test alone cannot
  // establish this criterion without the runner's network guard.
  const options = { skip: !offlineCheck && "requires npm run check's network guard" };
  test("the suite runs under the runner's guard and outbound TCP is refused", options, () => {
    assert.equal(globalThis.__TESSERA_OFFLINE_GUARD__, true);
    assert.equal(process.env.npm_config_offline, "true");
    const socket = new net.Socket();
    try {
      assert.throws(() => socket.connect({ host: "203.0.113.1", port: 443 }), { code: "ERR_TESSERA_OFFLINE" });
    } finally {
      socket.destroy();
    }
  });
  test("CLI subprocess launch settings carry the guard into children", options, () => {
    assert.ok(preloads.length > 0, "network guard preload was lost");
    const child = node(["--input-type=module", "--eval", `
      import assert from "node:assert/strict";
      import net from "node:net";
      assert.equal(globalThis.__TESSERA_OFFLINE_GUARD__, true);
      const socket = new net.Socket();
      try {
        assert.throws(() => socket.connect({ host: "203.0.113.1", port: 443 }), { code: "ERR_TESSERA_OFFLINE" });
      } finally { socket.destroy(); }
      console.log("ERR_TESSERA_OFFLINE");
    `]);
    assert.equal(child.status, 0, child.stderr);
    assert.equal(child.stdout.trim(), "ERR_TESSERA_OFFLINE");
  });
});

describe("AC-3: malformed references are invalid with exit 4", () => {
  for (const v of vectors.filter((v) => v.criterion === 3)) {
    test(v.name, () => {
      const { result } = checkVector(v, forbidArtifactReads(v.bytes));
      assert.deepEqual(result.observed, { digest: null, byteLength: null });
    });
  }
});

describe("AC-4: matching original bytes exit 0", () => {
  for (const v of vectors.filter((v) => v.criterion === 4)) {
    test(v.name, () => {
      const { result } = checkVector(v);
      const ref = readJson(v.ref);
      assert.equal(result.artifactId, ref.artifactId);
      assert.deepEqual(result.expected, { digest: ref.fingerprint.digest, byteLength: ref.byteLength });
      assert.deepEqual(result.observed, result.expected);
    });
  }
});

describe("AC-5: modified or excess bytes mismatch with exit 1", () => {
  for (const v of vectors.filter((v) => v.criterion === 5)) {
    test(v.name, () => {
      const { result } = checkVector(v);
      if (v.reason === "length-exceeded") {
        assert.ok(result.observed.byteLength > result.expected.byteLength);
      } else {
        assert.equal(result.observed.byteLength, result.expected.byteLength);
        assert.notEqual(result.observed.digest, result.expected.digest);
      }
    });
  }
});

describe("AC-6: truncated input is partial with exit 2, never match", () => {
  for (const v of vectors.filter((v) => v.criterion === 6)) {
    test(v.name, () => {
      const { result } = checkVector(v);
      assert.notEqual(result.outcome, "match");
      assert.ok(result.observed.byteLength < result.expected.byteLength);
      assert.equal(result.observed.byteLength, statSync(path.join(ROOT, v.bytes)).size);
      if (v.name === "truncated despite equal digest") assert.equal(result.observed.digest, result.expected.digest);
    });
  }
});

describe("AC-7: absent references and unsupported algorithms are unverifiable with exit 3", () => {
  for (const v of vectors.filter((v) => v.criterion === 7)) {
    test(v.name, () => {
      const { result } = checkVector(v, forbidArtifactReads(v.bytes));
      assert.deepEqual(result.observed, { digest: null, byteLength: null });
      if (v.reason === "unsupported-algorithm") {
        assert.equal(result.algorithm, readJson(v.ref).fingerprint.algorithm, "must not substitute sha-256");
      }
    });
  }
});

describe("AC-8: scope mismatches are invalid with exit 4 before artifact I/O", () => {
  test("the I/O observer detects an attempted artifact read", () => {
    const child = cli([...named("original abc").args, "--json"], forbidArtifactReads(file("sample")));
    assert.equal(child.status, 97, child.stdout + child.stderr);
    assert.match(child.stderr, /acceptance: premature artifact I\/O/);
  });
  for (const v of vectors.filter((v) => v.criterion === 8)) {
    test(v.name, () => {
      const { result } = checkVector(v, forbidArtifactReads(v.bytes));
      assert.equal(result.scope, readJson(v.ref).scope, "preserve the rejected scope");
      assert.deepEqual(result.observed, { digest: null, byteLength: null });
    });
  }
});

describe("AC-9: artifact identity is separate from byte equivalence and location", () => {
  test("equal bytes retain distinct IDs; an unchanged ID cannot make changed bytes match", () => {
    const original = checkVector(named("original abc")).result;
    const copied = path.join(scratch, "same bytes at another location.bin");
    copyFileSync(path.join(ROOT, file("sample")), copied);
    const second = jsonResult(["--reference", reference("sample-second-identity"), "--file", copied]).result;
    assert.equal(second.outcome, "match");
    assert.equal(second.artifactId, readJson(reference("sample-second-identity")).artifactId);
    assert.notEqual(second.artifactId, original.artifactId);
    assert.deepEqual(second.observed, original.observed);
    assert.deepEqual(second.expected, original.expected);
    const modified = checkVector(named("modified abc")).result;
    assert.equal(modified.artifactId, original.artifactId);
    assert.notEqual(modified.observed.digest, original.observed.digest);
    assert.equal(modified.outcome, "mismatch");
  });
});

describe("AC-10: human and JSON reports carry identical semantics", () => {
  for (const v of vectors) {
    test(v.name, () => {
      const { child: json, result } = checkVector(v);
      const human = cli(v.args);
      assert.equal(human.status, json.status, human.stderr);
      assert.deepEqual(humanResult(human.stdout), result);
      assert.equal(human.stderr, json.stderr);
    });
  }
});

describe("AC-11: every fixture has its specified exit code; only a match exits 0", () => {
  test("the fixture matrix covers every outcome and every added data fixture", () => {
    assert.deepEqual([...new Set(vectors.map((v) => v.outcome))].sort(), Object.keys(CODES).sort());
    assert.equal(new Set(vectors.map((v) => v.name)).size, vectors.length, "duplicate vector names");
    const used = new Set(vectors.flatMap((v) => [v.ref, v.bytes]));
    for (const name of readdirSync(path.join(ROOT, "fixtures/acceptance"))) {
      if (/\.(json|bin)$/.test(name)) assert.ok(used.has(acceptance(name)), `untested fixture: ${name}`);
    }
  });
  for (const v of vectors) {
    test(v.name, () => {
      const { child, result } = checkVector(v);
      assert.equal(child.status === 0, v.outcome === "match", v.name);
      assert.equal(result.exitCode === 0, result.outcome === "match", v.name);
    });
  }
});

describe("AC-12: a generated 32 MiB artifact matches under a 32 MiB child heap cap", () => {
  test("stream the generated bytes through the built CLI", () => {
    const bytes = 32 * MiB;
    const artifactPath = path.join(scratch, "32-mib.bin");
    const referencePath = path.join(scratch, "32-mib.reference.json");
    const fd = openSync(artifactPath, "wx");
    const chunk = Buffer.alloc(64 * 1024);
    const hash = createHash("sha256");
    try {
      for (let index = 0; index < bytes / chunk.length; index++) {
        for (let offset = 0; offset < chunk.length; offset++) chunk[offset] = (offset * 17 + index) & 255;
        chunk.writeUInt32LE(index, 0); // Different, deterministic blocks; no full-file allocation.
        for (let offset = 0; offset < chunk.length;) {
          const written = writeSync(fd, chunk, offset, chunk.length - offset);
          assert.ok(written > 0, "fixture write made no progress");
          offset += written;
        }
        hash.update(chunk);
      }
    } finally {
      closeSync(fd);
    }
    const ref = {
      schemaVersion: "1", artifactId: "urn:tessera:acceptance:32-mib", scope: "whole-file",
      fingerprint: { algorithm: "sha-256", digest: hash.digest("hex") }, byteLength: bytes,
    };
    writeFileSync(referencePath, JSON.stringify(ref));
    assert.equal(statSync(artifactPath).size, bytes);
    const { child, result } = jsonResult([
      "--reference", referencePath, "--file", artifactPath,
    ], ["--max-old-space-size=32"]);
    assert.equal(child.status, 0, child.stderr);
    assert.equal(result.outcome, "match");
    assert.equal(result.reasonCode, "bytes-match");
    assert.equal(result.artifactId, ref.artifactId);
    assert.deepEqual(result.observed, { digest: ref.fingerprint.digest, byteLength: bytes });
    assert.deepEqual(result.expected, result.observed);
    assert.equal(child.stderr, "");
  });
});

describe("AC-13: help documents the complete exit vocabulary", () => {
  test("--help lists all six outcome/code pairs", () => {
    const child = cli(["--help"]);
    assert.equal(child.status, 0, child.stderr);
    assert.equal(child.stderr, "");
    assert.match(child.stdout, /Usage: verify/);
    for (const [outcome, code] of Object.entries(CODES)) {
      assert.match(child.stdout, new RegExp(`^\\s*${code}\\s+${outcome}\\s*$`, "m"));
    }
  });
});

function referenceWithCount(token) {
  const ref = path.join(scratch, "count.json");
  const raw = JSON.stringify(readJson(reference("sample")));
  writeFileSync(ref, raw.replace('"byteLength":3', '"byteLength":' + token));
  return ref;
}

test("AC-3: reject numeric rounding before artifact I/O", () => {
  for (const token of ["9007199254740991.1", "3.0000000000000001", "1e-999", "-1e-999", "30000000000000001e-16"]) {
    const child = cli(["--reference", referenceWithCount(token), "--file", ABSENT, "--json"],
      forbidArtifactReads(ABSENT));
    assert.equal(child.status, 4, token + " " + child.stdout + child.stderr);
    const r = parseVerificationResult(JSON.parse(child.stdout));
    assert.equal(r.reasonCode, "malformed-reference");
    assert.deepEqual(r.observed, { digest: null, byteLength: null });
  }
});

test("AC-3: integer values allow decimal and exponent notation", () => {
  for (const token of ["3.000", "30e-1", "0.03E+2", "3.0e0"]) {
    const child = cli(["--reference", referenceWithCount(token), "--file", file("sample"), "--json"]);
    assert.equal(child.status, 0, token + " " + child.stdout + child.stderr);
    assert.equal(parseVerificationResult(JSON.parse(child.stdout)).expected.byteLength, 3);
  }
});
