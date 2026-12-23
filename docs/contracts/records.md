# Canonical records v1

Four records and their relationships, for later Tessera jobs to build on:

| Record | Identifies | Schema |
| --- | --- | --- |
| Model | a continuing model lineage | [model-record](../../schemas/model-record.v1.schema.json) |
| Model Version | one version of one model | [model-version-record](../../schemas/model-version-record.v1.schema.json) |
| Artifact | one specific digital object | [artifact-record](../../schemas/artifact-record.v1.schema.json) |
| Source | an origin or channel of a claim | [source-record](../../schemas/source-record.v1.schema.json) |

Types, validators and parsers are in `src/contracts/canonical/`. They follow the
[canonical data contracts](../architecture/canonical-data-contracts-and-domain-interface-specifications.md)
(§5.3–5.6, §12.3–12.4) and the
[logical data model](../architecture/logical-data-model-and-lifecycle-state-machines.md)
(§3.1–3.3, §4). Nothing here depends on a database, API, storage provider or network.

A valid record is well formed. It is not thereby true, authorized, verified or
admitted to an archive.

## Fields

Every record is a closed object: an unknown field is an error. Optional fields
are omitted when not supplied, never `null`. Omission asserts nothing. Text must
contain a non-whitespace character and is otherwise kept exactly.

### Shared fields

| Field | Required | Meaning |
| --- | --- | --- |
| `schemaVersion` | yes | `"1"`, the wire format. |
| `recordType` | yes | `model`, `model-version`, `artifact` or `source`. |
| `revisionId` | yes | This exact record content. |
| `previousRevisionId` | no | The revision of the same subject that this one follows. Omitted on the first. |
| `description` | no | Free text. |
| `sources` | no | Not on Source Records. Unique `{ relation, sourceId }` pairs, omitted rather than empty. `relation` is `asserted-by`, `published-at`, `captured-from`, `copied-from` or `observed-by`. |

### ModelRecord

| Field | Required | Meaning |
| --- | --- | --- |
| `modelId` | yes | Stable subject identity. |
| `name` | yes | Descriptive name. Not unique. |
| `alternativeNames` | no | Unique other names, omitted rather than empty. |

### ModelVersionRecord

| Field | Required | Meaning |
| --- | --- | --- |
| `modelVersionId` | yes | Stable subject identity. |
| `modelId` | yes | The one model it belongs to. |
| `versionLabel` | no | The publisher's label. Not unique, even within one model. |

### ArtifactRecord

| Field | Required | Meaning |
| --- | --- | --- |
| `artifactId` | yes | Stable subject identity, in Job 1's opaque form. |
| `scope` | yes | The bytes that `fingerprints` and `byteLength` describe. `whole-file` as in Job 1. |
| `fingerprints` | yes | One or more `{ algorithm, digest }` assertions under Job 1's rules, at most one per exact algorithm name. |
| `byteLength` | yes | Nonnegative safe integer, or `null` when unknown. Zero is a known empty file. |
| `modelVersionIds` | yes | Unique memberships. Empty when none is asserted. |
| `name` | no | Descriptive, such as a filename. |
| `mediaType` | no | Lowercase `type/subtype` without parameters. |
| `format` | no | Asserted file format, such as `safetensors`. |
| `role` | no | `weights`, `tokenizer`, `configuration`, `adapter`, `code`, `documentation`, `dataset` or `other`. |

### SourceRecord

| Field | Required | Meaning |
| --- | --- | --- |
| `sourceId` | yes | Stable subject identity. |
| `sourceType` | yes | `person`, `organization`, `publisher-account`, `repository`, `website`, `device`, `operator`, `software-tool`, `dataset`, `external-service`, `evidence-record` or `unknown`. |
| `name` | no | Asserted name or pseudonym, not a verified identity. |
| `location` | no | Opaque text, never resolved. Do not put credentials in it; validation cannot detect them. |

## Identity rules

- Model, version, source and revision identifiers are exactly
  `urn:tessera:<kind>:<lowercase UUIDv4>`, where kind is `model`,
  `model-version`, `source` or `revision`. Case variants, surrounding
  whitespace, a final newline and other UUID versions are rejected. Nothing is
  trimmed or case-folded.
- `artifactId` is any nonblank string, compared exactly. It is never derived
  from a fingerprint.
- A subject identifier stays the same when names, locations or metadata change.
  A changed record is a new revision with a new `revisionId`; published revisions
  are never edited. Keeping them unedited is the publisher's duty: a validator
  sees only the records it is given.
- A different byte sequence is normally a different artifact. A later revision
  may still correct a wrong fingerprint or length.
- Equal names, labels or fingerprints never merge identities.
- Identity, fingerprint assertion and verification finding are separate. An
  Artifact Record holds the first two and never a finding.

## Record sets

`validateRecordSet` takes an array in any order. It first validates each record,
and checks relationships only if all of them pass. A set must be self-contained:

| Finding | Cause |
| --- | --- |
| `duplicate-id` | A repeated `revisionId`; one identifier used for two kinds; or two first revisions of one subject. |
| `dangling-reference` | A referenced subject or predecessor is not in the set. |
| `wrong-kind` | The identifier belongs to another kind of record. |
| `wrong-subject` | The predecessor is a revision of another subject. |
| `predecessor-cycle` | Predecessors lead back to the same revision. |

References name a subject, not one of its revisions. Two revisions may follow
the same predecessor: such disagreement is kept, and no revision is chosen as
current. Several artifacts may share a version, and one artifact several versions.

## Integrity

- `projectArtifactReference(record, algorithm)` returns Job 1's Artifact
  Reference for one exact algorithm. It throws if the record does not assert that
  algorithm or its `byteLength` is `null`.
- `validateVerificationResultFor(record, result)` runs Job 1's validator first.
  It then requires the same `artifactId`, `scope`, asserted algorithm and digest,
  and known length, else reports `record-mismatch`. Acceptance means the finding
  is about this record, not that the bytes match: read its `outcome`.

## Validation and serialization

`validateModelRecord`, `validateModelVersionRecord`, `validateArtifactRecord`,
`validateSourceRecord`, `validateCanonicalRecord` (any kind, by `recordType`),
`validateRecordSet` and `validateVerificationResultFor` return Job 1's
`ValidationResult`. Each has a `parse*` counterpart that returns the value or
throws `RecordValidationError`. Accepted values are returned as is, never copied
or changed.

Records are JSON. Decode text with `decodeRecordJson`, which rejects repeated
property names at any depth and inexact `byteLength` numbers with a
`SyntaxError`; plain `JSON.parse` hides both. Encode with `JSON.stringify`.
Property order has no meaning, and v1 defines no canonical byte form, so do not
compare or hash serialized records. Callers must bound the size of untrusted
input themselves.

Other JSON Schema validators must register `record-common.v1` and Job 1's
`artifact-reference.v1` by `$id`. Each schema's `$comment` lists the record rules
a schema cannot express.

## Compatibility policy

- `schemaVersion` (exported as `RECORD_SCHEMA_VERSION`) is the format of a record.
  It is independent of its revision, of the model version it describes, and of
  other contracts' versions.
- The v1 schemas are fixed. Adding, removing or redefining a field, an enum value
  or a rule needs a new `schemaVersion` and new schema files. Text and
  documentation fixes do not.
- Readers reject versions, record types and fields they do not know. They never
  drop them or fall back.
- A later version keeps v1 validation available and never reinterprets v1
  records. Conversion is explicit and creates a new revision.
- Job 1's contracts are unchanged. An Artifact Reference or Verification Result
  is not a canonical record, and v1 records reuse Job 1's v1 definitions.

## Not in v1

Times, actors and reasons for a change, derivation and other version or artifact
lineage, epistemic status, disclosure classification, manifests, and versions
whose model is unresolved. The architecture describes these; they need later
contracts.

## Example

```json
[
  {
    "schemaVersion": "1",
    "recordType": "source",
    "sourceId": "urn:tessera:source:5c0e6a0e-1f0b-4c55-9a3e-0d6a2f1b7c11",
    "revisionId": "urn:tessera:revision:0b9d3c52-6a87-4f0e-8d15-7e2c94a1f301",
    "sourceType": "repository",
    "name": "Example repository"
  },
  {
    "schemaVersion": "1",
    "recordType": "model",
    "modelId": "urn:tessera:model:8f14e45f-ceea-467f-a8d1-91b3c0d7e522",
    "revisionId": "urn:tessera:revision:1c8e4d63-7b98-4a1f-9e26-8f3da5b2e402",
    "name": "Example Model"
  },
  {
    "schemaVersion": "1",
    "recordType": "model-version",
    "modelVersionId": "urn:tessera:model-version:c9f0f895-fb98-4b91-99f5-1fd0297e2333",
    "revisionId": "urn:tessera:revision:2d7f5e74-8ca9-4b2a-af37-9a4eb6c3d503",
    "modelId": "urn:tessera:model:8f14e45f-ceea-467f-a8d1-91b3c0d7e522",
    "versionLabel": "v1.0"
  },
  {
    "schemaVersion": "1",
    "recordType": "artifact",
    "artifactId": "example:config",
    "revisionId": "urn:tessera:revision:3e606f85-9dba-4c3b-b048-ab5fc7d4c604",
    "scope": "whole-file",
    "fingerprints": [
      {
        "algorithm": "sha-256",
        "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
      }
    ],
    "byteLength": 3,
    "modelVersionIds": ["urn:tessera:model-version:c9f0f895-fb98-4b91-99f5-1fd0297e2333"],
    "role": "configuration",
    "sources": [
      { "relation": "captured-from", "sourceId": "urn:tessera:source:5c0e6a0e-1f0b-4c55-9a3e-0d6a2f1b7c11" }
    ]
  }
]
```
