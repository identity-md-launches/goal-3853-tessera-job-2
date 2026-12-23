# Tessera — Canonical Data Contracts & Domain Interface Specifications

**Status:** Initial canonical contract baseline  
**Version:** 0.1  
**Decision state:** Contract semantics and authority boundaries are proposed architecture specifications derived from accepted strategy and existing architecture baselines. They are not finalized wire formats, API schemas, database schemas, protocol messages, or implementation decisions.

**Companion documents:**
- `docs/architecture/architecture-baseline.md`
- `docs/architecture/requirements-taxonomy-and-traceability.md`
- `docs/architecture/system-context-and-trust-boundary-model.md`
- `docs/architecture/domain-responsibility-and-interface-map.md`
- `docs/architecture/threat-model-and-failure-analysis.md`
- `docs/architecture/logical-data-model-and-lifecycle-state-machines.md`

## 1. Purpose and scope

This document defines the canonical meaning and exchange rules for records crossing Tessera's logical domain boundaries.

It turns the logical entities and domain responsibilities into contracts that independent implementations can interpret consistently. The contracts specify:

- what a record represents and what it does not represent;
- which domain owns its authoritative assertions;
- which domains may submit, consume, verify, or derive information from it;
- required semantic fields and relationships;
- authority and preconditions for material changes;
- how partial, unknown, conflicting, stale, invalid, and failed outcomes are represented;
- how corrections and history are retained;
- invariants that implementations must preserve.

The six contracts specified here are **Artifact Identity & Manifest**, **Evidence & Provenance**, **Archive Admission**, **Preservation & Retrieval**, **Discovery & Indexing**, and **Protocol & Decentralized Coordination**. This completes the initial domain-contract pass; further documents should be created only where the architecture review identifies a material gap.

This document deliberately does not select identifier syntax, serialization, schema language, database, event store, API style, transport, storage network, digest algorithm, signature format, consensus mechanism, or deployment architecture.

## 2. Contract classification

Statements in this document use the following labels:

- **Accepted strategic constraint:** a direction already accepted in Tessera's strategy.
- **Architectural requirement:** a property required to preserve one or more accepted constraints.
- **Proposed contract rule:** a recommended normative rule for consistent domain behavior. It becomes a stable architecture baseline when accepted through the project's decision process.
- **Open design/technical decision:** a choice intentionally deferred until requirements and trade-offs can be evaluated.

Normative language:

- **MUST / MUST NOT:** required for conformance to the contract.
- **SHOULD / SHOULD NOT:** expected default; deviations require a documented reason.
- **MAY:** permitted behavior that does not weaken a MUST requirement.

These terms define semantic conformance, not a particular implementation mechanism.

## 3. Cross-contract principles

Every canonical domain contract must follow these principles.

### 3.1 Authority is record-specific

1. Each authoritative record family has one logical owning domain.
2. Ownership means authority to create or revise that domain's canonical assertions under its rules; it does not mean that the owner is infallible or that other participants cannot publish competing evidence.
3. A consuming domain may cache, index, validate, or derive a view, but MUST retain a reference to the source record and its version or observation context.
4. No domain gains authority over another domain's records merely by calling its interface or hosting a copy.

### 3.2 Assertions, observations, and findings remain distinct

A contract MUST distinguish, where applicable:

- a declaration made by a publisher or submitter;
- an observation made by an operator or system;
- a verification finding made by a verifier;
- a policy or admission decision made by an authorized decision-maker;
- a derived status calculated from other records.

The fact that a record is stored or signed does not establish that its assertions are true.

### 3.3 History is preserved

1. Material identity relationships, claims, findings, decisions, and observations MUST NOT be silently overwritten.
2. A correction MUST identify the record it corrects and provide a reason and source.
3. Supersession changes which record is preferred for a stated purpose; it does not erase the earlier record.
4. Conflicting assertions MAY coexist. A contract MUST NOT force a single winner where evidence is insufficient.
5. Local deletion, withdrawal, or unavailability of a source MUST NOT silently erase retained historical evidence, subject to explicit disclosure and retention constraints.

### 3.4 Partial knowledge is valid data

Contracts MUST be able to represent at least:

- known;
- unknown or not supplied;
- not assessed;
- incomplete;
- conflicting;
- disputed;
- stale;
- restricted;
- unavailable;
- invalid;
- unverifiable;
- failed.

Absence of a value MUST NOT be interpreted as a positive assertion, permission, successful validation, or proof that something does not exist.

### 3.5 Portable and independently interpretable

Canonical records SHOULD be understandable without the official Hub, a Tessera-operated server, or one proprietary implementation. Contract semantics MUST be documented independently of any one client or storage provider.

## 4. Common interface envelope

The following is a semantic envelope, not a wire-format schema. A concrete interface may encode these concepts differently if it preserves their meaning.

### 4.1 Request context

A state-changing request SHOULD carry, where applicable:

| Concept | Meaning |
|---|---|
| Operation reference | Stable reference for this request or attempted operation, supporting idempotent retry where feasible. |
| Operation type | The requested action, not merely the target record type. |
| Actor/source | The party, process, client, or external source making the request. |
| Authority evidence | Evidence of authentication and the authorization scope applicable to this operation. |
| Subject references | Exact canonical records or objects affected. |
| Preconditions | Expected record version, prior state, or other conditions the requester believes to hold. |
| Context | Purpose, source, relevant policy/specification version, and optional correlation references. |
| Time context | Source-asserted event time and request/observation time where relevant; neither is assumed to be a universal clock. |

A request is not itself proof that the actor has authority. The receiving domain MUST evaluate authorization within its own responsibility boundary.

### 4.2 Response semantics

A response MUST communicate the actual outcome without collapsing materially different conditions.

| Outcome class | Meaning |
|---|---|
| Accepted | The requested record or operation was accepted by the owning domain; this does not imply downstream completion. |
| Completed | The operation reached its defined completion condition and the response identifies its evidence. |
| Partial | Some explicitly identified parts succeeded; remaining parts and their states are reported. |
| Pending | The request is valid but requires later work, evidence, or external completion. |
| Conflict | Preconditions or canonical state conflict with the request; relevant current references are returned where disclosure permits. |
| Unknown / Insufficient evidence | The domain cannot establish the requested fact from available information. |
| Invalid | The request violates structural or semantic contract rules. |
| Denied | The actor lacks the required authority or disclosure permission. |
| Unavailable | The domain or a required dependency cannot currently provide the result. |
| Failed | The operation was attempted but did not complete; known side effects and recovery guidance are reported. |

A transport-level success MUST NOT be confused with semantic operation success. A timeout MUST NOT be treated as proof that the operation did not happen; clients SHOULD resolve ambiguous outcomes using the operation reference or an authoritative query before submitting a potentially duplicative action.

### 4.3 Record provenance

Canonical records SHOULD carry or reference:

- record identity and record type;
- owning domain;
- source/actor attribution;
- creation or assertion context;
- applicable contract/schema/specification version;
- links to supporting evidence;
- correction, dispute, or supersession relationships;
- disclosure classification;
- event, observation, ingestion, and publication time contexts where applicable.

Not every field must be duplicated in every record. Shared context may be referenced, provided it remains independently resolvable and exportable.

## 5. Contract 1 — Artifact Identity & Manifest

### 5.1 Purpose

This contract establishes how Tessera identifies exact digital artifacts, relates them to models and releases, describes package contents, records completeness, and preserves derivative lineage.

It is foundational to intake, verification, archive admission, preservation, retrieval, discovery, and execution.

### 5.2 Accepted strategic constraints

The contract must preserve these established directions:

1. A model, model version/release, artifact, and derivative are distinct concepts.
2. Every model has a stable logical identity; each version/release is independently distinguishable.
3. Every derivative is a distinct artifact, including quantized, converted, repackaged, reconstructed, or otherwise transformed outputs.
4. Derivatives do not automatically inherit authenticity, licensing, preservation status, evaluation, or publisher attribution from their sources.
5. Artifact identity is independent of filename, URL, storage key, provider, and location.
6. Original artifacts must remain distinguishable from derivatives.
7. Model completeness includes relevant associated components and dependencies, not only weight files.
8. Missing, external, unavailable, restricted, optional, and unknown components must be represented honestly.
9. Integrity, provenance, publisher authenticity, rights, safety, and archive admission are separate assertions.
10. Records and corrections must retain historical context.

### 5.3 Logical record types and ownership

The following ownership is the proposed canonical allocation.

| Record type | Logical owner | Meaning |
|---|---|---|
| Model Identity | D-03 Identity, Provenance & Release Verification | Continuing model lineage or project. |
| Model Version Identity | D-03 | A distinct version/release identity associated with a model. |
| Release Assertion | D-03, with source claims retained as supplied | A publisher/source claim that a particular release was published or made available. |
| Artifact Record | D-03 for identity and relationships; D-02 for intake capture facts | A distinct logical record for an exact artifact object and its known context. |
| Content Fingerprint Assertion | D-03 | A claim that specified bytes correspond to a fingerprint produced by a stated method. |
| Artifact Occurrence / Acquisition | D-02 | An observed or submitted occurrence of artifact bytes from a particular source, intake, or acquisition context. |
| Artifact Relationship | D-03 | A typed relationship between identities, including version membership, component relation, alias, or derivation lineage. |
| Manifest Record | D-02 | A versioned description of a package/release and its declared or inspected components. |
| Completeness Assessment | D-02 | A scoped finding about whether a defined package scope contains the components required or declared for that assessment. |
| Transformation Record | D-02, with identity relation registered by D-03 | An operation that produced a new artifact from one or more source artifacts. |

The division between D-02 and D-03 is intentional:

- D-02 owns what was received, inspected, packaged, and assessed during intake.
- D-03 owns the canonical identity graph and the identity relationships between model, version, artifact, publisher, and derivative.
- A source occurrence or manifest entry submitted by D-02 does not silently create or overwrite an identity relationship owned by D-03.
- D-09 may preserve additional historical or interpretive evidence, but does not become the owner of artifact identity.

### 5.4 Identity model: separate identity from byte equivalence and occurrence

A key contract rule is to distinguish three concepts.

**A. Artifact Record Identity**

A stable reference to a logical artifact record. It identifies the artifact as a subject in Tessera's identity graph and remains stable across relocation, mirroring, filename changes, and storage-provider changes.

**B. Content Fingerprint**

Evidence that a particular byte sequence produces a particular digest/fingerprint under a named method and parameters. A fingerprint is not, by itself, a publisher identity, release identity, rights statement, or proof that the bytes are the intended artifact.

**C. Artifact Occurrence / Acquisition**

A particular observation or receipt of bytes from a source, release, upload, mirror, or transfer. It retains source and chain-of-custody context.

Consequences:

1. Two occurrences with matching verified fingerprints MAY be treated as byte-equivalent for integrity and deduplication purposes, within the limits of the fingerprint method.
2. Matching bytes MUST NOT cause distinct publisher claims, release assertions, acquisition histories, or rights assertions to be merged.
3. A filename or URL change MUST NOT create a new artifact identity by itself.
4. A byte change MUST produce a distinct content fingerprint assertion and, where it represents a distinct artifact object, a distinct artifact identity or explicitly versioned artifact record. It MUST NOT silently mutate the byte subject of an existing immutable artifact record.
5. A fingerprint mismatch is a conflict or mismatch finding, not permission to replace the reference fingerprint by majority vote.
6. If the same byte object appears in multiple releases or from multiple publishers, the release/occurrence relationships remain separately attributable.
7. Physical deduplication, if later used, is an implementation optimization and MUST NOT erase logical occurrence, provenance, or rights distinctions.

**Open design decision:** whether the final identity scheme uses content-addressed identifiers, independently assigned opaque identifiers, or a combination. The contract requires stable artifact record identity and independently verifiable byte fingerprints, but does not choose their syntax or generation authority.

### 5.5 Model, version, and release semantics

1. A Model Identity represents a continuing model lineage; names and aliases are descriptive claims, not identity keys.
2. A Model Version Identity MUST resolve to one Model Identity or be explicitly unresolved.
3. A publisher's version label is not globally unique and MUST NOT be used as the sole version identifier.
4. A Release Assertion records that a source claims a release event or publication. It is distinct from the version identity and from the artifact bytes.
5. Multiple release assertions MAY refer to the same version or artifact, including conflicting assertions.
6. A model rename, hosting migration, or publisher account change does not by itself create a new model identity.
7. A materially distinct model lineage MUST NOT be merged solely because it shares a name, architecture, publisher, or weights.
8. A version may contain multiple artifacts, and an artifact may be referenced by more than one release or package where the evidence supports that relationship.
9. Relationships such as fork, continuation, fine-tune, adapter-of, merge-of, or reimplementation MUST be typed and attributed; they MUST NOT be inferred solely from similar names.

### 5.6 Artifact record minimum semantics

An Artifact Record MUST be capable of expressing, directly or by reference:

- stable artifact record identity;
- the artifact subject and its defined byte scope;
- one or more content fingerprint assertions, each with method and parameters;
- known media/format classification and its source or assessment status;
- known size or an explicit unknown state;
- source occurrence/acquisition references;
- relationships to model versions, releases, packages, or other artifacts;
- whether it is original, derived, reconstructed, or of unknown derivation status;
- relevant limitations, conflicts, or unresolved identity questions;
- applicable disclosure classification.

A record MUST NOT imply that a filename, format label, or digest alone fully describes the artifact's semantic role or usability.

### 5.7 Manifest semantics

A Manifest Record describes a package or release scope. It is not necessarily a list of every file that exists in every source, nor proof that all listed files are available.

Each manifest component entry SHOULD be capable of representing:

| Concept | Meaning |
|---|---|
| Component reference | Artifact identity if resolved; otherwise an explicitly unresolved reference. |
| Role | Declared or assessed role, such as weights, tokenizer, configuration, adapter, code, documentation, dataset, or other component. |
| Requirement status | Required, optional, conditional, external dependency, or unknown. |
| Presence status | Present, missing, unavailable, restricted, not inspected, or unknown. |
| Source context | Where the component was declared or observed, attributed to its source. |
| Integrity reference | Fingerprint assertion or verification reference when available. |
| Relationship | How this component relates to the package, version, or other components. |
| Notes and limitations | Ambiguity, version constraints, compatibility conditions, or known omissions. |

Manifest rules:

1. A manifest MUST have its own stable record identity and revision/history.
2. A material change to its component declarations or scope MUST produce a new manifest revision or record linked to the prior one; it MUST NOT silently rewrite a published historical manifest.
3. A manifest MUST state whether its content is publisher-declared, intake-observed, independently inspected, or assembled from multiple sources.
4. Conflicting component declarations MUST be retained with source attribution; a derived preferred view may be offered only with its selection basis.
5. External dependencies MUST be represented as external; they MUST NOT be presented as included bytes.
6. An unknown dependency state MUST NOT be represented as “none.”
7. A manifest MUST distinguish component presence from integrity verification and semantic compatibility.
8. A manifest MUST identify the scope of the package it describes; a partial mirror or partial upload MUST NOT be described as a complete release without an explicit qualification.
9. A manifest may refer to artifacts not yet acquired or preserved, provided their status is explicit.
10. Manifest content and its completeness assessment are distinct records: the former describes components; the latter evaluates a defined scope against a stated method or requirement set.

### 5.8 Completeness assessment contract

A Completeness Assessment MUST identify:

- the exact manifest revision and package scope assessed;
- the criteria or declared requirements used;
- which components were assessed and which were not;
- missing, unavailable, restricted, external, optional, conditional, and unknown components;
- the assessor/source and method/tool context;
- the assessment time context;
- outcome and limitations.

Permitted semantic outcomes include:

- complete within the stated scope and criteria;
- incomplete;
- complete only with external dependencies;
- partially assessed;
- not assessed;
- conflicting declarations;
- unknown / insufficient evidence.

“Complete” MUST always be qualified by its scope and criteria. It MUST NOT imply that the model executes successfully, is safe, is reproducible, or has all dependencies for every possible environment.

### 5.9 Derivative and transformation contract

A transformation creates a new artifact subject whenever it changes the artifact bytes or produces a separately meaningful artifact.

A Transformation Record MUST identify, where known:

- source artifact identities and exact source fingerprints;
- output artifact identity and output fingerprint when available;
- transformation type and purpose;
- tool, implementation, and version;
- parameters and relevant configuration;
- actor or process responsible;
- time context;
- whether the operation was lossless, lossy, reconstructive, or unknown;
- validation and verification evidence;
- known limitations and unresolved claims.

Rules:

1. The source artifact MUST remain addressable and historically distinguishable.
2. The output MUST have its own artifact identity.
3. A derivative MUST NOT automatically inherit the source's publisher authenticity, license, rights, preservation state, completeness, evaluation results, or safety status.
4. A derivative MAY reference source evidence and assessments, but any applicability to the derivative must be explicitly assessed and scoped.
5. If transformation details are unavailable, the output remains a derivative with unknown transformation provenance; the missing context MUST be visible.
6. Repackaging that changes only a container still creates a distinct output artifact if the bytes differ, while the relationship may state that component bytes were preserved unchanged.
7. A reconstructed artifact MUST be labeled as reconstructed; it MUST NOT be represented as the original release merely because it is functionally similar.

### 5.10 Canonical operations and interface responsibilities

The operations below describe semantic interfaces. They do not prescribe REST, RPC, CLI syntax, events, or message transport.

| Operation | Owning domain | Purpose | Important result |
|---|---|---|---|
| RegisterModelIdentity | D-03 | Register or resolve a model lineage with source attribution. | Model identity or explicit ambiguity/conflict. |
| RegisterVersionIdentity | D-03 | Register a distinct version identity and its model relationship. | Version identity and relationship evidence. |
| RegisterArtifactIdentity | D-03 | Register an artifact record with defined byte scope and available fingerprint evidence. | Artifact identity; unresolved/conflicting cases remain explicit. |
| RecordArtifactOccurrence | D-02 | Record receipt/observation of bytes and source acquisition context. | Occurrence record and captured evidence. |
| SubmitFingerprintAssertion | D-03 | Attach a fingerprint claim to an artifact/occurrence. | Attributed assertion; not automatically verified. |
| VerifyArtifactIntegrity | D-03, consuming D-02/D-04 evidence | Evaluate bytes against a stated fingerprint reference and method. | Scoped finding: match, mismatch, incomplete, insufficient reference, conflicting, unsupported, or unverifiable. |
| RegisterArtifactRelationship | D-03 | Record a typed relationship between model/version/artifact identities. | Attributed relationship or conflict. |
| CreateManifest | D-02 | Capture a publisher-declared or intake-observed package manifest. | Versioned manifest with source and scope. |
| ReviseManifest | D-02 | Append a new manifest revision or correction. | New revision linked to prior history. |
| AssessCompleteness | D-02 | Assess a manifest revision against explicit criteria. | Scoped completeness assessment, including partial/unknown outcomes. |
| RecordTransformation | D-02, with D-03 identity registration | Record transformation inputs, process, and output. | Transformation lineage and distinct output identity. |
| ResolveArtifactReferences | D-03 | Resolve supplied identifiers, aliases, or references. | Resolved, ambiguous, unknown, or conflicting result. |

A consumer MUST NOT call a read or registration operation in a way that silently grants it authority to mutate another domain's canonical records. Cross-domain commands MUST preserve the source domain's authorization and validation boundary.

### 5.11 State changes and authority

The contract separates identity registration, evidence submission, and assessment.

| Transition/action | Trigger | Authority | Preconditions | Side effects and evidence |
|---|---|---|---|---|
| Model identity registered | New attributed model lineage claim | D-03 identity rules | Sufficient distinguishing context or explicit unresolved state | Append identity record and source evidence. |
| Version identity registered | New release/version candidate | D-03 | Model relation resolved or marked unresolved; source attribution retained | Append version identity and relationship. |
| Artifact identity registered | Artifact occurrence or independently supported artifact reference | D-03 | Byte scope defined sufficiently; unknown fingerprint allowed if explicitly stated | Append artifact identity and available fingerprint assertions. |
| Fingerprint verified | Bytes and reference supplied for checking | Authorized verifier under D-03 rules | Exact byte scope, method, and reference identified | Append scoped verification finding and tool/method context. |
| Manifest created | Publisher declaration or intake inspection | D-02 | Scope and source attribution recorded | Append manifest record; no completeness conclusion implied. |
| Manifest revised | New declaration, observation, or correction | D-02 | Prior revision referenced where one exists; reason/source recorded | Append revision; prior revision retained. |
| Completeness assessed | Review or validation request | D-02 | Exact manifest revision and criteria identified | Append scoped assessment; no execution or rights conclusion implied. |
| Transformation recorded | Conversion, quantization, repackaging, reconstruction, or other output production | D-02; identity relation by D-03 | Source and output references identified as far as known | Append transformation lineage and output identity. |

**Reversibility and rollback:** identity records and historical assertions are append-preserving. A mistaken registration is corrected through a linked correction, dispute, or supersession record; it is not erased. An uncommitted local processing operation may be abandoned, but any externally visible assertion or side effect already recorded must be addressed through a new historical record.

### 5.12 Conflict handling

The contract must distinguish at least these conflict classes:

1. **Name/alias collision:** two distinct entities share a name or label. Preserve distinct identities and source-attributed aliases; do not merge by name.
2. **Version-label collision:** different releases use the same publisher version string. Preserve separate version/release records.
3. **Fingerprint conflict:** two fingerprints are asserted for the same defined byte subject, or received bytes do not match the expected reference. Record method, scope, and findings; do not replace the reference by majority vote.
4. **Provenance conflict:** sources disagree about publisher, release origin, or acquisition history. Retain claims independently and defer assessment to the relevant verification/evidence contract.
5. **Manifest conflict:** publisher declarations and observed contents disagree, or two sources describe different package scopes. Retain each source/version and expose the discrepancy.
6. **Completeness conflict:** criteria differ or evidence is incomplete. Return scoped assessments rather than one universal completeness flag.
7. **Derivative ambiguity:** the relationship between an output and alleged source is uncertain. Preserve the output identity and mark lineage as claimed, unresolved, or disputed.

A conflict is a first-class result. It MUST NOT be silently resolved by whichever participant responds first, whichever index is freshest, or the largest number of unverified copies.

### 5.13 Partial and failure semantics

Examples of required behavior:

- A package upload containing only some components may produce an Artifact Occurrence and partial Manifest; it MUST NOT be reported as a complete intake.
- A manifest may be created even when some artifact references cannot yet be resolved; unresolved entries must remain explicit.
- Fingerprint calculation may succeed while publisher authenticity remains unknown.
- A parser may inspect some components and fail on others; the result is partial, with per-component outcomes and failure context.
- An interrupted transfer may leave partial bytes, but those bytes MUST NOT be reported as a complete verified artifact.
- A timeout after a registration request creates an ambiguous operation outcome; the client must resolve by operation reference or query before retrying blindly.
- A malformed or resource-exhausting manifest must be rejected or safely quarantined under intake policy; parsing must not execute artifact content.
- A failed completeness assessment does not invalidate the manifest itself; it records that the requested assessment did not complete or lacked evidence.

### 5.14 Security, privacy, and disclosure constraints

1. Artifact bytes and metadata are untrusted input at ingress.
2. Parsing and inspection MUST be bounded by resource limits and separated from execution.
3. A manifest or metadata document MUST NOT be allowed to redefine authority or bypass authorization through embedded claims.
4. Sensitive source details, personal data, private URLs, credentials, and restricted evidence MUST be subject to disclosure policy independently of artifact identity.
5. A public artifact identity does not require every acquisition detail or source credential to be public.
6. A hash/fingerprint is not a secrecy mechanism; it may enable correlation of known content.
7. The contract MUST allow a public record to reference restricted evidence without disclosing its protected contents, while exposing the existence and limitations of the restriction where policy permits.
8. Any external dependency resolution must be treated as an explicit external interaction, not an implicit parser side effect.

### 5.15 Required conformance cases

An implementation conforming to this contract must demonstrate at least the following cases:

| Case | Expected behavior |
|---|---|
| Same model name, different lineages | Distinct Model Identities; name collision retained. |
| Same version label, different releases | Distinct version/release records. |
| Same bytes from two sources | Byte-equivalence may be established; source occurrences and provenance remain distinct. |
| Same filename, different bytes | Distinct artifact subjects/fingerprints; no identity overwrite. |
| Same bytes, different filenames or locations | Identity continuity; location/name changes do not create a new byte subject. |
| Quantized or converted derivative | New artifact identity and explicit source transformation lineage. |
| Derivative with unknown license | Rights remain unknown; no inheritance from source. |
| Manifest declares absent required component | Completeness is incomplete or otherwise qualified; absence is explicit. |
| Manifest omits a dependency whose existence is unknown | Unknown, not “no dependency.” |
| External dependency listed | Clearly external; not counted as included bytes. |
| Publisher declaration conflicts with observed package | Both retained; conflict visible. |
| Fingerprint mismatch | Mismatch finding; reference is not changed by majority vote. |
| Partial package transfer | Partial outcome; no complete/verified claim. |
| Parser cannot inspect one component | Per-component partial result and method limitation. |
| Correction to a manifest | New linked revision; earlier record retained. |
| Source disappears after acquisition | Historical acquisition evidence remains, subject to disclosure/retention rules. |
| Index shows stale manifest | Index freshness is visible; index does not alter canonical manifest. |
| Unauthorized actor attempts identity mutation | Denied; no canonical state change. |

### 5.16 Traceability

This contract primarily supports:

- **ARCH-002:** stable model identity independent of name, publisher, host, and location.
- **ARCH-003:** distinct versions and derivative identities.
- **ARCH-004:** separate preservation, availability, integrity, provenance, redistribution, and execution properties.
- **ARCH-005:** historical records and corrections.
- **ART-001:** capture artifacts and available metadata/provenance/version/source/licensing context separately.
- **ART-002:** distinguish weights from associated components and dependencies.
- **ART-003:** distinguish originals from transformed/derived artifacts.
- **ART-004:** do not infer redistribution permission.
- **ART-005:** represent incomplete, unavailable, restricted, or external components.
- **IDV-001:** separate model, version, artifact, publisher, and storage location.
- **IDV-002:** separate integrity from authenticity, authorization, rights, and safety.
- **IDV-003:** preserve source, scope, time, and status of claims and findings.
- **IDV-004:** preserve conflicting, missing, expired, unverifiable, and historical evidence.
- **IDV-005:** enable independent verification and inspection.
- **SEC-001 / SEC-006:** assume untrusted participants and surface verification failures without silent downgrade.
- **PRT-002 / PRT-006:** make semantics independently implementable and testable.

No new requirement identifiers are introduced by this document. Any proposed additions must first be reconciled against the existing traceability matrix.

## 6. Domain interface dependency rules

For this contract, the principal interaction path is:

1. D-02 captures an intake occurrence and a source-attributed manifest.
2. D-03 registers or resolves model, version, and artifact identities and typed relationships.
3. D-03 records fingerprint assertions and scoped integrity findings using evidence from D-02 or D-04.
4. D-02 produces completeness assessments against an exact manifest revision.
5. D-01 may consume these records when evaluating archive admission, but does not rewrite them.
6. D-04 may consume stable artifact identities and integrity references for storage, transfer, and retrieval.
7. D-06 may build searchable projections but cannot modify canonical identity or manifest records.
8. D-09 may retain contextual evidence and disputes while preserving the ownership of identity and intake records.
9. D-10 may reference exact artifacts for optional execution; execution outcomes do not mutate artifact identity or archive status.

A downstream domain MUST receive explicit references to canonical records and relevant versions. It MUST NOT rely on an unversioned copied field where a change in that field could affect security, rights, integrity, or identity interpretation.

## 7. Contract roadmap

The initial domain-contract pass is complete for the six areas currently specified in this document:

1. Artifact Identity & Manifest.
2. Evidence & Provenance.
3. Archive Admission.
4. Preservation & Retrieval.
5. Discovery & Indexing.
6. Protocol & Decentralized Coordination.

This list is a coverage statement, not a commitment to create additional contracts. Rights and disclosure, execution records, and other cross-domain concerns should first be reviewed against the existing contracts and requirements. A separate contract is justified only if a material semantic gap cannot be resolved cleanly within the current structure.

The next step is cross-contract consistency review, including authority ownership, lifecycle transitions, rights/disclosure consequences, failure semantics, and first-product workflow coverage.

## 8. Open design and technical decisions

The following remain open and are not decided by this contract:

- identifier syntax, generation, namespace, and collision-resolution mechanism;
- whether artifact record identifiers are opaque, content-derived, or hybrid;
- digest algorithms, parameters, and cryptographic agility policy;
- manifest serialization and schema language;
- schema versioning and compatibility mechanics;
- representation of nested packages and cyclic/conditional dependencies;
- signature and attestation formats;
- exact trust and verification policy for external publisher sources;
- storage, transfer, and content-addressing technologies;
- API, event, query, and transport styles;
- policy details for retaining sensitive acquisition evidence.

These choices must be evaluated against the semantic requirements, threat model, interoperability needs, and operational costs. No database, protocol, storage technology, or cryptographic primitive is selected here.

## 9. Status and limitations

This document establishes an initial semantic contract baseline across six domain areas. It does not claim that the contracts have been implemented, tested against a running network, or validated against every existing deployment or smart contract.

The rules are intentionally technology-neutral. The next review should focus on semantic gaps, edge cases, and cross-contract consistency before any physical schema or wire format is designed.


# Contract 2 — Evidence & Provenance

## 10. Purpose and scope

This contract defines how Tessera represents claims, evidence, sources, provenance relationships, verification activities, findings, uncertainty, disputes, corrections, and disclosure constraints.

Its central purpose is to prevent a common category error: **the existence of evidence is not the same as the truth of a claim, and the existence of a signed or preserved record is not the same as independent verification.**

The contract applies across artifact intake, publisher/release verification, archive admission, preservation observations, discovery, evaluation, execution, governance, and long-term historical interpretation.

It defines shared semantics. It does not select a signature format, trust framework, timestamp authority, evidence graph implementation, cryptographic primitive, database, or protocol.

## 11. Accepted strategic constraints

The contract preserves the following established directions:

1. Claims, observed facts, source assertions, inferences, evaluations, opinions, and unresolved disputes remain distinguishable.
2. Evidence retains its source, context, time information, processing history, and known limitations.
3. Corrections and reassessments add traceable history; they do not silently replace earlier evidence or interpretations.
4. Conflicting, negative, inconclusive, minority, and historically superseded findings may remain preserved without implying endorsement.
5. Provenance is distinct from byte integrity, publisher authenticity, rights, safety, and archive admission.
6. Multiple copies of the same claim do not automatically constitute independent corroboration.
7. Evidence and personal data may be restricted; preservation does not imply public disclosure.
8. Source disappearance, key compromise, tool obsolescence, and uncertainty must not silently erase the historical record.
9. No single evaluator has exclusive authority over scientific, historical, or behavioral truth.
10. Independent implementations must be able to inspect relevant evidence and its limitations without depending exclusively on the official Hub.

## 12. Canonical concepts and record types

### 12.1 Claim

A **Claim** is an attributable proposition about a subject, event, relationship, property, or interpretation.

Examples include:
- a publisher claims that a release was published by a particular organization;
- a manifest declares that a package includes a tokenizer;
- an operator claims to retain a complete copy;
- a verifier reports that retrieved bytes match a stated fingerprint;
- a researcher reports a benchmark result under specified conditions;
- a participant alleges that a publisher key was compromised.

A Claim MUST be represented as an assertion by a source, not silently converted into a verified fact.

A Claim SHOULD identify:
- stable claim identity;
- proposition or structured assertion;
- subject and scope;
- claimant/source reference;
- claim type and epistemic category;
- supporting evidence references, if any;
- asserted time context;
- creation/recording context;
- applicable limitations and disclosure classification.

### 12.2 Evidence Record

An **Evidence Record** represents material or information offered to support, challenge, contextualize, or interpret a claim.

Evidence may include:
- original publisher statements or release pages;
- signed statements, attestations, or key records;
- captured documents, metadata, manifests, or repository records;
- artifact bytes and fingerprint results;
- logs, measurements, observations, and retrieval receipts;
- independent reports, research, or expert assessments;
- archived snapshots or historical references;
- testimony or participant reports;
- tool outputs and reproducibility packages.

An Evidence Record MUST describe what the evidence actually is and how it was obtained. It MUST NOT assert that its associated claim is true merely because the evidence was retained.

### 12.3 Source Record

A **Source Record** identifies the origin or channel from which a claim or evidence item was obtained. A source may be a person, organization, publisher account, repository, website, device, operator, software tool, dataset, external service, or another evidence record.

Source identity and real-world identity are not synonymous. Anonymous or pseudonymous sources MAY be represented where policy permits, with uncertainty and attribution limits explicit.

A Source Record SHOULD distinguish:
- source identifier or pseudonymous reference;
- source type;
- asserted identity versus independently verified identity;
- control or ownership evidence, if relevant;
- source location/channel and capture context;
- known dependencies or affiliations relevant to independence;
- validity period or observation period;
- confidence and limitations of source attribution;
- disclosure restrictions.

### 12.4 Provenance Relationship

A **Provenance Relationship** records how a claim, evidence item, artifact, or finding relates to another record.

Examples include:
- asserted-by;
- published-at;
- captured-from;
- derived-from;
- copied-from;
- observed-by;
- measured-by;
- verified-against;
- supports;
- contradicts;
- contextualizes;
- corrects;
- supersedes;
- disputes;
- reinterprets.

Relationships MUST be typed and attributable. The existence of a relationship is itself a recordable assertion and may be disputed.

### 12.5 Verification Activity

A **Verification Activity** records an attempt to assess a claim or evidence item using a stated procedure, source set, method, tool, and scope.

It SHOULD identify:
- activity identity;
- target claim/evidence and exact subject scope;
- verifier or responsible process;
- method and version;
- tools and relevant versions;
- inputs and references;
- preconditions and limitations;
- start/completion time context, if known;
- result and supporting output evidence;
- whether the activity was complete, partial, interrupted, or inconclusive.

A verification activity is a historical event. A later tool or method may produce a different finding without erasing the earlier activity.

### 12.6 Finding

A **Finding** is the conclusion reported by an identified assessor or verification process about a defined claim and scope, based on stated evidence and method.

A Finding MUST:
- identify the claim or question assessed;
- state its exact scope;
- identify the evidence and method used;
- identify the assessor or process;
- state the result and limitations;
- preserve relevant time context;
- distinguish the assessor's conclusion from the underlying source assertions.

A Finding is not universal truth. Its authority is bounded by its method, evidence, competence, scope, and disclosure constraints.

### 12.7 Dispute and Correction Records

A **Dispute Record** records a challenge to a claim, evidence item, source attribution, finding, or relationship. It MUST identify what is challenged, who or what raised the challenge, the grounds where available, and the scope of the challenge.

A **Correction Record** records a correction, clarification, withdrawal, or reassessment of an earlier record. It MUST reference the affected record and preserve the prior content or a stable reference to it, subject to applicable lawful disclosure restrictions.

A dispute is not proof that the disputed claim is false. A correction does not automatically erase the earlier record.

## 13. Evidence classification and epistemic status

### 13.1 Claim categories

Implementations SHOULD distinguish at least:

| Category | Meaning |
|---|---|
| Source assertion | A proposition stated by its source, without independent confirmation implied. |
| Direct observation | A recorded observation by an identified observer or process, within a stated context. |
| Measurement | A result produced by a specified measurement procedure. |
| Inference | A conclusion derived from other claims or evidence; inference steps must be inspectable where feasible. |
| Evaluation | A judgment under an identified method or criteria. |
| Opinion / interpretation | An explicitly interpretive or subjective position. |
| Testimony / report | A statement by a person or participant, with attribution and corroboration limits. |
| Disputed claim | A claim for which a material challenge has been recorded. |
| Historical claim | A claim about a past state or event, including one no longer current. |

These categories are not a simple ranking from weak to strong. A direct observation may be inaccurate; a well-supported inference may be stronger than an isolated observation. Assessment must account for source, method, scope, and corroboration.

### 13.2 Evidence quality is multidimensional

Tessera MUST NOT compress evidence quality into one universal confidence number or a binary trusted/untrusted flag.

Where relevant, an assessment SHOULD consider separate dimensions:

- source attribution and identity assurance;
- directness and proximity to the claimed event;
- integrity and completeness of the retained evidence;
- method validity and reproducibility;
- temporal relevance and freshness;
- independence from other evidence;
- consistency with other observations;
- known conflicts, incentives, or limitations;
- scope match between evidence and claim;
- chain-of-custody continuity.

A domain MAY provide a summary assessment, but it MUST preserve the underlying dimensions and explain the summary basis. Numerical confidence scores are optional and require a documented methodology; they MUST NOT imply precision unsupported by evidence.

### 13.3 Evidence status vocabulary

At minimum, implementations must be able to express:

- submitted;
- captured;
- preserved;
- structurally validated;
- integrity checked;
- assessed;
- supports;
- contradicts;
- partially supports;
- inconclusive;
- disputed;
- superseded;
- corrected;
- withdrawn by source;
- expired or stale for a stated purpose;
- restricted;
- unavailable;
- unverifiable;
- invalid;
- not assessed.

These states are not interchangeable. For example, “preserved” describes retention, not truth; “integrity checked” describes byte consistency under a method, not authenticity; and “withdrawn by source” does not mean that the historical event never occurred.

## 14. Source identity, independence, and corroboration

### 14.1 Source attribution

A claim MUST retain the source that made it, as far as known. If the source is unknown, the record must say so.

A source's asserted identity, verified identity, control of an account/key, and authority to make a particular claim MUST be separate properties.

A valid signature or authenticated account may support attribution to a key/account or demonstrate control under defined conditions. It does not by itself prove:
- the truth of the signed statement;
- that the key holder is the real-world person or organization claimed;
- that the signer had authority over the subject;
- that the statement was authorized under the publisher's internal process;
- that the artifact is safe, lawful, or suitable.

### 14.2 Independence assessment

Two evidence items MUST NOT be counted as independent corroboration solely because they appear at different URLs, are stored by different providers, or are submitted by different accounts.

Where corroboration matters, the system SHOULD record relevant common dependencies, including:
- shared original source or upstream announcement;
- copied or syndicated text;
- common ownership, control, funding, or editorial authority;
- shared infrastructure, tooling, or data feed;
- common signing keys or identity administration;
- coordinated submission or operational control;
- shared measurement environment or dataset.

Independence is purpose-specific and may be unknown. The system MUST allow “independence not established” rather than assuming independence or assuming collusion.

### 14.3 Evidence duplication

Exact duplicate evidence may be physically deduplicated as an implementation optimization, but its distinct acquisition events, source references, timestamps, and custody paths MUST remain representable.

Multiple copies of one original claim do not become multiple independent sources. Reposting or mirroring may improve availability while adding no new corroboration.

## 15. Time, ordering, and historical context

Evidence may contain multiple distinct time concepts:

| Time concept | Meaning |
|---|---|
| Event time | When the source claims the underlying event occurred. |
| Assertion time | When a source says or publishes the claim. |
| Capture time | When evidence was acquired or observed by a participant. |
| Processing time | When a tool or process analyzed or transformed it. |
| Recording time | When the record was committed to a local or shared record system. |
| Publication time | When the record became available to a stated audience. |
| Validity interval | The period during which a claim is asserted to apply. |

Rules:

1. A timestamp MUST identify its meaning and source where known.
2. A source-asserted time MUST NOT be presented as independently verified time.
3. If time is unknown, approximate, disputed, or inferred, that status MUST be explicit.
4. Clock synchronization or timestamp service use does not create an infallible global ordering.
5. Causal ordering and record references SHOULD be preserved where available; timestamps alone MUST NOT be used to resolve every conflict.
6. Later discovery of earlier evidence may change an interpretation without changing the actual historical event time.
7. Expiry or staleness is purpose-specific. Old evidence may remain historically valuable even when it is no longer sufficient for a current operational decision.

**Open design decision:** the mechanism for trusted timestamping, ordering proofs, and cross-node causal history remains deferred.

## 16. Chain of custody and evidence processing

Where custody matters, each acquisition or transfer SHOULD record:
- prior evidence reference or source;
- receiving actor/process;
- transfer or capture method;
- time context;
- integrity check performed and result;
- transformations, normalization, extraction, redaction, or format conversion;
- tool and version used;
- custody gaps, failures, or uncertainty.

Original evidence SHOULD be retained separately from derived or processed representations when lawful and technically feasible.

A processed representation MUST reference its source and transformation history. It MUST NOT be presented as the untouched original.

If original evidence cannot be retained, the record MUST explain why, what was retained instead, and which verification capabilities were lost.

Chain of custody is evidence about handling history, not a guarantee that the original source was truthful.

## 17. Ownership and domain authority

The proposed ownership allocation is:

| Record / operation | Logical owner | Authority boundary |
|---|---|---|
| Generic Claim Record | D-09 Evidence, Knowledge & Evaluation | Registers attributed claims and their epistemic category; does not certify truth. |
| Evidence Record and evidence lineage | D-09 | Preserves evidence, source references, context, processing history, and limitations. |
| Source attribution assessment | D-09 for evidence context; D-03 for publisher identity/release context | Each finding is scoped to its domain; neither silently rewrites the other's record. |
| Publisher identity and key evidence | D-03 Identity, Provenance & Release Verification | Owns canonical publisher/release identity relationships and related verification findings. |
| Artifact integrity finding | D-03, consuming artifact bytes/observations from D-02/D-04 | Finding is bound to exact bytes, reference, method, and scope. |
| Generic research/evaluation finding | D-09 | Owns evaluation context, result record, limitations, and reassessment history. |
| Preservation/copy/retrieval observation | D-04 Storage, Replication & Retrieval | Owns operational observation; does not claim permanent availability. |
| Archive admission decision | D-01 Core Archive & Preservation | Owns admission decision and rationale; consumes evidence but does not rewrite source evidence. |
| Disclosure classification and authorization | D-08 Security, Privacy & Authorization | Owns handling policy/authorization decisions; does not alter the epistemic content of evidence. |
| Index projection of evidence | D-06 Discovery & Indexing | Owns its projection only; it is not canonical evidence or a verification authority. |

D-09 may organize and expose evidence about records owned elsewhere. It MUST NOT take over the canonical identity, admission, preservation, or authorization decisions of those domains.

An owner may reject malformed or unauthorized submissions under published rules. It MUST NOT suppress a materially relevant disagreement merely because the disagreement is inconvenient or challenges a prior finding. Any moderation or disclosure restriction must be separately attributable and reviewable under applicable policy.

## 18. Canonical operations and interface responsibilities

| Operation | Owner | Purpose | Required semantic result |
|---|---|---|---|
| RegisterClaim | D-09 | Register an attributed proposition. | Claim reference and source/epistemic category, or explicit validation/authorization outcome. |
| RegisterSource | D-09; D-03 for publisher identity | Register a source reference and known attribution context. | Source record with verified/claimed/unknown identity distinctions. |
| CaptureEvidence | D-09, with acquisition by responsible domain | Register evidence and its acquisition context. | Evidence reference, source, scope, and custody context. |
| LinkEvidence | D-09 | Link evidence to claims or records using typed relationships. | Attributed relationship; supports/contradicts is not inferred from mere attachment. |
| RecordProcessing | D-09 | Record extraction, redaction, conversion, or analysis of evidence. | New derived evidence reference and transformation lineage. |
| AssessClaim | Relevant domain assessor; D-09 for generic evidence assessment | Evaluate a claim within a defined scope. | Finding with evidence, method, assessor, limitations, and time context. |
| VerifyPublisherRelease | D-03 | Assess publisher/release authenticity evidence. | Scoped finding; source assertion remains unchanged. |
| VerifyArtifactIntegrity | D-03 | Assess exact artifact bytes against a reference. | Match/mismatch/partial/unknown/unverifiable result with method and scope. |
| RecordDispute | D-09, or owning domain for its decision records | Record a challenge and its grounds. | Dispute linked to the challenged record; no automatic invalidation. |
| RecordCorrection | Owning domain of corrected record; D-09 for generic evidence/claim records | Append correction or clarification. | New linked record; prior record remains historically accessible subject to disclosure. |
| ReassessFinding | Original or otherwise authorized assessor within relevant domain | Reassess using new evidence/method. | New finding linked to earlier finding, with reason for changed result. |
| EvaluateDisclosure | D-08 | Decide whether evidence or metadata may be disclosed for a purpose/audience. | Allowed, denied, redacted, or restricted outcome with policy basis and scope. |
| RetrieveEvidenceLineage | D-09, with source-domain references | Retrieve evidence, claim, source, and processing relationships. | Lineage view with gaps, restrictions, and unavailable references explicit. |

A generic evidence submission MUST NOT automatically trigger public disclosure, publisher verification, archive admission, or a positive finding.

## 19. Finding lifecycle and transitions

Findings are append-preserving records. Their operational relevance may change over time, but history remains available.

| Transition/action | Trigger | Authority | Preconditions | Side effects and evidence |
|---|---|---|---|---|
| Claim registered | Source submits a proposition | D-09 or relevant owning domain | Claim scope and source known or explicitly unknown | Append claim; no truth determination implied. |
| Evidence captured | Evidence acquired or submitted | Responsible acquisition domain; D-09 records evidence | Source and acquisition context captured as far as possible | Append evidence and custody context. |
| Evidence assessed | Review or verification requested | Competent assessor under relevant domain rules | Claim/question, scope, method, and inputs defined | Append verification activity and finding. |
| Dispute opened | Material challenge submitted | D-09 or relevant record owner | Target record and challenge context identified | Append dispute; prior status not silently erased. |
| Correction issued | Error, omission, or new context established | Owner of corrected record | Affected record and reason identified | Append correction and relationship to prior record. |
| Finding superseded | New assessment replaces an earlier operational conclusion | Authorized assessor/domain | New finding references prior finding and explains changed basis | Mark relationship as superseding; retain both findings. |
| Source withdraws claim | Source requests withdrawal or retracts statement | Source may issue withdrawal; record owner records it | Source attribution and target claim identified | Append withdrawal assertion; do not erase captured historical claim. |
| Evidence becomes stale for purpose | Relevant time/conditions change | Consuming policy/assessor | Purpose and freshness criteria specified | Derived stale status; original evidence remains intact. |
| Disclosure restricted or changed | Policy, consent, legal constraint, or security review | D-08 under applicable governance | Scope, basis, affected audience, review/expiry conditions identified where possible | Update disclosure decision, not underlying truth claim. |

No transition from “disputed” to “false” or “verified” may occur merely because a timer expires or a participant count changes. The relevant evidence and assessment basis must be recorded.

## 20. Conflict and disagreement handling

The system MUST support concurrent, materially different claims and findings.

Examples:

1. **Publisher vs. independent verifier:** retain the publisher assertion and verifier finding separately. A verification finding may challenge the assertion but does not rewrite it.
2. **Conflicting publisher sources:** preserve both source claims, their acquisition context, and the unresolved conflict.
3. **Compromised key discovered later:** retain earlier signatures and verification history; append the compromise disclosure and reassess affected claims with the relevant time uncertainty.
4. **Different methods, different findings:** preserve each method, scope, inputs, and limitations. Do not average incompatible findings into a universal answer.
5. **Copied reports:** record shared origin where known; do not count copies as independent corroboration.
6. **Disputed source identity:** retain the source's claimed identity separately from the assessed identity and the basis for that assessment.
7. **Conflicting timestamps:** preserve each time assertion and source. Do not choose the earliest/latest timestamp without a defined evidentiary rule.
8. **Correction disputed:** preserve the original record, correction, and challenge to the correction; expose the unresolved state.
9. **Evidence unavailable:** retain the reference and historical acquisition/availability facts; mark current retrieval as unavailable rather than treating the evidence as nonexistent.
10. **Confidential evidence:** disclose only what policy permits; do not manufacture a public verification claim that overstates what independent readers can inspect.

A summary view MAY identify a currently preferred finding for a specified purpose, but MUST state who selected it, under which policy/method, when, and which material disagreements remain.

## 21. Privacy, confidentiality, and disclosure

1. Evidence retention and evidence disclosure are separate decisions.
2. Public artifact identity or public claim existence does not make all supporting evidence public.
3. Personal data, confidential sources, credentials, private URLs, and legally restricted materials MUST be protected by scoped disclosure controls.
4. A restricted evidence record SHOULD expose a non-sensitive reference, restriction status, and reason category where policy permits, without exposing protected content.
5. Redaction MUST be recorded as a transformation that produces a derived representation; the redacted copy MUST NOT be mistaken for the original.
6. Disclosure decisions MUST identify the audience, purpose, scope, policy basis, and review/expiry conditions where applicable.
7. A disclosure restriction MUST NOT silently rewrite the underlying historical assertion or imply that the evidence never existed.
8. The system must not promise recall of evidence already copied to independent participants. Retention, access, and distribution controls must be described honestly.
9. Access to evidence must be authorized independently of the ability to discover that a claim or record exists.
10. Exported evidence packages MUST preserve disclosure labels and limitations so that export does not silently widen access.

## 22. Partial, unavailable, and failure semantics

Required examples include:

- A source page disappears after capture: the retained capture and acquisition context remain; current source availability is marked unavailable.
- A signature is valid for a key but the key's real-world owner is unknown: key-level verification may succeed while publisher identity remains unknown.
- A source cannot be authenticated: the claim may still be recorded with unverified attribution.
- A tool crashes after processing some evidence: completed outputs and unprocessed items are reported separately; no complete assessment is implied.
- A verifier lacks the original bytes: the result is inconclusive or not assessed, not a successful integrity verification.
- A chain-of-custody link is missing: the gap is explicit; downstream readers can decide whether the evidence remains useful.
- Two reports derive from one upstream source: both may be retained, but their shared dependency is recorded where known.
- A correction references unavailable evidence: correction status remains pending or insufficiently supported as appropriate.
- A restricted source cannot be shown to a public reader: the public view must not imply that the reader independently inspected it.
- A request to disclose evidence is denied: denial does not delete the evidence or alter the underlying claim.
- A timeout occurs during evidence registration: clients resolve the operation outcome by operation reference before retrying.
- A processing tool is later found defective: affected findings are marked for reassessment; prior findings remain part of the historical record.

## 23. Required conformance cases

An implementation conforming to this contract must demonstrate at least:

| Case | Expected behavior |
|---|---|
| Publisher asserts a release | Record as source assertion; do not label independently verified by default. |
| Valid signature from unknown key owner | Key-level result separated from real-world publisher identity. |
| Matching digest | Integrity finding only; no automatic authenticity or rights conclusion. |
| Multiple sites repeat one announcement | Shared origin retained; not counted as independent corroboration. |
| Independent sources disagree | Both claims retained with source attribution and conflict visible. |
| Evidence is copied or transformed | Original/source lineage and processing steps retained. |
| Source disappears | Historical evidence remains; current source availability is separate. |
| Evidence is stale for a current decision | Mark stale for that purpose without deleting historical value. |
| Verifier changes method | New verification activity/finding; old result retained. |
| Finding is challenged | Dispute record created; challenge does not automatically invalidate finding. |
| Claim is corrected or withdrawn | Append correction/withdrawal; original assertion remains historically represented. |
| Evidence is confidential | Disclosure restricted independently of evidence retention and claim existence. |
| Redacted evidence is exported | Redaction recorded as a derived representation, not the original. |
| Timestamp source is untrusted | Time remains source-asserted or uncertain, not promoted to verified time. |
| Custody gap exists | Gap is explicit; no false complete chain claim. |
| Tool later found defective | Affected findings can be identified and reassessed without erasing history. |
| Index republishes a finding | Index references the canonical finding and its freshness; it does not become its owner. |
| Compromised source/key reported | Historical signatures/claims retained and affected scope reassessed. |

## 24. Traceability

This contract primarily supports:

- **EVD-001:** distinguish observations, source assertions, inferences, evaluations, opinions, and disputes.
- **EVD-002:** preserve source, context, time, processing history, and limitations.
- **EVD-003:** append corrections and reassessments without silent replacement.
- **EVD-004:** link evaluation results to exact model/version, method, data, environment, configuration, and conditions.
- **EVD-005:** preserve conflicting, negative, inconclusive, and minority findings without implying endorsement.
- **EVD-006:** distinguish confirmed, declared, inferred, possible, unknown, and disputed training-data provenance and contributor-rights relationships.
- **EVD-007:** preserve model behavior and service evolution history.
- **IDV-002 / IDV-003 / IDV-004 / IDV-006:** separate integrity from authenticity and rights; retain source, scope, time, status, conflicts, and key-transition evidence.
- **SEC-004 / SEC-005 / SEC-006 / SEC-007:** privacy-preserving participation, restricted evidence, honest failure reporting, and historical cryptographic evidence.
- **ARCH-005 / ARCH-006:** retain historical records, corrections, evidence, rationale, and uncertainty.
- **GOV-004 / GOV-006:** reviewable material decisions and versioned historical policy context.
- **EXE-002 / EXE-003 / EXE-005:** preserve execution context, reproducibility distinctions, and provider-claim limitations.

No new requirement identifiers are introduced here. Any new requirement proposal must be reconciled against the existing matrix and the threat-model additions before IDs are assigned.

## 25. Cross-domain interaction flow

A representative publisher-release verification flow is:

1. D-02 captures the submitted release page, manifest, artifact occurrences, and acquisition context.
2. D-03 resolves publisher, model, version, and artifact identities without treating supplied names as proof.
3. D-09 registers source claims and evidence records, preserving their origin and processing history.
4. D-03 performs the scoped publisher/release and artifact-integrity assessments within its responsibility.
5. D-09 links the evidence, verification activities, findings, and any independent corroboration or dispute.
6. D-08 evaluates which evidence and metadata may be disclosed to each audience.
7. D-06 may publish an index projection that references the canonical claims/findings and their freshness.
8. D-01 may consume the relevant evidence and findings in an admission decision, without rewriting them.
9. Later corrections, key-compromise disclosures, or new evidence append new records and trigger scoped reassessment where warranted.

The generic evidence layer MUST NOT become a hidden global trust oracle. Each finding remains attributable to its assessor and domain.

## 26. Open design and technical decisions

The following remain open:

- canonical evidence and claim identifier formats;
- evidence graph representation and query semantics;
- signature, attestation, and key-transparency formats;
- timestamping and causal-ordering mechanisms;
- source reputation and trust assessment methodology;
- quantitative confidence models, if any;
- evidence retention periods and jurisdiction-specific policy;
- privacy-preserving proofs and selective disclosure mechanisms;
- evidence packaging and portable export format;
- independent-verifier accreditation, if any, and how conflicts of interest are represented;
- exact policy for disputed publisher identity and compromised keys;
- rules for when an evidence item may be replicated publicly versus retained in restricted form.

These decisions require dedicated trade-off analysis. No particular trust framework, identity provider, timestamp authority, consensus mechanism, or cryptographic technology is selected.

## 27. Status and limitations

This contract defines an initial technology-neutral semantic baseline for claims, evidence, provenance, verification, disputes, corrections, and disclosure. It is not a legal evidentiary standard, a guarantee that a claim is true, or proof that any verifier or evidence-processing implementation is trustworthy.

The next contract is **Archive Admission**, which will define how the Core Model Collection and Historical Registry consume these records while keeping curation authority separate from source claims, verification findings, preservation observations, and rights decisions.


# Contract 3 — Archive Admission

## 28. Purpose and scope

This contract defines how Tessera decides whether a candidate belongs in either of its two complementary archival collections:

- **Core Model Collection:** the collection of model artifacts Tessera has accepted for preservation, with an explicitly recorded preservation scope.
- **Historical Registry:** the collection of historically significant model/version records for which the relevant files are not preserved by Tessera, cannot be acquired, or cannot be redistributed by Tessera under the applicable conditions.

The contract specifies candidate submission, eligibility assessment, review, decision authority, decision outcomes, rationale, reassessment, public-download consequences, and the relationship between admission and other independent status dimensions.

Archive admission is a curation decision. It is not a cryptographic verification result, a storage receipt, a rights grant, a safety certification, a quality ranking, or proof of current availability.

This is a technology-neutral semantic contract. It does not select a governance implementation, review platform, voting mechanism, database, protocol, or storage provider.

## 29. Accepted strategic constraints

The contract preserves the following accepted directions:

1. Core Model Collection and Historical Registry are distinct but complementary archival outcomes.
2. The Core Model Collection contains artifacts Tessera actually preserves; a registry record must not imply possession of files that are not retained.
3. The archive should represent historically significant and ecosystem-representative models, not only recent, popular, commercially prominent, or trending models.
4. Active & Trending discovery and Historical & Representative curation are complementary, not competing definitions of archival value.
5. Candidate discovery may be broad and multi-source, but admission requires a documented assessment.
6. In the initial operating phase, the designated Tessera archive-curation authority leads and owns the final admission decision. Community participants may submit candidates, evidence, corrections, and recommendations, but do not automatically acquire final admission authority.
7. Admission criteria should be published and consistently applied, while human judgment and portfolio-level stewardship remain necessary.
8. Admission to the Core Model Collection automatically carries the policy consequence of public download availability, subject to separately represented rights, legal, privacy, and security constraints. It does not require a second discretionary administrative approval merely to enable download.
9. This automatic consequence applies to Core admission only; it does not apply to every upload, intake submission, or arbitrary platform artifact.
10. Historical Registry inclusion does not imply that model files are retained or redistributable.
11. Publisher disappearance, end of support, inactivity, successor release, or model age may inform risk or historical significance, but does not automatically trigger admission or transfer rights.
12. No automatic deletion or removal occurs merely because a model is old, inactive, superseded, unpopular, or no longer supported.
13. Admission decisions and their evidence, rationale, uncertainty, conflicts, and later reassessments remain historically traceable.
14. Archive admission is separate from preservation continuity, current retrievability, artifact integrity, publisher authenticity, rights, execution, and discovery ranking.
15. The Core Archive must not depend on revenue or success from the optional execution ecosystem.

## 30. Admission concepts and record types

### 30.1 Archive Candidate

An **Archive Candidate** is a model, version, release, or historically relevant model record submitted or identified for possible inclusion in one of the archival collections.

A candidate is not an admitted archive record. Candidate existence does not imply eligibility, completeness, authenticity, rights, or preservation.

A Candidate SHOULD reference:
- model and version identities, where resolved;
- relevant release and artifact references;
- source and discovery context;
- submitter or discovering process, if known;
- candidate collection(s) under consideration;
- known historical or ecosystem significance;
- known preservation-loss risk or urgency evidence;
- available manifests and completeness assessments;
- evidence, provenance, rights, privacy, and security references;
- unresolved identity, source, or scope questions.

### 30.2 Eligibility Assessment

An **Eligibility Assessment** records whether a candidate satisfies the published baseline conditions for consideration in a specific collection.

Eligibility is a gate to review, not a decision to admit. A candidate may be:
- eligible for Core Model Collection consideration;
- eligible for Historical Registry consideration;
- eligible for both, with separate scopes;
- ineligible under the current published criteria;
- pending further evidence;
- not assessable due to insufficient information.

The assessment MUST identify the criteria and policy version applied. It MUST NOT convert an unknown or missing fact into a positive assumption.

### 30.3 Portfolio Assessment

A **Portfolio Assessment** evaluates the candidate's contribution to the archive as a whole, including historical coverage, ecosystem representation, diversity, significance, redundancy, and opportunity cost.

It is distinct from individual technical eligibility and from popularity metrics.

A Portfolio Assessment MAY consider:
- historical significance and role in model evolution;
- representative coverage of architectures, methods, communities, and use cases;
- geographic, linguistic, and cultural representation;
- underrepresented research or developer communities;
- contribution to understanding failures, negative results, or abandoned approaches;
- current ecosystem relevance and likely future research value;
- availability of equivalent historical records;
- expected preservation cost and sustainability;
- risk of permanent loss and feasibility of preservation;
- whether a candidate fills a meaningful gap or creates unjustified duplication.

No single score is required. If a scoring or ranking method is used, its dimensions, weights, limitations, and policy version MUST be recorded. A portfolio score MUST NOT silently replace the curator's documented reasoning.

### 30.4 Admission Review

An **Admission Review** is a scoped review of a candidate, its evidence, assessments, conflicts, and collection fit.

It SHOULD record:
- candidate and target collection;
- reviewer or review process;
- applicable criteria/policy versions;
- evidence and assessments considered;
- conflicts, missing information, and dissent;
- review outcome and rationale;
- any conditions, limitations, or follow-up requirements;
- time context.

### 30.5 Admission Decision

An **Admission Decision** is the authoritative, attributable decision to admit, decline, defer, or otherwise dispose of a candidate for a stated collection and scope.

The decision MUST identify:
- decision identity;
- exact candidate and target collection;
- decision-maker or authorized process;
- authority/policy basis;
- criteria and policy versions;
- evidence and assessment references;
- decision outcome;
- rationale and material uncertainty;
- conditions and scope;
- decision time context;
- public disclosure classification;
- correction, appeal/review, or supersession relationships where applicable.

### 30.6 Archive Record

An **Archive Record** is the persistent record of the candidate's relationship to one collection and its decision/history.

A single model may have:
- a Core Model Collection record for artifacts actually accepted for preservation; and
- a Historical Registry record for historical metadata or evidence beyond the preserved artifact scope.

These records MUST NOT be collapsed into one ambiguous status.

The record SHOULD identify:
- archive record identity;
- collection type;
- referenced model/version/artifact identities;
- exact included and excluded scope;
- admission decision reference;
- preservation-intent and preservation-observation references, where relevant;
- registry-only limitations, if applicable;
- rights and disclosure references;
- status history and reassessments.

### 30.7 Admission Policy Version

An **Admission Policy Version** records the published criteria and procedural rules applied to a decision.

Historical decisions MUST retain the policy version that governed them. A later policy revision does not silently change the basis or validity history of prior decisions.

## 31. Two collections, distinct promises

### 31.1 Core Model Collection

Admission to the Core Model Collection means:

1. Tessera has accepted a defined preservation scope for the identified model/version/artifacts.
2. The accepted artifacts are intended to be preserved under the archive's stated preservation policy.
3. The archive record identifies what is included and what is not included.
4. The collection's public-download policy is triggered by admission, subject to separately identified rights, legal, privacy, and security constraints.
5. The admission decision does not prove that all copies are currently retrievable or that preservation will succeed indefinitely.
6. The admission decision does not certify model safety, scientific quality, publisher authenticity, or execution behavior.
7. The admission decision does not automatically admit every derivative, later version, associated dataset, or future release.

The Core Model Collection is not a generic upload destination. An uploaded artifact remains an intake submission until a separate admission decision is made.

### 31.2 Historical Registry

Historical Registry inclusion means:

1. Tessera considers the model/version historically significant enough to retain a structured historical record.
2. The registry may retain metadata, provenance, publication history, release references, available fingerprints, contextual evidence, and known relationships.
3. The registry record MUST clearly state whether files are not retained, unavailable, not acquired, restricted, or otherwise outside Tessera's preservation scope.
4. Registry inclusion does not imply that Tessera possesses, verifies, preserves, hosts, or can redistribute model files.
5. A reference URL or external copy does not become a Tessera-preserved copy merely because it is listed.
6. If a file later becomes eligible and is actually admitted to Core, the historical record remains and is linked to the new Core admission record.

Historical Registry inclusion is not a lesser or failed version of Core admission. It serves a different preservation purpose: preserving the historical record when preserving or redistributing the files is not possible or appropriate.

### 31.3 Dual representation

A model may be represented in both collections where the scopes differ. For example, Tessera may preserve one release in Core while retaining a Historical Registry record about an earlier release whose files are unavailable.

The relationship MUST be explicit. A Core record must not retroactively imply that all historical releases are preserved.

## 32. Eligibility and review dimensions

The following are proposed assessment dimensions. They are not a rigid universal scorecard, and not every dimension applies equally to both collections.

### 32.1 Identity and scope

- Is the model/version/release identity sufficiently resolved?
- Are aliases, forks, derivatives, and publisher relationships represented without unjustified merging?
- Is the intended preservation or registry scope explicit?
- Are artifacts and components distinguishable from external dependencies?

Unresolved identity does not always require rejection. It may justify a pending decision or a carefully scoped Historical Registry entry that explicitly records uncertainty.

### 32.2 Historical and ecosystem significance

- Does the candidate represent an important stage, technique, architecture, event, or contribution?
- Does it help document the evolution of the ecosystem?
- Does it preserve a historically important failure, abandoned direction, negative result, or technical limitation?
- Does it contribute to geographic, linguistic, cultural, or community representation?
- Does it fill a gap in the archive's current coverage?

Popularity, download counts, social attention, or commercial prominence may be contextual evidence, but MUST NOT be the sole or dominant proxy for historical significance.

### 32.3 Preservation value and loss risk

- Are original files or primary records at risk of disappearing?
- Is the source still available and independently corroborated?
- Are there independent copies or archival records?
- Is the candidate technically preservable within a defined scope?
- Would preserving it materially reduce a documented historical or ecosystem gap?

Publisher inactivity or disappearance may increase concern about loss, but does not automatically establish urgency, eligibility, or rights.

Urgency SHOULD be based on credible evidence of a time-sensitive loss risk, not inactivity alone.

### 32.4 Artifact completeness and technical feasibility

For Core admission, assess:
- artifact identity and fingerprint evidence available;
- manifest and component completeness;
- missing, external, unavailable, restricted, or unknown dependencies;
- whether the scope can be preserved and independently checked;
- security inspection status and parser limitations;
- whether required transformations are necessary and, if so, whether originals can also be retained.

A technically incomplete package may still be historically significant. It may be declined for Core admission in its current scope, admitted with an explicit partial scope if policy allows, or represented in the Historical Registry. The decision and its rationale must make the distinction clear.

### 32.5 Rights, legal, privacy, and disclosure review

The review must consider available rights and restriction evidence without pretending to make unknown rights known.

It MUST distinguish at least:
- permission to retain a copy;
- permission to make a copy available for public download;
- permission to redistribute or mirror;
- permission to transform or create derivatives;
- permission to execute or provide hosted inference;
- restrictions on metadata or supporting evidence disclosure;
- privacy and personal-data constraints;
- jurisdictional or legal restrictions.

These are separate dimensions. A license claim is evidence, not an automatic legal conclusion. Public availability at the source is not redistribution permission.

A candidate with unresolved redistribution rights MUST NOT be treated as freely redistributable. If it cannot meet the Core public-download consequence, the archive may consider a Historical Registry record or a separately scoped restricted record under policy; it must not mislabel that outcome as ordinary Core admission.

### 32.6 Security and integrity review

Review may consider:
- malicious or malformed package risks;
- integrity reference and verification findings;
- publisher/release authenticity evidence;
- supply-chain concerns;
- known malicious content or deceptive packaging;
- sensitive embedded data or secrets;
- limits of static inspection.

Admission is not a safety certification. A risk may be disclosed and managed under published policy; the decision must not imply that all future use is safe.

### 32.7 Portfolio and sustainability

The decision may consider:
- current collection coverage and redundancy;
- expected storage, bandwidth, and verification cost;
- long-term funding and operational feasibility;
- independent replication opportunities;
- whether preservation can be scoped sustainably without undermining the Core Archive.

Cost is a legitimate constraint but MUST NOT become a hidden popularity filter or grant funders control over admission. Funding or sponsorship may provide evidence or resources, but MUST NOT purchase a guaranteed admission decision or privileged deletion authority.

## 33. Admission authority and separation of powers

### 33.1 Initial decision authority

For the initial operating phase:

- D-01 owns the canonical archive admission decision and archive record.
- The designated Tessera archive-curation authority makes the final decision under published criteria and documented process.
- D-02 supplies intake, package, and completeness records.
- D-03 supplies identity, publisher, release, and integrity-related verification records within its domain.
- D-04 supplies storage, copy, and retrieval observations; these do not decide admission.
- D-09 supplies historical, research, contextual, and evidence records.
- D-08 supplies scoped authorization and disclosure determinations.
- D-11 owns institutional/governance policy records and may establish or revise the governance framework, but must not silently rewrite an individual archive decision or gain an unrestricted content-erasure power.
- D-06 may expose an admission projection but is never the admission authority.

Community members, independent researchers, publishers, and operators MAY submit candidates, evidence, corrections, and review requests. Such participation does not automatically grant decision authority.

### 33.2 Authority is scoped

A decision-maker's authority must be scoped by:
- collection;
- candidate and version/artifact scope;
- applicable policy version;
- decision type;
- time/authorization validity;
- conflict-of-interest constraints.

Authentication alone does not authorize admission. A storage operator, index maintainer, funder, publisher, or Hub administrator cannot admit or remove an archive record merely through control of infrastructure or presentation.

### 33.3 Conflicts of interest

Where a material conflict of interest is disclosed or established under applicable governance policy:
- the conflict and its scope SHOULD be recorded;
- the affected decision-maker SHOULD recuse from that decision;
- any replacement authority must be designated through the established process;
- the decision record should disclose the recusal and replacement process to the extent permitted.

This contract does not define the full investigation or governance procedure; it consumes the applicable governance records.

### 33.4 No hidden emergency override

No interface or operational role may silently bypass the admission authority and history requirements through an undocumented emergency flag or unrestricted administrator override.

A security or legal restriction may affect disclosure or distribution under a separately defined authority. It does not silently rewrite the historical fact that an admission decision was made.

## 34. Admission decision outcomes

A decision MUST use an explicit outcome and scope. Suggested outcomes include:

| Outcome | Meaning |
|---|---|
| Admitted to Core | The identified scope is accepted into the Core Model Collection, triggering the public-download policy subject to separately recorded constraints. |
| Included in Historical Registry | The historical record is accepted; no implication of retained or redistributable files. |
| Admitted to both (scoped) | Separate Core and Historical Registry records/scopes are created with explicit relationships. |
| Deferred / Pending | A decision is not yet made because specified evidence, rights clarification, review, or operational conditions remain unresolved. |
| Declined | The candidate is not admitted to the specified collection under the stated policy and rationale. |
| Partially admitted | Only explicitly identified artifacts, components, or version scope are admitted; exclusions are recorded. |
| Withdrawn by submitter | The submitter withdraws their request; this does not erase evidence or prevent independent historical consideration where policy permits. |
| Superseded decision | A later decision changes the current disposition for a stated scope; the earlier decision remains in history. |

A decision outcome MUST NOT use ambiguous labels such as “approved” without naming the collection and consequence.

Declined or deferred candidates may be reconsidered when material new evidence, rights information, artifact availability, or policy changes arise.

## 35. Canonical operations and interface responsibilities

| Operation | Owner | Purpose | Required semantic result |
|---|---|---|---|
| SubmitArchiveCandidate | D-01, accepting submissions from authorized clients/sources | Create a candidate for a stated collection/scope. | Candidate reference and intake/review state; no admission implied. |
| RegisterCandidateEvidence | D-09 or relevant evidence-owning domain | Attach source-attributed evidence and context. | Evidence references; no automatic eligibility or decision. |
| AssessEligibility | D-01 using D-02/D-03/D-08/D-09 inputs | Evaluate published baseline criteria. | Eligible, ineligible, pending, or not assessable with criteria/version. |
| AssessPortfolioFit | D-01 | Evaluate contribution and opportunity cost relative to the archive portfolio. | Scoped assessment with rationale and uncertainty. |
| RequestAdmissionReview | D-01 | Initiate formal review for a candidate. | Review record and responsible authority. |
| RecordAdmissionDecision | D-01 | Commit an authorized disposition. | Immutable-in-history decision reference, outcome, scope, policy, rationale, evidence. |
| CreateArchiveRecord | D-01 | Create Core and/or Historical Registry record from a decision. | Explicit collection record and included/excluded scope. |
| RequestReassessment | D-01 | Request review based on new evidence, correction, changed conditions, or policy. | Reassessment case linked to prior decision. |
| RecordAdmissionReassessment | D-01 | Append a new decision or reaffirmation. | New decision linked to prior history; no silent overwrite. |
| GetArchiveRecord | D-01 | Retrieve canonical archive record and decision history. | Authoritative record with separate status dimensions and freshness. |
| PublishAdmissionProjection | D-06 | Expose a searchable view of canonical admission records. | Derived projection referencing decision and archive record versions. |

A client MAY submit a candidate without being able to decide it. A successful submission response MUST NOT be displayed as admission.

## 36. Admission lifecycle and transitions

The lifecycle below is proposed semantic behavior. A concrete implementation may use different internal workflow states if it preserves the same distinctions.

| Transition/action | Trigger | Authority | Preconditions | Side effects and evidence |
|---|---|---|---|---|
| Candidate identified | Monitoring, community submission, publisher submission, or curator discovery | D-01 records candidate; source remains attributed | Sufficient reference to identify what is proposed, or explicitly unresolved state | Append candidate and discovery/source context. |
| Eligibility assessed | Initial screening | D-01 under published criteria | Target collection and policy version identified | Append assessment and missing-evidence list. |
| Review opened | Candidate passes screening or requires judgment | D-01 | Review scope, reviewer authority, and conflicts considered | Append review record and evidence set references. |
| Additional evidence requested | Material uncertainty or missing records | D-01/reviewer within authority | Specific question and evidence need stated | Append request; candidate remains pending. |
| Portfolio assessment completed | Candidate's collection contribution evaluated | D-01 | Relevant portfolio snapshot/context and criteria identified | Append assessment; no decision implied. |
| Decision recorded | Review reaches disposition | Authorized archive-curation authority | Authority, scope, policy, rationale, evidence, rights/disclosure conditions recorded | Append Admission Decision. |
| Core archive record created | Core admission decision | D-01 | Exact artifact/version scope and public-download consequence evaluated | Create Core record; trigger download-policy state subject to separately recorded constraints. |
| Historical registry record created | Historical Registry decision | D-01 | Historical scope and file-retention limitations explicit | Create Registry record with no false file availability implication. |
| Decision deferred | Evidence/rights/review incomplete | Authorized archive-curation authority | Reason and required next conditions identified | Append pending disposition; no admission implied. |
| Decision declined | Criteria not met or risk/feasibility/portfolio rationale | Authorized archive-curation authority | Reason, scope, policy version, and material uncertainty recorded | Append decline; reconsideration remains possible. |
| Reassessment opened | New evidence, correction, key compromise, rights change, artifact recovery, or policy revision | D-01 or authorized requestor | Prior decision and reassessment trigger identified | Append reassessment case. |
| Decision reaffirmed or changed | Reassessment completed | Authorized archive-curation authority | New evidence and effects on prior scope considered | Append new decision; prior decision remains. |
| Registry record linked to Core | Files later acquired and admitted | D-01 | New Core decision exists; exact scope linked | Retain registry history and link new Core record. |

A state transition MUST be recorded only after its preconditions and authority are checked. A failed review or unavailable dependency must not create an admission decision by implication.

## 37. Public download consequence and rights separation

### 37.1 Core admission triggers public-download policy

The accepted strategic rule is that Core admission automatically triggers public download availability under the archive's published policy, without a second discretionary administrative approval.

The contract interprets this as follows:

1. The admission decision includes an explicit Core scope and records the public-download consequence.
2. The system MUST NOT create a hidden second curator approval gate after Core admission merely to decide whether the admitted artifacts may be downloaded.
3. The policy consequence applies only to the admitted Core scope, not to every artifact associated with the model or to every upload.
4. The consequence is subject to separately represented rights, legal, privacy, and security restrictions established under the applicable policy.
5. If a required restriction makes public download impermissible or unresolved, the candidate cannot be represented as ordinarily public-download-enabled Core admission. The decision must be deferred, declined, or explicitly scoped under a published restricted-case policy.
6. A public-download state is not proof that every independent mirror or provider currently serves the artifact.
7. The Hub is one access interface, not the exclusive authority or sole distribution path.

### 37.2 Rights dimensions remain independent

The archive decision MUST NOT infer any of the following from admission alone:
- legal ownership;
- license validity;
- permission to modify;
- permission to redistribute outside the stated archive policy;
- permission to use for commercial purposes;
- permission to execute or host inference;
- permission to publish supporting private evidence.

Rights assertions are separately owned/evidenced and may be unknown, conflicting, scoped, or jurisdiction-dependent.

### 37.3 Later rights or legal changes

If new evidence indicates that public download may be restricted:
- D-08 evaluates and records the applicable access/disclosure restriction under its authority;
- D-01 records the impact on the archive record and any reassessment;
- the historical admission decision remains visible as a historical decision;
- the current access state is represented separately from the historical decision;
- independent copies cannot be promised to be recalled or deleted.

The contract does not define a universal legal takedown mechanism or guarantee that every independent node can enforce the same restriction. That limitation must be disclosed honestly.

## 38. Separation from preservation, integrity, provenance, discovery, and execution

Admission is one axis among several independent axes.

| Dimension | Owning domain | What it answers | What admission does not prove |
|---|---|---|---|
| Archive admission | D-01 | Was this scope accepted into Core or Historical Registry? | File integrity, current availability, legality, safety, or execution success. |
| Artifact identity | D-03 | Which model/version/artifact is referenced? | Authenticity or preservation. |
| Publisher/release authenticity | D-03 | What evidence supports the claimed origin? | Truth of every publisher statement or safety. |
| Artifact integrity | D-03, using D-02/D-04 evidence | Do these exact bytes match a stated reference under a method? | Publisher identity, rights, or completeness. |
| Package completeness | D-02 | Which components are present/missing relative to a scope/criteria? | Runtime compatibility or all possible dependencies. |
| Rights and disclosure | D-08, with evidence from D-09 | What may be retained, accessed, downloaded, redistributed, transformed, or executed? | Archive admission or integrity. |
| Preservation copies | D-04 | What copies have been declared, observed, checked, or retrieved? | Permanent survival. |
| Discovery projection | D-06 | How can users find and compare records? | Canonical admission or preservation authority. |
| Execution | D-10 | What happened when exact artifacts were run under a stated environment? | Archive admission, reproducibility, or general safety. |

A Core record may therefore be admitted while current retrieval is degraded, provided the admission decision's scope and preservation intent remain accurately represented. Conversely, a fully retrievable public artifact may remain outside Core because it has not been admitted.

## 39. Conflict, reassessment, and correction

### 39.1 Conflicting evidence

Conflicting evidence MUST be retained with source attribution and scope. The admission authority may decide under published criteria despite unresolved uncertainty, but MUST document:
- which conflict remains unresolved;
- why it does or does not prevent the decision;
- what assumptions or limitations affect the outcome;
- whether reassessment is warranted if new evidence appears.

### 39.2 Policy changes

A new admission policy version applies according to its stated effective scope. It does not silently rewrite old decisions. Reassessment may be initiated where policy explicitly requires or where a material change justifies it.

### 39.3 Decision correction

An erroneous decision is corrected through a new linked decision/correction record. The prior decision remains historically represented, including its policy basis and known rationale, subject to disclosure constraints.

### 39.4 Appeal and review

A request for review or appeal is a request to reconsider under the applicable governance process. It does not automatically suspend, reverse, or erase the original decision. The result and authority of the review must be recorded separately.

### 39.5 No automatic deletion

No admission lifecycle operation may be interpreted as a global delete command for independently held copies. A Core record may have its current access or preservation state changed under applicable policy, but the historical admission record and independent-copy limitations remain explicit.

## 40. Partial, unknown, and failure semantics

Required behavior includes:

- Candidate identity is ambiguous: register an unresolved candidate or request clarification; do not merge it with a similarly named model.
- Candidate evidence is incomplete: record pending or not-assessable status; do not infer eligibility.
- Rights are unknown: do not infer public redistribution permission from source availability.
- Some artifacts are complete and others missing: allow a scoped partial decision only if published policy permits and exact inclusions/exclusions are recorded.
- A model is historically important but files cannot be preserved: consider Historical Registry without implying file possession.
- A candidate is popular but has no demonstrated historical/portfolio value: popularity alone does not compel admission.
- Publisher disappears: record source availability and potential loss risk; do not infer rights or auto-admit.
- Storage provider reports a copy: treat as a storage observation, not admission or proof of retrievability.
- Integrity check fails: preserve the finding and determine whether it blocks or qualifies the proposed Core scope; do not silently replace the reference bytes.
- Admission review service is unavailable: retain pending state; do not treat timeout as approval.
- Decision commit times out: resolve outcome by operation reference before retrying to avoid duplicate or contradictory decisions.
- Index is stale: expose stale projection; canonical archive decision remains authoritative.
- New rights restriction appears after admission: record a scoped current access restriction and reassessment; do not rewrite the historical decision.
- Curator conflict of interest is identified: record recusal/reassignment under governance policy; do not allow an unauthorized replacement to decide.
- Community recommendations conflict: preserve material evidence and dissent; decision authority remains as defined for the phase.
- A prior decline is reconsidered after new files become available: create a new review and decision linked to the prior outcome.

## 41. Required conformance cases

An implementation conforming to this contract must demonstrate at least:

| Case | Expected behavior |
|---|---|
| New upload submitted | Intake/candidate only; not automatically Core admission. |
| Core admission decision recorded | Core archive record created for explicit scope; public-download policy consequence recorded without a second discretionary gate. |
| Historical Registry inclusion | Registry record clearly states no implication of retained or downloadable files. |
| Model in both collections | Separate linked records with distinct scopes. |
| Public model not admitted | Remains outside Core despite source availability and download popularity. |
| Publisher disappeared | Loss-risk evidence may be recorded; no automatic rights transfer or admission. |
| Popularity high, significance unclear | Popularity alone does not force admission. |
| Historically significant model files unavailable | Registry inclusion may be decided without claiming file preservation. |
| Partial artifact package | Exact partial scope and omissions disclosed; no blanket completeness claim. |
| Unknown redistribution rights | No ordinary public-download-enabled Core admission is inferred. |
| Conflicting authenticity evidence | Decision references both sides and documents unresolved uncertainty. |
| Integrity mismatch | Mismatch finding remains separate; no majority-vote replacement of reference fingerprint. |
| Storage receipt only | Does not prove Core admission or current retrievability. |
| Admission policy changes | Prior decision retains original policy version; new review is explicit. |
| Candidate declined then new evidence appears | New review/decision linked to earlier decline. |
| Curator conflict of interest | Recusal and authorized replacement are recorded. |
| Index reports stale status | Index does not alter canonical archive record. |
| Legal/privacy restriction after admission | Current restriction and reassessment are recorded separately from historical decision. |
| Deletion request affecting one operator | Cannot imply deletion of independent copies or erase historical admission evidence. |
| Decision operation times out | Client resolves operation outcome before retrying. |

## 42. Traceability

This contract primarily supports:

- **ARCH-001:** distinguish Core Model Collection from Historical Registry and never imply file availability for registry-only records.
- **ARCH-004:** keep admission, preservation, retrieval, integrity, provenance, redistribution, and execution distinct.
- **ARCH-005:** preserve historical decisions and corrections.
- **ARCH-006:** retain rationale, evidence, and uncertainty behind selection and preservation decisions.
- **ARCH-007:** represent historical significance and ecosystem diversity beyond popularity.
- **ART-004:** do not infer redistribution permission from public availability, publisher disappearance, or successful download.
- **ART-005:** represent incomplete, unavailable, restricted, or external components explicitly.
- **IDV-002 / IDV-003 / IDV-004:** separate identity/integrity/authenticity and preserve scoped source evidence and uncertainty.
- **STR-001–STR-007:** distinguish declared, observed, integrity-checked, and recently retrievable copies; admission does not imply permanent availability.
- **IDX-001–IDX-004:** discovery projections reference canonical archive records and disclose freshness without acquiring authority.
- **SEC-004 / SEC-005 / SEC-006:** scoped privacy, restricted evidence, and honest failure semantics.
- **GOV-001–GOV-006:** separation of institutional, governance, operational, and decision authority; traceable review and conflicts.
- **ECO-001–ECO-004:** sustainable preservation and funding independence; no purchased admission or deletion authority.

No new requirement identifiers are introduced. Requirements potentially suggested by the threat model must be reconciled against the existing matrix before any IDs are assigned.

## 43. Cross-domain interaction flow

A representative Core admission flow is:

1. D-01 creates or receives an Archive Candidate and identifies the proposed collection and scope.
2. D-02 supplies intake records, manifest revisions, completeness assessments, and parser/security limitations.
3. D-03 supplies model/version/artifact identity resolution, publisher/release claims, and scoped integrity/authenticity findings.
4. D-09 supplies historical context, source evidence, research significance, conflicts, and independent assessments.
5. D-08 evaluates rights, disclosure, privacy, and authorization conditions relevant to retention and public download.
6. D-04 supplies feasibility and existing copy/retrieval observations; these inform planning but do not establish admission.
7. D-01 evaluates eligibility and portfolio fit, conducts review, and records the authorized decision with rationale and exact scope.
8. If Core admission is granted, D-01 creates the Core Archive Record and triggers the public-download policy consequence for the admitted scope, subject to separately recorded restrictions.
9. If Historical Registry inclusion is granted, D-01 creates a registry record that explicitly describes file-retention and redistribution limitations.
10. D-06 publishes a derived discovery projection referencing the canonical record and its freshness.
11. D-04 may then coordinate preservation copies and later report observations; actual preservation and retrieval status remain independently measured.
12. New evidence, rights changes, artifact recovery, or policy revisions may trigger reassessment without erasing the original decision.

## 44. Open design and technical decisions

The following remain open:

- exact published admission criteria and how often they are reviewed;
- portfolio assessment methodology and any optional quantitative scoring;
- formal review stages, quorum, and reviewer assignment rules;
- appeal/reconsideration process details under governance;
- exact treatment of restricted Core records and whether a separate restricted collection class is needed;
- rights assessment policy and jurisdiction-specific legal review;
- public-download enforcement and independent distribution policy mechanics;
- whether a partial artifact package can qualify for Core admission and under what minimum scope;
- preservation-tier requirements attached to admission classes;
- cost thresholds and portfolio capacity rules;
- criteria for urgency and preservation-loss risk;
- community participation and evidence-submission interfaces;
- governance transition from initial institutional curation to future distributed authority.

These are open design/policy decisions, not permission to invent defaults in implementation. The accepted strategic constraint remains: Core admission carries the public-download policy consequence, while rights and other restrictions are represented separately and honestly.

## 45. Status and limitations

This contract defines the semantic boundary for archive admission and the two archival collections. It does not claim that admission criteria, governance mechanisms, legal interpretations, storage arrangements, or public distribution systems have been implemented or independently validated.

The next contract is **Preservation & Retrieval**, which will define copy lifecycle states, observation freshness, integrity checks, retrieval evidence, operator and infrastructure independence, recovery, and migration—without allowing an admission decision or provider receipt to overstate actual preservation.


# Contract 4 — Preservation & Retrieval

## 46. Purpose and scope

This contract defines how Tessera represents, coordinates, observes, verifies, retrieves, replicates, recovers, and migrates preservation copies of admitted artifacts.

Its central purpose is to prevent Tessera or any participant from claiming more than the available evidence supports. A storage declaration, provider receipt, content address, successful upload, integrity check, or successful retrieval each proves a different and limited fact.

The contract covers:
- preservation scope and preservation obligations;
- copy identity, operator attribution, and storage context;
- copy lifecycle and time-scoped observations;
- integrity verification of complete and partial retrievals;
- retrieval requests and outcomes;
- replication planning and effective independence;
- failure detection, recovery, and continuity;
- migration and transformation lineage;
- freshness, uncertainty, and honest user-facing status;
- authority boundaries between archive curation, storage operators, providers, and clients.

This is a semantic contract. It does not select a storage network, provider, content-addressing scheme, transport, replication algorithm, database, cryptographic algorithm, or deployment topology.

## 47. Accepted strategic constraints

1. Core preservation MUST NOT depend on one storage provider, network, gateway, organization, or retrieval route.
2. Tessera must remain compatible with multiple independent storage and distribution approaches; no single named network or provider is a permanent architectural dependency.
3. The official Hub and Tessera-operated infrastructure are not mandatory authorities or exclusive retrieval paths.
4. Independent operators control their own copies and services, not copies controlled by other operators.
5. A provider's declaration or receipt is not proof of current retrievability, integrity, or long-term survival.
6. Preservation claims must distinguish declared storage, observed copies, integrity-checked copies, and recently retrievable copies.
7. Preservation and availability are ongoing, evidence-based conditions, not permanent guarantees.
8. Effective independence depends on control and shared failure domains, not nominal provider or node count.
9. Replication, recovery, and migration must preserve artifact identity, provenance, metadata, and historical relationships.
10. Interrupted transfers and partial failures must be represented honestly and must not produce false completion claims.
11. Core Archive continuity must not depend on the success or revenue of the optional Model Execution ecosystem.
12. No finite verification schedule can prove that a copy will remain available indefinitely.
13. Non-deletion by design means one participant cannot erase independently held copies; it does not guarantee that every copy survives physical, legal, economic, or operational failure.
14. A Core admission decision establishes archival intent and scope; it does not itself establish that copies have been created or remain retrievable.
15. Historical Registry inclusion does not imply a Tessera preservation copy.

## 48. Preservation scope and obligations

### 48.1 Preservation Scope

A **Preservation Scope** identifies the exact artifacts, versions, components, and representations that Tessera has undertaken to preserve under a Core Archive record.

It MUST reference:
- the relevant Core Archive Record and admission decision;
- exact model, version, and artifact identities;
- included artifacts and component roles;
- known exclusions, missing components, external dependencies, or restricted items;
- the integrity references applicable to each artifact;
- the preservation policy/tier and policy version, where defined;
- any required metadata, provenance, and evidence records;
- known transformation or migration constraints.

A preservation scope MUST NOT be inferred from a model name, release label, repository URL, or broad model-level admission where the actual artifact scope is narrower.

### 48.2 Preservation obligation versus observed state

The contract distinguishes:
- **Preservation obligation:** what Tessera has committed to attempt under a stated policy and scope.
- **Preservation plan:** intended copy targets, replication goals, and continuity actions.
- **Copy assertion:** an operator/provider statement that it retains a copy.
- **Copy observation:** an attributed observation about a copy at a stated time and by a stated method.
- **Integrity finding:** a scoped result that retrieved or inspected bytes match, mismatch, or cannot be compared with an applicable reference.
- **Retrieval finding:** a time-scoped result of an attempt to retrieve the required artifact data.
- **Derived preservation assessment:** a summary of the current evidence, its freshness, coverage, and limitations.

A preservation obligation MUST NOT be presented as proof that its target has already been achieved. A plan MUST NOT be presented as an existing copy. A copy assertion MUST NOT be presented as a successful retrieval.

### 48.3 Preservation tiers

The architecture MAY support multiple preservation tiers with different targets for copy diversity, checking frequency, recovery expectations, and reporting. Exact tiers, numerical targets, schedules, and service commitments remain open policy/design decisions.

If tiers are defined, each tier MUST state:
- what artifact scope it covers;
- what copy and independence objectives it seeks;
- what observations or tests are required;
- the freshness window for each reported status;
- what recovery actions are expected;
- known limitations and exclusions;
- how missed objectives are disclosed.

A tier is an operational policy target, not a guarantee of survival.

## 49. Canonical records and ownership

| Record | Logical owner | Meaning |
|---|---|---|
| Preservation Scope | D-01 | The admitted artifact scope subject to preservation policy. |
| Preservation Plan | D-04, constrained by D-01 policy | Intended copy, replication, checking, and recovery activities. |
| Preservation Copy | D-04 | A particular claimed or established copy of an exact artifact under an operator/storage context. |
| Copy Assertion | D-04 records the assertion; source operator remains attributed | An operator/provider claim about a copy it controls. |
| Copy Observation | D-04 | A time-scoped observation about copy existence, condition, or accessibility. |
| Integrity Check Record | D-03 owns canonical integrity finding; D-04 owns operation/observation context | A scoped comparison of bytes against a specified integrity reference. |
| Retrieval Operation | D-04 | An attempt to retrieve exact artifact data from one or more sources. |
| Replication Operation | D-04 | An attempt to establish another preservation copy. |
| Recovery Operation | D-04 | An attempt to restore a missing, damaged, or inaccessible preservation scope. |
| Migration Operation | D-04 | A move or conversion of preservation data and associated records, with lineage and verification. |
| Independence Assessment | D-04, with evidence from relevant domains | An assessment of operator and infrastructure dependencies among copies. |
| Preservation Health Assessment | D-04 | A derived, time-bounded summary of copy coverage, freshness, integrity, retrieval, and known gaps. |

D-01 owns the archival preservation policy and the decision to define a scope as part of the Core Archive. D-04 owns operational copy and retrieval records. D-03 owns canonical artifact identity and integrity findings. D-08 owns authorization and disclosure controls. D-06 may index derived status but never becomes authoritative for copy state.

## 50. Copy identity and copy evidence

### 50.1 Copy identity

A **Preservation Copy** identifies a particular retained instance of an exact artifact, associated with:
- artifact identity and expected byte-level integrity reference;
- operator or responsible party, as attributed;
- provider, storage system, or physical/administrative context, where known;
- location or retrieval reference, subject to privacy and security policy;
- copy creation or first-observed context;
- declared retention conditions or service terms, if available;
- relevant replication, transfer, and migration lineage.

A copy identity is not the artifact identity. Multiple copies of identical bytes remain distinct copy instances of the same artifact.

A provider migration or location change does not create a new artifact identity. A byte-changing transformation creates a distinct artifact and must be recorded through the artifact identity and transformation contracts.

### 50.2 Copy assertion

An operator may assert that it stores a copy. The assertion MUST identify its source, scope, time context, and applicable conditions.

A declaration or receipt may support the status **Declared**, but MUST NOT by itself establish:
- that the complete artifact bytes exist;
- that the bytes match the expected integrity reference;
- that the copy can currently be retrieved;
- that the operator will retain the copy indefinitely;
- that the copy is independent from other reported copies.

### 50.3 Copy observations

Every material observation MUST record:
- the copy and artifact scope observed;
- the observer or asserting source;
- observation method and tool/context where relevant;
- event/observation time context;
- result and limitations;
- whether the observation was independent of the operator's own assertion;
- evidence reference;
- freshness policy or expiry/reassessment rule, where applicable.

Observations are historical evidence. A newer observation may change the current derived view, but MUST NOT erase an older failure, mismatch, or success.

## 51. Orthogonal preservation status dimensions

Tessera MUST NOT compress preservation into one universal status. At minimum, the following dimensions remain distinguishable.

| Dimension | Representative states | Meaning |
|---|---|---|
| Preservation obligation | Not in scope; Planned; Active; Suspended; Closed under policy | What Tessera intends or is obliged to attempt under a defined scope. |
| Copy assertion | Not declared; Declared; Withdrawn; Conflicting; Unknown | What an operator/provider claims about its own copy. |
| Copy observation | Not observed; Observed; Stale; Missing; Conflicting; Unknown | What was observed about the copy and how recently. |
| Integrity | Not assessed; Match; Mismatch; Partial; Inconclusive; Invalid reference; Unknown | Whether checked bytes match a specified reference within a stated scope. |
| Retrieval | Not attempted; In progress; Complete; Partial; Failed; Unavailable; Stale observation | What happened during a retrieval attempt. |
| Completeness | Not assessed; Complete within scope; Incomplete; External dependencies; Unknown | Whether the retrieved/retained components cover the declared scope. |
| Independence | Not assessed; Distinct on known dimensions; Shared dependency identified; Correlated; Unknown | What is known about independence among copies. |
| Preservation health | Healthy within policy window; Degraded; At risk; Recovery required; Insufficient evidence; Unknown | A derived assessment against a stated policy and freshness window. |

The words **Healthy**, **Preserved**, or **Available** MUST NOT be used without a stated scope and supporting criteria. Any user-facing summary MUST expose or link to the evidence and freshness underlying the summary.

## 52. Copy lifecycle and state transitions

The following is a semantic lifecycle. A concrete implementation may use other internal states if the same distinctions and evidence are preserved.

| Transition | Trigger | Authority | Preconditions | Required record/evidence | Failure and reversibility |
|---|---|---|---|---|---|
| Planned | Preservation scope is active and a copy target is selected | D-04 under D-01 policy | Exact artifact/scope and intended operator/target identified | Preservation Plan with target and rationale | Plan may be revised or cancelled; no copy implied. |
| Store requested | Authorized replication/storage request | D-04 | Target, scope, authorization, and integrity reference available | Operation request and source reference | Denial/unavailability leaves plan pending; no success implied. |
| Transfer in progress | Transfer begins | D-04/operator | Transfer scope and operation identity established | Progress observations and source/destination context | Interrupted state retained; safe resume/restart may be attempted. |
| Copy declared | Operator reports retained data | D-04 records source assertion | Operator identifies exact scope and context | Copy Assertion | May be withdrawn or contradicted; declaration is not verification. |
| Copy observed | Independent or operator observation occurs | D-04 | Observation method and scope stated | Copy Observation | Observation becomes stale with time; it remains historical. |
| Integrity checked | Bytes are inspected or retrieved and compared | D-03 records finding; D-04 records operation | Reference and method are explicit; compared byte scope known | Integrity Check Record and evidence | Mismatch remains recorded; cannot be overwritten by a later pass without preserving both. |
| Recently retrievable | A defined retrieval succeeds within the applicable freshness window | D-04 | Complete requested scope retrieved; required integrity/completeness checks reported separately | Retrieval Operation and resulting observations | State expires or degrades as observation ages or new failures occur. |
| Degraded / At risk | Required observations fail, become stale, or independence/coverage drops below policy | D-04 assessment; D-01 informed | Evidence supports degradation or insufficient coverage | Health Assessment and reason | May recover after new evidence; prior degraded history remains. |
| Recovery required | Copy loss, corruption, or unrecoverable retrieval is established or strongly indicated | D-04 | Affected scope and evidence identified | Recovery Operation/case | Recovery may fail or remain partial; no success implied. |
| Recovered / Re-established | A replacement or repaired copy passes defined checks | D-04 records operation; D-03 integrity finding | Exact bytes and lineage checked against applicable reference | New copy identity, integrity and retrieval evidence | Does not erase lost-copy history; status may later degrade. |
| Retired / No longer asserted | Operator stops offering or deletes its own copy | Operator assertion/observation recorded by D-04 | Scope and source of retirement known where possible | Copy retirement event and final observations | Only that copy is affected; other copies remain independent. |

A copy MUST NOT be considered recently retrievable merely because a storage identifier resolves, a gateway responds, or metadata is returned. The retrieval test must cover the required artifact bytes and report partial results explicitly.

## 53. Integrity verification during preservation

### 53.1 Reference integrity

An integrity check MUST identify:
- exact artifact identity and version;
- reference fingerprint assertion and method/parameters;
- byte scope covered by the check;
- bytes actually checked;
- source copy and retrieval context;
- checker/observer and tool context;
- result and limitations;
- time context and evidence reference.

The integrity reference itself is evidence-bearing and may have provenance limitations. A digest match establishes byte equivalence under the stated method; it does not prove publisher authenticity, rights, safety, or completeness.

### 53.2 Partial data

If only part of an artifact or package is retrieved or checked:
- the checked range/components MUST be identified;
- the result MUST be labelled partial;
- the complete artifact MUST NOT be reported as integrity-checked;
- missing components MUST remain explicit;
- resume or retry operations MUST preserve the previous partial-operation history.

### 53.3 Conflicting integrity observations

If two observations conflict:
- preserve both observations and their methods;
- check whether they concern the same artifact identity, reference, byte scope, and time context;
- do not resolve conflict by provider count or majority vote;
- create a scoped reassessment or investigation where warranted;
- never silently replace the canonical reference fingerprint.

### 53.4 Periodic checks

The system SHOULD support periodic integrity checks appropriate to preservation policy and risk. The exact schedule is an open policy/operational decision.

A successful check is evidence only for the bytes and time actually checked. It does not prove future availability or the integrity of untested copies.

## 54. Retrieval contract

### 54.1 Retrieval request

A retrieval request MUST identify:
- exact artifact and version;
- requested component/file scope;
- acceptable integrity reference(s);
- source candidates or permitted source-selection policy;
- destination/context and authorization scope;
- whether partial retrieval is acceptable for the requesting task;
- privacy/disclosure restrictions;
- operation reference for safe retry and outcome resolution.

A client may request retrieval through the Hub, CLI, an independent client, or a compatible participant. The Hub is not the exclusive retrieval authority.

### 54.2 Retrieval outcomes

| Outcome | Meaning |
|---|---|
| Complete | All requested bytes were retrieved; integrity and completeness findings are reported separately. |
| Partial | Only a stated subset was retrieved; missing ranges/components are identified. |
| Failed | The attempt ended without satisfying its requested completion condition. |
| Unavailable | No selected source could currently provide the requested scope. |
| Integrity mismatch | Retrieved bytes do not match the applicable reference. |
| Inconclusive | Evidence is insufficient to determine completion or integrity. |
| Pending | Operation is valid but not complete. |

A successful transfer MUST NOT automatically be displayed as verified. A complete retrieval may still have an integrity mismatch, unknown provenance, restricted rights, or missing dependencies outside the requested scope.

### 54.3 Multiple sources and retries

A retrieval operation MAY use multiple sources, resume interrupted transfers, or restart from a different source. It MUST preserve:
- which source supplied each portion;
- the byte/component ranges obtained from each source where relevant;
- integrity checks applied to assembled output;
- retries and source failures;
- transformations or reconstruction steps;
- final completion and verification findings.

Combining chunks from different sources is permitted only when the assembled result is checked against an appropriate whole-artifact or component-level reference. Source diversity does not replace integrity verification.

### 54.4 Ambiguous operation outcomes

A timeout or disconnected client does not prove that retrieval, storage, or replication failed. The client SHOULD query by operation reference before retrying a potentially duplicative action. Idempotency and duplicate handling must preserve the original operation history.

## 55. Replication and effective independence

### 55.1 Replication objective

Replication aims to reduce the risk that one operator, provider, location, or infrastructure failure makes an artifact unrecoverable.

The number of reported copies is not a sufficient measure of resilience. Tessera SHOULD assess known dimensions including:
- operator identity and control;
- beneficial ownership or organizational affiliation where known;
- hosting and infrastructure provider;
- storage network or gateway dependency;
- physical region and jurisdiction;
- administrative credentials and shared control planes;
- funding and contractual dependency;
- software implementation and common failure modes;
- upstream source or acquisition dependency.

Unknown independence MUST be represented as unknown, not assumed to be independent.

### 55.2 Independence assessment

An Independence Assessment MUST state:
- which copies/operators are compared;
- dimensions assessed;
- evidence sources and time context;
- known shared dependencies;
- dimensions not assessed;
- confidence/limitations and possible hidden correlations.

A count of distinct provider names MUST NOT be represented as a count of independent failure domains unless supporting evidence exists.

### 55.3 Replication policy

D-01 defines preservation objectives and priorities. D-04 selects and coordinates operational replication within those constraints. Operators remain free to manage their own resources and copies.

Replication SHOULD prefer meaningful diversity of operators and failure domains where feasible. Economic or operational constraints may prevent the desired diversity; such gaps MUST be reported rather than hidden.

No funder, provider, or operator gains authority over archive admission or other participants' copies by funding or hosting replication.

## 56. Recovery and continuity

### 56.1 Recovery triggers

A recovery workflow may be initiated by:
- copy withdrawal or confirmed deletion;
- repeated retrieval failure;
- integrity mismatch or suspected corruption;
- loss of an operator/provider/network;
- observed reduction in independent failure domains;
- missing or damaged package components;
- migration failure;
- policy-defined preservation-health degradation.

A single failed retrieval may be transient. The assessment should consider scope, source, freshness, and corroborating observations before declaring a copy permanently lost.

### 56.2 Recovery procedure

A recovery operation SHOULD:
1. identify the affected preservation scope and failed copies;
2. preserve the failure evidence and relevant operation history;
3. locate remaining independent sources and assess their integrity evidence;
4. retrieve from one or more suitable sources;
5. verify the recovered bytes against the applicable reference;
6. create a new copy record and lineage;
7. assess whether replication diversity and policy objectives have been restored;
8. report unresolved gaps and remaining risk.

A recovered copy does not erase or rewrite the history of a lost or corrupted copy.

### 56.3 Recovery failure

If recovery fails or is partial:
- record the exact missing scope;
- preserve all attempts and source failures;
- distinguish unrecoverable from not currently retrievable;
- update the preservation-health assessment with freshness and uncertainty;
- escalate according to preservation policy and available resources;
- do not continue displaying an unqualified healthy/preserved status.

### 56.4 Continuity without central dependence

Recovery MUST NOT require a Tessera-operated central server if compatible independent records and participants remain available. The architecture SHOULD allow an independent operator to discover preservation scope, verify artifacts, and coordinate recovery using published records and interfaces.

## 57. Migration and format evolution

### 57.1 Migration types

The contract distinguishes:
- **Location migration:** moving identical bytes to a different location/provider; artifact identity remains unchanged.
- **Storage-system migration:** changing storage representation while preserving the exact artifact bytes; copy and operation records change, artifact identity does not.
- **Format transformation:** changing artifact bytes or representation; a new derivative artifact identity and transformation record are required.
- **Metadata migration:** converting canonical records or metadata representations; semantic meaning and source lineage must be preserved.
- **Cryptographic migration:** changing integrity/signature methods or references; historical assertions remain retained and new verification evidence is appended.

### 57.2 Migration requirements

A migration MUST record:
- reason and scope;
- source and destination references;
- initiating authority and operator;
- source artifact and copy identities;
- migration method, tools, and versions where known;
- whether bytes are unchanged or transformed;
- integrity checks before and after migration;
- metadata and provenance carried forward;
- losses, unsupported fields, and unresolved mappings;
- resulting copy/artifact identities and relationships;
- completion, partial, failure, and rollback/recovery evidence.

A migration MUST NOT silently replace an original artifact with a converted or reconstructed derivative. Where transformation is required, the original remains separately identified if it is still available and retention is permitted.

### 57.3 Rollback and failed migration

A failed migration MUST leave source-copy history intact and identify which destination data is partial, invalid, or unverified. Rollback is an operational recovery action, not deletion of the failed migration record.

## 58. Canonical operations and domain interfaces

| Operation | Owner | Purpose | Required semantic result |
|---|---|---|---|
| DefinePreservationScope | D-01 | Establish the exact scope attached to a Core Archive record. | Versioned scope with explicit inclusions/exclusions. |
| CreatePreservationPlan | D-04 under D-01 policy | Plan copies, targets, checks, and recovery objectives. | Plan record; no copy or completion implied. |
| RequestStore | D-04 | Initiate storage of an exact artifact scope. | Operation reference and pending/in-progress outcome. |
| RecordCopyAssertion | D-04 | Record an operator/provider declaration. | Attributed assertion; no integrity/retrieval guarantee. |
| RecordCopyObservation | D-04 | Record a time-scoped copy observation. | Observation with method, source, freshness, and scope. |
| RequestIntegrityCheck | D-04 | Initiate checking of bytes from a source. | Check operation and evidence; D-03 records canonical integrity finding. |
| RecordIntegrityFinding | D-03 | Record match/mismatch/partial/inconclusive result. | Scoped finding linked to reference and checked bytes. |
| RequestRetrieve | D-04 | Retrieve exact artifact data. | Retrieval operation with complete/partial/failure semantics. |
| RecordRetrievalOutcome | D-04 | Record source-level and aggregate retrieval outcome. | Evidence-bearing outcome; no inferred authenticity or rights. |
| AssessCopyIndependence | D-04 | Assess shared control and failure domains. | Scoped assessment with unknowns and dependencies. |
| RequestReplication | D-04 | Establish another copy under policy objectives. | Replication operation and resulting copy references. |
| RequestRecovery | D-04 | Recover a missing, corrupt, or inaccessible scope. | Recovery case and linked attempts/outcomes. |
| RequestMigration | D-04 | Move or transform preservation data. | Migration operation, lineage, and verification outcomes. |
| AssessPreservationHealth | D-04 | Derive a current evidence-based health view. | Scope, policy, freshness, coverage, and limitations. |
| GetPreservationStatus | D-04 | Retrieve copy and preservation observations. | Orthogonal status dimensions with source/freshness. |
| PublishPreservationProjection | D-06 | Expose a derived searchable status. | Projection linked to canonical records and observation freshness. |

D-04 MUST NOT create or alter D-01 admission decisions, D-03 artifact identities/integrity findings, or D-08 authorization decisions. D-06 MUST NOT promote an index projection into authoritative preservation status.

## 59. Cross-domain interaction flow

A representative preservation lifecycle is:

1. D-01 establishes the admitted Core preservation scope and applicable policy.
2. D-04 creates a preservation plan based on the exact artifact identities and integrity references.
3. D-03 supplies canonical artifact identities and applicable reference-integrity evidence.
4. D-08 evaluates authorization, privacy, and disclosure restrictions for storage and retrieval operations.
5. D-04 requests storage/replication and records transfer operations and operator assertions.
6. D-04 records observations; D-03 records integrity findings for bytes actually checked.
7. D-04 assesses independence across known operators and infrastructure dependencies.
8. D-04 publishes a time-bounded preservation-health assessment with scope, freshness, and gaps.
9. D-06 may index that assessment as a replaceable projection with source references and freshness.
10. A retrieval request identifies exact artifact scope, sources, and verification requirements; D-04 records complete, partial, or failed results.
11. A failure or degradation may trigger recovery or replication; all attempts and outcomes remain historically traceable.
12. A migration records whether bytes remain identical or a new derivative artifact was created; the identity and provenance contracts govern any transformed artifact.
13. New observations update the current derived view without erasing prior observations or overstating future survival.

## 60. Conflict, partial, unknown, and failure semantics

Implementations MUST handle at least the following:

- Provider receipt exists but no copy can be observed: retain the declaration; report observation as unknown or failed, not preserved.
- Copy was observed but not integrity-checked: report observed, integrity not assessed.
- Integrity check passed months ago but no recent retrieval exists: retain the historical match and mark current retrievability stale or unknown under the stated freshness policy.
- Retrieval returns metadata but not complete artifact bytes: report partial or failed, not complete.
- Retrieval returns complete bytes with a digest mismatch: report retrieval completion and integrity mismatch as separate results; do not label verified.
- Some components are available and others are missing: report exact component-level scope and omissions.
- Two providers report copies but share a known underlying operator or infrastructure: disclose correlated dependency; do not count them as fully independent.
- Independence cannot be established: mark unknown, not independent.
- One operator deletes its local copy: retire that copy only; do not imply deletion of other copies.
- A gateway or provider is unavailable: try permitted alternative sources where policy allows; preserve source failures and do not treat one gateway as the archive.
- Transfer is interrupted: preserve partial progress and resume/restart safely; never expose partial bytes as complete and verified.
- Timeout occurs after a store/retrieve request: resolve operation outcome by reference before retrying.
- Recovery finds only a derivative: do not silently substitute it for the original; record its identity and relationship separately.
- Migration changes bytes: create a derivative artifact and transformation record; preserve original identity/history.
- Migration preserves bytes but changes storage location: retain artifact identity and record new copy/operation lineage.
- Integrity references conflict: preserve the competing references and provenance; do not use majority vote to select one.
- All known copies become unavailable: report current loss of retrievability and recovery status; do not erase the historical Core admission or claim guaranteed survival.
- A successful retrieval occurs: report success only for that scope and time; do not guarantee future availability.
- Preservation target is not met because of cost or operator loss: disclose the gap and policy deviation; do not fabricate copies or lower verification standards silently.

## 61. Required conformance cases

An implementation conforming to this contract must demonstrate at least:

| Case | Expected behavior |
|---|---|
| Provider returns storage receipt | Copy may be declared; no current retrieval or integrity claim follows. |
| Copy observed, not checked | Observation and integrity remain separate. |
| Complete artifact retrieved and digest matches | Retrieval complete and integrity match are separately recorded with scope/time. |
| Complete artifact retrieved but digest mismatches | Retrieval and integrity outcomes remain distinct; mismatch is visible. |
| Only part of an artifact is retrieved | Partial state and exact ranges/components are reported. |
| Package has missing components | Completeness and retrieval scope disclose omissions. |
| Old successful retrieval | Historical success retained; current status reflects freshness policy. |
| Same operator uses multiple provider brands | Independence assessment identifies common control where evidenced. |
| Shared cloud/infrastructure dependency | Correlation is disclosed; provider count is not treated as independent-copy count. |
| Unknown beneficial ownership | Independence remains uncertain rather than assumed. |
| One operator deletes its copy | Only its copy state changes; independent copies are unaffected. |
| Primary provider unavailable | Alternative retrieval paths can be attempted without a mandatory central gateway. |
| Transfer interrupted | Partial operation retained; resume/restart does not imply completion. |
| Retry after ambiguous timeout | Operation reference is checked to avoid duplicate or contradictory records. |
| Recovery from another copy | Recovered bytes are checked against the applicable reference; new copy and lineage recorded. |
| Recovery only finds a derivative | Derivative remains distinct; it does not replace the original silently. |
| Migration moves identical bytes | Artifact identity remains; new copy and migration history recorded. |
| Migration changes bytes | New derivative identity and transformation lineage are recorded. |
| Integrity reference is disputed | Competing evidence remains; no majority-vote replacement. |
| All known copies unavailable | Current retrievability is reported honestly; historical archive record remains. |
| Successful check followed by later loss | Earlier check remains historical evidence; later loss updates current assessment. |
| Index shows stale healthy state | Client exposes stale projection; canonical D-04 observations remain authoritative. |
| Preservation tier target missed | Gap and reason are reported; no fabricated compliance claim. |

## 62. Traceability

This contract primarily supports:

- **STR-001:** independence from a single provider, network, gateway, or retrieval path.
- **STR-002:** distinction between storage claims/identifiers and verified current retrievability.
- **STR-003:** copy, operator, integrity-check, and retrieval observations with freshness and uncertainty.
- **STR-004:** effective independence based on ownership, infrastructure, jurisdiction, and dependencies.
- **STR-005:** interruption-tolerant transfer and safe resumption/restart without accepting incomplete or corrupted data.
- **STR-006:** migration/recovery preserving identity, provenance, metadata, and historical relationships.
- **STR-007:** continuity planning, reporting of gaps, and no absolute availability promise.
- **ARCH-001 / ARCH-004 / ARCH-005:** distinction between registry and preserved files, orthogonal status, and append-preserving history.
- **ART-003 / ART-005:** derivative lineage and explicit missing/external/restricted components.
- **IDV-001–IDV-004:** exact artifact identity, integrity reference, provenance, and scoped verification.
- **PRT-001 / PRT-002 / PRT-005 / PRT-006:** no mandatory central service, open interfaces, partial-failure tolerance, and independent conformance.
- **IDX-003 / IDX-004:** discovery exposes preservation, availability, verification, freshness, and known limitations separately.
- **SEC-001 / SEC-003 / SEC-005 / SEC-006:** untrusted participants, scoped authorization, disclosure boundaries, and honest failure handling.
- **ECO-001–ECO-004:** sustainability, funding constraints, and transparent preservation gaps.

No new requirement identifiers are introduced. Any additional requirements suggested by detailed failure analysis must first be reconciled against the existing requirements matrix.

## 63. Open design and technical decisions

The following remain open and must be evaluated against the requirements:

- preservation tier definitions and their service objectives;
- minimum and target copy counts, if any, and how independence is measured;
- copy-check and retrieval-test frequency by tier and risk;
- freshness windows and expiration rules for derived status;
- provider/node discovery and alternative-source selection;
- replication scheduling and prioritization;
- recovery escalation and resource allocation;
- treatment of encrypted, restricted, or legally constrained preservation copies;
- storage-network and transport adapters;
- content addressing and integrity algorithm choices;
- resumable transfer and chunk-verification approach;
- independent operator attestations and audit mechanisms;
- migration verification and metadata-conversion policy;
- long-term cost reporting and preservation sustainability thresholds.

No particular storage network, provider, gateway, consensus system, digest algorithm, or transport is selected by this contract.

## 64. Status and limitations

This contract defines the semantic requirements for preservation and retrieval records and operations. It does not prove that Tessera currently has independent copies, functioning replication, periodic verification, or tested recovery procedures. Those claims require implementation evidence and operational observations.

The contract's strongest promise is disciplined honesty: Tessera can report what was declared, observed, checked, and recently retrieved within a stated scope and time window. It cannot guarantee that every copy will survive every future event.

The next contract family should address **Discovery & Indexing**, ensuring that search and presentation layers expose these canonical records accurately without becoming authorities over identity, admission, preservation, rights, or verification.


# Contract 5 — Discovery & Indexing

## 65. Purpose and scope

This contract defines how Tessera creates, maintains, exposes, compares, exports, and replaces discovery indexes and search views over canonical records.

Discovery exists to help people and independent software find relevant models, versions, artifacts, archival records, evidence, and retrieval options. It is a derived access and navigation capability, not a source of canonical truth.

The contract covers:
- index inputs, projections, and provenance;
- index ownership and replaceability;
- identity-aware indexing and deduplication;
- search query and result semantics;
- ranking, filtering, and presentation transparency;
- freshness, coverage, omissions, and stale/conflicting views;
- multilingual metadata, aliases, and historical discovery;
- independent indexes, export, rebuild, and federation;
- privacy, restricted records, and disclosure boundaries;
- poisoning, manipulation, and recovery;
- client-facing result semantics and conformance.

It does not select a search engine, database, ranking algorithm, index protocol, hosting topology, or specific Hub implementation.

## 66. Accepted constraints and invariants

1. Discovery and indexing are separable from storage, preservation, and retrieval.
2. An index is a replaceable derived view, not a canonical archive or identity authority.
3. Indexes must be independently buildable and exportable from eligible source records.
4. No single official index or Hub is a mandatory route to discover, retrieve, or verify records.
5. Multiple independent indexes may coexist, disagree, or serve different communities and purposes.
6. Index inclusion does not prove that a model is authentic, safe, admitted, preserved, available, complete, or legally redistributable.
7. Index omission does not prove that a model, artifact, or archival record does not exist.
8. Search ranking is a contextual presentation decision, not an admission decision or objective measure of model quality.
9. Source attribution, indexing provenance, freshness, coverage, and known verification limitations must be inspectable.
10. Search results must preserve distinctions among model identity, version, artifact, derivative, publisher claim, archive record, evidence, and external reference.
11. The same artifact or model may be discoverable through multiple names, sources, indexes, and records without those references being incorrectly merged.
12. Public discovery must respect D-08 disclosure and privacy decisions; public archival significance does not automatically make every associated evidence item public.
13. Discovery must support both current ecosystem exploration and historical/representative research; popularity and recency must not erase historically significant material.
14. The index must not become a prerequisite for direct record access, independent verification, or retrieval from known compatible sources.
15. Index disagreement and uncertainty are legitimate states to expose, not errors to hide through forced consensus.

## 67. Canonical concepts and records

### 67.1 Index

An **Index** is an independently operated discovery system that ingests eligible source records and provides queryable derived representations.

An index has its own:
- operator and governance context, if known;
- index identity and declared purpose;
- source coverage and ingestion policy;
- supported record types and fields;
- transformation and ranking methods;
- freshness and rebuild policy;
- disclosure and access policy;
- export and interoperability capabilities;
- known limitations and dependencies.

An index is not required to include every record or support every query type. It must accurately disclose its declared scope and known coverage limits.

### 67.2 Index Projection

An **Index Projection** is a derived representation of one or more canonical records for search and navigation.

It MUST retain, directly or by resolvable reference:
- source record identity and source version;
- source domain and record type;
- indexed field provenance where material;
- transformations, normalization, and mapping rules;
- ingestion or last-observed time context;
- index snapshot/version context;
- disclosure eligibility applied;
- known omissions, conflicts, and unsupported fields;
- freshness and coverage information.

An Index Projection may be deleted and rebuilt as an index artifact, but deletion of a projection must not delete or rewrite the canonical source record.

### 67.3 Index Snapshot

An **Index Snapshot** is a bounded representation of an index at a stated point or interval, sufficient to identify the index's source coverage, processing version, and freshness context.

A snapshot SHOULD support:
- export and independent inspection;
- reproducible or explainable rebuilds within declared limits;
- comparison with other snapshots;
- identification of missing or changed source records;
- historical analysis of ranking and indexing changes where retained.

A snapshot is not necessarily a complete copy of all source records and must state its coverage.

### 67.4 Search Query

A **Search Query** is a request to find records under explicit query terms, filters, ordering, and access constraints.

The query context SHOULD preserve:
- normalized and original query forms where relevant;
- selected filters and facets;
- requested record types;
- language/locale preferences where supplied;
- sort/ranking mode;
- index identity and snapshot/freshness context;
- access/disclosure context without exposing private credentials;
- pagination or continuation context.

A query result is relative to the index and query context that produced it. It is not a complete statement about all records in Tessera or the wider ecosystem.

### 67.5 Search Result

A **Search Result** is a reference to one or more records returned by a particular index for a particular query.

It MUST distinguish:
- the indexed record and its type;
- the canonical record reference, if known;
- the model/version/artifact scope;
- the matching fields or useful explanation of why it matched;
- source and index provenance;
- result freshness and source freshness where available;
- relevant archive, preservation, integrity, availability, rights, and disclosure dimensions;
- uncertainty, conflict, and known limitations;
- ranking context or sort mode where material.

A search result MUST NOT invent a canonical status when a source is missing or stale.

### 67.6 Ranking Record

A **Ranking Record** describes how an index orders results for a query or result set.

Where ranking materially influences user decisions, the index SHOULD expose:
- ranking objective or mode;
- major signals or feature classes used;
- material weights or policy choices where feasible;
- treatment of sponsored, promoted, or operator-selected entries;
- freshness and personalization effects;
- known biases and limitations;
- whether the ordering is personalized, editorial, popularity-based, recency-based, or relevance-based.

An index need not disclose security-sensitive implementation details, but it must not present undisclosed promotion or manipulation as neutral relevance.

### 67.7 Indexing Provenance

**Indexing Provenance** records how an index learned, transformed, normalized, or ranked a field or record.

It SHOULD identify:
- originating source and canonical record;
- ingestion method and time context;
- transformation/normalization rules and version;
- mapping or entity-resolution decisions;
- source conflicts and missing fields;
- ranking or filtering effects where relevant;
- corrections and reprocessing history.

Source assertions must remain attributed to their sources. An index operator's normalization or inference must not be presented as if the publisher or archive asserted it.

## 68. Source domains and authority boundaries

D-06 consumes records and projections from other domains but does not take ownership of their canonical meaning.

| Source domain | Examples of indexable information | Authority that remains outside D-06 |
|---|---|---|
| D-01 Core Archive & Preservation | Core admission, Historical Registry inclusion, archive rationale and current archive-record references | Admission, archive scope, and preservation policy |
| D-02 Artifact Intake & Packaging | Publicly disclosable manifests, component descriptions, completeness findings | Intake, package structure, and completeness assessments |
| D-03 Identity, Provenance & Release Verification | Model/version/artifact identifiers, aliases, publisher/release claims, scoped verification findings | Canonical identity and authenticity/integrity findings |
| D-04 Storage, Replication & Retrieval | Copy observations, retrieval outcomes, freshness, preservation-health assessments | Canonical copy, retrieval, integrity-operation context, and preservation observations |
| D-05 Protocol & Decentralized Coordination | Public protocol announcements, compatible participant/resource references | Protocol rules and participant coordination authority |
| D-08 Security, Privacy & Authorization | Disclosure classifications, access constraints, public-field eligibility | Authorization and disclosure decisions |
| D-09 Evidence, Knowledge & Evaluation | Public claims, research records, evaluations, methods, corrections, and source context | Evidence ownership, evaluation methods, and epistemic findings |
| D-10 Model Execution & Compute Integrations | Public execution capability/provider references and attributed execution records | Execution provider claims and execution results |
| D-11 Governance & Institutional Continuity | Public policy versions, governance records, and institutional notices | Governance and policy authority |

D-06 MAY maintain index-specific identifiers and derived relationships. It MUST NOT:
- mint or redefine canonical model, version, artifact, archive, or evidence identities;
- change admission or preservation state;
- assert publisher authenticity or artifact integrity;
- grant rights or public disclosure permission;
- convert a provider advertisement into proof of execution capability;
- turn index ranking into a curation or governance decision.

## 69. Identity-aware indexing and relationship handling

### 69.1 Preserve distinct record types

Discovery must distinguish at least:
- Model;
- Model Version;
- Artifact;
- Derivative Artifact;
- Publisher and Publisher Claim;
- Release Assertion;
- Core Archive Record;
- Historical Registry Record;
- Evidence and Evaluation Record;
- Preservation Copy and Retrieval Observation;
- External source/reference;
- Execution capability or provider listing.

A result may display a grouped view for usability, but the underlying record types and relationships must remain inspectable.

### 69.2 Aliases and names

An index may support:
- alternate model names;
- publisher and organization aliases;
- repository names and paths;
- historical names;
- transliterations and language variants;
- community terminology and common abbreviations.

Alias matching MUST NOT merge two identities solely because their names are similar. The index must retain whether an alias is source-declared, independently observed, inferred, or disputed.

### 69.3 Duplicate detection and entity resolution

An index may identify likely duplicate records or equivalent references, but it must distinguish:
- exact same artifact bytes under a shared integrity reference;
- different acquisition records for the same bytes;
- different versions of one model;
- forks and derivatives;
- repackaged artifacts;
- similarly named but unrelated models;
- uncertain or disputed relationships.

A deduplication decision in an index is a search convenience, not canonical identity resolution. The original source records and acquisition/provenance relationships remain accessible.

### 69.4 Derivatives and lineage

Derived or quantized models may be grouped under a source model for navigation, but each derivative remains a distinct artifact/model-version subject according to canonical identity records.

A derivative MUST NOT inherit from its source:
- archive admission;
- preservation status;
- rights or redistribution permission;
- publisher authenticity;
- integrity findings;
- evaluation results;
- safety or execution claims.

The index may display lineage only with the relation type and its evidence status.

### 69.5 Historical and representative discovery

Discovery SHOULD provide ways to find historically significant, discontinued, superseded, or underrepresented models without requiring popularity or current activity.

Recency and popularity may be useful query modes, but they must not be the only discovery path or silently dominate general search. Historical Registry records should be distinguishable from Core-preserved files and external-only references.

## 70. Search, filtering, and result semantics

### 70.1 Query interpretation

A search implementation MAY support lexical, semantic, structured, graph, or hybrid retrieval. Regardless of method:
- the query interpretation and active filters must be inspectable where material;
- semantic similarity must not be presented as identity equivalence;
- an inferred match must not become a canonical relationship;
- unsupported query features must be disclosed rather than silently ignored;
- query failure or partial index availability must be distinguishable from zero matching records.

### 70.2 Filters and facets

Indexes SHOULD support relevant filters where source data permits, including:
- model/version/artifact record type;
- publisher/source;
- architecture or model family;
- modality and task;
- release/version and date context;
- Core Model Collection versus Historical Registry;
- admission and preservation dimensions;
- current retrieval/availability observations;
- integrity/provenance status;
- rights and public-download restrictions;
- language, license assertion, and evidence/evaluation availability.

A filter MUST NOT treat unknown as false or as a positive match without an explicit query rule. For example, “rights unknown” is not equivalent to “redistributable.”

### 70.3 Search result status presentation

At minimum, a result view must distinguish:
- record exists in this index;
- canonical record is known or unresolved;
- Core admission or Historical Registry inclusion;
- file preservation scope;
- current copy/retrieval observations and freshness;
- integrity status and checked scope;
- publisher/release provenance status;
- rights and access restrictions;
- source/index freshness and known coverage limitations.

The interface may summarize these dimensions, but a single “verified” or “available” badge MUST NOT conceal material differences. Unknown, stale, disputed, restricted, and not-assessed states must remain distinguishable.

### 70.4 Empty and partial results

An empty result set means only that the queried index returned no matching records under the stated query, filters, access context, and snapshot. It does not prove non-existence.

A partial result set may arise from:
- incomplete source ingestion;
- unavailable source domains;
- access restrictions;
- query feature limitations;
- stale index snapshots;
- pagination or resource limits;
- source conflicts or unresolved entity matching.

Where material, the index SHOULD expose these conditions and provide a way to inspect source coverage or use another index/direct source.

## 71. Ranking, neutrality, and manipulation resistance

### 71.1 Ranking is not truth or quality

Ranking may optimize relevance, freshness, historical significance, diversity, popularity, user preference, or another declared objective. The chosen objective MUST be identifiable.

A high-ranked result does not imply:
- superior model quality;
- safer behavior;
- authenticity;
- Core admission;
- better preservation;
- greater rights certainty;
- independent corroboration.

### 71.2 Multiple ranking modes

An index SHOULD support more than one useful ordering mode where feasible, such as:
- relevance to query;
- recent activity/release;
- historical significance or curated collection;
- popularity/usage signals;
- alphabetical or stable identifier order;
- user-selected filters without opaque personalization.

The availability of a mode does not imply its neutrality. Its basis and limitations should be stated.

### 71.3 Sponsored and promoted content

If sponsored, paid, or operator-promoted entries are ever supported:
- they MUST be clearly distinguished from organic results;
- the sponsor or promoting party and material relationship MUST be disclosed;
- payment MUST NOT be presented as evidence of quality, authenticity, admission, or preservation;
- sponsored placement MUST NOT silently override explicit user filters or safety/disclosure restrictions.

This contract does not require advertising or sponsored placement.

### 71.4 Poisoning and coordinated manipulation

Indexes must anticipate:
- fabricated or duplicated submissions;
- keyword stuffing and metadata spam;
- fake popularity and engagement;
- Sybil accounts and coordinated endorsements;
- forged source links or provenance;
- selective omission or suppression;
- malicious aliases and identity collisions;
- ranking manipulation through repeated submissions;
- stale or replayed announcements;
- malicious records crafted to exploit parsers or query systems.

Controls SHOULD include source attribution, rate/resource limits, anomaly detection, provenance-aware ranking, duplicate-aware signals, independent source comparison, and transparent correction mechanisms.

No single reputation score, source allowlist, or popularity signal should silently become universal truth. Mitigations must preserve legitimate pseudonymous participation and avoid treating unfamiliar sources as inherently malicious.

## 72. Freshness, coverage, and disagreement

### 72.1 Freshness dimensions

An index MUST distinguish, where available:
- index snapshot creation/update time;
- last successful synchronization with each source;
- source record's own update/assertion time;
- last observation time for time-sensitive status;
- time at which a derived status was assessed;
- known synchronization delay or failure.

A recently rebuilt index may still contain stale source records. Index freshness is not equivalent to source freshness.

### 72.2 Coverage

An index SHOULD describe:
- source domains and source classes covered;
- record types and fields supported;
- geographic, language, or ecosystem scope where relevant;
- known exclusions and restricted sources;
- ingestion failures and unavailable sources;
- known gaps and unresolved identity mappings.

Coverage statements are scoped declarations, not proof of complete ecosystem coverage.

### 72.3 Conflicting indexes

When indexes disagree:
- preserve the index identities and snapshots involved;
- compare source records, freshness, transformations, and coverage;
- do not automatically treat the larger, older, newer, or official index as authoritative;
- allow users and independent clients to inspect the differences;
- refer canonical questions to the owning domain's records and evidence.

A conflict may result from different scope, timing, disclosure policy, ranking, or source interpretation rather than malicious behavior.

### 72.4 Stale or unavailable sources

If a source becomes unavailable:
- retain the last known source reference and its time context;
- mark source-derived fields as stale or unverified as appropriate;
- do not silently promote cached values into current facts;
- preserve the index's historical snapshot where policy permits;
- rebuild or refresh when a valid source becomes available.

## 73. Independent operation, export, and federation

### 73.1 Independent index operation

An independent operator must be able to build a useful index without permission from the official Hub, subject to applicable disclosure and access rules.

The architecture SHOULD support:
- published record and query semantics;
- portable source references and canonical identities;
- exportable index data and provenance;
- independent rebuilding and replacement;
- multiple index operators and implementations;
- direct links to canonical records and source evidence;
- interoperability without a single mandatory index registry.

### 73.2 Export

Index export SHOULD include:
- index identity and declared scope;
- snapshot/version and source freshness;
- indexed records and canonical references;
- field mappings and transformation metadata;
- ranking configuration or declared ranking method;
- provenance and known limitations;
- disclosure-safe data only;
- export completeness and unsupported-field declarations.

Exporting an index does not transfer authority over canonical source records or grant permission to disclose restricted source data.

### 73.3 Rebuild and replacement

An index MUST be replaceable without changing canonical model/artifact identities or archive decisions.

A rebuild SHOULD be testable against:
- source coverage;
- identity/alias resolution;
- relationship preservation;
- disclosure filtering;
- freshness behavior;
- known omissions;
- query behavior and ranking declarations.

Different implementations may produce different result ordering while remaining semantically conformant, provided they preserve record distinctions, source attribution, status dimensions, and disclosure constraints.

### 73.4 Federation and cross-index search

Federated discovery MAY query multiple indexes or exchange references. It MUST preserve the identity and provenance of each contributing index and avoid presenting merged results as if they came from one complete authoritative source.

Federation SHOULD:
- retain per-index freshness and coverage;
- identify duplicate candidates without erasing source-specific records;
- disclose conflicting metadata and ranking;
- apply privacy and disclosure limits;
- avoid allowing one index to rewrite another index's source claims.

A federated result set is a combined view, not a consensus authority.

## 74. Privacy, disclosure, and access control

1. D-06 may index only fields that are public or explicitly authorized for the relevant audience and purpose.
2. Restricted evidence, personal data, private submissions, credentials, and confidential operational details MUST NOT enter public projections merely because they are present in a source record.
3. Search snippets, embeddings, autocomplete, facets, cached copies, and analytics are all disclosures and must follow the same applicable policy.
4. A field omitted from public search may still exist in a restricted canonical record; its absence from search must not be presented as non-existence.
5. Access-controlled indexes must not leak restricted record existence, sensitive field values, or private query context through timing, facets, counts, suggestions, or error messages beyond what policy permits.
6. Personalization and query analytics SHOULD minimize retained user data and MUST follow declared privacy policy.
7. Index export and federation must apply disclosure filtering before data leaves the authorized boundary.
8. A restriction or correction to a source field must propagate to derived projections within a policy-defined process, while preserving lawful audit/history without exposing restricted content.

## 75. Canonical operations and interface responsibilities

| Operation | Owner | Purpose | Required semantic result |
|---|---|---|---|
| RegisterIndex | D-06 | Register an index identity, operator, scope, and declared capabilities. | Index record; no canonical archive authority. |
| DeclareIndexCoverage | D-06 | Publish source classes, record types, fields, and known gaps. | Versioned coverage declaration. |
| IngestSourceRecord | D-06 | Ingest an eligible canonical or external source record. | Attributed projection with source/version/time context. |
| UpdateIndexProjection | D-06 | Refresh or replace a derived projection. | New projection version; source history retained. |
| RecordIndexingProvenance | D-06 | Record transformations, mapping, normalization, and source attribution. | Provenance linked to fields/records as material. |
| SearchRecords | D-06 | Query an index under declared filters and ranking mode. | Results with index/snapshot/freshness/source context. |
| ExplainSearchResult | D-06 | Explain match, ranking mode, and source context where supported. | Explanation with known limitations; no unsupported certainty. |
| GetIndexFreshness | D-06 | Inspect synchronization and source freshness. | Per-source/index freshness view. |
| GetIndexCoverage | D-06 | Inspect declared coverage and known omissions. | Scoped coverage declaration and observed ingestion gaps. |
| CompareIndexViews | D-06 | Compare snapshots or independent index results. | Differences with source and time context; no forced consensus. |
| ExportIndexData | D-06 | Export a disclosure-safe portable index representation. | Export with scope, provenance, freshness, and limitations. |
| RebuildIndex | D-06 | Rebuild from eligible source records. | New index snapshot with conformance evidence. |
| PublishIndexCorrection | D-06 | Correct an indexing/mapping/ranking error. | Append correction and reprocessing lineage. |
| RequestSourceCorrection | D-06 to source-owning domain | Ask the canonical owner to correct a source record. | Request reference; D-06 cannot edit the source record. |

D-06 operations MUST NOT mutate canonical records owned by other domains. If a source record is wrong, D-06 may correct its projection and submit a correction request to the canonical owner, but it must not rewrite the source record.

## 76. Index lifecycle and state transitions

| Transition/action | Trigger | Authority | Preconditions | Required effects and evidence |
|---|---|---|---|---|
| Index declared | Operator establishes a discovery service | Index operator / D-06 record | Identity, purpose, scope, and operator attribution available | Register index and initial coverage/capability declaration. |
| Source connected | A source is configured for ingestion | Index operator | Source access and disclosure conditions checked | Record source identity, access scope, and sync method. |
| Record ingested | Eligible source record received | D-06 | Source type, provenance, and disclosure eligibility assessed | Create projection with source/version/time context. |
| Projection updated | Source record changes or mapping is revised | D-06 | New source version or transformation identified | Append/replace projection version; retain lineage. |
| Snapshot published | Index state is made available | D-06/operator | Snapshot scope and freshness known | Publish snapshot identity, coverage, and limitations. |
| Stale/degraded | Source sync fails, freshness expires, or coverage degrades | D-06 assessment | Failure/age evidence available | Mark affected source/projection freshness; preserve last-known values as historical. |
| Conflict detected | Indexes or sources disagree | D-06 | Conflicting records and scopes identified | Preserve both views and compare provenance; no automatic authority selection. |
| Correction requested | Canonical source appears erroneous | D-06 | Source owner and correction evidence identified | Send correction request; retain local projection status. |
| Projection corrected | Source correction or index mapping correction accepted | D-06 or source owner within own authority | Corrected source/version or mapping rationale available | Publish new projection and correction lineage. |
| Rebuilt/replaced | Operator rebuilds or changes implementation | Index operator | Source/export data and mappings available | New snapshot; canonical identities and decisions unchanged. |
| Index retired | Operator ceases operation | Index operator | Retirement status and final export/notice where feasible | Preserve historical index identity/snapshots where policy permits; no effect on source records. |

A failure to ingest, query, or refresh MUST NOT be interpreted as a source record being deleted or a model no longer existing.

## 77. Conflict, partial, and failure semantics

Implementations MUST handle at least:

- Source record exists but is not indexed: index omission is not evidence of non-existence.
- Index result has no canonical record reference: mark it as an external/unresolved record, not as a Tessera archive record.
- Index is stale while the canonical source has changed: expose freshness and do not claim current source status.
- Source is unavailable: retain last-known data with its observation time and stale status.
- Two indexes map the same name to different models: preserve the conflict; do not merge by name alone.
- One index merges a derivative with its base model: preserve source records and expose the index's grouping as a derived view, not canonical identity.
- Duplicate submissions inflate popularity: ranking should use declared duplicate-aware and abuse-aware policy; retain provenance.
- Ranking is manipulated by coordinated accounts: expose relevant uncertainty and avoid treating activity volume as independent corroboration.
- Sponsored result appears: identify sponsorship and promoting party distinctly from organic ranking.
- Restricted evidence appears in a public source feed: apply D-08 disclosure policy before indexing or generating snippets/embeddings.
- Rights are unknown: do not display a positive redistribution claim or infer download permission.
- Admission state changes: refresh the projection from D-01; D-06 does not make the decision.
- Preservation state changes: refresh from D-04 and retain observation freshness; index presence is not proof.
- Integrity finding conflicts: expose the scoped finding and source; do not replace it with a ranking or popularity score.
- Search backend partially unavailable: distinguish partial service from an empty result set.
- Query parser does not support a requested operator: disclose unsupported behavior rather than silently dropping it.
- Pagination or resource limits truncate results: disclose continuation/limit semantics where material.
- Export omits unsupported fields: state the omissions and preserve references where possible.
- Rebuild changes ranking: retain the new ranking method/version and avoid rewriting the historical snapshot.
- Correction affects derived fields: update projections and preserve correction lineage; request canonical correction where necessary.
- Federated indexes disagree: retain per-index source/freshness and do not manufacture consensus.
- Index operator retires: independent indexes and canonical source records remain unaffected.

## 78. Required conformance cases

An implementation conforming to this contract must demonstrate at least:

| Case | Expected behavior |
|---|---|
| Independent index built from exported records | Reproduces canonical identities and typed relationships within declared export scope. |
| Index is replaced | Canonical model/artifact identities and archive decisions remain unchanged. |
| Record exists but is omitted | Search absence is not represented as proof of non-existence. |
| Index contains external unresolved record | It is not presented as a canonical Tessera archive record. |
| Index has stale source data | Source/index freshness is visible; cached data is not called current. |
| Source unavailable | Last-known data is time-qualified and stale/unknown as appropriate. |
| Same name used by distinct models | Identity collision is preserved and not silently merged. |
| Alias maps to a model | Alias source and epistemic status are retained. |
| Derivative grouped with source | Grouping does not transfer identity, admission, rights, or verification. |
| Core admission changes | D-06 reflects the D-01 record; it cannot create or reverse admission. |
| Preservation observation changes | D-06 reflects D-04 freshness and scope; it cannot claim permanent availability. |
| Integrity mismatch recorded | Search does not hide or override it with popularity/ranking. |
| Rights unknown | Search does not infer public redistribution permission. |
| Restricted evidence in source feed | Public index, snippets, facets, and embeddings do not expose restricted fields. |
| Two indexes disagree | Both index views and provenance remain inspectable. |
| Ranking manipulated | Abuse controls and ranking provenance expose relevant limitations; no canonical truth is inferred. |
| Sponsored result | Sponsorship is visibly distinguished from organic relevance. |
| Query feature unsupported | Client receives explicit unsupported/partial semantics, not a misleading empty result. |
| Search service partially unavailable | Partial service is distinguishable from zero matches. |
| Export loses unsupported fields | Export reports omissions and retains source references where possible. |
| Index rebuilt with changed ranking | New snapshot/method is identified; old snapshot history remains. |
| Correction requested from source owner | D-06 cannot mutate the canonical source record. |
| Federated results merged | Per-index identity, source, freshness, and disagreement are retained. |
| Index operator retires | Canonical records and independent indexes remain usable. |

## 79. Traceability

This contract primarily supports:

- **IDX-001:** discovery remains separable from storage and preservation.
- **IDX-002:** indexes are independently buildable, exportable, and replaceable without changing canonical identities.
- **IDX-003:** results distinguish record existence, preservation, availability, verification, and access restrictions.
- **IDX-004:** source, freshness, coverage, and verification limitations remain inspectable; index presence is not authoritative proof.
- **UX-001 / UX-002 / UX-003 / UX-005 / UX-006:** accessible discovery through replaceable Hub/CLI/client interfaces with equivalent semantics and portability.
- **ARCH-001 / ARCH-004 / ARCH-006 / ARCH-007:** distinction between Core and Historical Registry, orthogonal status, evidence-backed selection, and representative historical coverage.
- **IDV-001–IDV-005:** canonical identity and provenance remain outside index authority; independent verification is supported.
- **ART-003 / ART-004 / ART-005:** derivative lineage, rights separation, and explicit missing/restricted components.
- **STR-001–STR-004 / STR-007:** discovery does not depend on a single provider and accurately reflects copy/retrieval evidence and limitations.
- **PRT-001 / PRT-002 / PRT-006:** no mandatory central index, portable records, and independent conformance.
- **SEC-001 / SEC-004 / SEC-005 / SEC-006:** untrusted index operators, privacy-preserving participation, disclosure limits, and honest failure behavior.
- **EVD-001 / EVD-002 / EVD-003 / EVD-005:** attributed claims, provenance, corrections, and conflicting findings.
- **GOV-003 / GOV-004:** resistance to capture and transparency around conflicts and influence.

No new requirement identifiers are introduced. The existing IDX requirements are the direct traceability anchors; any additional requirements must be reconciled against the matrix before IDs are assigned.

## 80. Open design and technical decisions

The following remain open:
- search retrieval approach (lexical, semantic, structured, graph, hybrid, or combinations);
- ranking objectives, personalization policy, and explainability depth;
- index federation and source synchronization mechanisms;
- index snapshot and export representation;
- alias/entity-resolution methods and confidence handling;
- duplicate and spam detection techniques;
- query privacy and analytics retention policy;
- freshness windows and source-specific synchronization expectations;
- multilingual tokenization, normalization, and relevance evaluation;
- public versus restricted index separation;
- ranking audit and independent comparison procedures;
- scale, latency, availability, and resource limits;
- search quality and accessibility evaluation methodology.

These decisions must be evaluated against interoperability, privacy, independence, correctness, and user autonomy. No search engine, ranking model, vector database, index protocol, or hosting provider is selected here.

## 81. Status and limitations

This contract defines the semantic responsibilities and guarantees of discovery and indexing. It does not claim that any current Tessera index is complete, neutral, fresh, independently operated, or resistant to manipulation.

The key guarantee is bounded authority: an index may help users find records and explain its own view, but canonical identity, archive admission, preservation, integrity, provenance, rights, disclosure, and execution remain owned by their respective domains.

This contract completes the initial domain-contract pass. The next step is an architecture-wide review of consistency, gaps, dependencies, and unresolved decisions—not another automatic expansion of the document set.


# Contract 6 — Protocol & Decentralized Coordination

## 82. Purpose and boundary

This contract defines the minimum shared rules that allow independent Tessera-compatible participants to exchange references and observations, discover one another, and coordinate permitted network activity without depending on a Tessera-operated central server or mandatory gateway.

It specifies protocol responsibilities and semantic boundaries, not a complete wire protocol. Message encoding, transport, peer-discovery technology, cryptographic suite, consensus mechanism, and network topology remain open technical decisions.

The protocol coordinates exchange; it does not become the authority for the records being exchanged.

## 83. Core invariants

1. Core network functions must remain usable without a mandatory first-party service (PRT-001).
2. Protocol behavior and data-exchange semantics must be openly specified and independently implementable (PRT-002).
3. Protocol rules, institutional policy, application behavior, and local operator policy remain separate (PRT-003).
4. Compatibility is preserved by default where feasible; breaking changes are explicit, versioned, justified, and historically documented (PRT-004).
5. Participants tolerate intermittent connectivity, partial failure, delayed or reordered messages, and independent outages; global instantaneous consistency is not assumed (PRT-005).
6. Conformance must be testable without exclusive reliance on an official implementation or proprietary tool (PRT-006).
7. A peer's announcement is an attributed claim or observation, not proof of identity, integrity, preservation, availability, rights, or correctness.
8. No participant, peer count, index, gateway, or first-party operator becomes a universal source of truth.
9. Protocol participation does not grant authority to change canonical records owned by D-01 through D-12.
10. Local operators may apply local resource, safety, and access policies, provided they do not misrepresent those policies as universal protocol rules.

## 84. Participants, exchanged information, and authority

Protocol participants may include independent archive operators, storage/retrieval operators, index operators, publishers, clients, researchers, and other compatible services. A participant may implement more than one role, but its authority remains role- and operation-specific.

The protocol may carry or reference:
- protocol version and capability declarations;
- participant and service endpoint references;
- canonical record identifiers and portable record references;
- model, version, artifact, and release announcements;
- index/source announcements and freshness metadata;
- preservation-copy and retrieval observations;
- integrity/provenance evidence references;
- replication or retrieval requests and scoped responses;
- correction, conflict, and withdrawal notices;
- conformance and compatibility declarations.

Exchanged messages MUST preserve origin attribution, scope, relevant time context, and available integrity/provenance references. A receiving participant may validate message structure and record its own observation, but must not silently promote a remote assertion into a canonical finding.

**Authority remains with domain owners:**
- D-03 owns canonical identity and publisher/release verification records.
- D-04 owns copy, retrieval, and preservation-operation observations.
- D-06 owns each index's projections, ranking, and freshness.
- D-08 owns authorization and disclosure constraints.
- D-09 owns evidence lineage and epistemic assessments.
- D-01 owns archive admission and archive-record decisions.
- D-11 owns governance and institutional policy records.
- D-05 owns protocol semantics, versions, and conformance definitions—not the records exchanged under them.

## 85. Minimum protocol interaction semantics

A conforming protocol design must define interoperable semantics for the following interaction classes:

| Interaction | Minimum expected behavior |
|---|---|
| Capability/version exchange | Participants declare supported protocol versions and capabilities; unsupported features are explicit. |
| Participant/service announcement | Announcement is attributed, time-qualified, and treated as a claim until assessed. |
| Record/reference exchange | Canonical identifiers and source references are preserved; receiving a reference does not imply receiving the underlying artifact. |
| Record/observation synchronization | Updates retain origin, version, and ordering context where available; delayed or duplicate delivery is safe. |
| Retrieval/replication coordination | Requests identify exact artifact scope and permitted action; responses distinguish accepted, pending, partial, complete, failed, and unsupported outcomes. |
| Correction/conflict exchange | Conflicting assertions and corrections remain attributable and historically inspectable; no silent overwrite or global majority rule. |
| Conformance discovery | Implementations can identify the protocol profile and applicable conformance requirements they claim to support. |

Messages should be bounded and validated before expensive processing. Implementations must define resource limits, request correlation, duplicate/replay handling, and safe behavior for malformed or unsupported messages. Protocol messages should reference large artifacts or evidence where practical rather than requiring every participant to relay entire payloads.

## 86. Failure, consistency, and version behavior

The protocol must define behavior for:
- delayed, duplicated, reordered, or replayed messages;
- network partitions and peers that disappear or return with stale state;
- conflicting announcements or observations;
- partial transfers and ambiguous timeouts;
- incompatible protocol versions or unsupported capabilities;
- malicious peers, malformed payloads, request floods, and resource exhaustion;
- unavailable discovery services, gateways, or individual indexes.

Required semantics:
- distinguish message receipt from validation, acceptance, and completion of the requested operation;
- make retries safe through stable operation/request references or equivalent deduplication semantics;
- retain source and time context when reconciling delayed observations;
- expose conflicts rather than resolving them by peer count or first-arrival order alone;
- permit local progress during partitions where safe, while making incomplete knowledge explicit;
- avoid claiming that a participant's view is globally complete;
- support explicit version negotiation and documented unsupported behavior;
- preserve historical protocol and message interpretation context when versions evolve.

Protocol evolution must identify compatibility expectations, migration paths, and the status of deprecated behavior. A breaking change must not silently reinterpret previously recorded canonical data.

## 87. Operations, conformance, and limitations

D-05 is responsible for the protocol-level operations and specifications, including:
- `NegotiateProtocolVersion`;
- `AdvertiseCapabilities`;
- `AnnounceParticipantOrService`;
- `ExchangeRecordReferences`;
- `ExchangeScopedObservations`;
- `CoordinateRetrievalOrReplication`;
- `ExchangeCorrectionOrConflictNotice`;
- `ValidateProtocolMessage`;
- `GetConformanceProfile`.

These names define semantic operation classes, not final API or wire names. Domain operations remain executed and authorized by their owning domains; D-05 does not become a proxy with universal authority.

A conformance suite must at minimum test independent implementations, version negotiation, malformed and oversized messages, duplicate/replayed requests, delayed and reordered updates, partition/reconnection behavior, conflicting observations, partial transfer, unavailable peers, and operation outcomes that remain ambiguous after timeout.

**Traceability:** PRT-001 through PRT-006; SEC-001 and SEC-006; IDX-004; UX-002 and UX-003; IDV-005; GOV-001 and GOV-006.

No new requirement identifiers are introduced. This contract does not select a transport, peer-discovery method, consensus system, message encoding, cryptographic algorithm, or topology. It does not claim that a functioning decentralized network currently exists; that requires implementation and independent conformance evidence.
