# How verifier v1 relates to Tessera

This comparison uses [docs/architecture at 3fd6badd8508c5532fce4f53a2affab834890eda](https://github.com/khaed1/Tessera/tree/3fd6badd8508c5532fce4f53a2affab834890eda/docs/architecture).
Section numbers below refer to headings in
[canonical-data-contracts-and-domain-interface-specifications.md](https://github.com/khaed1/Tessera/blob/3fd6badd8508c5532fce4f53a2affab834890eda/docs/architecture/canonical-data-contracts-and-domain-interface-specifications.md).

## Inputs and findings

| Local term | Canonical heading and term | Limit of v1 |
| --- | --- | --- |
| Artifact Reference | §5.3 Logical record types and ownership · Content Fingerprint Assertion | One expected assertion supplied by the caller. No manifest, issuer, evidence history or identity registration. |
| artifactId | §5.4 Identity model · Artifact Record Identity | An opaque record identifier. The file path is local input, distinct from identity and from an Artifact Occurrence. Matching fingerprints never merge records. |
| scope and byteLength | §5.6 Artifact record minimum semantics · byte scope and known size | One exact length and every original byte of one file. No unknown size, decoded content, ranges, trees or package scope. |
| fingerprint.algorithm and fingerprint.digest | §5.4 Identity model · Content Fingerprint and §53.1 Reference integrity · method/parameters | One named method with fixed parameters and lowercase hex encoding. Unsupported names are retained. |
| Verification Result, expected and observed | §5.10 Canonical operations and interface responsibilities · VerifyArtifactIntegrity and §53.1 Reference integrity | One scoped finding against a reference, with actual count and digest when available. No conflicting-reference resolution. |
| toolId and schemaVersion | §12.5 Verification Activity · tool context | toolId identifies the checker. schemaVersion selects a local wire format, independent of artifact version. |

## Outcomes and reason codes

The operation in §5.10 and §18 **Canonical operations and interface responsibilities**
uses several vocabularies. §4.2 **Response semantics** describes operation
status separately. The CLI combines these in one outcome field, so the
mapping loses distinctions such as Failed versus Unavailable. All reason
strings and process exit numbers are local conventions.

| Outcome | reasonCode | Canonical reading |
| --- | --- | --- |
| match | bytes-match | §5.10 Match under the given method and scope. |
| mismatch | digest-mismatch | §5.10 Mismatch at equal length. §5.12 Conflict handling leaves the assertion intact. |
| mismatch | length-exceeded | §5.10 Mismatch by size. The observed count is a lower bound on file size. No digest comparison is claimed. |
| partial | truncated | §18 Partial and §53.2 Partial data. The observed prefix spans offsets [0, observed.byteLength). The remainder up to expected.byteLength is missing. |
| unverifiable | missing-reference | §5.10 Insufficient reference and §4.2 Unknown / Insufficient evidence. |
| unverifiable | unsupported-algorithm | §5.10 Unsupported. The method is known by name but cannot be evaluated. |
| invalid | malformed-reference | §4.2 Invalid, structural violation. |
| invalid | scope-mismatch | §4.2 Invalid, semantic violation of the byte scope in §53.1. No artifact read. |
| invalid | bad-usage | §4.2 Invalid applied to a local invocation. |
| error | io-error | §4.2 Failed or Unavailable. An interrupted read can retain a count without a finalized finding. |

## Open choices and conflicts

[architecture-baseline.md](https://github.com/khaed1/Tessera/blob/3fd6badd8508c5532fce4f53a2affab834890eda/docs/architecture/architecture-baseline.md)
§16.2 **Integrity evidence: digest and scope** leaves algorithm selection
open, as does §8 **Open design and technical decisions** of the contracts.
Requirements §13.2 recommends SHA-256 for the initial whole-artifact
profile subject to validation (OTD-005). The local implementation uses
this provisional profile with Node's incremental hash. There is no
implicit substitution, migration policy or multi-digest support in v1.

[requirements-taxonomy-and-traceability.md](https://github.com/khaed1/Tessera/blob/3fd6badd8508c5532fce4f53a2affab834890eda/docs/architecture/requirements-taxonomy-and-traceability.md)
§6.3 **Identity, provenance, and release verification (IDV)** separates
identity and file integrity from publisher, authorization, license and
safety claims (IDV-001/002). A match cannot establish those claims or
manifest completeness (§5.8 Completeness assessment contract).

Treating these objects as complete canonical records would conflict with
§16.2, §53.1 and IDV-003/004. V1 omits producer, time, source copy,
artifact version, evidence links and historical or conflicting observations.
It has no general unknown or conflicting outcome. Keep reasonCode when
mapping unsupported and insufficient reference findings. A short EOF
maps to partial, while interrupted I/O maps to error even after some
bytes arrive. A preservation workflow applying §53.2 would also need to
record partial progress, missing ranges and retry history separately.
