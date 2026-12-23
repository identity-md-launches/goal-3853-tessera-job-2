import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ContractValidationError, decodeContractJson, parseArtifactReference, parseVerificationResult,
  validateArtifactReference, validateVerificationResult,
} from "../dist/contracts/index.js";
import {
  RecordValidationError, decodeRecordJson, parseArtifactRecord, parseVerificationResultFor, projectArtifactReference,
  validateCanonicalRecord, validateVerificationResultFor,
} from "../dist/contracts/canonical/index.js";
import { assertIssue, assertValid, deepFreeze, id, listJson, readJson, readText } from "./support/canonical/index.mjs";

const REFERENCES = "fixtures/references";
const RESULTS = "fixtures/references/results";

/** The least record that asserts exactly what a Job 1 reference asserts. */
const recordFor = ({ artifactId, scope, fingerprint, byteLength }) => ({
  schemaVersion: "1", recordType: "artifact", artifactId, revisionId: id("revision", 1), scope,
  fingerprints: [fingerprint], byteLength, memberships: [], derivation: "unknown", derivedFrom: [], disclosureClassification: "unknown",
});
const abc = recordFor(readJson(`${REFERENCES}/valid/sha256-abc.json`));
const result = (name) => readJson(`${RESULTS}/valid/${name}.json`);

const outcome = (decode, text) => {
  try { return { value: decode(text) }; } catch (error) { return { name: error.name, message: error.message }; }
};

for (const [dir, validate] of [[REFERENCES, validateArtifactReference], [RESULTS, validateVerificationResult]]) {
  for (const verdict of ["valid", "invalid"]) {
    test(`Job 1 ${dir}/${verdict} is judged as before and decodes the same`, () => {
      const files = listJson(`${dir}/${verdict}`);
      assert.ok(files.length > 0);
      for (const file of files) {
        const text = readText(`${dir}/${verdict}/${file}`);
        const value = JSON.parse(text);
        assert.deepEqual(outcome(decodeRecordJson, text), outcome(decodeContractJson, text), file);
        assert.equal(validate(value).valid, verdict === "valid", file);
        assert.equal(validateCanonicalRecord(value).valid, false, "Job 1 contracts are not canonical records");
      }
    });
  }
}

for (const file of listJson(`${REFERENCES}/valid`)) {
  test(`Job 1 reference ${file} is recovered exactly from an artifact record`, () => {
    const reference = readJson(`${REFERENCES}/valid/${file}`);
    const record = deepFreeze(recordFor(reference));
    const projected = projectArtifactReference(record, reference.fingerprint.algorithm);
    assert.deepEqual(projected, reference);
    assert.equal(parseArtifactReference(projected), projected);
    assert.notEqual(projected.fingerprint, record.fingerprints[0], "the projection is a separate object");
  });
}

test("projection selects one exact algorithm and carries no record-only fields", () => {
  const full = readJson("fixtures/canonical/artifact/valid/full.json");
  for (const fingerprint of full.fingerprints) {
    assert.deepEqual(projectArtifactReference(full, fingerprint.algorithm), {
      schemaVersion: "1", artifactId: full.artifactId, scope: full.scope, fingerprint, byteLength: full.byteLength,
    });
  }
  for (const algorithm of ["SHA-256", "sha256", "sha-256 ", "md5", "", undefined]) {
    assert.throws(() => projectArtifactReference(full, algorithm), (error) =>
      error instanceof RecordValidationError && error.errors[0].path === "/fingerprints");
  }
});

test("projection refuses an unknown length and an invalid record", () => {
  const known = (path) => (error) => error instanceof RecordValidationError && error.errors.some((issue) => issue.path === path);
  assert.throws(() => projectArtifactReference({ ...abc, byteLength: null }, "sha-256"), known("/byteLength"));
  assert.throws(() => projectArtifactReference({ ...abc, trusted: true }, "sha-256"), known("/trusted"));
  assert.equal(projectArtifactReference({ ...abc, byteLength: 0 }, "sha-256").byteLength, 0);
});

test("every Job 1 result about the record is accepted, whatever its outcome", () => {
  const accepted = [];
  for (const file of listJson(`${RESULTS}/valid`)) {
    const value = deepFreeze(readJson(`${RESULTS}/valid/${file}`));
    const known = [value.artifactId, value.scope, value.algorithm, value.expected.digest, value.expected.byteLength];
    if (known.includes(null)) {
      // No reference was read, so the finding is about no record.
      assert.equal(validateVerificationResultFor(abc, value).valid, false, file);
      continue;
    }
    const record = recordFor({ artifactId: value.artifactId, scope: value.scope, byteLength: value.expected.byteLength,
      fingerprint: { algorithm: value.algorithm, digest: value.expected.digest } });
    const checked = validateVerificationResultFor(record, value);
    assertValid(checked);
    assert.equal(checked.value, value);
    assert.equal(parseVerificationResultFor(record, value), value);
    accepted.push(value.outcome);
  }
  assert.deepEqual([...new Set(accepted)].sort(), ["error", "invalid", "match", "mismatch", "partial", "unverifiable"]);
});

test("a result about anything but the record's own assertion is rejected", () => {
  const match = result("match");
  const digest = "0".repeat(64);
  const cases = [
    ["/artifactId", { ...match, artifactId: "urn:tessera:fixture:abc-independent" }],
    ["/artifactId", { ...match, artifactId: `${match.artifactId} ` }],
    ["/expected/digest", { ...match, expected: { ...match.expected, digest }, observed: { ...match.observed, digest } }],
    ["/expected/byteLength", { ...match, expected: { ...match.expected, byteLength: 4 }, observed: { ...match.observed, byteLength: 4 } }],
    ["/scope", result("scope-mismatch")],
    ["/algorithm", result("unsupported-algorithm")],
  ];
  for (const [path, value] of cases) {
    parseVerificationResult(value);
    const checked = validateVerificationResultFor(abc, value);
    assertIssue(checked, path, "record-mismatch");
    assert.equal(checked.errors.length, 1);
    assert.throws(() => parseVerificationResultFor(abc, value), (error) =>
      error instanceof RecordValidationError && error.contract === "VerificationResult");
  }
});

test("a result cannot supply a length the record does not know", () => {
  assertIssue(validateVerificationResultFor({ ...abc, byteLength: null }, result("match")), "/expected/byteLength", "record-mismatch");
  const unknown = { ...result("io-error"), expected: { digest: abc.fingerprints[0].digest, byteLength: null } };
  parseVerificationResult(unknown);
  for (const byteLength of [null, 3]) {
    assertIssue(validateVerificationResultFor({ ...abc, byteLength }, unknown), "/expected/byteLength", "record-mismatch");
  }
});

test("Job 1's validator decides first, with its own errors", () => {
  for (const file of listJson(`${RESULTS}/invalid`)) {
    const value = readJson(`${RESULTS}/invalid/${file}`);
    assert.deepEqual(validateVerificationResultFor(abc, value), validateVerificationResult(value), file);
  }
  const inconsistent = result("match");
  inconsistent.observed.byteLength = 2;
  assert.throws(() => parseVerificationResult(inconsistent), ContractValidationError);
  assertIssue(validateVerificationResultFor(abc, inconsistent), "/observed/byteLength", "consistency");
  assert.throws(() => validateVerificationResultFor({ ...abc, artifactId: "" }, result("match")), RecordValidationError);
});

test("equal bytes under another artifactId do not share a finding", () => {
  const other = recordFor(readJson(`${REFERENCES}/valid/same-bytes-distinct-identity.json`));
  assert.deepEqual(parseArtifactRecord(other).fingerprints, abc.fingerprints);
  assertValid(validateVerificationResultFor(abc, result("match")));
  assertIssue(validateVerificationResultFor(other, result("match")), "/artifactId", "record-mismatch");
});
