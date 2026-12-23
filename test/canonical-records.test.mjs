import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import {
  RECORD_SCHEMA_VERSION, RecordValidationError, decodeRecordJson,
  parseArtifactRecord, parseCanonicalRecord, parseModelRecord, parseModelVersionRecord, parseRecordSet, parseSourceRecord,
  validateArtifactRecord, validateCanonicalRecord, validateModelRecord, validateModelVersionRecord, validateSourceRecord,
} from "../dist/contracts/canonical/index.js";
import { ROOT, assertIssue, assertValid, compileSchema, deepFreeze, id, listJson, readJson, readSchema, readText, sample } from "./support/canonical/index.mjs";

const common = {
  "missing-revision.json": ["/revisionId", "required"],
  "wrong-version.json": ["/schemaVersion", "const"],
  "wrong-record-type.json": ["/recordType", "const"],
  "unknown-property.json": ["/trusted", "additionalProperties"],
  "null-optional.json": ["/description", "type"],
  "self-predecessor.json": ["/previousRevisionId", "consistency"],
};
const contracts = [
  {
    kind: "model", name: "ModelRecord", subject: "modelId", validate: validateModelRecord, parse: parseModelRecord,
    invalid: {
      ...common,
      "missing-subject.json": ["/modelId", "required"],
      "uppercase-id.json": ["/modelId", "pattern"],
      "trailing-newline-id.json": ["/modelId", "pattern"],
      "blank-name.json": ["/name", "pattern"],
      "empty-sources.json": ["/sources", "minItems"],
      "unknown-relation.json": ["/sources/0/relation", "enum"],
    },
  },
  {
    kind: "model-version", name: "ModelVersionRecord", subject: "modelVersionId",
    validate: validateModelVersionRecord, parse: parseModelVersionRecord,
    invalid: {
      ...common,
      "missing-subject.json": ["/modelVersionId", "required"],
      "uppercase-id.json": ["/modelVersionId", "pattern"],
      "trailing-newline-id.json": ["/modelVersionId", "pattern"],
      "missing-model.json": ["/modelId", "required"],
      "wrong-kind-model.json": ["/modelId", "pattern"],
    },
  },
  {
    kind: "artifact", name: "ArtifactRecord", subject: "artifactId", validate: validateArtifactRecord, parse: parseArtifactRecord,
    invalid: {
      ...common,
      "missing-subject.json": ["/artifactId", "required"],
      "blank-id.json": ["/artifactId", "pattern"],
      "missing-length.json": ["/byteLength", "required"],
      "negative-length.json": ["/byteLength", "minimum"],
      "no-fingerprints.json": ["/fingerprints", "minItems"],
      "short-sha256.json": ["/fingerprints/0/digest", "minLength"],
      "repeated-algorithm.json": ["/fingerprints/1/algorithm", "consistency"],
      "duplicate-membership.json": ["/memberships", "uniqueItems"],
      "uppercase-media-type.json": ["/mediaType", "pattern"],
    },
  },
  {
    kind: "source", name: "SourceRecord", subject: "sourceId", validate: validateSourceRecord, parse: parseSourceRecord,
    invalid: {
      ...common,
      "missing-subject.json": ["/sourceId", "required"],
      "uppercase-id.json": ["/sourceId", "pattern"],
      "trailing-newline-id.json": ["/sourceId", "pattern"],
      "unknown-source-type.json": ["/sourceType", "enum"],
    },
  },
];

for (const contract of contracts) {
  const { kind, name, subject, validate, parse } = contract;
  const dir = `fixtures/canonical/${kind}`;
  const schema = readSchema(`${kind}-record`);
  const raw = compileSchema(`${kind}-record`);

  test(`${name}: closed, versioned 2020-12 schema and complete fixture catalogs`, () => {
    assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
    assert.equal(schema.$id, `https://github.com/khaed1/Tessera/schemas/${kind}-record.v1.schema.json`);
    assert.equal(schema.additionalProperties, false);
    assert.equal(schema.properties.schemaVersion.const, RECORD_SCHEMA_VERSION);
    assert.equal(schema.properties.recordType.const, kind);
    assert.deepEqual(listJson(`${dir}/invalid`), Object.keys(contract.invalid).sort());
    // full.json shows every field, so the round trips below cover them all.
    assert.deepEqual(Object.keys(readJson(`${dir}/valid/full.json`)).sort(), Object.keys(schema.properties).sort());
    assert.deepEqual(Object.keys(sample(kind)).sort(), [...schema.required].sort());
  });

  for (const file of listJson(`${dir}/valid`)) {
    test(`${name}: valid fixture ${file} is accepted unchanged and round-trips`, () => {
      const value = deepFreeze(readJson(`${dir}/valid/${file}`));
      assert.equal(raw(value), true, JSON.stringify(raw.errors));
      const result = validate(value);
      assertValid(result);
      assert.equal(result.value, value, "return the supplied value itself");
      assert.equal(parse(value), value);
      assert.equal(parseCanonicalRecord(value), value);
      const text = JSON.stringify(value);
      const decoded = decodeRecordJson(text);
      assert.deepEqual(parse(decoded), value);
      assert.equal(JSON.stringify(decoded), text);
    });
  }

  for (const file of listJson(`${dir}/invalid`)) {
    test(`${name}: invalid fixture ${file} is rejected by path and keyword`, () => {
      const value = deepFreeze(readJson(`${dir}/invalid/${file}`));
      const [pointer, keyword] = contract.invalid[file];
      const result = validate(value);
      assertIssue(result, pointer, keyword);
      // Rules JSON Schema cannot express are the ones the $comment lists.
      assert.equal(raw(value), keyword === "consistency");
      assert.equal(validateCanonicalRecord(value).valid, false);
      assert.throws(() => parse(value), (error) => {
        assert.ok(error instanceof RecordValidationError);
        assert.equal(error.name, "RecordValidationError");
        assert.equal(error.contract, name);
        assert.deepEqual(error.errors, result.errors);
        assert.ok(error.message.includes(`${pointer} [${keyword}]`));
        return true;
      });
    });
  }

  test(`${name}: every required field is required, and own`, () => {
    for (const key of schema.required) {
      const value = sample(kind);
      const inherited = Object.create({ [key]: value[key] });
      delete value[key];
      assertIssue(validate(value), `/${key}`, "required");
      assertIssue(validate(Object.assign(inherited, value)), `/${key}`, "required");
    }
    for (const value of [null, true, 1, "{}", [], undefined]) {
      assertIssue(validate(value), "", "type");
      assertIssue(validateCanonicalRecord(value), "", "type");
    }
  });

  test(`${name}: every field rejects null and a wrong type, except an unknown byteLength`, () => {
    const full = readJson(`${dir}/valid/full.json`);
    for (const key of Object.keys(schema.properties)) {
      for (const wrong of [null, true, {}]) {
        const accepted = key === "byteLength" && wrong === null;
        assert.equal(validate({ ...full, [key]: wrong }).valid, accepted, `${key}: ${JSON.stringify(wrong)}`);
      }
    }
  });

  test(`${name}: only schemaVersion "1" is supported`, () => {
    for (const version of ["2", "1.0", "01", " 1", "", 1, null]) {
      assertIssue(validate({ ...sample(kind), schemaVersion: version }), "/schemaVersion", "const");
    }
  });

  test(`${name}: unknown fields are reported at any name, without changing the input`, () => {
    const value = { ...sample(kind), "extra~/field": 1, ModelID: "x" };
    Object.defineProperty(value, "__proto__", { value: {}, enumerable: true });
    const before = structuredClone(value);
    const result = validate(deepFreeze(value));
    for (const pointer of ["/extra~0~1field", "/ModelID", "/__proto__"]) assertIssue(result, pointer, "additionalProperties");
    assert.deepEqual(value, before);
  });

  test(`${name}: revision identifiers are canonical`, () => {
    for (const field of ["revisionId", "previousRevisionId"]) {
      for (const bad of noncanonical("revision")) {
        assertIssue(validate({ ...sample(kind), [field]: bad }), `/${field}`, "pattern");
      }
    }
  });

  if (kind !== "artifact") {
    test(`${name}: ${subject} is canonical, never trimmed or case-folded`, () => {
      const good = id(kind, 7);
      assert.equal(parse({ ...sample(kind), [subject]: good })[subject], good);
      for (const bad of noncanonical(kind)) {
        assertIssue(validate({ ...sample(kind), [subject]: bad }), `/${subject}`, "pattern");
      }
    });
  }
}

function noncanonical(kind) {
  const uuid = "3f2b8c1e-9a4d-4e6f-8b7a-1c2d3e4f5a6b";
  const good = `urn:tessera:${kind}:${uuid}`;
  const other = kind === "model" ? "model-version" : "model";
  return [
    "", uuid, ` ${good}`, `${good} `, `${good}\n`, `${good}\r\n`, `${good}\u2028`, `${good}\u0000`, `${good}0`, `\n${good}`,
    good.toUpperCase(), good.replace(uuid, uuid.toUpperCase()), good.replace("urn", "URN"), good.replace("tessera", "Tessera"),
    good.replace(`:${kind}:`, `:${other}:`), good.replace(`:${kind}:`, `:${kind} :`), good.replace(`:${kind}:`, "::"),
    good.replace("-4e6f-", "-1e6f-"), good.replace("-4e6f-", "-7e6f-"), good.replace("-8b7a-", "-7b7a-"), good.replace("-8b7a-", "-cb7a-"),
    good.replaceAll("-", ""), good.slice(0, -1), good.replace("3f2b", "3g2b"), good.replace(uuid, `{${uuid}}`),
    `urn:tessera:${kind}:00000000-0000-0000-0000-000000000000`, good.replace(uuid, `urn:uuid:${uuid}`), good.replace("3", "\uff13"),
  ];
}

test("references use the same canonical identifiers as subjects", () => {
  for (const bad of noncanonical("model")) {
    assertIssue(validateModelVersionRecord({ ...sample("model-version"), modelId: bad }), "/modelId", "pattern");
  }
  for (const bad of noncanonical("model-version")) {
    const membership = { modelVersionId: bad, status: "asserted", sourceId: id("source", 1) };
    assertIssue(validateArtifactRecord({ ...sample("artifact"), memberships: [membership] }), "/memberships/0/modelVersionId", "pattern");
  }
  for (const bad of noncanonical("source")) {
    assertIssue(validateModelRecord({ ...sample("model"), sources: [{ relation: "asserted-by", sourceId: bad }] }),
      "/sources/0/sourceId", "pattern");
  }
});

test("source references are closed, typed, unique and may repeat a source under another relation", () => {
  const reference = { relation: "asserted-by", sourceId: id("source", 1) };
  for (const kind of ["model", "model-version", "artifact"]) {
    const check = (sources) => validateCanonicalRecord({ ...sample(kind), sources });
    assertValid(check([reference, { ...reference, relation: "captured-from" }]));
    assertIssue(check([reference, { ...reference }]), "/sources", "uniqueItems");
    assertIssue(check([{ ...reference, verified: true }]), "/sources/0/verified", "additionalProperties");
    assertIssue(check([{ sourceId: reference.sourceId }]), "/sources/0/relation", "required");
    assertIssue(check([{ relation: "asserted-by" }]), "/sources/0/sourceId", "required");
    assertIssue(check([]), "/sources", "minItems");
  }
  assertIssue(validateSourceRecord({ ...sample("source"), sources: [reference] }), "/sources", "additionalProperties");
});

test("every published enum value is accepted exactly, and no variant is", () => {
  const { properties: artifact } = readSchema("artifact-record");
  const { properties: source } = readSchema("source-record");
  const relations = readSchema("record-common").$defs.sources.items.properties.relation.enum;
  const cases = [
    [artifact.disclosureClassification.enum, (disclosureClassification) => validateArtifactRecord({ ...sample("artifact"), disclosureClassification })],
    [artifact.role.enum, (role) => validateArtifactRecord({ ...sample("artifact"), role })],
    [source.sourceType.enum, (sourceType) => validateSourceRecord({ ...sample("source"), sourceType })],
    [relations, (relation) => validateModelRecord({ ...sample("model"), sources: [{ relation, sourceId: id("source", 1) }] })],
  ];
  for (const [values, check] of cases) {
    assert.ok(values.length > 1);
    for (const value of values) {
      assertValid(check(value));
      assert.equal(check(value.toUpperCase()).valid, false);
      assert.equal(check(`${value} `).valid, false);
    }
  }
});

test("descriptive text is preserved verbatim but never blank", () => {
  const name = "  Näme\u0301 \u{1F9E9}\n ";
  assert.equal(parseModelRecord({ ...sample("model"), name }).name, name);
  assert.equal(decodeRecordJson(JSON.stringify({ name })).name, name);
  const fields = { model: ["name", "description"], "model-version": ["versionLabel", "description"],
    artifact: ["artifactId", "scope", "name", "description", "format"], source: ["name", "description", "location"] };
  for (const [kind, names] of Object.entries(fields)) {
    for (const field of names) {
      for (const blank of ["", " ", "\t\n"]) {
        assertIssue(validateCanonicalRecord({ ...sample(kind), [field]: blank }), `/${field}`, "pattern");
      }
    }
  }
  assertIssue(validateModelRecord({ ...sample("model"), alternativeNames: [] }), "/alternativeNames", "minItems");
  assertIssue(validateModelRecord({ ...sample("model"), alternativeNames: ["a", " "] }), "/alternativeNames/1", "pattern");
  assertIssue(validateModelRecord({ ...sample("model"), alternativeNames: ["a", "a"] }), "/alternativeNames", "uniqueItems");
});

test("artifactId stays opaque", () => {
  for (const artifactId of ["local identity α", "A", " padded ", id("artifact", 1), "x\n"]) {
    assert.equal(parseArtifactRecord({ ...sample("artifact"), artifactId }).artifactId, artifactId);
  }
});

test("byteLength distinguishes unknown from empty and rejects inexact counts", () => {
  for (const byteLength of [null, 0, 3, Number.MAX_SAFE_INTEGER]) {
    assert.equal(parseArtifactRecord({ ...sample("artifact"), byteLength }).byteLength, byteLength);
  }
  for (const byteLength of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity, "3", undefined]) {
    assert.equal(validateArtifactRecord({ ...sample("artifact"), byteLength }).valid, false, String(byteLength));
  }
});

test("mediaType is a lowercase type/subtype without parameters", () => {
  const check = (mediaType) => validateArtifactRecord({ ...sample("artifact"), mediaType });
  for (const good of ["text/plain", "application/octet-stream", "application/vnd.example+json"]) assertValid(check(good));
  for (const bad of ["", "text", "text/", "/plain", "text/Plain", "text/plain; charset=utf-8", " text/plain", "text/plain\n", "a/b/c"]) {
    assertIssue(check(bad), "/mediaType", "pattern");
  }
});

test("fingerprints are closed and keep Job 1's algorithm and digest rules", () => {
  const check = (fingerprint) => validateArtifactRecord({ ...sample("artifact"), fingerprints: [fingerprint] });
  assertValid(check({ algorithm: "future-hash", digest: "00ff" }));
  assertIssue(check({ algorithm: "future-hash", digest: "00FF" }), "/fingerprints/0/digest", "pattern");
  assertIssue(check({ algorithm: "future-hash", digest: "00ff\n" }), "/fingerprints/0/digest", "pattern");
  assertIssue(check({ algorithm: " ", digest: "00ff" }), "/fingerprints/0/algorithm", "pattern");
  assertIssue(check({ algorithm: "sha-256" }), "/fingerprints/0/digest", "required");
  assertIssue(check({ algorithm: "future-hash", digest: "00ff", verified: true }), "/fingerprints/0/verified", "additionalProperties");
});

test("a record of any kind is selected only by an own, supported recordType", () => {
  assertIssue(validateCanonicalRecord({}), "/recordType", "required");
  assertIssue(validateCanonicalRecord(Object.create({ recordType: "model" })), "/recordType", "required");
  for (const recordType of ["Model", "manifest", "constructor", "__proto__", "", null, ["model"]]) {
    assertIssue(validateCanonicalRecord({ ...sample("model"), recordType }), "/recordType", "enum");
  }
  assert.throws(() => parseCanonicalRecord({}), { name: "RecordValidationError", contract: "CanonicalRecord" });
});

test("the JSON decoder rejects every text fixture that JSON.parse would accept", () => {
  const expected = {
    "duplicate-name.json": /duplicate property name "name"/,
    "duplicate-escaped-name.json": /duplicate property name "name"/,
    "duplicate-nested-name.json": /duplicate property name "algorithm"/,
    "rounded-length.json": /byteLength/,
  };
  const dir = "fixtures/canonical/json/invalid";
  assert.deepEqual(listJson(dir), Object.keys(expected).sort());
  for (const [file, message] of Object.entries(expected)) {
    const text = readText(`${dir}/${file}`);
    assertValid(validateCanonicalRecord(JSON.parse(text)));
    assert.throws(() => decodeRecordJson(text), { name: "SyntaxError", message });
  }
});

test("the JSON decoder compares decoded names within one object only", () => {
  for (const text of [
    '{"a":1,"a":1}', '{"a":1, "b":2, "a" \n:3}', '[{"x":{"a":1,"\\u0061":2}}]', '{"":1,"":2}',
    '{"__proto__":1,"__proto__":2}', '{"a\\"":1,"a\\u0022":2}', '{"a":{"b":1},"a":2}', '{"a":[{}],"a":2}', '{"\\\\":1,"\\\\":2}',
  ]) assert.throws(() => decodeRecordJson(text), { name: "SyntaxError", message: /duplicate property name/ }, text);
  for (const text of [
    '{"a":1,"A":2}', '{"a":{"a":{"a":1}}}', '[{"a":1},{"a":2}]', '{"a":"a","b":"a"}', '["a","a"]', '{"a":"{\\"a\\":1,\\"a\\":2}"}',
    '{"a":"x\\\\","b":["a",":"]}', '{"é":1,"e\u0301":2}', '"a"', "null", " [ ] ",
  ]) assert.deepEqual(decodeRecordJson(text), JSON.parse(text), text);
  for (const text of ["", "{", '{"a":1,}', "{'a':1}", '\ufeff{}', "{} {}", "// x\n{}"]) {
    assert.throws(() => decodeRecordJson(text), SyntaxError, text);
  }
  assert.throws(() => decodeRecordJson(1), TypeError);
  const own = decodeRecordJson('{"__proto__":{"recordType":"model"}}');
  assertIssue(validateCanonicalRecord(own), "/recordType", "required");
});

test("the guide names every field, enum value and export, and its example is a valid set", async () => {
  const guide = readText("docs/contracts/records.md");
  for (const { kind, name } of contracts) {
    const section = guide.split(`### ${name}\n`)[1]?.split("\n#")[0] ?? "";
    const { properties, required } = readSchema(`${kind}-record`);
    const rows = [...section.matchAll(/^\| `(\w+)` \| (yes|no) \|/gm)].map(([, field, need]) => [field, need === "yes"]);
    const shared = ["schemaVersion", "recordType", "revisionId", "previousRevisionId", "description", "sources"];
    const own = Object.keys(properties).filter((field) => !shared.includes(field));
    assert.deepEqual(rows, own.map((field) => [field, required.includes(field)]), name);
    for (const values of [properties.role?.enum, properties.sourceType?.enum]) {
      for (const value of values ?? []) assert.ok(section.includes(`\`${value}\``), value);
    }
  }
  for (const value of readSchema("record-common").$defs.sources.items.properties.relation.enum) assert.ok(guide.includes(`\`${value}\``));
  for (const name of Object.keys(await import("../dist/contracts/canonical/index.js"))) {
    assert.ok(guide.includes(name) || guide.includes(name.replace(/^parse/, "validate")), `${name} is undocumented`);
  }
  const [, example] = guide.match(/```json\n([\s\S]*?)\n```/);
  assert.equal(parseRecordSet(decodeRecordJson(example)).length, 4);
});

test("public declarations narrow valid records and discriminate by recordType", () => {
  const parent = path.join(ROOT, "test/scratch");
  mkdirSync(parent, { recursive: true });
  const temp = mkdtempSync(path.join(parent, "canonical-"));
  try {
    const modulePath = path.relative(temp, path.join(ROOT, "dist/contracts/canonical/index.js")).split(path.sep).join("/");
    writeFileSync(path.join(temp, "probe.ts"), `
      import { validateCanonicalRecord, parseModelRecord, type ModelId, type ModelRecord } from ${JSON.stringify(modulePath)};
      declare const input: unknown;
      const model: ModelRecord = parseModelRecord(input);
      const result = validateCanonicalRecord(input);
      if (result.valid) {
        const record = result.value;
        if (record.recordType === "artifact") {
          const membership: typeof record.memberships[number] = {
            modelVersionId: "urn:tessera:model-version:example", sourceId: "urn:tessera:source:example", status: "disputed",
          };
          // @ts-expect-error Attribution is mandatory.
          const bare: typeof membership = { modelVersionId: membership.modelVersionId, status: "asserted" };
          // @ts-expect-error Status is closed.
          const unsupported: typeof membership = { ...membership, status: "trusted" };
          if (record.derivation === "derived") {
            const parent: string = record.derivedFrom[0].artifactId;
            const status: typeof membership.status = record.derivedFrom[0].status;
          }
          // @ts-expect-error Derived artifacts need a parent.
          const orphan: typeof record = { ...record, derivation: "derived", derivedFrom: [] };
          // @ts-expect-error A fingerprint is mandatory.
          const empty: typeof record = { ...record, fingerprints: [] };
          const length: number | null = record.byteLength;
          // @ts-expect-error Unknown length must be handled.
          const known: number = record.byteLength;
        }
        if (record.recordType === "model-version") {
          // @ts-expect-error Handle explicitly unresolved versions first.
          const unchecked: ModelId = record.modelId;
          if (record.modelId !== "unresolved") {
            const parentModel: ModelId = record.modelId;
          }
          const pending: typeof record = { ...record, modelId: "unresolved" };
          // @ts-expect-error Only the exact sentinel is allowed.
          const unknown: typeof record = { ...record, modelId: "unknown" };
          // @ts-expect-error A version identifier is not a model identifier.
          const wrong: ModelId = record.modelVersionId;
        }
      } else {
        // @ts-expect-error Invalid data has no value.
        result.value;
      }
    `);
    writeFileSync(path.join(temp, "tsconfig.json"), JSON.stringify({
      extends: path.join(ROOT, "tsconfig.json"), compilerOptions: { rootDir: ".", noEmit: true }, include: ["probe.ts"],
    }));
    const child = spawnSync(process.execPath, [path.join(ROOT, "node_modules/typescript/bin/tsc"), "-p", temp], { encoding: "utf8" });
    assert.equal(child.status, 0, child.stdout + child.stderr);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
