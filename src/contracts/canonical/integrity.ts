import {
  parseArtifactReference, validateVerificationResult,
  type ArtifactReference, type ValidationIssue, type ValidationResult, type VerificationResult,
} from "../index.js";
import { parseArtifactRecord, RecordValidationError, ruleIssue, unwrap, type ArtifactRecord } from "./records.js";

/**
 * Project the record's assertion for one exact algorithm name to a Job 1
 * Artifact Reference. Throws RecordValidationError if the record is invalid,
 * has no such assertion, or has an unknown byteLength, which a reference
 * cannot express.
 */
export function projectArtifactReference(record: ArtifactRecord, algorithm: string): ArtifactReference {
  const { artifactId, scope, fingerprints, byteLength } = parseArtifactRecord(record);
  const fingerprint = fingerprints.find((assertion) => assertion.algorithm === algorithm);
  const errors: ValidationIssue[] = [];
  if (!fingerprint) {
    errors.push(ruleIssue("/fingerprints", "consistency", "has no assertion for the requested algorithm", { algorithm }));
  }
  if (byteLength === null) {
    errors.push(ruleIssue("/byteLength", "consistency", "must be known to form an Artifact Reference"));
  }
  if (!fingerprint || byteLength === null) throw new RecordValidationError("ArtifactRecord", errors);
  return parseArtifactReference({ schemaVersion: "1", artifactId, scope, fingerprint: { ...fingerprint }, byteLength });
}

/**
 * Accept a Job 1 Verification Result only as a finding about this record: it
 * must pass Job 1's validator, then name the record's artifactId, scope, one
 * asserted algorithm with its digest, and the known byteLength. Acceptance is
 * not a match; read the outcome. Throws if the record itself is invalid.
 */
export function validateVerificationResultFor(record: ArtifactRecord, value: unknown): ValidationResult<VerificationResult> {
  const { artifactId, scope, fingerprints, byteLength } = parseArtifactRecord(record);
  const result = validateVerificationResult(value);
  if (!result.valid) return result;
  const { algorithm, expected } = result.value;
  const errors: ValidationIssue[] = [];
  function reject(path: string, message: string) {
    errors.push(ruleIssue(path, "record-mismatch", message));
  }
  if (result.value.artifactId !== artifactId) reject("/artifactId", "must equal the record's artifactId");
  if (result.value.scope !== scope) reject("/scope", "must equal the record's scope");
  const fingerprint = fingerprints.find((assertion) => assertion.algorithm === algorithm);
  if (!fingerprint) reject("/algorithm", "must be asserted by the record");
  else if (expected.digest !== fingerprint.digest) reject("/expected/digest", "must equal the record's asserted digest");
  if (byteLength === null) reject("/expected/byteLength", "cannot be matched: the record's byteLength is unknown");
  else if (expected.byteLength !== byteLength) reject("/expected/byteLength", "must equal the record's byteLength");
  return errors.length ? { valid: false, errors } : result;
}

export function parseVerificationResultFor(record: ArtifactRecord, value: unknown): VerificationResult {
  return unwrap("VerificationResult", validateVerificationResultFor(record, value));
}
