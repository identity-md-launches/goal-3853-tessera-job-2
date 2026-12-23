# Tessera Job 2 canonical records and shared contracts

| Revision | Commit | Tree |
| --- | --- | --- |
| Upstream main | `2e87b436c46d780364841a7261c42e361f0fc5f6` | `e60a45607d52f56b6b6e0bbf8a5c8a4202023dec` |
| `feature/job2-canonical-records` | `ad597a24360e538ec80025b99ed380bad31351ea` | `b2967f8e1e856ea3a14bdae1a743919b73dd9ae9` |

One local commit directly on the pinned [Tessera](https://github.com/khaed1/Tessera)
base contains the complete Job 2 delta. No push or merge was made. All 98
feature files are additions. Delivery material stays outside the feature tree.

## Review

With the delivery directory available as `$delivery`, run these commands in a
clone containing the base commit and no existing feature branch.

```sh
(cd "$delivery" && sha256sum -c SHA256SUMS)
git bundle verify "$delivery/job2.bundle"
git fetch "$delivery/job2.bundle" feature/job2-canonical-records:feature/job2-canonical-records
git switch feature/job2-canonical-records
git diff --stat HEAD^ HEAD
TESSERA_STRICT_RUNTIME=1 npm run check
```

Alternatively, on the pinned base apply
`git am --whitespace=error "$delivery/0001-feat-add-canonical-records-and-shared-contracts.patch"`.
The patch omits the signature footer. Compare `git rev-parse HEAD^{tree}` with
the feature tree above. Commit metadata may differ after applying the patch.

## Contract changes

Start with the [field guide](../../docs/contracts/records.md). Job 2 v1 is an
unreleased review candidate. Its types, schemas, fixtures and examples changed
together. Published schemas remain fixed. Semantic changes after publication
require a new schema version and explicit conversion.

- Canonical data contracts §5.5 requires a model ID or an explicit unresolved
  state. A single required `modelId` accepts either a typed ID or `"unresolved"`.
  Resolved revisions of one version must agree. A later revision may resolve a
  pending version. Labels never resolve references.
- Sections 5.4 and 12.4 and logical data model §4.1 require separate, typed
  claims. Each membership and derived-from edge names its target, source and
  assertion status. Different sources can disagree. One source has one status
  per relationship and target per revision. All statuses participate in cycle
  detection across the supplied revisions. No inference uses equal bytes.
- Section 5.6 requires one or more fingerprints. A derived object requires
  explicit parents. Reconstructed objects can lack known inputs. Original and
  unknown objects have empty parent lists. Optional limitations, conflicts
  and source-scoped acquisition references preserve context. Disclosure is a
  required descriptive classification and grants no permission.
- Set validation resolves all subject references locally, including sources.
  Acquisition IDs remain external. No occurrence or policy service is included.
  Revisions may fork. Callers bound input sizes and enforce immutability across
  separate submissions.
- The Job 1 files are unchanged. IDs remain opaque and byte counts exact.
  `decodeRecordJson` rejects duplicate keys. Projection requires a known length
  and an exact algorithm. A validated result can still report a mismatch.

## Checks

Node 24.21.0 and npm 11.19.0, using only the vendored packages. Each strict
check includes an offline clean install with scripts disabled, type checking,
a clean build and network-guarded tests.

| Check | Result |
| --- | --- |
| Pinned Job 1 base | 270 passed |
| Feature and managed source, each | 422 passed, 0 failed, 0 skipped, 0 todo |
| TAP test names with multiplicity | All 270 retained and 152 additional |
| Bundle verification and fresh fetch | Exact feature commit and tree |
| Patch check and fresh application with whitespace errors fatal | Exact feature tree |
| Managed tree excluding delivery | Exact feature tree |
| Full tracked tar including delivery | 7280640 bytes, below 8,388,608 |

npm initially rejected a nested install with `EALLOWSCRIPTS`. Checks used an
isolated scratch launcher that unset the inherited `npm_config_allow_scripts`
option before invoking the pinned npm. The install retained `--ignore-scripts`.
No project configuration changed. An intermediate run identified stale guide
fields. Another run caught an incorrect expected index for the reversed
ambiguous-model test. Both were corrected before the final runs.

## File inventory

- `src/contracts/canonical/` contains the index, records, record-set, integrity
  and JSON modules.
- `schemas/` adds v1 model, model-version, artifact, source and shared record definitions.
- `fixtures/canonical/` contains the fixture guide and 81 JSON examples.
- `test/` adds canonical records, relationships, compatibility and conformance
  suites plus `support/canonical/index.mjs`.
- `docs/contracts/records.md` documents the wire format and compatibility rules.

Use `git diff --name-only HEAD^ HEAD` on the feature branch for the exact list.
