# Tessera — Logical Data Model & Lifecycle State Machines

**Status:** Initial logical data model and lifecycle baseline  
**Version:** 0.1  
**Decision state:** Logical entities, relationships, and lifecycle semantics are architecture proposals derived from accepted strategy and existing architecture baselines. They are not finalized schemas, database tables, API payloads, protocol messages, or implementation decisions.

**Companion documents:**
- `docs/architecture/architecture-baseline.md`
- `docs/architecture/requirements-taxonomy-and-traceability.md`
- `docs/architecture/system-context-and-trust-boundary-model.md`
- `docs/architecture/domain-responsibility-and-interface-map.md`
- `docs/architecture/threat-model-and-failure-analysis.md`

## 1. Purpose

This document defines the logical information Tessera must represent and the lifecycle semantics that govern how that information changes over time.

It addresses a foundational architecture problem: Tessera must preserve not only model files, but also the distinctions, relationships, evidence, decisions, observations, and uncertainty required to interpret those files correctly years later.

The model must prevent several dangerous forms of state conflation:
- a model is not the same thing as a version or an artifact;
- an artifact's identity is not its storage location;
- a digest match is not publisher authenticity;
- archive admission is not a rights grant;
- preservation is not current retrievability;
- index presence is not archive status;
- a publisher assertion is not an independent finding;
- an execution result is not proof of reproducibility;
- a correction is not permission to erase the earlier record.

This is a logical model. It does not select a database, serialization format, identifier syntax, event store, graph engine, protocol, or cryptographic mechanism.

## 2. Modeling principles

1. **Stable identity:** entities that must be referenced over time receive stable logical identities independent of names, locations, and providers.
2. **Distinct concepts:** model, version, artifact, publisher, release, evidence, archive record, copy, and observation remain separate.
3. **Append-preserving history:** material assertions, decisions, observations, and corrections retain lineage. Current views may be derived, but must not destroy history.
4. **Evidence before conclusion:** a record identifies who asserted or observed what, how, when, under which scope, and with what limitations.
5. **Orthogonal status dimensions:** unrelated properties must not be compressed into one universal status.
6. **Explicit uncertainty:** unknown, missing, stale, conflicting, disputed, restricted, and unverifiable are valid representable states.
7. **Domain ownership:** every authoritative record type has one logical owning domain; other domains may maintain derived views.
8. **Portable interpretation:** records should remain understandable and exportable without the official Hub or a single proprietary implementation.
9. **Minimal canonical core:** canonical records contain stable facts and references; volatile provider-specific and presentation data should remain separable.
10. **No inferred rights:** identity, integrity, availability, admission, and public visibility do not imply permission to redistribute or execute.

## 3. Canonical logical entities

The following are conceptual entities, not a final class hierarchy. Some may later be represented as records, events, value objects, or linked documents.

### 3.1 Model

Represents the continuing logical model lineage or project across releases.

**Core attributes**
- stable model identifier;
- canonical and alternative names;
- description and declared purpose;
- known publisher/contributor relationships;
- creation and historical context where evidenced;
- links to versions;
- lifecycle and historical notes.

**Ownership:** D-03 owns identity relationships; D-09 may hold interpretive and historical evidence. D-06 maintains searchable projections.

**Invariant:** renaming, changing hosting platforms, or publishing a new version does not create a new model identity by itself.

### 3.2 Model Version / Release

Represents a distinct release or version associated with a model.

**Core attributes**
- stable version/release identifier;
- parent model reference;
- publisher's version label;
- release source and publication claims;
- release date assertions and their time context;
- associated artifact references;
- supersession or continuation relationships where evidenced.

**Ownership:** D-03 for identity and release evidence; D-09 for contextual claims.

**Invariant:** a publisher's version label is descriptive evidence, not a globally unique identity by itself. Two different releases with the same label must remain distinguishable.

### 3.3 Artifact

Represents a specific digital object or exact byte sequence relevant to a model release.

Examples include weight files, tokenizer files, configuration, adapters, code, documentation, datasets, and packaged components.

**Core attributes**
- stable artifact identifier;
- byte-level integrity references, including algorithm and digest as evidence;
- media/format information where known;
- size and component role;
- source acquisition context;
- relation to a model version;
- artifact status and known limitations.

**Ownership:** D-02 captures intake facts and manifests; D-03 owns identity relationships and integrity/provenance findings.

**Invariant:** an artifact's identity is not its filename, URL, storage key, or provider address. A new byte sequence is a distinct artifact, even if it is given the same filename.

### 3.4 Artifact Manifest and Completeness Assessment

Describes the contents and relationships of a package or release without asserting that every dependency is present.

**Core attributes**
- manifest identity and version;
- parent version/package reference;
- component entries and roles;
- required, optional, external, or unknown dependencies;
- missing, restricted, or unavailable components;
- inspection method and tool context;
- completeness assessment and limitations.

**Ownership:** D-02.

**Invariant:** a manifest is a claim or inspection result with scope. It must not imply completeness beyond the components and methods actually assessed.

### 3.5 Publisher / Contributor Identity

Represents a person, organization, project, or other attributed source associated with a publication or contribution.

**Core attributes**
- identity reference and type;
- names and aliases as attributed;
- source of identity claim;
- relevant keys or accounts as separate credentials;
- relationships and time-bounded control assertions;
- dispute, compromise, or transition history.

**Ownership:** D-03 for publisher/release identity relationships; D-08 for credential and authorization policy.

**Invariant:** a publisher identity is not identical to a login account, key, social profile, or legal person unless evidence supports that relationship. A key proves only scoped control of that key.

### 3.6 Claim, Evidence Record, and Verification Finding

These are related but distinct concepts.

**Claim** — an attributed statement, such as “this release was published by X,” “this dataset was used,” or “this license applies.”

**Evidence Record** — the preserved source material, observation, reference, or processing result relevant to a claim.

**Verification Finding** — an assessment by a verifier using a stated method and evidence set.

**Core attributes**
- stable record identifier;
- claim type and subject;
- asserting or observing party;
- source reference and acquisition context;
- event time, observation time, ingestion time, and publication time where available;
- method/tool/version and scope;
- supporting, contradicting, or related evidence references;
- confidence/uncertainty expression appropriate to the evidence;
- disclosure classification and access constraints;
- correction, dispute, and supersession relationships.

**Ownership:** D-09 owns evidence and evaluation records; D-03 owns identity and release verification findings; D-08 owns disclosure classifications and authorization policy.

**Invariant:** preserving an evidence record proves that the record is retained, not that its claim is true. A verification finding must not rewrite the original claim.

### 3.7 Archive Record

Represents Tessera's record concerning a model/version/artifact in the archival system.

It must support both:
- **Core Model Collection:** artifacts actually accepted for preservation, with explicit preservation scope and evidence;
- **Historical Registry:** historically significant records for which model files are not retained or cannot be redistributed.

**Core attributes**
- archive record identifier;
- referenced model, version, and artifact identities;
- record class: Core Model Collection or Historical Registry;
- admission decision and rationale;
- preservation scope and known omissions;
- relevant rights/access assertions without turning them into inferred grants;
- current derived status and full decision history;
- links to copy observations and evidence.

**Ownership:** D-01.

**Invariant:** a Historical Registry record must never imply that Tessera possesses, preserves, or can redistribute files that it does not actually retain.

### 3.8 Intake Case

Represents a submission and its processing history before and during consideration for preservation.

**Core attributes**
- intake case identifier;
- submitting actor and authorization scope;
- received artifacts and captured source context;
- declared metadata and rights information;
- validation and completeness results;
- security inspection outcomes;
- unresolved issues and reviewer actions;
- final disposition and links to canonical records.

**Ownership:** D-02.

**Invariant:** intake completion does not imply archive admission, public distribution, or execution permission.

### 3.9 Preservation Copy and Copy Observation

A **Preservation Copy** is a claimed or established retained instance of an artifact under a particular operator/provider and storage context.

A **Copy Observation** is a time-scoped assertion or test result about that copy.

**Core attributes**
- copy reference;
- artifact identity and expected integrity reference;
- operator/provider and storage-system reference;
- known ownership, infrastructure, jurisdiction, and dependency relationships where available;
- copy creation/last-known observation context;
- observation source, method, result, and freshness;
- integrity and retrievability results as separate fields.

**Ownership:** D-04.

**Invariant:** a storage receipt, identifier, or operator assertion is not equivalent to a recent successful retrieval and integrity check.

### 3.10 Retrieval, Replication, Recovery, and Migration Operation

Represents an operation and its outcomes, including partial completion and failure.

**Core attributes**
- operation identifier and type;
- requested artifact and source/destination references;
- initiating actor and authorization scope;
- start/end and event-time context;
- transfer progress and partial state;
- integrity checks and verification results;
- transformations, if any;
- errors, retries, and recovery actions;
- final outcome and evidence.

**Ownership:** D-04.

**Invariant:** a failed or interrupted operation remains part of the operational history; it must not be represented as success merely because some bytes were transferred.

### 3.11 Evaluation Record

Represents an assessment of a model, version, artifact, dataset, or behavior under defined conditions.

**Core attributes**
- evaluation identifier;
- exact subject identities;
- evaluator and source;
- method, benchmark, data, and version references;
- environment, runtime, configuration, and resource context;
- results, uncertainty, limitations, and conflicts;
- contamination/leakage disclosures where known;
- reassessment and reproduction relationships.

**Ownership:** D-09; D-10 contributes execution observations where relevant.

**Invariant:** an evaluation result is not a universal property of a model; it is evidence under stated conditions.

### 3.12 Execution Record

Represents a model execution request and its observed outcome through a local or external runtime.

**Core attributes**
- execution identifier;
- exact model/artifact references;
- runtime/provider and environment references;
- input disclosure classification and external recipients;
- configuration, hardware, dependencies, and transformations where known;
- output references subject to privacy and retention policy;
- measurements, logs, and provider assertions;
- reproducibility classification and limitations.

**Ownership:** D-10, with D-08 controlling authorization/privacy and D-09 preserving selected evidence.

**Invariant:** execution records must not become a prerequisite for Core Archive identity, admission, or preservation.

### 3.13 Governance Decision and Policy Version

Represents an attributable decision made under a defined authority and policy context.

**Core attributes**
- decision identifier and type;
- authority domain and scope;
- responsible actor/process;
- applicable policy and protocol versions;
- evidence and rationale;
- conflict/recusal and review information where applicable;
- effective-time assertion and publication context;
- supersession and appeal history.

**Ownership:** D-11. D-01 references archive admission decisions; D-05 references protocol decisions.

**Invariant:** an institutional policy decision does not automatically become a protocol rule or grant authority over independent operators.

### 3.14 Index Projection

A derived, replaceable representation of canonical records for discovery.

**Core attributes**
- index identity and operator;
- source records and source versions;
- indexed fields and transformation/ranking method;
- freshness and coverage information;
- query result context;
- known omissions and verification limits.

**Ownership:** D-06.

**Invariant:** an index projection is never the sole canonical authority for model identity, archive admission, copy state, or evidence truth.

### 3.15 Rights and Disclosure Assertion

Represents an attributed statement or assessment about licensing, access restrictions, personal data, contributor rights, or redistribution conditions.

**Core attributes**
- subject and scope;
- asserting party and source;
- license/rights reference and version where known;
- geographic or temporal scope where material;
- status: declared, inferred, unknown, disputed, restricted, or assessed;
- evidence and review history;
- separate permissions for retention, access, download, redistribution, and execution.

**Ownership:** D-09 preserves claims/evidence; D-08 defines and enforces disclosure boundaries; D-01 references relevant preservation constraints.

**Invariant:** rights status must not be inferred from availability, archive admission, publisher disappearance, or a successful download.

## 4. Entity relationships

The following is a conceptual relationship map. Cardinalities are intentionally expressed as minimum logical expectations, not fixed database constraints.

| Relationship | Meaning | Important constraint |
|---|---|---|
| Model → Model Version | A model lineage has one or more releases/versions | A version remains separately identifiable |
| Model Version → Artifact | A release references one or more artifacts | One artifact may be referenced by multiple records only with explicit identity evidence |
| Model Version → Manifest | A version may have one or more manifests | Manifest scope and inspection method are retained |
| Manifest → Component | A manifest describes components and dependencies | Missing/external components are explicit |
| Publisher → Release Claim | A publisher identity is associated with claims | Attribution is not automatically verified |
| Claim → Evidence Record | Evidence supports, contradicts, contextualizes, or derives a claim | Source lineage and relation type are retained |
| Evidence → Verification Finding | A verifier assesses evidence under a method | Finding does not overwrite source evidence |
| Archive Record → Model/Version/Artifact | An archival record concerns identified entities | Core Collection and Historical Registry are distinguished |
| Archive Record → Admission Decision | A decision governs archive inclusion/status | Decision authority and rationale are recorded |
| Artifact → Preservation Copy | An artifact may have multiple copies | Copies do not create new artifact identities |
| Preservation Copy → Copy Observation | A copy has time-scoped observations | Stale observations remain historical, not current proof |
| Operation → Artifact/Copy | Operations act on identified artifacts and copies | Partial/failure outcomes are preserved |
| Evaluation → Model/Version/Artifact | An evaluation assesses an exact subject | Conditions and method are mandatory context |
| Execution Record → Artifact/Runtime | An execution uses an exact artifact and environment | Provider assertions remain attributed |
| Canonical Records → Index Projection | Indexes derive searchable views | Index can be rebuilt/replaced |
| Governance Decision → Policy Version | A decision is made under a policy/version | Authority scope is explicit |

### 4.1 Relationship rules

- Relationships must be typed; a generic “related to” edge is insufficient for critical lineage.
- A relation may be asserted, observed, verified, disputed, or inferred; its epistemic status must be visible.
- Many-to-many relationships are permitted where supported by evidence, but must not imply shared ownership or common origin without evidence.
- A derivative is a separate artifact with an explicit derivation relationship; it does not inherit all properties of its source.
- Deletion or unavailability of a source endpoint must not erase the relationship record or its historical evidence.
- Derived projections must retain references to the canonical records and versions from which they were produced.

## 5. Status model: orthogonal dimensions, not one global status

A single status such as “verified,” “archived,” or “available” is insufficient and dangerous. Tessera should represent status as a set of independent dimensions.

| Dimension | Example values | What it answers | What it does not prove |
|---|---|---|---|
| Record class | Core Model Collection; Historical Registry | What kind of archive record exists? | Current file availability |
| Admission | Candidate; Under Review; Accepted; Rejected; Withdrawn/Closed | What is the decision state? | Rights or integrity |
| Preservation | Not in scope; Planned; Copying; Preserved with evidence; At Risk; Recovery Required; Unknown | What is the archive's preservation assessment? | Immediate retrieval success |
| Copy observation | Declared; Observed; Integrity Checked; Stale; Missing; Conflicting; Unknown | What is known about a specific copy? | Whole-archive durability |
| Retrieval | Not Attempted; In Progress; Complete; Partial; Failed; Stale Observation | What happened in a retrieval attempt? | Publisher authenticity |
| Integrity | Unknown; Match; Mismatch; Incomplete; Not Applicable | Do bytes match a reference? | Origin, safety, or legality |
| Provenance | Unknown; Claimed; Corroborated; Verified within scope; Conflicting; Disputed | What is known about origin/lineage? | Behavioral safety or rights |
| Authenticity | Unassessed; Supported; Not Supported; Compromised; Conflicting; Unknown | What supports the release attribution? | Byte integrity unless separately checked |
| Rights/access | Unknown; Declared; Restricted; Permitted within scope; Disputed; Assessed | What permissions or restrictions are evidenced? | Permission outside stated scope |
| Completeness | Not Assessed; Complete within declared scope; Incomplete; External Dependencies; Unknown | What components were assessed? | Semantic usability |
| Execution | Not Tested; Executable in stated environment; Failed; Unsupported; Unknown | Was execution observed under conditions? | Reproducibility or safety |
| Disclosure | Public; Restricted; Confidential; Personal/Sensitive; Mixed | How may information be disclosed? | Legal basis by itself |
| Evidence quality | Unassessed; Limited; Corroborated; Conflicting; Reassessed | What is the evidentiary state? | Universal truth |

Values above are illustrative. Final vocabularies and transition rules must be normalized during schema and interface design.

### 5.1 Required distinctions in user-facing status

At minimum, user interfaces and machine outputs must not collapse:
- accepted for preservation vs. currently retrievable;
- copy declared vs. recently observed;
- integrity match vs. publisher authenticity;
- source claim vs. independent verification;
- public record vs. unrestricted redistribution;
- package completeness vs. successful execution;
- execution success vs. exact reproducibility;
- current assessment vs. historical assessment.

## 6. Lifecycle state machines

The lifecycles below are independent but related. They must not be merged into a single “model status” state machine.

### 6.1 Intake lifecycle

**Owner:** D-02  
**Primary records:** Intake Case, captured submission, manifest, completeness assessment.

`Received → Captured → Inspecting → Assessed → Dispositioned`

Possible outcomes from assessment:
- **Accepted for further review:** intake evidence is sufficiently captured for downstream consideration.
- **Needs information:** required context is missing or ambiguous; the case remains open.
- **Rejected at intake:** malformed, abusive, out of scope, or otherwise unsuitable for further processing under published intake rules.
- **Withdrawn/closed:** submitter or authorized process closes the case, subject to retained evidence and applicable policy.

Rules:
1. Receipt does not mean successful validation.
2. Successful validation does not mean archive admission.
3. Intake rejection does not silently delete material evidence already required for security, audit, or dispute handling.
4. Parsing and inspection must not require execution of submitted artifacts.
5. Partial submissions and external dependencies must be explicit.

### 6.2 Archive admission lifecycle

**Owner:** D-01  
**Primary records:** Archive Record, admission decision, rationale, reassessment history.

`Candidate → Under Review → Decision Recorded`

Decision outcomes:
- **Accepted — Core Model Collection:** the archive accepts a defined preservation scope for actual artifact files.
- **Registered — Historical Registry:** the archive records historical significance without claiming to retain or redistribute the model files.
- **Rejected:** the candidate is not admitted, with a reason and evidence scope recorded as appropriate.
- **Deferred:** decision is postponed pending evidence, capacity, rights review, or another stated condition.

After acceptance/registration, the record may receive append-only reassessment events:
- reaffirmed;
- scope amended;
- preservation risk changed;
- rights/access assessment changed;
- evidence corrected or disputed;
- preservation interrupted or recovery required.

Rules:
1. Acceptance into the Core Model Collection triggers the previously accepted public-download direction, subject to accurately represented rights and applicable restrictions; this must not be generalized to all platform uploads.
2. Historical Registry status must never imply retained files.
3. A reassessment does not erase the original admission decision.
4. Loss of a provider or copy changes preservation observations, not the historical fact of admission.
5. A rights dispute must be represented distinctly from integrity or preservation status.

### 6.3 Preservation lifecycle

**Owner:** D-01, operational evidence by D-04  
**Primary records:** Archive Record, Preservation Copy, Copy Observation, continuity assessment.

Conceptual preservation states:
- **Not in preservation scope**
- **Planned**
- **Initial preservation in progress**
- **Preserved with recorded evidence**
- **At risk**
- **Recovery required**
- **Partially recovered**
- **Preservation status unknown**

Rules:
1. “Preserved with recorded evidence” must state what is preserved, where known, and what checks support the assessment.
2. A single copy may be a valid copy but does not establish independent redundancy.
3. A stale observation must not be represented as a current availability guarantee.
4. Loss of one copy triggers reassessment; it does not imply that all copies are lost.
5. No state claims absolute or permanent survival.

### 6.4 Copy and observation lifecycle

**Owner:** D-04  
**Primary records:** Preservation Copy and Copy Observation.

A copy may be:
- proposed;
- creation requested;
- transfer in progress;
- observed as stored;
- integrity checked;
- stale/unobserved;
- unavailable/missing;
- integrity mismatch;
- retired by its local operator.

These states describe a particular copy and do not directly determine the global archive status.

Each observation is immutable as historical evidence and records:
- observer/source;
- subject copy and artifact;
- method and scope;
- time context and freshness;
- outcome and limitations.

A later successful check does not erase an earlier failure; both remain part of the copy history.

### 6.5 Retrieval lifecycle

**Owner:** D-04  
**Primary record:** Retrieval Operation.

`Requested → Resolving Sources → Transferring → Validating → Completed / Partial / Failed`

Rules:
1. Partial bytes are not a complete successful retrieval.
2. Integrity validation is a distinct step after transfer.
3. Source unavailability, timeout, permission denial, and integrity mismatch are different outcomes.
4. A retry creates a linked attempt or continuation record; it does not overwrite the earlier failure.
5. The client must receive the exact artifact identity and verification result.

### 6.6 Integrity verification lifecycle

**Owner:** D-03, using evidence from D-02/D-04.

`Unassessed → Verification Requested → Evidence Evaluated → Finding Recorded`

Possible findings:
- match within stated reference and method;
- mismatch;
- incomplete input;
- insufficient reference evidence;
- conflicting references;
- unsupported verification method;
- not verifiable.

Rules:
1. A match is scoped to exact bytes and the reference used.
2. It does not establish publisher identity, authorization, rights, safety, or quality.
3. Findings must retain method/tool/version and relevant context.
4. New evidence creates a new finding or reassessment; it does not rewrite history.

### 6.7 Provenance and authenticity lifecycle

**Owner:** D-03, supported by D-09.

A claim may move through:
- asserted;
- evidence attached;
- under assessment;
- supported within scope;
- contradicted;
- disputed;
- superseded or historically retained;
- unknown/unverifiable.

Rules:
1. Claims remain attributable to their source.
2. Multiple copies of one upstream claim are not independent corroboration.
3. Key compromise or publisher identity transitions are recorded as scoped historical events.
4. A finding may be revised when new evidence appears, preserving earlier findings and reasons.
5. No single binary trust label should erase evidence conflicts.

### 6.8 Migration lifecycle

**Owner:** D-04, with D-02/D-03/D-09 as needed.

`Proposed → Planned → Source Verified → Transferring/Transforming → Destination Verified → Recorded`

Possible outcomes:
- completed without byte transformation;
- completed with documented transformation;
- partial;
- failed;
- rolled back to a verified source;
- abandoned with reason.

Rules:
1. Source identity remains available.
2. Any transformed output receives a distinct artifact identity and derivation record.
3. Destination verification must use the applicable integrity reference and document whether byte equality or semantic assessment is intended.
4. Metadata, evidence, and rights context must be carried forward or explicitly marked missing.
5. Migration success must not imply that all historical semantics were preserved.

### 6.9 Evidence and evaluation lifecycle

**Owner:** D-09.

`Captured/Submitted → Contextualized → Assessed (optional) → Published/Restricted → Reassessed/Corrected`

Rules:
1. Submission and publication do not imply endorsement.
2. Evidence may remain unassessed or disputed.
3. Corrections append new context and preserve the original record.
4. Evaluations reference exact model/version/artifact and the conditions under which they were produced.
5. A result may be superseded for current interpretation while remaining historically relevant.

### 6.10 Execution lifecycle

**Owner:** D-10.

`Requested → Authorized → Environment Resolved → Running → Result Recorded`

Possible outcomes:
- succeeded;
- failed;
- cancelled;
- partial;
- provider unavailable;
- authorization denied;
- result not independently verifiable.

Rules:
1. Authorization and external data disclosure must be resolved before sensitive inputs are sent to a provider.
2. The exact artifact and runtime context must be recorded to the extent known.
3. Execution success does not prove exact reproducibility.
4. Provider assertions remain attributed.
5. Execution failure or provider exit must not affect preservation state.

## 7. Event and history semantics

The logical model should preserve material changes as attributable records rather than relying only on mutable current-state fields.

An event/record should, where applicable, include:
- stable event identifier;
- event type and subject references;
- actor or source attribution;
- authority and authorization scope;
- event-time assertion and observation/ingestion time;
- applicable schema, policy, protocol, or tool version;
- evidence references;
- outcome and uncertainty;
- relation to prior, corrected, superseded, or disputed records;
- disclosure classification.

### 7.1 Time fields must remain distinct

At minimum, distinguish:
- **Event time:** when the source claims the event occurred.
- **Observation time:** when an observer detected or measured it.
- **Ingestion time:** when Tessera or another system received the record.
- **Publication time:** when the record became available to others.

Do not treat any one timestamp as universally authoritative. Preserve source and uncertainty where material.

### 7.2 Corrections and supersession

- Corrections append a new record referencing what is corrected and why.
- Supersession changes which record is preferred for a stated purpose; it does not erase the superseded record.
- Conflicting claims may coexist without a forced winner.
- A derived current view must be reproducible from retained history and documented rules where feasible.
- Deletion of a local or externally hosted source must not erase the preserved fact that a source was previously observed, while respecting disclosure and retention restrictions.

## 8. Canonical ownership and derived views

| Entity / record family | Logical owner | Permitted derived users |
|---|---|---|
| Model/version/artifact identity relationships | D-03 | D-01, D-02, D-04, D-06, D-07, D-09, D-10 |
| Intake cases, manifests, completeness assessments | D-02 | D-01, D-03, D-07, D-09 |
| Publisher/release claims and verification findings | D-03 | D-01, D-06, D-07, D-09, D-10 |
| Core Archive records and admission decisions | D-01 | D-04, D-06, D-07, D-09, D-12 |
| Copy, retrieval, replication, recovery, migration observations | D-04 | D-01, D-06, D-07, D-09, D-12 |
| Protocol specifications and conformance records | D-05 | All relevant domains |
| Index projections and query snapshots | D-06 | D-07 and independent clients |
| Authorization policies and disclosure classifications | D-08 | All operation-owning domains |
| Evidence and evaluation records | D-09 | D-01, D-03, D-06, D-07, D-10, D-11 |
| Execution records and runtime observations | D-10 | D-07, D-09, D-12 where appropriate |
| Governance and policy decision records | D-11 | D-01, D-05, D-07, D-09, D-12 |
| Cost and sustainability records | D-12 | D-01, D-04, D-11 |

A consuming domain may cache or index data, but must preserve source references, version/freshness, and the distinction between canonical records and derived values.

## 9. Core invariants and validation rules

The following invariants should be treated as foundational design constraints:

1. Every version resolves to a model identity or is explicitly unresolved.
2. Every artifact identity refers to a specific object under a defined identity rule.
3. Every derivative has its own identity and an explicit source/derivation relationship where known.
4. Every integrity finding identifies the exact artifact/reference and method scope.
5. Every release/authenticity claim remains attributable to its source.
6. Every Core Model Collection record identifies the artifact scope actually accepted for preservation.
7. Every Historical Registry record explicitly avoids implying retained files when none are retained.
8. Every preservation claim is supported by copy/observation evidence with freshness and limitations.
9. Every copy observation identifies the observer, subject, method, and time context.
10. Every retrieval operation distinguishes complete, partial, and failed outcomes.
11. Every migration preserves source identity and records any transformation.
12. Every evaluation references the exact subject and known experimental conditions.
13. Every execution record distinguishes provider assertion from independent verification.
14. Every rights/disclosure assertion has a source and scope; unknown is not equivalent to permitted.
15. Every material correction or reassessment preserves historical lineage.
16. Every index projection can be distinguished from its canonical sources.
17. Every privileged decision records authority scope and applicable policy/version.
18. Every derived status exposes freshness and uncertainty when these affect interpretation.

These invariants should become schema constraints, interface contract rules, and acceptance tests as the design is refined.

## 10. Traceability to existing requirements

| Model/lifecycle area | Existing requirements |
|---|---|
| Model, version, artifact identity | ARCH-002, ARCH-003, IDV-001 |
| Archive record and history | ARCH-001, ARCH-004, ARCH-005, ARCH-006 |
| Intake, manifest, completeness | ART-001, ART-002, ART-003, ART-005 |
| Rights and redistribution | ART-004, SEC-005, EVD-006 |
| Claims, evidence, verification | IDV-002, IDV-003, IDV-004, EVD-001, EVD-002, EVD-003 |
| Copy, retrieval, replication, migration | STR-001 through STR-007 |
| Protocol and portable records | PRT-001 through PRT-006 |
| Index projections and freshness | IDX-001 through IDX-004 |
| Client status and independent verification | UX-001 through UX-006, IDV-005 |
| Authorization and disclosure | SEC-001 through SEC-007 |
| Evaluation and research context | EVD-004 through EVD-007 |
| Execution records | EXE-001 through EXE-005 |
| Governance and decision history | GOV-001 through GOV-006 |
| Cost and continuity context | ECO-001 through ECO-004 |

The 12 additional requirements proposed in the threat model (SEC-008 onward, STR-008 onward, and related proposals) remain proposals until separately reconciled and added to the matrix. This document does not silently assign them final status.

## 11. Open design decisions

The following decisions remain open and must be evaluated after the logical model is validated:

- canonical identifier syntax and collision/alias handling;
- exact metadata and manifest schemas;
- whether canonical records are represented as immutable events, versioned documents, linked records, or a combination;
- serialization and interchange formats;
- evidence and provenance graph representation;
- status vocabulary normalization and compatibility policy;
- how to represent partial knowledge and conflicting assertions consistently;
- timestamp and ordering evidence formats;
- schema evolution and migration rules;
- record discovery and federation interfaces;
- privacy-preserving references for restricted evidence;
- retention and disclosure rules for sensitive operational records;
- the boundary between protocol-level canonical records and application-specific metadata.

No database, graph technology, event-sourcing architecture, identifier standard, serialization format, or cryptographic system is selected here.

## 12. Recommended next work

The six initial domain contracts now cover artifact identity and manifests, evidence and provenance, archive admission, preservation and retrieval, discovery and indexing, and protocol coordination. Do not expand this contract set automatically.

The next review should focus on lifecycle consistency at the points where state changes carry authority or user-visible consequences:

1. rights/disclosure changes after Core admission;
2. publisher-key compromise, revocation, and identity transitions;
3. copy degradation, recovery, and preservation-health reassessment;
4. conflicting or delayed observations across independent participants;
5. first-product workflows that cross intake, identity, archive, storage, discovery, and client domains.

Any remaining ambiguity should be recorded as a narrowly scoped open decision. Technology comparison follows only when the relevant semantic and operational constraints are clear.

## 13. Status and limitations

This is an initial logical data and lifecycle baseline derived from accepted strategic decisions and current architecture documents. It is not a finalized schema, protocol specification, database design, API contract, implementation, or validation report. Entity attributes and state vocabularies are illustrative until reviewed against concrete interoperability, privacy, rights, and operational requirements.
