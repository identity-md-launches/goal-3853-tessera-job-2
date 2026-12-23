import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Ajv2020 } from "ajv/dist/2020.js";
import {
  ContractValidationError, EXIT_CODES, SCHEMA_VERSION, SUPPORTED_ALGORITHM, SUPPORTED_SCOPE,
  decodeContractJson, parseArtifactReference, parseVerificationResult, validateArtifactReference, validateVerificationResult,
} from "../dist/contracts/index.js";
import { TOOL_ID } from "../dist/version.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const readJson = (relative) => JSON.parse(readFileSync(path.join(ROOT, relative), "utf8"));
const listFixtures = (dir) => readdirSync(path.join(ROOT, dir)).filter((name) => name.endsWith(".json")).sort();
const reference = readJson("fixtures/references/valid/sha256-abc.json");
const match = readJson("fixtures/references/results/valid/match.json");
const referenceSchema = readJson("schemas/artifact-reference.v1.schema.json");
const resultSchema = readJson("schemas/verification-result.v1.schema.json");
const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

const contracts = [
  {
    name: "ArtifactReference", schema: referenceSchema, dir: "fixtures/references",
    validate: validateArtifactReference, parse: parseArtifactReference, sample: reference,
    invalid: {
      "missing-field.json": ["/artifactId", "required"],
      "wrong-type.json": ["/byteLength", "type"],
      "bad-hex.json": ["/fingerprint/digest", "pattern"],
      "negative-length.json": ["/byteLength", "minimum"],
      "unknown-property.json": ["/filename", "additionalProperties"],
      "wrong-version.json": ["/schemaVersion", "const"],
      "unknown-fingerprint-property.json": ["/fingerprint/encoding", "additionalProperties"],
      "short-sha256.json": ["/fingerprint/digest", "minLength"],
      "odd-hex.json": ["/fingerprint/digest", "pattern"],
      "unsafe-length.json": ["/byteLength", "maximum"],
    },
  },
  {
    name: "VerificationResult", schema: resultSchema, dir: "fixtures/references/results",
    validate: validateVerificationResult, parse: parseVerificationResult, sample: match,
    invalid: {
      "missing-field.json": ["/outcome", "required"],
      "wrong-type.json": ["/expected/byteLength", "type"],
      "bad-hex.json": ["/observed/digest", "pattern"],
      "negative-length.json": ["/observed/byteLength", "minimum"],
      "unknown-property.json": ["/trusted", "additionalProperties"],
      "wrong-version.json": ["/schemaVersion", "const"],
      "wrong-exit-code.json": ["/exitCode", "const"],
      "wrong-reason.json": ["/reasonCode", "const"],
      "unknown-outcome.json": ["/outcome", "enum"],
      "wrong-tool.json": ["/toolId", "const"],
      "unknown-measurement-property.json": ["/expected/complete", "additionalProperties"],
      "missing-measurement-field.json": ["/observed/digest", "required"],
      "unknown-match-measurement.json": ["/observed/byteLength", "type"],
      "short-sha256.json": ["/expected/digest", "minLength"],
    },
  },
];

function assertIssue(result, expectedPath, keyword) {
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((issue) => issue.path === expectedPath && issue.keyword === keyword),
    `expected ${expectedPath} [${keyword}], got ${JSON.stringify(result.errors)}`);
}

function deepFreeze(value) {
  if (value !== null && typeof value === "object") {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

for (const contract of contracts) {
  // Independent consumers can compile either schema alone, without external refs,
  // extra formats, custom keywords, schema downloads or the TypeScript wrapper.
  const raw = new Ajv2020({ strict: true, allErrors: true, ownProperties: true }).compile(contract.schema);
  test(`${contract.name}: versioned 2020-12 schema and nonempty fixture catalogs`, () => {
    assert.equal(contract.schema.$schema, "https://json-schema.org/draft/2020-12/schema");
    assert.match(contract.schema.$id, /^https:\/\/github\.com\/khaed1\/Tessera\/schemas\/[a-z-]+\.v1\.schema\.json$/);
    assert.equal(contract.schema.properties.schemaVersion.const, SCHEMA_VERSION);
    assert.equal(contract.schema.additionalProperties, false);
    assert.ok(listFixtures(`${contract.dir}/valid`).length > 0);
    assert.deepEqual(listFixtures(`${contract.dir}/invalid`), Object.keys(contract.invalid).sort());
  });

  for (const file of listFixtures(`${contract.dir}/valid`)) {
    test(`${contract.name}: valid fixture ${file}`, () => {
      const value = deepFreeze(readJson(`${contract.dir}/valid/${file}`));
      assert.equal(raw(value), true, JSON.stringify(raw.errors));
      const result = contract.validate(value);
      assert.equal(result.valid, true, JSON.stringify(result.errors));
      assert.equal(result.value, value, "validation must preserve the supplied identity and value");
      assert.deepEqual(result.errors, []);
      assert.equal(contract.parse(value), value);
    });
  }

  for (const file of listFixtures(`${contract.dir}/invalid`)) {
    test(`${contract.name}: invalid fixture ${file} has named, located errors`, () => {
      const value = deepFreeze(readJson(`${contract.dir}/invalid/${file}`));
      const [pointer, keyword] = contract.invalid[file];
      const result = contract.validate(value);
      assertIssue(result, pointer, keyword);
      assert.equal(raw(value), false);
      assert.equal(result.errors.length, raw.errors.length, "return every Ajv error, not only the first");
      for (const error of result.errors) {
        assert.ok(error.path === "" || error.path.startsWith("/"));
        assert.equal(typeof error.instancePath, "string");
        assert.ok(error.schemaPath.length > 0);
        assert.ok(error.keyword.length > 0);
        assert.ok(error.message.length > 0);
        assert.equal(typeof error.params, "object");
      }
      assert.throws(() => contract.parse(value), (error) => {
        assert.ok(error instanceof ContractValidationError);
        assert.equal(error.name, "ContractValidationError");
        assert.equal(error.contract, contract.name);
        assert.deepEqual(error.errors, result.errors);
        assert.ok(error.message.includes(`${pointer} [${keyword}]`));
        return true;
      });
    });
  }

  test(`${contract.name}: every required field is required and root values have paths`, () => {
    for (const key of contract.schema.required) {
      const value = structuredClone(contract.sample);
      delete value[key];
      assertIssue(contract.validate(value), `/${key}`, "required");
    }
    for (const value of [null, true, false, 1, [], "{}", undefined]) {
      assertIssue(contract.validate(value), "", "type");
      assert.throws(() => contract.parse(value), /<root> \[type\]/);
    }
  });

  test(`${contract.name}: no coercion, defaults, removal or inherited required properties`, () => {
    const value = structuredClone(contract.sample);
    value.schemaVersion = 1;
    value.unexpected = "retained";
    delete value.artifactId;
    const before = structuredClone(value);
    const result = contract.validate(value);
    assertIssue(result, "/schemaVersion", "const");
    assertIssue(result, "/unexpected", "additionalProperties");
    assertIssue(result, "/artifactId", "required");
    assert.deepEqual(value, before);
    const inherited = Object.assign(Object.create({ artifactId: "inherited" }), value);
    assertIssue(contract.validate(inherited), "/artifactId", "required");
  });

  test(`${contract.name}: errors snapshot all failures and escape JSON Pointer tokens`, () => {
    const value = structuredClone(contract.sample);
    value["extra~/field"] = true;
    value.schemaVersion = "wrong";
    delete value.artifactId;
    const result = contract.validate(value);
    assertIssue(result, "/extra~0~1field", "additionalProperties");
    assertIssue(result, "/schemaVersion", "const");
    assertIssue(result, "/artifactId", "required");
    const snapshot = structuredClone(result.errors);
    contract.validate(contract.sample);
    contract.validate({});
    assert.deepEqual(result.errors, snapshot, "later Ajv calls must not overwrite earlier diagnostics");
  });
}

test("known original bytes and independent artifact identities", () => {
  const distinct = readJson("fixtures/references/valid/same-bytes-distinct-identity.json");
  const empty = readJson("fixtures/references/valid/empty-file.json");
  assert.equal(reference.fingerprint.digest, sha256(Buffer.from("abc", "utf8")));
  assert.equal(reference.byteLength, Buffer.byteLength("abc"));
  assert.equal(empty.fingerprint.digest, sha256(Buffer.alloc(0)));
  assert.equal(empty.byteLength, 0);
  assert.deepEqual(reference.fingerprint, distinct.fingerprint);
  assert.notEqual(parseArtifactReference(reference).artifactId, parseArtifactReference(distinct).artifactId);
  assert.equal(SUPPORTED_SCOPE, "whole-file");
  assert.equal(SUPPORTED_ALGORITHM, "sha-256");
});

test("unknown algorithm and scope names are valid data, preserved without normalization", () => {
  for (const algorithm of ["sha-512", "SHA-256", "future-hash"]) {
    const value = { ...reference, fingerprint: { algorithm, digest: "abcdef00" } };
    assert.equal(parseArtifactReference(value).fingerprint.algorithm, algorithm);
    const result = { ...match, outcome: "unverifiable", reasonCode: "unsupported-algorithm", exitCode: 3,
      algorithm, expected: { digest: "abcdef00", byteLength: 3 }, observed: { digest: null, byteLength: null } };
    assert.equal(parseVerificationResult(result).algorithm, algorithm);
  }
  const value = { ...reference, scope: "component" };
  assert.equal(parseArtifactReference(value).scope, "component");
  assert.equal(parseVerificationResult(readJson("fixtures/references/results/valid/scope-mismatch.json")).scope, "component");
});

test("names must be nonblank; opaque artifact IDs need no URL resolution or format", () => {
  for (const key of ["artifactId", "scope"]) {
    for (const value of ["", " \t\n"]) assert.equal(validateArtifactReference({ ...reference, [key]: value }).valid, false);
  }
  for (const algorithm of ["", " \t\n"]) {
    assert.equal(validateArtifactReference({ ...reference, fingerprint: { ...reference.fingerprint, algorithm } }).valid, false);
  }
  assert.equal(validateArtifactReference({ ...reference, artifactId: "local identity α" }).valid, true);
});

test("hex encodes bytes strictly, including unsupported algorithms and trailing newlines", () => {
  for (const algorithm of ["sha-256", "future-hash"]) {
    for (const digest of ["", "a", "ABCDEF", "0xabcdef", "gg", "ab cd", "abcd\n", "abcd\r\n", "ab\u0000"]) {
      assertIssue(validateArtifactReference({ ...reference, fingerprint: { algorithm, digest } }), "/fingerprint/digest", "pattern");
      const result = { ...match, outcome: "error", reasonCode: "io-error", exitCode: 5, algorithm,
        observed: { digest, byteLength: 3 } };
      assertIssue(validateVerificationResult(result), "/observed/digest", "pattern");
    }
  }
  assertIssue(validateArtifactReference({ ...reference, fingerprint: { algorithm: "sha-256", digest: "ab".repeat(33) } }), "/fingerprint/digest", "maxLength");
});

test("byte counts are safe nonnegative integers; zero and unknown stay distinct", () => {
  for (const count of [0, 3, Number.MAX_SAFE_INTEGER]) {
    assert.equal(validateArtifactReference({ ...reference, byteLength: count }).valid, true);
    const result = { ...match, expected: { ...match.expected, byteLength: count },
      observed: { ...match.observed, byteLength: count } };
    assert.equal(validateVerificationResult(result).valid, true);
  }
  for (const count of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity, "3", null]) {
    assert.equal(validateArtifactReference({ ...reference, byteLength: count }).valid, false);
    assert.equal(validateVerificationResult({ ...match, observed: { ...match.observed, byteLength: count } }).valid, false);
  }
  const missing = parseVerificationResult(readJson("fixtures/references/results/valid/missing-reference.json"));
  const partial = parseVerificationResult(readJson("fixtures/references/results/valid/partial-empty.json"));
  assert.equal(missing.observed.byteLength, null);
  assert.equal(partial.observed.byteLength, 0);
  assert.equal(partial.observed.digest, sha256(""));
});

test("all outcome, reason and exit-code combinations are checked; only match exits zero", () => {
  assert.deepEqual(EXIT_CODES, { match: 0, mismatch: 1, partial: 2, unverifiable: 3, invalid: 4, error: 5 });
  assert.equal(resultSchema.properties.toolId.const, TOOL_ID);
  const seen = new Set();
  const reasons = new Set();
  for (const file of listFixtures("fixtures/references/results/valid")) {
    const value = readJson(`fixtures/references/results/valid/${file}`);
    seen.add(value.outcome);
    reasons.add(value.reasonCode);
    assert.equal(value.toolId, TOOL_ID);
    assert.equal(value.exitCode, EXIT_CODES[value.outcome]);
    for (const code of [0, 1, 2, 3, 4, 5]) {
      assert.equal(validateVerificationResult({ ...value, exitCode: code }).valid, code === value.exitCode);
    }
    assert.equal(validateVerificationResult({ ...value, reasonCode: "unknown-reason" }).valid, false);
  }
  assert.deepEqual([...seen].sort(), Object.keys(EXIT_CODES).sort());
  assert.deepEqual([...reasons].sort(), ["bytes-match", "digest-mismatch", "length-exceeded", "truncated",
    "missing-reference", "unsupported-algorithm", "malformed-reference", "scope-mismatch", "bad-usage", "io-error"].sort());
});

test("assessed results require known identity and measurements; unknown is never a match", () => {
  for (const field of ["artifactId", "scope", "algorithm"]) {
    assertIssue(validateVerificationResult({ ...match, [field]: null }), `/${field}`, "type");
  }
  for (const side of ["expected", "observed"]) {
    for (const field of ["digest", "byteLength"]) {
      assertIssue(validateVerificationResult({ ...match, [side]: { ...match[side], [field]: null } }), `/${side}/${field}`, "type");
    }
    const extra = { ...match, [side]: { ...match[side], unexpected: true } };
    assertIssue(validateVerificationResult(extra), `/${side}/unexpected`, "additionalProperties");
  }
  for (const field of ["algorithm", "digest"]) {
    const value = structuredClone(reference);
    delete value.fingerprint[field];
    assertIssue(validateArtifactReference(value), `/fingerprint/${field}`, "required");
  }
});

function scratch() {
  const parent = path.join(ROOT, "test/scratch");
  mkdirSync(parent, { recursive: true });
  return mkdtempSync(path.join(parent, "contracts-"));
}

test("compiled validators read schemas at runtime relative to the module, not cwd", () => {
  const temp = scratch();
  try {
    const layout = path.join(temp, "layout with spaces");
    mkdirSync(path.join(layout, "dist/contracts"), { recursive: true });
    mkdirSync(path.join(layout, "schemas"), { recursive: true });
    copyFileSync(path.join(ROOT, "dist/contracts/index.js"), path.join(layout, "dist/contracts/index.js"));
    copyFileSync(path.join(ROOT, "dist/version.js"), path.join(layout, "dist/version.js"));
    const changedSchema = structuredClone(referenceSchema);
    changedSchema.properties.artifactId.const = "runtime-schema-marker";
    writeFileSync(path.join(layout, "schemas/artifact-reference.v1.schema.json"), JSON.stringify(changedSchema));
    writeFileSync(path.join(layout, "schemas/verification-result.v1.schema.json"), JSON.stringify(resultSchema));
    const moduleUrl = pathToFileURL(path.join(layout, "dist/contracts/index.js")).href;
    const child = spawnSync(process.execPath, ["--input-type=module", "-e", `
      import assert from "node:assert/strict";
      const { validateArtifactReference, validateVerificationResult } = await import(${JSON.stringify(moduleUrl)});
      const ref = ${JSON.stringify(reference)};
      assert.equal(validateArtifactReference(ref).valid, false);
      ref.artifactId = "runtime-schema-marker";
      assert.equal(validateArtifactReference(ref).valid, true);
      assert.equal(validateVerificationResult(${JSON.stringify(match)}).valid, true);
    `], { cwd: temp, encoding: "utf8" });
    assert.equal(child.status, 0, child.stdout + child.stderr);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("public declarations narrow valid inputs and discriminate verification outcomes", () => {
  const temp = scratch();
  try {
    const modulePath = path.relative(temp, path.join(ROOT, "dist/contracts/index.js")).split(path.sep).join("/");
    writeFileSync(path.join(temp, "probe.ts"), `
      import { validateArtifactReference, validateVerificationResult, parseArtifactReference,
        type ArtifactReference, type VerificationResult } from ${JSON.stringify(modulePath)};
      declare const input: unknown;
      const ref = validateArtifactReference(input);
      if (ref.valid) {
        const typed: ArtifactReference = ref.value;
        const algorithm: string = typed.fingerprint.algorithm;
      } else {
        const pointer: string = ref.errors[0].path;
        // @ts-expect-error Invalid data must not acquire an ArtifactReference type.
        const notValidated: ArtifactReference = ref.value;
      }
      const parsed: ArtifactReference = parseArtifactReference(input);
      const result = validateVerificationResult(input);
      if (result.valid) {
        const typed: VerificationResult = result.value;
        if (typed.outcome === "match") {
          const zero: 0 = typed.exitCode;
          const digest: string = typed.observed.digest;
          const count: number = typed.expected.byteLength;
          const reason: "bytes-match" = typed.reasonCode;
          // @ts-expect-error Only match exits zero.
          const wrong: 5 = typed.exitCode;
        }
        if (typed.outcome === "unverifiable") {
          const unknownAllowed: string | null = typed.artifactId;
          // @ts-expect-error An unverifiable observation can be unknown.
          const notKnown: string = typed.observed.digest;
        }
      }
    `);
    writeFileSync(path.join(temp, "tsconfig.json"), JSON.stringify({
      extends: path.join(ROOT, "tsconfig.json"),
      compilerOptions: { rootDir: ".", noEmit: true }, include: ["probe.ts"],
    }));
    const result = spawnSync(process.execPath, [path.join(ROOT, "node_modules/typescript/bin/tsc"), "-p", temp], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stdout + result.stderr);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("AC-3: imported matches must agree on both measurements", () => {
  for (const [field, value] of [["digest", "0".repeat(64)], ["byteLength", 2]]) {
    const r = structuredClone(match);
    r.observed[field] = value;
    assertIssue(validateVerificationResult(r), "/observed/" + field, "consistency");
    assert.throws(() => parseVerificationResult(r), ContractValidationError);
  }
});

test("AC-3: other byte findings must agree with the reported observations", () => {
  for (const [name, change] of [
    ["mismatch", { digest: match.expected.digest }],
    ["mismatch", { byteLength: 2 }],
    ["partial", { byteLength: 3 }],
    ["length-exceeded", { byteLength: 3 }],
  ]) {
    const r = readJson("fixtures/references/results/valid/" + name + ".json");
    Object.assign(r.observed, change);
    assert.throws(() => parseVerificationResult(r), ContractValidationError);
  }
});

test("AC-8: result schema binds assessed evidence to whole-file SHA-256", () => {
  const raw = new Ajv2020().compile(resultSchema);
  for (const change of [{ scope: "component" }, { algorithm: "sha-512" }]) {
    assert.equal(raw({ ...match, ...change }), false);
    assert.throws(() => parseVerificationResult({ ...match, ...change }), ContractValidationError);
  }
});

test("AC-3: byteLength tokens agree with exact rational arithmetic", () => {
  const coefficients = [
    "0", "1", "3", "30", "31", "9007199254740990", "9007199254740991",
    "9007199254740992", "9007199254740993", "30000000000000001",
    "90071992547409911", "900719925474099100000000000000",
  ];
  for (const digits of coefficients) {
    for (const sign of ["", "-"]) {
      for (const exponent of [-340, -100, -17, -16, -2, -1, 0, 1, 2, 13, 16, 100, 309]) {
        for (let point = 0; point <= digits.length; point++) {
          const mantissa = point === digits.length ? digits : (digits.slice(0, point) || "0") + "." + digits.slice(point);
          const token = sign + mantissa + "e" + exponent;
          const decode = () => decodeContractJson('{"byteLength":' + token + '}').byteLength;
          const scale = exponent - (digits.length - point);
          const n = BigInt(sign + digits) * 10n ** BigInt(Math.max(scale, 0));
          const d = 10n ** BigInt(Math.max(-scale, 0));
          if (n >= 0n && n % d === 0n && n / d <= BigInt(Number.MAX_SAFE_INTEGER)) {
            assert.equal(BigInt(decode()), n / d, token);
          } else {
            assert.throws(decode, SyntaxError, token);
          }
        }
      }
    }
  }
});
