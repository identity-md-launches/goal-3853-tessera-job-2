# Tessera Job 2: canonical records and shared contracts

| | |
| --- | --- |
| Base | `2e87b436c46d780364841a7261c42e361f0fc5f6` (upstream `main`) |
| Branch | `feature/job2-canonical-records`, one commit, not pushed or merged |
| Commit | `24b3dd5a439fd730bed617b4cd5f138f384f838c` |
| Tree | `c1a76ec18970372a4d6f602d72447ee4b8f4b61c` |

The commit adds 96 files and changes no existing file or dependency. This
delivery folder is not part of the commit.

## Review

From a clone of the repository that has the base commit, with this folder at
`<delivery>`:

```sh
(cd <delivery> && sha256sum -c SHA256SUMS)
git fetch <delivery>/job2.bundle feature/job2-canonical-records:feature/job2-canonical-records
git switch feature/job2-canonical-records
TESSERA_STRICT_RUNTIME=1 npm run check
```

Alternatively, apply `0001-feat-add-canonical-records-and-shared-contracts.patch` to the base with `git am`. It gives the same
tree under a different commit id.

## What it adds

- Records and schemas for Model, Model Version, Artifact and Source.
- `validate*`/`parse*` pairs for each, for any record, and for a record set.
- `decodeRecordJson`, which rejects repeated property names.
- `projectArtifactReference` and `validateVerificationResultFor`, the links to Job 1.

Start with [docs/contracts/records.md](../../docs/contracts/records.md): fields,
identity rules and compatibility policy.

## Decisions to review

1. **One scope per artifact record.** `scope` and `byteLength` apply to all its
   fingerprints, so each projects exactly to a Job 1 Artifact Reference.
2. **One fingerprint per algorithm.** Two digests under one algorithm would leave
   the artifact ambiguous. Competing claims go in separate revisions.
3. **At least one fingerprint is required**, reading "one or more" in §5.6
   literally. An artifact known only by description cannot be recorded in v1.
4. **A version must name its model.** §5.5 also allows an explicitly unresolved
   model. The brief did not ask for that, so v1 does not have it.
5. **Record sets are self-contained.** A partial export with outside references
   is rejected.
6. **Competing revisions are kept.** Two revisions may follow the same one and no
   current revision is chosen. Two unlinked first revisions of one subject are
   rejected as a duplicate id.
7. **Results need a known length.** If the record's
   `byteLength` is `null`, no Verification Result matches it.
8. **Accepting a result is not a match.** It shows that the finding is about the
   record. The outcome may still be a mismatch or an error.
9. **Shared definitions are referenced, not copied.** The new schemas use
   `record-common.v1` and Job 1's `artifact-reference.v1`. Other validators
   must register both by `$id`.
10. **Ajv error formatting is repeated** in a small private function, because
    Job 1 does not export its own and its file was not to change.

## Checks

Node.js 24.21.0, npm 11.19.0, Linux x64, 2026-12-23. Local runs, not hosted CI.

| Check | Result |
| --- | --- |
| `TESSERA_STRICT_RUNTIME=1 npm run check` on the feature commit | exit 0; 413 passed, 0 failed, 0 skipped |
| Same command on the untouched base | exit 0; 270 passed |
| Base test names compared with the feature run | all present |
| 21 deliberate faults in built code and schemas, new tests only | all caught, one only after a test was strengthened |
| Bundle and patch applied to fresh clones | both give the tree above |

The check command includes the offline install, type check and build. The fault
missed at first removed the rule against one identifier naming two kinds, where
another rule still rejected the fixture. A test now pins that finding's own
message, and rerunning that fault against it fails as it should.

## Open issues

- Decisions 3 and 4 exclude cases the architecture describes. Allowing them
  needs a new `schemaVersion`, so settle them before v1 records are published.
- Times, reasons for a change, derivation, epistemic status, disclosure
  classification and manifests are left to later contracts.
- A validator cannot tell that a published revision was edited in place unless
  it is given both copies. That belongs to the persistence job.
- Validators do not limit input size. Callers handling untrusted input must.

## Changed files

All added.

- `docs/contracts/records.md`
- `fixtures/canonical/README.md`
- `schemas/artifact-record.v1.schema.json`
- `schemas/model-record.v1.schema.json`
- `schemas/model-version-record.v1.schema.json`
- `schemas/record-common.v1.schema.json`
- `schemas/source-record.v1.schema.json`
- `src/contracts/canonical/index.ts`
- `src/contracts/canonical/integrity.ts`
- `src/contracts/canonical/json.ts`
- `src/contracts/canonical/record-set.ts`
- `src/contracts/canonical/records.ts`
- `test/canonical-compat.test.mjs`
- `test/canonical-records.test.mjs`
- `test/canonical-relationships.test.mjs`
- `test/support/canonical/index.mjs`
- `fixtures/canonical/`: 80 JSON fixtures
