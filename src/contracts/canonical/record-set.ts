import type { ValidationIssue, ValidationResult } from "../index.js";
import { ruleIssue, unwrap, validateCanonicalRecord, type CanonicalRecord, type RecordType } from "./records.js";

function subjectId(record: CanonicalRecord): string {
  switch (record.recordType) {
    case "model": return record.modelId;
    case "model-version": return record.modelVersionId;
    case "artifact": return record.artifactId;
    case "source": return record.sourceId;
  }
}

const SUBJECT_FIELD = {
  "model": "modelId", "model-version": "modelVersionId", "artifact": "artifactId", "source": "sourceId",
} as const satisfies Record<RecordType, string>;

/** Every member of a predecessor cycle. Each revision has at most one predecessor. */
function cycleMembers(revisions: ReadonlyMap<string, CanonicalRecord>): Set<string> {
  const members = new Set<string>();
  const done = new Set<string>();
  for (const start of revisions.keys()) {
    const trail: string[] = [];
    const onTrail = new Set<string>();
    let id: string | undefined = start;
    while (id !== undefined && revisions.has(id) && !done.has(id) && !onTrail.has(id)) {
      trail.push(id);
      onTrail.add(id);
      id = revisions.get(id)?.previousRevisionId;
    }
    if (id !== undefined && onTrail.has(id)) {
      for (const member of trail.slice(trail.indexOf(id))) members.add(member);
    }
    for (const visited of trail) done.add(visited);
  }
  return members;
}

/**
 * Validate a self-contained array of records, in any order. It may hold several
 * revisions of one subject. Issue paths start with the record's array index.
 * Relationships are checked only once every record is valid on its own. Records
 * are never merged, reordered or chosen between.
 */
export function validateRecordSet(value: unknown): ValidationResult<CanonicalRecord[]> {
  if (!Array.isArray(value)) {
    return { valid: false, errors: [ruleIssue("", "type", "must be array", { type: "array" })] };
  }
  const errors: ValidationIssue[] = [];
  const records: CanonicalRecord[] = [];
  // An indexed loop also visits the holes of a sparse array.
  for (let index = 0; index < value.length; index++) {
    const result = validateCanonicalRecord(value[index]);
    if (result.valid) records.push(result.value);
    else for (const error of result.errors) {
      errors.push({ ...error, path: `/${index}${error.path}`, instancePath: `/${index}${error.instancePath}` });
    }
  }
  if (errors.length) return { valid: false, errors };

  const revisions = new Map<string, CanonicalRecord>();
  const subjects = new Map<string, RecordType>();
  const firstRevisions = new Set<string>();
  records.forEach((record, index) => {
    if (revisions.has(record.revisionId)) {
      errors.push(ruleIssue(`/${index}/revisionId`, "duplicate-id", "must be unique in the set", { id: record.revisionId }));
    } else {
      revisions.set(record.revisionId, record);
    }
    const id = subjectId(record);
    const path = `/${index}/${SUBJECT_FIELD[record.recordType]}`;
    const kind = subjects.get(id);
    if (kind === undefined) subjects.set(id, record.recordType);
    if (kind !== undefined && kind !== record.recordType) {
      errors.push(ruleIssue(path, "duplicate-id", `already identifies a ${kind}`, { id }));
    } else if (record.previousRevisionId === undefined) {
      if (firstRevisions.has(id)) {
        errors.push(ruleIssue(path, "duplicate-id", "already has a first revision; a later one names its predecessor", { id }));
      }
      firstRevisions.add(id);
    }
  });

  records.forEach((record, index) => {
    // An opaque artifactId may have any text, so it can also collide with a revision.
    if (record.recordType === "artifact" && revisions.has(record.artifactId)) {
      errors.push(ruleIssue(`/${index}/artifactId`, "duplicate-id", "already identifies a revision", { id: record.artifactId }));
    }
    function refer(field: string, id: string, expected: RecordType) {
      const actual = subjects.get(id);
      if (actual === expected) return;
      errors.push(actual === undefined
        ? ruleIssue(`/${index}/${field}`, "dangling-reference", `must identify a ${expected} in the set`, { id })
        : ruleIssue(`/${index}/${field}`, "wrong-kind", `must identify a ${expected}, not a ${actual}`, { id }));
    }
    if (record.recordType === "model-version") refer("modelId", record.modelId, "model");
    if (record.recordType === "artifact") {
      record.modelVersionIds.forEach((id, item) => refer(`modelVersionIds/${item}`, id, "model-version"));
    }
    if (record.recordType !== "source") {
      record.sources?.forEach(({ sourceId }, item) => refer(`sources/${item}/sourceId`, sourceId, "source"));
    }
    const previousId = record.previousRevisionId;
    if (previousId === undefined) return;
    const path = `/${index}/previousRevisionId`;
    const previous = revisions.get(previousId);
    if (previous === undefined) {
      const actual = subjects.get(previousId);
      errors.push(actual === undefined
        ? ruleIssue(path, "dangling-reference", "must identify a revision in the set", { id: previousId })
        : ruleIssue(path, "wrong-kind", `must identify a revision, not a ${actual}`, { id: previousId }));
    } else if (previous.recordType !== record.recordType) {
      errors.push(ruleIssue(path, "wrong-kind",
        `must identify a revision of a ${record.recordType}, not a ${previous.recordType}`, { id: previousId }));
    } else if (subjectId(previous) !== subjectId(record)) {
      errors.push(ruleIssue(path, "wrong-subject", "must identify a revision of the same subject", { id: previousId }));
    }
  });

  const cycle = cycleMembers(revisions);
  records.forEach((record, index) => {
    if (cycle.has(record.revisionId)) {
      errors.push(ruleIssue(`/${index}/previousRevisionId`, "predecessor-cycle", "must not lead back to this revision",
        { id: record.revisionId }));
    }
  });
  return errors.length ? { valid: false, errors } : { valid: true, value: value as CanonicalRecord[], errors: [] };
}

export function parseRecordSet(value: unknown): CanonicalRecord[] {
  return unwrap("RecordSet", validateRecordSet(value));
}
