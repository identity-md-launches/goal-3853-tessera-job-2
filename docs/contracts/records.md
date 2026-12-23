# Canonical records v1

Four records and their relationships, for later Tessera jobs to build on:

| Record | Identifies | Schema |
| --- | --- | --- |
| Model | a continuing model lineage | [model-record](../../schemas/model-record.v1.schema.json) |
| Model Version | one version, possibly awaiting model resolution | [model-version-record](../../schemas/model-version-record.v1.schema.json) |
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

Every record and nested reference is closed. Unknown fields are errors. Omit optional
fields when absent. Only `byteLength` accepts `null`. Omission asserts nothing. Text must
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
| `modelId` | yes | A Model ID or the exact string `unresolved`. No second field, list, omission or null is allowed. |
| `versionLabel` | no | The publisher's label. Not unique, even within one model. |

### ArtifactRecord

| Field | Required | Meaning |
| --- | --- | --- |
| `artifactId` | yes | Stable subject identity, in Job 1's opaque form. |
| `scope` | yes | Job 1 scope shared by all fingerprints and the length. `whole-file` covers every original byte. Other nonblank scopes may lack verifier support. |
| `fingerprints` | yes | One or more `{ algorithm, digest }` assertions under Job 1's rules, at most one per exact algorithm name. |
| `byteLength` | yes | Nonnegative safe integer, or `null` when unknown. Zero is a known empty file. |
| `memberships` | yes | Array of `{ modelVersionId, sourceId, status }` assertions. Empty when none are supplied. |
| `derivation` | yes | `original`, `derived`, `reconstructed` or `unknown`. |
| `derivedFrom` | yes | Array of `{ artifactId, sourceId, status }` assertions identifying parent artifacts. |
| `disclosureClassification` | yes | Descriptive label for this record. One of `public`, `restricted`, `confidential`, `personal-sensitive`, `mixed` or `unknown`. No label grants access. |
| `acquisitions` | no | Nonempty array of unique `{ sourceId, acquisitionId }` pairs. The acquisition ID is opaque nonblank text scoped to that source. |
| `limitations` | no | Nonempty array of unique text notes, including unresolved identity questions. |
| `conflicts` | no | Nonempty array of unique text notes describing competing evidence. |
| `name` | no | Descriptive, such as a filename. |
| `mediaType` | no | Lowercase `type/subtype` without parameters. |
| `format` | no | Asserted file format, such as `safetensors`. |
| `role` | no | `weights`, `tokenizer`, `configuration`, `adapter`, `code`, `documentation`, `dataset` or `other`. |

Each array names its relationship type. For membership and derivation, each
edge carries its own Source ID and a status of `asserted`, `observed`, `verified`,
`disputed` or `inferred`. The status describes the claim. Even `verified`
supplies no integrity finding. A source may give only one status per target in
each array per revision. Separate sources may disagree about the same target.

A derived artifact needs at least one distinct parent. A reconstruction may
name zero or more known inputs. Original and unknown records require an empty
parent list. A parent supplies no inherited metadata. Equal bytes and labels
never create links. Use record-level `sources` for metadata such as a format
assessment. Acquisition references preserve separate observations without
implementing an occurrence workflow.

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
and checks relationships only if all of them pass. All subject IDs must resolve
in the set, including the source of every edge and acquisition. The `unresolved` marker makes no model reference.
The acquisition ID itself is external and never dereferenced.

| Finding | Cause |
| --- | --- |
| `duplicate-id` | A repeated `revisionId`; one identifier used for two kinds; or two first revisions of one subject. |
| `dangling-reference` | A referenced subject or predecessor is not in the set. |
| `wrong-kind` | The identifier belongs to another kind of record. |
| `wrong-subject` | The predecessor is a revision of another subject. |
| `predecessor-cycle` | Predecessors lead back to the same revision. |
| `ambiguous-model` | Resolved revisions of a single version identify different models. A pending version may later resolve. |
| `derivation-cycle` | An edge leads back to an ancestor in the combined graph across all supplied revisions and statuses. |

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

Job 2 v1 is an **unreleased review candidate**. This revision replaces the
draft's bare `modelVersionIds` with attributed memberships and adds required
artifact metadata. Rebuild draft records from evidence before publication.
Readers never invent attribution or silently upgrade the draft. The following
rules apply to published versions.

- `schemaVersion` (exported as `RECORD_SCHEMA_VERSION`) is the format of a record.
  It is independent of its revision, of the model version it describes, and of
  other contracts' versions.
- Published schemas are fixed. Adding, removing or redefining a field, an enum value
  or a rule needs a new `schemaVersion` and new schema files. Text and
  documentation fixes do not.
- Readers reject versions, record types and fields they do not know. They never
  drop them or fall back.
- A later version keeps v1 validation available and never reinterprets v1
  records. Conversion is explicit and creates a new revision.
- Job 1's contracts are unchanged. An Artifact Reference or Verification Result
  is not a canonical record, and v1 records reuse Job 1's v1 definitions.

Version-to-version lineage, manifests and change history remain outside this contract.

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
    "memberships": [
      {
        "modelVersionId": "urn:tessera:model-version:c9f0f895-fb98-4b91-99f5-1fd0297e2333",
        "sourceId": "urn:tessera:source:5c0e6a0e-1f0b-4c55-9a3e-0d6a2f1b7c11",
        "status": "asserted"
      }
    ],
    "derivation": "unknown",
    "derivedFrom": [],
    "disclosureClassification": "restricted",
    "role": "configuration",
    "sources": [
      { "relation": "captured-from", "sourceId": "urn:tessera:source:5c0e6a0e-1f0b-4c55-9a3e-0d6a2f1b7c11" }
    ]
  }
]
```
