import assert from "node:assert/strict";
import { test } from "node:test";
import {
  decodeRecordJson, parseRecordSet, validateArtifactRecord, validateModelVersionRecord, validateRecordSet,
} from "../dist/contracts/canonical/index.js";
import { assertIssue, assertValid, compileSchema, deepFreeze, id, sample } from "./support/canonical/index.mjs";

const rawVersion = compileSchema("model-version-record");
const rawArtifact = compileSchema("artifact-record");
const source = sample("source");
const other = { ...source, sourceId: id("source", 2), revisionId: id("revision", 5) };
const pending = { ...sample("model-version"), modelId: "unresolved" };
const membership = { modelVersionId: pending.modelVersionId, sourceId: source.sourceId, status: "asserted" };
const acquisition = { sourceId: source.sourceId, acquisitionId: "observation 1" };
const base = sample("artifact");
const edge = (artifactId) => ({ artifactId, sourceId: source.sourceId, status: "observed" });
const child = (n, ...parents) => ({
  ...base, artifactId: String(n), revisionId: id("revision", n), derivation: "derived", derivedFrom: parents.map(edge),
});

function roundTrip(records) {
  const frozen = deepFreeze(records);
  const text = JSON.stringify(frozen);
  assert.equal(parseRecordSet(frozen), frozen);
  assert.deepEqual(parseRecordSet(decodeRecordJson(text)), frozen);
  assertValid(validateRecordSet(records.toReversed()));
}

test("versions use exactly one model ID or the explicit unresolved literal", () => {
  const resolved = sample("model-version");
  roundTrip([resolved, sample("model")]);
  roundTrip([pending]);
  roundTrip([pending, { ...resolved, revisionId: id("revision", 9), previousRevisionId: pending.revisionId }, sample("model")]);
  assertIssue(validateRecordSet([resolved]), "/0/modelId", "dangling-reference");
  const { modelId, ...missing } = resolved;
  for (const bad of [missing, { ...resolved, unresolved: true }, { ...pending, resolvedModelId: modelId },
    ...[null, false, "", " unresolved", "UNRESOLVED", [modelId], { modelId, unresolved: true }].map(modelId => ({ ...pending, modelId }))]) {
    assert.equal(rawVersion(bad), false);
    assert.equal(validateModelVersionRecord(bad).valid, false);
    assert.equal(validateRecordSet([bad, sample("model")]).valid, false);
  }
  assert.throws(() => decodeRecordJson(`{"modelId":"unresolved","modelId":"${modelId}"}`), SyntaxError);
});

test("a single version identity cannot resolve to two different models across revisions", () => {
  const resolved = sample("model-version");
  const second = { ...sample("model"), modelId: id("model", 9), revisionId: id("revision", 9) };
  const fork = { ...resolved, revisionId: id("revision", 10), previousRevisionId: resolved.revisionId, modelId: second.modelId };
  const set = [resolved, fork, second, sample("model")];
  assertIssue(validateRecordSet(set), "/1/modelId", "ambiguous-model");
  assertIssue(validateRecordSet(set.toReversed()), "/3/modelId", "ambiguous-model");
});

test("sources can disagree on a shared membership and on a parent, independently of identical bytes", () => {
  const disputed = { sourceId: other.sourceId, status: "disputed" };
  const memberships = [membership, { ...membership, ...disputed }];
  const parent = { ...base, memberships, name: "shared" };
  const derived = { ...child(8, base.artifactId), name: parent.name, memberships: [membership] };
  derived.derivedFrom.push({ ...edge(parent.artifactId), ...disputed });
  const independent = { ...parent, artifactId: "independent", revisionId: id("revision", 9) };
  roundTrip([derived, parent, pending, independent, source, other]);
  assert.deepEqual(independent.derivedFrom, []);
  assert.deepEqual(independent.fingerprints, derived.fingerprints);
});

test("derivation cardinality, acquisition references and disclosure survive serialization", () => {
  for (const derivation of ["original", "unknown", "derived", "reconstructed"]) {
    for (const derivedFrom of [[], [edge(base.artifactId)]]) {
      const record = {
        ...child(8), derivation, derivedFrom, disclosureClassification: "mixed",
        acquisitions: [acquisition, { ...acquisition, sourceId: other.sourceId }],
        limitations: ["Publisher unknown"], conflicts: ["Labels disagree"],
      };
      const allowed = derivation === "reconstructed" || (derivation === "derived") === Boolean(derivedFrom.length);
      assert.equal(rawArtifact(record), allowed);
      assert.equal(validateArtifactRecord(record).valid, allowed);
      if (allowed) roundTrip([record, source, base, other]);
    }
  }
});

test("schema and validator reject malformed metadata and unattributed or untyped edges", () => {
  const invalid = [
    { acquisitions: [] }, { acquisitions: [acquisition, acquisition] }, { acquisitions: [{ acquisitionId: "x" }] },
    { acquisitions: [{ ...acquisition, acquisitionId: "  " }] }, { acquisitions: [{ ...acquisition, url: "x" }] },
    { limitations: [" "] }, { conflicts: [] }, { conflicts: ["x", "x"] }, { disclosureClassification: "allowed" },
    { derivation: "copied" }, { modelVersionIds: [] }, { derivedFrom: [edge(" ")] },
  ];
  for (const [field, item] of [["memberships", membership], ["derivedFrom", edge("parent")]]) {
    for (const status of ["asserted", "observed", "verified", "disputed", "inferred"]) {
      const record = { ...base, derivation: "reconstructed", [field]: [{ ...item, status }] };
      assert.equal(rawArtifact(record), true);
      assertValid(validateArtifactRecord(record));
    }
    for (const key of Object.keys(item)) {
      const incomplete = { ...item };
      delete incomplete[key];
      invalid.push({ [field]: [incomplete] });
    }
    for (const change of [{ status: "trusted" }, { status: null }, { sourceId: "anonymous" }, { extra: true }]) {
      invalid.push({ [field]: [{ ...item, ...change }] });
    }
    invalid.push({ [field]: [item, item] });
    const duplicate = { ...base, derivation: "reconstructed", [field]: [item, { ...item, status: "verified" }] };
    assertIssue(validateArtifactRecord(duplicate), `/${field}/1`, "consistency");
  }
  for (const change of invalid) {
    const bad = { ...base, derivation: "reconstructed", ...change };
    assert.equal(rawArtifact(bad), false, JSON.stringify(change));
    assert.equal(validateArtifactRecord(bad).valid, false, JSON.stringify(change));
  }
  assert.throws(() => decodeRecordJson('{"memberships":[{"status":"verified","statu\\u0073":"observed"}]}'), SyntaxError);
});

test("every edge and acquisition resolves its own source and typed target", () => {
  const record = { ...child(8, base.artifactId), memberships: [membership], acquisitions: [acquisition] };
  for (const field of ["memberships", "derivedFrom", "acquisitions"]) {
    const path = `/0/${field}/0/sourceId`;
    assertIssue(validateRecordSet([record, pending, base]), path, "dangling-reference");
    assertIssue(validateRecordSet([record, pending, { ...base, artifactId: source.sourceId }]), path, "wrong-kind");
  }
  assertIssue(validateRecordSet([record, source, { ...base, artifactId: pending.modelVersionId }]),
    "/0/memberships/0/modelVersionId", "wrong-kind");
  for (const target of [pending.modelVersionId, source.sourceId, pending.revisionId]) {
    assertIssue(validateRecordSet([child(8, target), source, pending]), "/0/derivedFrom/0/artifactId", "wrong-kind");
  }
  assertIssue(validateRecordSet([child(8, base.artifactId + " "), base, source]), "/0/derivedFrom/0/artifactId", "dangling-reference");
});

test("derivation checks exact opaque IDs, forks, joins and cycles across revisions", () => {
  assertIssue(validateArtifactRecord(child(8, "8")), "/derivedFrom/0/artifactId", "consistency");
  const a = child(8, base.artifactId);
  const b = child(9, base.artifactId);
  const c = child(10, "8", "9");
  roundTrip([base, source, a, b, c]);
  const next = { ...child(11, base.artifactId, "10"), artifactId: "8", previousRevisionId: a.revisionId };
  const cyclic = [base, source, a, b, c, next];
  for (const records of [cyclic, cyclic.toReversed()]) {
    assert.ok(validateRecordSet(records).errors.some(error => error.keyword === "derivation-cycle"));
  }
});

test("deep derivation chains and long cycles do not depend on the JS call stack", () => {
  const chain = Array.from({ length: 12000 }, (_, i) => child(i + 10, String(i + 11)));
  chain.at(-1).derivedFrom = [edge(base.artifactId)];
  assertValid(validateRecordSet([...chain, source, base]));
  chain.at(-1).derivedFrom = [edge("10")];
  assertIssue(validateRecordSet([...chain, source]), "/11999/derivedFrom/0/artifactId", "derivation-cycle");
});
