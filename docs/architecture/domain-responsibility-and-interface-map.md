# Tessera — Domain Responsibility & Interface Map

**Status:** Initial logical domain and interface baseline  
**Version:** 0.1  
**Decision state:** Derived from accepted strategy, architecture baseline, requirements taxonomy, and system-context model. Domain responsibilities are proposed architecture boundaries; interface contracts are requirements, not finalized API or protocol specifications.

**Companion documents:**
- `docs/architecture/architecture-baseline.md`
- `docs/architecture/requirements-taxonomy-and-traceability.md`
- `docs/architecture/system-context-and-trust-boundary-model.md`

## 1. Purpose

This document translates Tessera's logical architecture domains into explicit responsibilities, owned records, operations, exchanged information, authority requirements, and dependency rules.

It is intended to prevent responsibility leakage: for example, an index silently becoming the authority on preservation, a storage provider becoming the authority on artifact identity, the Hub becoming the mandatory control plane, or execution infrastructure becoming a dependency of the Core Archive.

This is a logical contract map. It does not prescribe microservices, processes, repositories, programming languages, databases, APIs, smart contracts, message brokers, or network protocols. A domain may initially be implemented together with other domains, provided its responsibility and authority boundaries remain explicit.

## 2. Design rules

1. **One clear owner per authoritative record type.** Other domains may cache, index, reference, or derive views, but must identify the source of authority.
2. **No universal authority domain.** Identity, integrity, provenance, rights, preservation, discovery, execution, and governance are distinct concerns.
3. **Commands require explicit authority.** A request is not permission; authentication is not authorization.
4. **Queries disclose uncertainty.** Responses must distinguish known, unknown, stale, conflicting, restricted, unavailable, and unverifiable states.
5. **Events are evidence-bearing observations.** An event records who asserted or observed what, within what scope and time context; it does not automatically become global truth.
6. **Interfaces are portable.** Critical records and operations must not require the official Hub or one proprietary implementation.
7. **Failures are first-class outcomes.** Partial success, timeout, denial, conflict, incomplete data, and verification failure must not be collapsed into generic success.
8. **History is append-preserving.** Corrections and state transitions retain relevant prior evidence and lineage.
9. **External data is untrusted at ingress.** This applies to artifacts, metadata, messages, indexes, signatures, and provider responses.
10. **Domain boundaries do not imply deployment boundaries.** Split or combine implementation units only when operational and security evidence supports it.

## 3. Domain map

| ID | Logical domain | Primary responsibility | Authoritative records (logical ownership) |
|---|---|---|---|
| D-01 | Core Archive & Preservation | Decide and record what the Core Archive preserves; maintain archival identity and preservation history | Core admission decisions, Core Archive status, preservation policy records, archival history |
| D-02 | Artifact Intake & Packaging | Receive, parse, validate, describe, and package submitted artifacts and their components | Intake cases, captured submission manifests, completeness assessments, transformation records |
| D-03 | Identity, Provenance & Release Verification | Resolve model/version/artifact/publisher identities and preserve authenticity/provenance evidence | Identity relationships, publisher/release evidence records, verification findings |
| D-04 | Storage, Replication & Retrieval | Coordinate copies, transfer, retrieval, integrity checks, recovery, and migration | Copy observations, retrieval observations, replication/recovery/migration operation records |
| D-05 | Protocol & Decentralized Coordination | Define interoperable participant/resource exchange and coordination semantics | Protocol specifications, version history, conformance definitions, protocol-level coordination records |
| D-06 | Discovery & Indexing | Build and expose searchable, replaceable discovery views | Index snapshots, indexing provenance, freshness and query-result metadata |
| D-07 | Hub, CLI & Client Interfaces | Provide accessible and automatable user workflows over domain capabilities | Client-local preferences and operation presentation state; no exclusive canonical archive authority |
| D-08 | Security, Privacy & Authorization | Define and enforce scoped authorization, security controls, privacy boundaries, and security evidence | Authorization policies/capability definitions, security events, disclosure classifications |
| D-09 | Evidence, Knowledge & Evaluation | Preserve claims, evidence lineage, evaluation context, uncertainty, and reassessment history | Evidence records, evaluation records, research and interpretation history |
| D-10 | Model Execution & Compute Integrations | Connect exact artifacts to optional runtimes/providers and record execution context | Execution request/result records, runtime and provider observations |
| D-11 | Governance & Institutional Continuity | Maintain protocol/institutional governance and stewardship processes in separated authority scopes | Governance proposals/decisions, institutional policies, conflict and continuity records |
| D-12 | Economics & Sustainability | Measure and report preservation costs, funding dependencies, and sustainability conditions | Cost models, funding/dependency disclosures, sustainability reports |

The twelve domains refine the ten baseline areas by making artifact intake/packaging and economics explicit responsibility domains. This is a logical decomposition, not a change to the accepted strategic priorities.

## 4. Domain responsibility contracts

### D-01 — Core Archive & Preservation

**Owns**
- Core Model Collection admission and preservation status.
- Historical Registry record status and the distinction between retained files and registry-only records.
- Archival rationale, preservation priority, and relevant decision history.
- The relationship between preserved originals and separately identified derivatives, without taking over their identity or provenance evidence.

**May expose**
- `SubmitCandidate` — request consideration of a candidate for the Core Model Collection.
- `RecordAdmissionDecision` — record a scoped decision by an authorized curator/process.
- `GetArchiveRecord` — retrieve an archival record and its status history.
- `GetPreservationState` — retrieve known preservation state with freshness and uncertainty.
- `RecordReassessment` — append a reassessment or correction without silently erasing prior states.

**Consumes**
- Intake and completeness reports from D-02.
- Identity and release evidence from D-03.
- Copy and retrieval observations from D-04.
- Evidence and historical context from D-09.
- Authorized curation decisions and policies from D-11.
- Cost and sustainability information from D-12.

**Authority**
- Admission decisions require the designated archive-curation authority and documented process.
- Storage operators cannot unilaterally alter Core admission status.
- Governance cannot gain a general ability to erase independently held copies.

**Must not**
- Claim that admission proves safety, legality, quality, or universal redistribution rights.
- Conflate archive preservation with current retrieval availability.
- Depend on the Hub, one index, one provider, or execution services.

**Key traceability:** ARCH-001, ARCH-004, ARCH-005, ARCH-006, ARCH-007; STR-007; GOV-001, GOV-002.

### D-02 — Artifact Intake & Packaging

**Owns**
- Submission and intake case records.
- Captured artifact manifests and component inventories.
- Completeness assessments and explicit missing/external dependency declarations.
- Intake parsing/validation outcomes and transformation lineage for any processing performed.

**May expose**
- `CreateIntake` — create a submission case.
- `AttachArtifact` — associate a received artifact with a submission.
- `InspectPackage` — inspect package structure and declared components.
- `AssessCompleteness` — produce a scoped completeness report.
- `RecordTransformation` — record a conversion, repackaging, quantization, or other derivative-producing operation.
- `GetIntakeEvidence` — retrieve the submission manifest and validation history.

**Consumes**
- Publisher/contributor submission data.
- Format and package definitions from applicable standards/dependencies.
- Authorization and disclosure decisions from D-08.
- Identity references and evidence from D-03 where available.

**Authority**
- Submission grants permission only for the explicitly authorized intake operation; it does not establish redistribution or preservation rights.
- Any transformation must be recorded and must not silently replace the source artifact.

**Must not**
- Treat public availability as redistribution permission.
- Treat successful parsing or hashing as proof of authenticity or safety.
- Execute submitted code as a prerequisite for basic artifact inspection.
- Claim completeness when required or declared components are missing or external.

**Key traceability:** ART-001 through ART-005; IDV-002; SEC-001, SEC-006.

### D-03 — Identity, Provenance & Release Verification

**Owns**
- Logical identity references and relationships among models, versions, artifacts, publishers, and derivatives.
- Publisher release claims, signatures, attestations, and key-transition evidence.
- Verification findings, including scope, source, method, time context, and limitations.

**May expose**
- `ResolveIdentity` — resolve a supplied identifier or reference to known identity records.
- `RegisterIdentityRelation` — record a version, derivative, alias, or publisher relationship with provenance.
- `SubmitReleaseEvidence` — attach a release claim or attestation.
- `VerifyIntegrityEvidence` — verify a byte-level integrity claim against supplied reference evidence.
- `AssessReleaseAuthenticity` — assess authenticity evidence within a stated verification scope.
- `GetVerificationHistory` — retrieve current and historical findings, including conflicts and unknowns.

**Consumes**
- Artifact references and source context from D-02.
- Cryptographic/security primitives and authorization constraints from D-08.
- Independent observations and evidence from D-09.
- Protocol identity/reference semantics from D-05.

**Authority**
- A publisher may assert a release claim for its own release; independent verification remains a separate finding.
- A verifier may publish a finding supported by its method and evidence but cannot rewrite the source assertion.
- Identity resolution must not infer ownership or rights from a matching name alone.

**Must not**
- Conflate digest match with publisher authenticity.
- Conflate publisher authenticity with licensing, safety, or quality.
- Collapse conflicting, missing, expired, or unverifiable evidence into a binary universal trust label.

**Key traceability:** IDV-001 through IDV-006; ARCH-002, ARCH-003; ART-003; SEC-006, SEC-007.

### D-04 — Storage, Replication & Retrieval

**Owns**
- Operational records of known copies and their operators/providers.
- Transfer, retrieval, integrity-check, replication, recovery, and migration observations.
- Freshness and uncertainty of availability observations.
- Known common dependencies relevant to copy independence.

**May expose**
- `RequestStore` — request storage of an identified artifact with explicit scope.
- `RequestRetrieve` — request retrieval from one or more candidates.
- `VerifyRetrievedArtifact` — validate retrieved bytes against applicable integrity evidence.
- `RequestReplication` — coordinate creation of an additional copy.
- `RequestRecovery` — initiate a recovery workflow.
- `RecordCopyObservation` — record an operator's observation of a copy.
- `GetPreservationObservations` — return copy/retrieval evidence with source and freshness.
- `RequestMigration` — migrate or repair copies while retaining lineage.

**Consumes**
- Stable artifact identities and integrity references from D-03.
- Preservation priorities and requirements from D-01.
- Provider/peer communication rules from D-05.
- Authorization and privacy controls from D-08.
- Funding/cost constraints from D-12.

**Authority**
- An operator controls its own local copy and service, not other operators' copies.
- A provider may assert its own storage state; independent retrieval and integrity observations remain separate.
- Replication selection must account for effective independence rather than provider count alone.

**Must not**
- Treat storage identifiers or receipts as proof of current complete retrievability.
- Change artifact identity when moving between providers.
- Treat a majority of inconsistent copies as authority to change the reference digest.
- Promise absolute availability or physical survival.

**Key traceability:** STR-001 through STR-007; ARCH-004; IDV-002; GOV-002.

### D-05 — Protocol & Decentralized Coordination

**Owns**
- Open protocol specifications, versions, message semantics, and conformance definitions.
- Participant/resource exchange rules and protocol-level coordination semantics.
- Compatibility and change history for protocol behavior.

**May expose**
- Versioned protocol messages and operations for discovery, announcement, exchange, and coordination.
- `NegotiateProtocolVersion` — determine mutually supported protocol behavior.
- `PublishProtocolSpecification` — publish a versioned specification through independent channels.
- `ValidateProtocolMessage` — validate message structure and protocol constraints.
- `ReportProtocolObservation` — publish a scoped protocol/service observation.
- `GetConformanceProfile` — retrieve the applicable conformance requirements.

**Consumes**
- Identity/reference semantics from D-03.
- Copy and retrieval operations from D-04.
- Authorization constraints from D-08.
- Versioned governance decisions from D-11.

**Authority**
- Protocol changes must follow the relevant governance process and be versioned.
- An implementation's local policy cannot silently redefine network-wide protocol semantics.
- Independent implementations must be able to implement the published rules without exclusive first-party approval.

**Must not**
- Require a Tessera-operated server or gateway for core network functions.
- Define archive admission or institutional administration policy as protocol truth.
- Assume global instantaneous consistency or a single authoritative clock.

**Key traceability:** PRT-001 through PRT-006; IDV-005; UX-002; GOV-001, GOV-006.

### D-06 — Discovery & Indexing

**Owns**
- Index-specific data structures, snapshots, query behavior, and indexing provenance.
- Index freshness and known coverage limitations.
- Search ranking and presentation metadata for that index.

**May expose**
- `SearchModels` — search the index's current view.
- `GetIndexedRecord` — retrieve an indexed model/archive view.
- `GetIndexFreshness` — inspect source and update freshness.
- `ExportIndexData` — export portable index data.
- `RebuildIndex` — rebuild from eligible source records.

**Consumes**
- Public or authorized records from D-01, D-03, D-04, and D-09.
- Protocol announcements or synchronization from D-05.
- Disclosure policy from D-08.

**Authority**
- An index operator controls its own index content and ranking.
- Index inclusion is not authoritative proof of preservation, integrity, availability, or permission.
- Multiple indexes may disagree; the disagreement must remain inspectable.

**Must not**
- Become the canonical owner of model or artifact identity.
- Hide its sources, freshness, or known limitations where those facts are available.
- Make indexing a prerequisite for direct retrieval or verification.

**Key traceability:** IDX-001 through IDX-004; ARCH-004; IDV-005; PRT-001.

### D-07 — Hub, CLI & Client Interfaces

**Owns**
- Client workflow orchestration and presentation.
- Local user preferences and client-local operation state.
- Human-readable and machine-readable representation of domain responses.

**May expose**
- User-facing publish, discover, retrieve, verify, inspect, export, and optional execute workflows.
- Stable CLI commands and machine-readable output contracts.
- Client capability discovery and transparent operation summaries.

**Consumes**
- Domain operations through documented interfaces.
- Verification results from D-03 and D-09.
- Archive and preservation status from D-01 and D-04.
- Search results from D-06.
- Authorization and privacy decisions from D-08.
- Execution options from D-10.

**Authority**
- The client may initiate only operations authorized by the user and applicable domain policy.
- Client presentation must preserve source, scope, and uncertainty from domain results.
- Independent clients must be able to access critical functions without the official Hub.

**Must not**
- Invent verification success from incomplete responses.
- turn a client policy into protocol authority.
- Silently transmit local/private user data to external providers.
- Make CLI mandatory for ordinary users or make the Hub mandatory for network participation.

**Key traceability:** UX-001 through UX-006; IDV-005; PRT-001, PRT-002.

### D-08 — Security, Privacy & Authorization

**Owns**
- Cross-domain authorization policy definitions and enforcement requirements.
- Capability scope, delegation, expiry, and revocation semantics.
- Data classification, disclosure constraints, security event records, and security control requirements.
- Security-related trust assumptions and incident evidence interfaces.

**May expose**
- `AuthorizeOperation` — evaluate whether a principal/capability may perform a specific operation on a resource within scope.
- `IssueCapability` — issue a narrowly scoped capability when authorized.
- `ValidateCapability` — validate scope, purpose, expiry, and applicable revocation state.
- `ClassifyInformation` — assign or retrieve information handling classification.
- `EvaluateDisclosure` — determine whether a proposed disclosure is allowed under recorded policy.
- `RecordSecurityEvent` — append a security-relevant event with appropriate confidentiality.
- `GetSecurityDecisionContext` — expose the decision basis without leaking secrets.

**Consumes**
- Identity and key evidence from D-03.
- Operation/resource context from every domain.
- Governance-approved policy changes from D-11.
- Privacy and legal constraints established by applicable policy and jurisdiction.

**Authority**
- Authentication establishes an identity/control claim; authorization grants only defined capabilities.
- Domain owners remain responsible for enforcing authorization at their own operation boundaries.
- No central security service should become a universal mandatory online dependency for all independent operation.

**Must not**
- Treat a key holder as universally authorized.
- expose secrets through logs, evidence, or ordinary query interfaces.
- Make permanent real-world identity a default requirement for public participation.
- Turn confidentiality restrictions into an undocumented way to rewrite public historical records.

**Key traceability:** SEC-001 through SEC-007; IDV-002; GOV-001, GOV-004.

### D-09 — Evidence, Knowledge & Evaluation

**Owns**
- Evidence records, claim classifications, source lineage, context, and limitations.
- Evaluation methods, conditions, results, and reproducibility context.
- Conflicting, negative, inconclusive, minority, and reassessed findings.
- Historical interpretation and correction lineage.

**May expose**
- `RegisterClaim` — register a claim with source/type/scope.
- `AttachEvidence` — associate evidence with a claim or record.
- `RecordEvaluation` — register method, data, environment, configuration, results, and limitations.
- `PublishFinding` — publish a finding with appropriate disclosure and attribution.
- `RecordCorrection` — append a correction or reassessment without erasing prior records.
- `GetEvidenceLineage` — retrieve source and processing lineage.
- `CompareFindings` — present compatible and conflicting findings without forcing a single score.

**Consumes**
- Source and artifact context from D-02 and D-03.
- Preservation observations from D-04.
- Execution context from D-10.
- Disclosure decisions from D-08.
- Historical and governance context where relevant from D-01 and D-11.

**Authority**
- Sources own their original assertions; this domain preserves attributed records and findings.
- Researchers own the methods and claims they publish, subject to correction and review processes.
- No single evaluator has exclusive authority over scientific or behavioral truth.

**Must not**
- Treat multiple copied claims as independent corroboration.
- Strip evaluation results from the model version, data, method, or environment that produced them.
- Treat archival retention as endorsement.
- Expose restricted evidence merely because it is useful for verification.

**Key traceability:** EVD-001 through EVD-007; ARCH-005, ARCH-006; IDV-003, IDV-004; EXE-002, EXE-003, EXE-005.

### D-10 — Model Execution & Compute Integrations

**Owns**
- Optional execution request and result records.
- Runtime, dependency, provider, configuration, hardware, and resource observations.
- Execution transformation and deployment context.

**May expose**
- `DescribeExecutionOptions` — list available compatible execution paths and known constraints.
- `RequestExecution` — request execution from a selected provider/runtime with explicit data disclosure.
- `RecordExecutionContext` — record known runtime and configuration details.
- `RecordExecutionResult` — record output and provider claims with provenance.
- `CompareExecutionRuns` — compare results while distinguishing exact, approximate, and functional reproduction.

**Consumes**
- Exact artifact identity and integrity evidence from D-03.
- Artifact/package details from D-02.
- Provider/runtime interfaces and dependencies.
- User authorization and disclosure decisions from D-08.
- Evaluation methodology and evidence requirements from D-09.

**Authority**
- User/provider agreement authorizes only the selected execution and data disclosure.
- Provider claims describe that provider's execution; independent evaluation remains separate.
- Providers cannot alter archival identity or preservation status.

**Must not**
- Become a prerequisite for preservation, discovery, retrieval, or verification.
- Require an exclusive Tessera-operated compute provider.
- Claim reproducibility from successful execution alone.
- Hide material input retention, output handling, or provider involvement.

**Key traceability:** EXE-001 through EXE-005; ART-002, ART-003; EVD-004, EVD-007; ECO-001.

### D-11 — Governance & Institutional Continuity

**Owns**
- Versioned governance proposals and decisions within distinct authority domains.
- Institutional policies, stewardship responsibilities, conflicts, accountability, and continuity records.
- Archive curation mandate and documented admission-process authority.
- Protocol change authorization history, not the technical implementation of protocol operations.

**May expose**
- `SubmitProposal` — submit a scoped governance or policy proposal.
- `RecordDecision` — record a decision, authority basis, rationale, conflicts, and effective scope.
- `GetGovernanceHistory` — retrieve versioned decisions and review history.
- `RecordConflictDisclosure` — record material conflict and recusal information.
- `PublishPolicyVersion` — publish a versioned institutional or governance policy.
- `RecordStewardshipTransfer` — record continuity and responsibility transfer.

**Consumes**
- Evidence and review material from D-09.
- Cost and sustainability reports from D-12.
- Protocol change/conformance analysis from D-05.
- Archive candidate and preservation evidence from D-01 through D-04.

**Authority**
- Authority is domain-specific: protocol governance, institutional administration, and archive admission are separate.
- A decision is valid only within its recorded scope and process.
- Independent operators retain control of their own infrastructure and copies.

**Must not**
- Grant a general network-wide deletion capability.
- Override independent operators' local control.
- silently convert institutional policies into protocol rules.
- Use funding or sponsorship as automatic authority over archive admission or protocol governance.

**Key traceability:** GOV-001 through GOV-006; PRT-003, PRT-004; ECO-003.

### D-12 — Economics & Sustainability

**Owns**
- Preservation cost models and operational cost observations.
- Funding source and dependency disclosures.
- Sustainability scenarios and reporting about known preservation gaps.
- Separation of Core Archive funding needs from optional execution-market economics.

**May expose**
- `EstimatePreservationCost` — estimate costs under explicit assumptions.
- `RecordCostObservation` — record actual or quoted costs with source and time context.
- `RecordFundingDependency` — disclose material funding dependencies.
- `AssessContinuityScenario` — model a funding/provider/volume change.
- `PublishSustainabilityReport` — publish an appropriate summary of sustainability status and known gaps.

**Consumes**
- Copy, provider, and replication data from D-04.
- Archive priorities from D-01.
- Governance and funding records from D-11.
- Optional execution economics from D-10, while keeping the accounting boundary separate.

**Authority**
- Financial contributors may set conditions on their own contributions only within accepted policy and law; contributions do not grant archive or protocol authority.
- Cost estimates are evidence-based assumptions, not guarantees.

**Must not**
- Make Core Archive continuity dependent on speculative token value, execution revenue, or one funder.
- Conceal material concentration or renewal dependencies.
- Imply that a funding commitment guarantees permanent physical availability.

**Key traceability:** ECO-001 through ECO-004; STR-004, STR-007; GOV-003, GOV-005.

## 5. Cross-domain interface contracts

All inter-domain operations should follow common semantic rules, even if their eventual wire formats differ.

### 5.1 Command contract

A command should carry, as applicable:

- operation identifier and requested action;
- target resource identity and resource type;
- requesting principal or capability reference;
- requested scope and purpose;
- relevant preconditions or expected version;
- idempotency/retry context where the operation may be repeated;
- data classification and disclosure constraints;
- correlation reference for audit and evidence lineage.

A command must not treat caller-supplied role labels as proof of authority. The receiving domain validates the operation against its own authority boundary and applicable security policy.

### 5.2 Query contract

A query response should identify, where relevant:

- the responding domain or source;
- the record/resource identity and version;
- the observation or record time context;
- freshness or staleness;
- verification status and verification scope;
- source lineage;
- disclosure limitations;
- known conflicts, missing information, and uncertainty.

A query response is a view of available records, not necessarily a global or instantaneous truth.

### 5.3 Event and observation contract

Events/observations should preserve:

- who or what produced the event;
- whether it is an assertion, direct observation, automated measurement, or derived inference;
- the subject and scope;
- relevant time information and its source/uncertainty;
- method/tool/version where applicable;
- references to supporting evidence;
- correction/supersession relationships.

Consumers must not silently promote an event into an authoritative state outside the producer's authority.

### 5.4 Error and uncertainty semantics

At minimum, interfaces must distinguish:

| Outcome | Meaning |
|---|---|
| `SUCCESS` | Requested operation completed and stated postconditions were met. |
| `PARTIAL` | Some requested work completed; remaining work and gaps are explicit. |
| `PENDING` | Operation is accepted but not complete; no completion claim is implied. |
| `NOT_FOUND` | The queried source has no matching record; this does not prove global non-existence. |
| `UNAVAILABLE` | The source or resource could not currently be reached or retrieved. |
| `STALE` | Information exists but is older than the applicable freshness expectation. |
| `INCOMPLETE` | Required data/components/evidence are missing. |
| `UNVERIFIED` | The relevant check has not been completed or cannot be completed. |
| `CONFLICT` | Available sources or records disagree; conflict is retained for resolution. |
| `RESTRICTED` | Access or disclosure is limited by an applicable policy or rights condition. |
| `DENIED` | The operation is not authorized in the current scope. |
| `INVALID` | Input or request violates structural or semantic constraints. |
| `UNSUPPORTED` | The implementation does not support the requested version or operation. |
| `INTEGRITY_FAILURE` | Data failed the applicable integrity check. |
| `INTERNAL_FAILURE` | An unexpected local failure occurred; it must not be represented as successful verification. |

Implementations may use different names, but equivalent distinctions must be preserved in mappings and client presentation.

### 5.5 Versioning and compatibility

- Domain interface versions, protocol versions, artifact formats, and metadata schema versions are separate version spaces.
- Unknown optional fields should not silently invalidate otherwise compatible records where safe interpretation is possible.
- Unknown critical fields or unsupported required semantics must fail explicitly.
- Breaking changes require explicit versioning, rationale, migration guidance, and historical traceability.
- Exported records must identify the schema/format needed to interpret them.

## 6. Dependency and authority matrix

Legend: **R** = required logical interaction; **C** = conditional or workflow-specific interaction; **—** = no default direct dependency. This is a conceptual dependency map, not a deployment graph.

| Domain | D-01 | D-02 | D-03 | D-04 | D-05 | D-06 | D-07 | D-08 | D-09 | D-10 | D-11 | D-12 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| D-01 Archive | — | R | R | R | C | C | — | R | C | — | R | C |
| D-02 Intake | C | — | R | — | C | — | C | R | C | — | — | — |
| D-03 Identity | C | R | — | C | R | C | — | R | R | C | — | — |
| D-04 Storage | R | C | R | — | R | C | C | R | C | — | — | C |
| D-05 Protocol | C | C | R | R | — | R | C | R | C | C | R | — |
| D-06 Discovery | R | — | R | R | R | — | C | R | C | — | — | — |
| D-07 Clients | R | R | R | R | R | R | — | R | R | C | C | C |
| D-08 Security | C | R | R | R | R | R | R | — | C | R | R | C |
| D-09 Evidence | R | C | R | C | C | C | C | R | — | R | C | C |
| D-10 Execution | C | R | R | C | C | C | R | R | R | — | — | C |
| D-11 Governance | R | — | C | C | R | — | C | R | R | C | — | R |
| D-12 Economics | R | — | — | R | — | — | — | C | C | C | R | — |

Important constraints on this matrix:

- A logical interaction does not require a synchronous runtime dependency.
- Security policy may be shared as specifications and verifiable capabilities; it must not become an always-online central authorization server for the whole network.
- Discovery may consume archive and storage observations, but cannot control them.
- Archive status may reference storage observations, but must not treat one provider's assertion as final.
- Execution may consume preserved artifacts, but the Core Archive must never depend on execution.
- Governance authorizes policy and process changes; it does not directly perform every operation governed by those policies.
- Economic reporting informs stewardship; it does not grant economic actors operational authority.

## 7. Critical invariants across interfaces

1. No domain may silently overwrite another domain's authoritative record.
2. No domain may claim a stronger verification result than its evidence supports.
3. No command may infer authorization from identity, signature, reputation, or role name alone.
4. No index response may be represented as proof of preservation or retrievability.
5. No storage response may change model, version, or artifact identity.
6. No publisher statement may be represented as independent verification.
7. No artifact transformation may erase the identity and lineage of its input.
8. No preservation decision may silently imply redistribution permission.
9. No execution provider may become a mandatory dependency of archive functions.
10. No first-party service may be required for independent clients to verify critical records.
11. No governance or administrative interface may expose a general capability to erase independent copies.
12. No stale, missing, conflicting, or restricted evidence may be rendered as a clean success state.
13. No public index or event feed may disclose restricted information merely because a record exists.
14. No interface may require global instantaneous consistency unless a later requirement explicitly justifies it.
15. No operational status may be presented without source and freshness context where those are material.

## 8. Traceability to the requirements baseline

This map primarily structures existing requirements rather than adding new ones.

| Domain | Principal requirement groups |
|---|---|
| D-01 Core Archive | ARCH-001–007; STR-007; GOV-001–002 |
| D-02 Intake & Packaging | ART-001–005; SEC-001, SEC-006 |
| D-03 Identity & Release Verification | IDV-001–006; ARCH-002–004; ART-003 |
| D-04 Storage & Retrieval | STR-001–007; ARCH-004 |
| D-05 Protocol & Coordination | PRT-001–006; GOV-001, GOV-006 |
| D-06 Discovery & Indexing | IDX-001–004; ARCH-004 |
| D-07 Hub, CLI & Clients | UX-001–006; IDV-005 |
| D-08 Security & Authorization | SEC-001–007; GOV-001, GOV-004 |
| D-09 Evidence & Evaluation | EVD-001–007; IDV-003–004 |
| D-10 Execution & Compute | EXE-001–005; EVD-004, EVD-007 |
| D-11 Governance & Continuity | GOV-001–006; PRT-003–004; ECO-003 |
| D-12 Economics & Sustainability | ECO-001–004; STR-004, STR-007 |

The following are interface-level concerns that should be checked during requirement refinement. They are not yet separate approved requirements because the existing baseline already covers much of their intent:

- stable command/query/event semantics and correlation;
- explicit partial-success and uncertainty representation;
- domain ownership and authority validation;
- schema/version compatibility and unknown-field behavior;
- idempotency and safe retry behavior;
- export/import semantics for domain records.

If refinement shows that any concern is not testably covered by an existing requirement, add a narrowly scoped requirement to the traceability matrix rather than duplicating broad statements.

## 9. Unresolved design decisions

The following remain open and must be evaluated against the requirements before selecting technology:

- Whether domain boundaries map to libraries, modules, services, or a hybrid.
- Canonical record schemas and serialization formats.
- Command/query/event transport patterns.
- Synchronous versus asynchronous interaction for each workflow.
- Shared-state and conflict-resolution semantics by record type.
- Capability representation, delegation, and revocation mechanisms.
- Identity resolution and key lifecycle mechanisms.
- Storage adapter contracts and provider-independence evidence.
- Index synchronization and anti-poisoning mechanisms.
- Intake parser isolation and artifact-analysis tooling.
- Evidence graph representation and temporal semantics.
- Execution-provider isolation and measurement verification.
- Schema evolution, migration, and conformance test strategy.
- Operational observability that does not leak sensitive user or network metadata.

No specific database, message broker, RPC framework, blockchain pattern, consensus algorithm, storage network, identity provider, or cryptographic suite is selected here.

## 10. Recommended next architecture work

The threat model, logical data model, and initial domain contracts now exist. The next step is to review the **consistency of domain authority and interaction boundaries**, focusing on:

1. whether every canonical record family has one clear logical owner;
2. whether consuming domains preserve source references, scope, and freshness instead of copying authority;
3. whether D-08 policy definition and local enforcement remain distinct, without a mandatory central authorization dependency;
4. whether rights, disclosure, and non-deletion rules can be applied without contradictory promises;
5. which domain interactions are genuinely required for the first Hub and CLI release.

Do not convert logical domains into separate services by default. Deployment decomposition and technology choices remain open until workflow and operational constraints justify them.

## 11. Status and limitations

This is an initial logical responsibility and interface map. It is not an API specification, protocol specification, permission matrix, implementation plan, security audit, or proof that any listed capability exists. The domain split and interface names are conceptual. They must be reconciled with implementation repositories, deployed contracts, existing workflows, and operational evidence before being treated as implementation facts.
