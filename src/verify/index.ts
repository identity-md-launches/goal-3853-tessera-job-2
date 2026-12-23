/**
 * Offline artifact verification (AC-4..AC-9, AC-12).
 *
 * `verifyArtifact` compares one Artifact Reference against the bytes of one
 * local file and returns a Verification Result, valid against the v1 schema,
 * with the matching process exit code from `EXIT_CODES`. It never touches the
 * network, a service, a signature or any storage provider, and it says
 * nothing about trust, rights or completeness.
 *
 * Decision order, each step short-circuiting the next:
 *   1. usage      - filePath and the requested scope must be nonblank strings
 *   2. presence   - a missing reference is unverifiable, not a fallback match
 *   3. shape      - the reference must validate against the v1 schema
 *   4. scope      - both the request and assertion must specify whole-file
 *   5. algorithm  - only sha-256 is supported in this provisional baseline
 *   6. bytes      - only now is the file opened and streamed
 * Steps 1-5 decide before a single byte is read, so a scope or algorithm
 * rejection is reproducible against a file that does not exist (AC-8).
 *
 * Streaming never buffers the whole file: bytes are hashed chunk by chunk
 * with a bounded, fixed-size read buffer, byte counts accumulate as plain
 * numbers, and the read stops as soon as more than the reference's byteLength
 * has been seen - a run past the expected length is `length-exceeded`
 * mismatch, not a fully-hashed oversized file (AC-12). A read that ends
 * before byteLength is `truncated` partial, and a partial observation is
 * never reported as `match` (AC-6). Identity (`artifactId`) and byte equality
 * are independent facts throughout: this module never derives one from the
 * other or merges distinct identities that happen to share bytes (AC-9).
 */
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import {
  SCHEMA_VERSION,
  SUPPORTED_ALGORITHM,
  SUPPORTED_SCOPE,
  parseVerificationResult,
  validateArtifactReference,
  type ArtifactReference,
  type VerificationResult,
} from "../contracts/index.js";
import { TOOL_ID } from "../version.js";

/** Fixed read-buffer size; bounds memory regardless of file size. */
export const DEFAULT_CHUNK_SIZE = 64 * 1024;

export interface VerifyOptions {
  /** Fixed-size read buffer in bytes. Defaults to `DEFAULT_CHUNK_SIZE`. */
  readonly chunkSize?: number;
}

interface NullContext {
  readonly artifactId: null;
  readonly scope: null;
  readonly algorithm: null;
  readonly expected: { readonly digest: null; readonly byteLength: null };
}

interface KnownContext {
  readonly artifactId: string;
  readonly scope: string;
  readonly algorithm: string;
  readonly expected: { readonly digest: string; readonly byteLength: number };
}

const NULL_CONTEXT: NullContext = Object.freeze({
  artifactId: null,
  scope: null,
  algorithm: null,
  expected: Object.freeze({ digest: null, byteLength: null }),
});

function referenceContext(ref: ArtifactReference): KnownContext {
  return {
    artifactId: ref.artifactId,
    scope: ref.scope,
    algorithm: ref.fingerprint.algorithm,
    expected: { digest: ref.fingerprint.digest, byteLength: ref.byteLength },
  };
}

function finish(result: VerificationResult): VerificationResult {
  // Defensive: every path out of this module must already satisfy the v1
  // schema. parseVerificationResult throws (surfacing a bug immediately)
  // rather than ever returning a result that fails its own contract.
  return parseVerificationResult(result);
}

function badUsage(): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "invalid", reasonCode: "bad-usage", exitCode: 4,
    ...NULL_CONTEXT, observed: { digest: null, byteLength: null }, toolId: TOOL_ID,
  });
}

function missingReference(): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "unverifiable", reasonCode: "missing-reference", exitCode: 3,
    ...NULL_CONTEXT, observed: { digest: null, byteLength: null }, toolId: TOOL_ID,
  });
}

function malformedReference(): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "invalid", reasonCode: "malformed-reference", exitCode: 4,
    ...NULL_CONTEXT, observed: { digest: null, byteLength: null }, toolId: TOOL_ID,
  });
}

function scopeMismatch(ref: ArtifactReference): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "invalid", reasonCode: "scope-mismatch", exitCode: 4,
    ...referenceContext(ref), observed: { digest: null, byteLength: null }, toolId: TOOL_ID,
  });
}

function unsupportedAlgorithm(ref: ArtifactReference): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "unverifiable", reasonCode: "unsupported-algorithm", exitCode: 3,
    ...referenceContext(ref), observed: { digest: null, byteLength: null }, toolId: TOOL_ID,
  });
}

function ioError(ref: ArtifactReference, bytesRead: number): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "error", reasonCode: "io-error", exitCode: 5,
    ...referenceContext(ref), observed: { digest: null, byteLength: bytesRead > 0 ? bytesRead : null }, toolId: TOOL_ID,
  });
}

function lengthExceeded(ref: ArtifactReference, bytesRead: number): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "mismatch", reasonCode: "length-exceeded", exitCode: 1,
    ...referenceContext(ref), observed: { digest: null, byteLength: bytesRead }, toolId: TOOL_ID,
  });
}

function truncated(ref: ArtifactReference, bytesRead: number, digest: string): VerificationResult {
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "partial", reasonCode: "truncated", exitCode: 2,
    ...referenceContext(ref), observed: { digest, byteLength: bytesRead }, toolId: TOOL_ID,
  });
}

function assessed(ref: ArtifactReference, bytesRead: number, digest: string): VerificationResult {
  const observed = { digest, byteLength: bytesRead };
  if (digest === ref.fingerprint.digest) {
    return finish({
      schemaVersion: SCHEMA_VERSION, outcome: "match", reasonCode: "bytes-match", exitCode: 0,
      ...referenceContext(ref), observed, toolId: TOOL_ID,
    });
  }
  return finish({
    schemaVersion: SCHEMA_VERSION, outcome: "mismatch", reasonCode: "digest-mismatch", exitCode: 1,
    ...referenceContext(ref), observed, toolId: TOOL_ID,
  });
}

interface StreamOutcome {
  readonly bytesRead: number;
  /** null once more than byteLength bytes were seen: no digest is finalized over an unbounded read. */
  readonly digest: string | null;
  readonly exceeded: boolean;
}

interface StreamFailure {
  readonly bytesRead: number;
  readonly cause: unknown;
}

function hashBoundedStream(filePath: string, byteLength: number, chunkSize: number): Promise<StreamOutcome> {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    let bytesRead = 0;
    let exceeded = false;
    let settled = false;
    const stream = createReadStream(filePath, { highWaterMark: chunkSize });

    const fail = (cause: unknown) => {
      if (settled) return;
      settled = true;
      reject({ bytesRead, cause } satisfies StreamFailure);
    };

    stream.on("error", fail);
    stream.on("data", (chunk: string | Buffer) => {
      if (settled) return;
      const buffer = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      bytesRead += buffer.length;
      hash.update(buffer);
      if (bytesRead > byteLength) {
        exceeded = true;
        stream.destroy();
      }
    });
    stream.on("close", () => {
      if (settled) return;
      settled = true;
      resolve({ bytesRead, digest: exceeded ? null : hash.digest("hex"), exceeded });
    });
  });
}

/**
 * Verifies one file's bytes against one Artifact Reference for the given
 * scope. `reference` is typically decoded JSON and is validated here; pass
 * `null`/`undefined` when no reference is available. Never throws for a
 * malformed reference, a scope or algorithm rejection, or an I/O failure -
 * each becomes a Verification Result instead.
 */
export async function verifyArtifact(
  reference: unknown,
  filePath: string,
  requestedScope: string,
  options: VerifyOptions = {},
): Promise<VerificationResult> {
  const chunkSize = options.chunkSize ?? DEFAULT_CHUNK_SIZE;
  if (typeof filePath !== "string" || filePath.length === 0) return badUsage();
  if (typeof requestedScope !== "string" || requestedScope.trim().length === 0) return badUsage();
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) return badUsage();

  if (reference === null || reference === undefined) return missingReference();

  const validated = validateArtifactReference(reference);
  if (!validated.valid) return malformedReference();
  // Snapshot all assertion fields before any asynchronous work. A caller
  // may reuse the same record and nested fingerprint on its next call.
  const ref: ArtifactReference = {
    ...validated.value,
    fingerprint: { ...validated.value.fingerprint },
  };

  if (ref.scope !== SUPPORTED_SCOPE || requestedScope !== SUPPORTED_SCOPE) return scopeMismatch(ref);
  if (ref.fingerprint.algorithm !== SUPPORTED_ALGORITHM) return unsupportedAlgorithm(ref);

  let outcome: StreamOutcome;
  try {
    outcome = await hashBoundedStream(filePath, ref.byteLength, chunkSize);
  } catch (failure) {
    const { bytesRead } = failure as StreamFailure;
    return ioError(ref, bytesRead);
  }

  if (outcome.exceeded) return lengthExceeded(ref, outcome.bytesRead);
  if (outcome.bytesRead < ref.byteLength) return truncated(ref, outcome.bytesRead, outcome.digest as string);
  return assessed(ref, outcome.bytesRead, outcome.digest as string);
}
