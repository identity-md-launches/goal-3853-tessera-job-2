import assert from "node:assert/strict";
import { test } from "node:test";
import { RecordValidationError, decodeRecordJson, parseRecordSet, validateRecordSet } from "../dist/contracts/canonical/index.js";
import { assertIssue, assertValid, deepFreeze, id, listJson, readJson, sample } from "./support/canonical/index.mjs";

const VALID = "fixtures/canonical/sets/valid";
const INVALID = "fixtures/canonical/sets/invalid";
// Every finding, not only the first.
const findings = {
  "duplicate-revision-id.json": [["/1/revisionId", "duplicate-id"]],
  "duplicate-subject-id.json": [["/1/modelId", "duplicate-id"]],
  "subject-of-two-kinds.json": [["/1/artifactId", "duplicate-id"]],
  "artifact-id-is-revision-id.json": [["/0/artifactId", "duplicate-id"]],
  "dangling-model.json": [["/0/modelId", "dangling-reference"]],
  "dangling-model-version.json": [["/0/memberships/0/modelVersionId", "dangling-reference"]],
  "dangling-source.json": [["/0/sources/0/sourceId", "dangling-reference"]],
  "dangling-predecessor.json": [["/0/previousRevisionId", "dangling-reference"]],
  "wrong-kind-model.json": [["/1/modelId", "wrong-kind"]],
  "wrong-kind-predecessor.json": [["/1/previousRevisionId", "wrong-kind"]],
  "predecessor-is-subject.json": [["/1/previousRevisionId", "wrong-kind"]],
  "predecessor-of-other-subject.json": [["/1/previousRevisionId", "wrong-subject"]],
  "predecessor-cycle.json": [0, 1, 2].map((index) => [`/${index}/previousRevisionId`, "predecessor-cycle"]),
  "invalid-member.json": [["/1/trusted", "additionalProperties"]],
};
const summary = (result) => result.errors.map(({ path, keyword }) => [path, keyword]);
const revision = (record, n, previous, changes = {}) => ({
  ...record, revisionId: id("revision", n), ...(previous ? { previousRevisionId: id("revision", previous) } : {}), ...changes,
});

for (const file of listJson(VALID)) {
  test(`record set: valid fixture ${file} is accepted unchanged in any order and round-trips`, () => {
    const set = deepFreeze(readJson(`${VALID}/${file}`));
    const result = validateRecordSet(set);
    assertValid(result);
    assert.equal(result.value, set);
    assert.equal(parseRecordSet(set), set);
    assertValid(validateRecordSet(set.toReversed()));
    assert.deepEqual(parseRecordSet(decodeRecordJson(JSON.stringify(set))), set);
  });
}

test("record set: every invalid fixture has listed findings", () => {
  assert.deepEqual(listJson(INVALID), Object.keys(findings).sort());
});

for (const [file, expected] of Object.entries(findings)) {
  test(`record set: invalid fixture ${file} has exactly the listed findings`, () => {
    const set = deepFreeze(readJson(`${INVALID}/${file}`));
    const result = validateRecordSet(set);
    assert.deepEqual(summary(result), expected);
    assert.throws(() => parseRecordSet(set), (error) => {
      assert.ok(error instanceof RecordValidationError);
      assert.equal(error.contract, "RecordSet");
      assert.deepEqual(error.errors, result.errors);
      return true;
    });
    assert.equal(validateRecordSet(set.toReversed()).valid, false);
  });
}

test("record set: one identifier cannot name subjects of two kinds", () => {
  const [issue] = validateRecordSet(readJson(`${INVALID}/subject-of-two-kinds.json`)).errors;
  assert.match(issue.message, /already identifies a model$/);
  assert.equal(issue.params.id, sample("model").modelId);
});

test("record set: removing any referenced record leaves a dangling reference", () => {
  const set = readJson(`${VALID}/related.json`);
  const referenced = { model: 0, "model-version": 0, source: 0 };
  set.forEach((record, index) => {
    // Neither artifact is referenced, nor is the newer revision of the first model.
    if (record.recordType === "artifact" || record.previousRevisionId) return;
    const result = validateRecordSet(set.toSpliced(index, 1));
    assert.equal(result.valid, false);
    assert.ok(result.errors.every((issue) => issue.keyword === "dangling-reference"), JSON.stringify(result.errors));
    referenced[record.recordType]++;
  });
  assert.deepEqual(referenced, { model: 2, "model-version": 2, source: 1 });
});

test("record set: equal names, labels and fingerprints never merge identities", () => {
  const set = readJson(`${VALID}/related.json`);
  const parsed = parseRecordSet(set);
  assert.equal(parsed.length, set.length);
  const of = (kind) => parsed.filter((record) => record.recordType === kind);
  const [first, second] = of("artifact");
  assert.deepEqual(first.fingerprints, second.fingerprints);
  assert.notEqual(first.artifactId, second.artifactId);
  assert.equal(new Set(of("model-version").map((record) => record.versionLabel)).size, 1);
  assert.equal(new Set(of("model-version").map((record) => record.modelVersionId)).size, 2);
  const named = of("model").filter((record) => record.name === "Fixture Model");
  assert.equal(new Set(named.map((record) => record.modelId)).size, 2);
});

test("record set: membership is many to many", () => {
  const set = parseRecordSet(readJson(`${VALID}/related.json`));
  const artifacts = set.filter((record) => record.recordType === "artifact");
  assert.equal(artifacts[0].memberships.length, 2);
  assert.equal(artifacts.filter((record) => record.memberships.some((edge) => edge.modelVersionId === id("model-version", 1))).length, 2);
});

test("record set: references resolve to the subject, whichever revisions are present", () => {
  const model = sample("model");
  const set = [sample("model-version"), revision(model, 31, 1), model, revision(model, 32, 31)];
  assertValid(validateRecordSet(set));
});

test("record set: artifactId comparison is exact", () => {
  const artifact = sample("artifact");
  assertValid(validateRecordSet([
    { ...artifact, artifactId: "a" },
    revision(artifact, 31, 0, { artifactId: "A" }),
    revision(artifact, 32, 0, { artifactId: "a " }),
  ]));
  assertIssue(validateRecordSet([{ ...artifact, artifactId: "a" }, revision(artifact, 31, 0, { artifactId: "a" })]),
    "/1/artifactId", "duplicate-id");
});

test("record set: a branch leading into a cycle is not itself reported as a member", () => {
  const model = sample("model");
  const set = [revision(model, 31, 32), revision(model, 32, 33), revision(model, 33, 32)];
  for (const order of [set, set.toReversed()]) {
    const members = summary(validateRecordSet(order)).filter(([, keyword]) => keyword === "predecessor-cycle")
      .map(([path]) => order[Number(path.split("/")[1])].revisionId).sort();
    assert.deepEqual(members, [id("revision", 32), id("revision", 33)]);
  }
});

test("record set: a revision naming itself is rejected as an invalid record", () => {
  assertIssue(validateRecordSet([revision(sample("model"), 31, 31)]), "/0/previousRevisionId", "consistency");
});

test("record set: long histories are checked without recursion", () => {
  const model = sample("model");
  const length = 20_000;
  const chain = Array.from({ length }, (_, n) => revision(model, n + 1, n));
  assertValid(validateRecordSet(chain));
  assertValid(validateRecordSet(chain.toReversed()));
  chain[0].previousRevisionId = id("revision", length);
  assert.equal(validateRecordSet(chain).errors.length, length);
});

test("record set: only a dense array of records is a set", () => {
  for (const value of [null, undefined, {}, "[]", sample("model"), { length: 0 }]) assertIssue(validateRecordSet(value), "", "type");
  assertIssue(validateRecordSet([sample("model"), null]), "/1", "type");
  assertIssue(validateRecordSet(new Array(1)), "/0", "type");
  assertIssue(validateRecordSet([[sample("model")]]), "/0", "type");
  assertIssue(validateRecordSet([{ ...sample("model"), recordType: "manifest" }]), "/0/recordType", "enum");
});
