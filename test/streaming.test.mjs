import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createCipheriv, createHash } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, mkdtemp, rm, truncate, writeFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const MiB = 1024 * 1024;
const CHUNK_SIZE = 256 * 1024;
const MAX_RSS_GROWTH_KiB = 24 * 1024;
const CHILD = fileURLToPath(new URL("./support/streaming-child.mjs", import.meta.url));
const SCRATCH = fileURLToPath(new URL("./scratch/", import.meta.url));

// AES-CTR over zeros is a deterministic stream with distinct 16-byte blocks:
// each counter value is distinct and AES is a permutation. No full-file buffer
// is allocated, and the reference digest is calculated here independently of
// the verifier's hash.
async function makeFile(filePath, sizeMiB) {
  const cipher = createCipheriv("aes-256-ctr", Buffer.alloc(32, 0x43), Buffer.alloc(16, sizeMiB));
  const hash = createHash("sha256");
  const zeros = Buffer.alloc(CHUNK_SIZE);
  const byteLength = sizeMiB * MiB;

  function* chunks() {
    for (let remaining = byteLength; remaining > 0; remaining -= CHUNK_SIZE) {
      const bytes = cipher.update(zeros.subarray(0, Math.min(remaining, CHUNK_SIZE)));
      hash.update(bytes);
      yield bytes;
    }
  }

  await pipeline(Readable.from(chunks()), createWriteStream(filePath));
  assert.equal(cipher.final().length, 0);
  return {
    schemaVersion: "1",
    artifactId: `urn:tessera:streaming:${sizeMiB}mib`,
    scope: "whole-file",
    fingerprint: { algorithm: "sha-256", digest: hash.digest("hex") },
    byteLength,
  };
}

function verifyInFreshChild(filePath, referencePath) {
  const child = spawnSync(process.execPath, [
    "--max-old-space-size=32", CHILD, filePath, referencePath,
  ], { encoding: "utf8", timeout: 25_000, maxBuffer: MiB });

  if (child.error) throw child.error;
  let measurement;
  try {
    measurement = JSON.parse(child.stdout);
  } catch {
    assert.fail(`child produced no measurement (exit=${child.status}, signal=${child.signal}): ${child.stderr}`);
  }
  assert.equal(typeof measurement.maxRSSKiB, "number");
  assert.ok(Number.isFinite(measurement.maxRSSKiB) && measurement.maxRSSKiB > 0);
  return { ...measurement, status: child.status, signal: child.signal, stderr: child.stderr };
}

function printTable(rows) {
  console.log("AC-12: fresh child per file, --max-old-space-size=32; maxRSS from process.resourceUsage()");
  console.log("file size        outcome   exit  peak RSS (MiB)  peak RSS (KiB)");
  for (const row of rows) {
    console.log(
      `${row.label.padEnd(16)} ${String(row.result.outcome).padEnd(9)} ` +
      `${String(row.status).padStart(4)}  ${(row.maxRSSKiB / 1024).toFixed(2).padStart(14)}  ` +
      `${String(row.maxRSSKiB).padStart(14)}`,
    );
  }
}

test("AC-12: 1, 16 and 128 MiB stream under a 32 MiB heap with bounded RSS growth", { timeout: 110_000 }, async () => {
  await mkdir(SCRATCH, { recursive: true });
  const tempDir = await mkdtemp(path.join(SCRATCH, "streaming-"));
  try {
    const rows = [];
    for (const sizeMiB of [1, 16, 128]) {
      const filePath = path.join(tempDir, `${sizeMiB}mib.bin`);
      const referencePath = path.join(tempDir, `${sizeMiB}mib.reference.json`);
      const reference = await makeFile(filePath, sizeMiB);
      await writeFile(referencePath, JSON.stringify(reference));
      rows.push({
        label: `${sizeMiB} MiB`, reference,
        ...verifyInFreshChild(filePath, referencePath),
      });
    }

    const largest = rows[2];
    const largestPath = path.join(tempDir, "128mib.bin");
    const largestReferencePath = path.join(tempDir, "128mib.reference.json");
    await truncate(largestPath, largest.reference.byteLength - 1);
    rows.push({
      label: "128 MiB - 1 B", reference: largest.reference,
      ...verifyInFreshChild(largestPath, largestReferencePath),
    });

    printTable(rows);

    for (const row of rows.slice(0, 3)) {
      assert.equal(row.signal, null, row.stderr);
      assert.equal(row.status, 0, row.stderr);
      assert.equal(row.result.outcome, "match");
      assert.equal(row.result.exitCode, 0);
      assert.equal(row.result.artifactId, row.reference.artifactId);
      assert.equal(row.result.observed.byteLength, row.reference.byteLength);
      assert.equal(row.result.observed.digest, row.reference.fingerprint.digest);
      assert.equal(row.result.expected.digest, row.reference.fingerprint.digest);
    }

    const partial = rows[3];
    assert.equal(partial.signal, null, partial.stderr);
    assert.equal(partial.status, 2, partial.stderr);
    assert.equal(partial.result.outcome, "partial");
    assert.equal(partial.result.reasonCode, "truncated");
    assert.equal(partial.result.exitCode, 2);
    assert.equal(partial.result.observed.byteLength, largest.reference.byteLength - 1);
    assert.notEqual(partial.result.outcome, "match");

    const growthKiB = largest.maxRSSKiB - rows[0].maxRSSKiB;
    assert.ok(
      growthKiB <= MAX_RSS_GROWTH_KiB,
      `128 MiB peak RSS grew ${(growthKiB / 1024).toFixed(2)} MiB above 1 MiB; limit is 24 MiB`,
    );
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});
