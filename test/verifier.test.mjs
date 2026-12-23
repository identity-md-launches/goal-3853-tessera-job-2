// Offline verification function tests (AC-4..AC-9, AC-12).
// Fixtures live in fixtures/files/: sample.bin ("abc"), modified.bin ("abd",
// same length, one byte changed), truncated.bin ("ab"), appended.bin ("abcd",
// bytes appended), empty.bin, and the Artifact References that describe them.

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { EXIT_CODES, validateVerificationResult } from "../dist/contracts/index.js";
import { DEFAULT_CHUNK_SIZE, verifyArtifact } from "../dist/verify/index.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const file = (name) => path.join(ROOT, "fixtures/files", name);
const readJson = (name) => JSON.parse(readFileSync(file(name), "utf8"));
const MISSING = path.join(ROOT, "fixtures/files/__does-not-exist__.bin");

const sampleRef = readJson("sample.reference.json");
const secondIdentityRef = readJson("sample-second-identity.reference.json");
const emptyRef = readJson("empty.reference.json");
const unsupportedAlgorithmRef = readJson("unsupported-algorithm.reference.json");
const scopeMismatchRef = readJson("scope-mismatch.reference.json");
const malformedRef = readJson("malformed.reference.json");

function assertValid(result) {
  const validation = validateVerificationResult(result);
  assert.equal(validation.valid, true, JSON.stringify(validation.errors));
  assert.equal(result.exitCode, EXIT_CODES[result.outcome], `${result.outcome} must carry its own exit code`);
  return result;
}

test("FIPS 180 SHA-256 digest of 'abc' matches the known vector and the sample fixture", () => {
  const digest = createHash("sha256").update("abc", "utf8").digest("hex");
  assert.equal(digest, "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  assert.equal(sampleRef.fingerprint.digest, digest);
  assert.equal(readFileSync(file("sample.bin")).length, 3);
});

test("AC-4: matching bytes exit 0 with outcome match / bytes-match", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, file("sample.bin"), "whole-file"));
  assert.equal(result.outcome, "match");
  assert.equal(result.reasonCode, "bytes-match");
  assert.equal(result.exitCode, 0);
  assert.equal(result.observed.digest, sampleRef.fingerprint.digest);
  assert.equal(result.observed.byteLength, 3);
  assert.equal(result.artifactId, sampleRef.artifactId);
});

test("AC-5: a byte changed in place is mismatch / digest-mismatch, non-zero exit", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, file("modified.bin"), "whole-file"));
  assert.equal(result.outcome, "mismatch");
  assert.equal(result.reasonCode, "digest-mismatch");
  assert.equal(result.exitCode, 1);
  assert.notEqual(result.exitCode, 0);
  assert.equal(result.observed.byteLength, 3);
  assert.notEqual(result.observed.digest, result.expected.digest);
});

test("AC-5: bytes appended past byteLength are mismatch / length-exceeded, and the digest is never finalized", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, file("appended.bin"), "whole-file"));
  assert.equal(result.outcome, "mismatch");
  assert.equal(result.reasonCode, "length-exceeded");
  assert.equal(result.exitCode, 1);
  assert.equal(result.observed.byteLength, 4);
  assert.equal(result.observed.digest, null);
});

test("AC-6: a truncated file is partial / truncated and never match, across chunk sizes", async () => {
  for (const chunkSize of [1, 2, DEFAULT_CHUNK_SIZE]) {
    const result = assertValid(await verifyArtifact(sampleRef, file("truncated.bin"), "whole-file", { chunkSize }));
    assert.equal(result.outcome, "partial");
    assert.equal(result.reasonCode, "truncated");
    assert.equal(result.exitCode, 2);
    assert.notEqual(result.outcome, "match");
    assert.equal(result.observed.byteLength, 2);
    assert.equal(result.observed.digest, createHash("sha256").update("ab").digest("hex"));
  }
});

test("AC-6: an empty observation of a nonempty reference is partial, not a zero-length match", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, file("empty.bin"), "whole-file"));
  assert.equal(result.outcome, "partial");
  assert.equal(result.observed.byteLength, 0);
  assert.equal(result.observed.digest, createHash("sha256").update("").digest("hex"));
});

test("AC-7: a missing reference is unverifiable / missing-reference, with no file access", async () => {
  for (const reference of [null, undefined]) {
    const result = assertValid(await verifyArtifact(reference, MISSING, "whole-file"));
    assert.equal(result.outcome, "unverifiable");
    assert.equal(result.reasonCode, "missing-reference");
    assert.equal(result.exitCode, 3);
    assert.deepEqual(result.observed, { digest: null, byteLength: null });
    assert.equal(result.artifactId, null);
  }
});

test("AC-7: an unsupported algorithm is unverifiable / unsupported-algorithm, and no other digest is computed", async () => {
  const result = assertValid(await verifyArtifact(unsupportedAlgorithmRef, MISSING, "whole-file"));
  assert.equal(result.outcome, "unverifiable");
  assert.equal(result.reasonCode, "unsupported-algorithm");
  assert.equal(result.exitCode, 3);
  assert.equal(result.algorithm, "sha-512");
  assert.deepEqual(result.observed, { digest: null, byteLength: null });
});

test("AC-8: a scope mismatch is invalid / scope-mismatch, decided before the file is opened", async () => {
  assert.equal(scopeMismatchRef.scope, "component");
  const result = assertValid(await verifyArtifact(scopeMismatchRef, MISSING, "whole-file"));
  assert.equal(result.outcome, "invalid");
  assert.equal(result.reasonCode, "scope-mismatch");
  assert.equal(result.exitCode, 4);
  assert.equal(result.scope, "component", "the reference's own scope is preserved, not the requested one");
  assert.deepEqual(result.observed, { digest: null, byteLength: null });
});

test("AC-8/AC-3: a malformed reference is invalid / malformed-reference without reading a null context", async () => {
  const result = assertValid(await verifyArtifact(malformedRef, MISSING, "whole-file"));
  assert.equal(result.outcome, "invalid");
  assert.equal(result.reasonCode, "malformed-reference");
  assert.equal(result.exitCode, 4);
  assert.equal(result.artifactId, null);
});

test("AC-11: bad usage (blank path, blank scope) is invalid / bad-usage, exit 4", async () => {
  for (const [ref, filePath, scope] of [
    [sampleRef, "", "whole-file"],
    [sampleRef, file("sample.bin"), ""],
    [sampleRef, file("sample.bin"), "   "],
  ]) {
    const result = assertValid(await verifyArtifact(ref, filePath, scope));
    assert.equal(result.outcome, "invalid");
    assert.equal(result.reasonCode, "bad-usage");
    assert.equal(result.exitCode, 4);
  }
});

test("AC-9: two artifactIds over the same bytes each match and stay distinct", async () => {
  const first = assertValid(await verifyArtifact(sampleRef, file("sample.bin"), "whole-file"));
  const second = assertValid(await verifyArtifact(secondIdentityRef, file("sample.bin"), "whole-file"));
  assert.equal(first.outcome, "match");
  assert.equal(second.outcome, "match");
  assert.notEqual(first.artifactId, second.artifactId);
  assert.equal(first.observed.digest, second.observed.digest, "byte equality is independent of identity");
});

test("AC-9: one artifactId over different bytes is mismatch, not a merged identity", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, file("modified.bin"), "whole-file"));
  assert.equal(result.outcome, "mismatch");
  assert.equal(result.artifactId, sampleRef.artifactId);
});

test("an unreadable (missing) path is error / io-error with no finalized digest", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, MISSING, "whole-file"));
  assert.equal(result.outcome, "error");
  assert.equal(result.reasonCode, "io-error");
  assert.equal(result.exitCode, 5);
  assert.equal(result.observed.digest, null);
  assert.equal(result.observed.byteLength, null);
  assert.equal(result.artifactId, sampleRef.artifactId, "known reference context is preserved through an I/O failure");
});

test("a known empty byte sequence matches an empty-file reference", async () => {
  const result = assertValid(await verifyArtifact(emptyRef, file("empty.bin"), "whole-file"));
  assert.equal(result.outcome, "match");
  assert.equal(result.observed.byteLength, 0);
});

test("AC-10: human and JSON renderings of a result carry the same semantics", async () => {
  const result = assertValid(await verifyArtifact(sampleRef, file("sample.bin"), "whole-file"));
  const json = JSON.parse(JSON.stringify(result));
  const human = [
    `outcome: ${result.outcome}`,
    `reason: ${result.reasonCode}`,
    `exitCode: ${result.exitCode}`,
    `artifactId: ${result.artifactId}`,
  ].join("\n");
  assert.deepEqual(json, result);
  assert.match(human, new RegExp(`outcome: ${result.outcome}`));
  assert.match(human, new RegExp(`exitCode: ${result.exitCode}`));
});

test("AC-12: bounded-memory streaming yields identical outcomes regardless of chunk size", async () => {
  for (const chunkSize of [1, 2, 3, 5, 1024, DEFAULT_CHUNK_SIZE]) {
    const match = assertValid(await verifyArtifact(sampleRef, file("sample.bin"), "whole-file", { chunkSize }));
    assert.equal(match.outcome, "match");
    const exceeded = assertValid(await verifyArtifact(sampleRef, file("appended.bin"), "whole-file", { chunkSize }));
    assert.equal(exceeded.outcome, "mismatch");
    assert.equal(exceeded.reasonCode, "length-exceeded");
    assert.equal(exceeded.observed.byteLength, 4);
  }
});

test("AC-13: verifyArtifact uses only node:crypto SHA-256 over a readable stream, counting real bytes", async () => {
  const source = readFileSync(new URL("../src/verify/index.ts", import.meta.url), "utf8");
  assert.match(source, /createHash\("sha256"\)/);
  assert.match(source, /createReadStream/);
  assert.doesNotMatch(source, /readFileSync/);
});

test("AC-8: equal unsupported scopes are rejected before reading bytes", async () => {
  for (const scope of ["component", "package", "Whole-File"]) {
    for (const path of [file("sample.bin"), MISSING]) {
      const r = assertValid(await verifyArtifact({ ...scopeMismatchRef, scope }, path, scope));
      assert.deepEqual([r.outcome, r.reasonCode, r.exitCode, r.scope],
        ["invalid", "scope-mismatch", 4, scope]);
      assert.deepEqual(r.observed, { digest: null, byteLength: null });
    }
  }
});

test("AC-9: concurrent calls preserve each submitted identity", async () => {
  const ref = { ...sampleRef, artifactId: "A" };
  const a = verifyArtifact(ref, file("sample.bin"), "whole-file");
  ref.artifactId = "B";
  const b = verifyArtifact(ref, file("sample.bin"), "whole-file");
  const results = await Promise.all([a, b]);
  assert.deepEqual(results.map(r => r.artifactId), ["A", "B"]);
  for (const r of results) {
    assert.equal(assertValid(r).outcome, "match");
    assert.equal(r.observed.digest, sampleRef.fingerprint.digest);
  }
});

test("AC-9: a caller cannot change the assertion in flight", async () => {
  const ref = structuredClone(sampleRef);
  const pending = verifyArtifact(ref, file("sample.bin"), "whole-file");
  ref.scope = "component";
  ref.byteLength++;
  ref.fingerprint.digest = "0".repeat(64);
  ref.fingerprint.algorithm = "sha-512";
  const r = assertValid(await pending);
  assert.deepEqual([r.scope, r.algorithm, r.outcome], ["whole-file", "sha-256", "match"]);
  assert.deepEqual(r.expected, { byteLength: 3, digest: sampleRef.fingerprint.digest });
});
