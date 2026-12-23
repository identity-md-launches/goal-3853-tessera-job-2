# Tessera Architecture Baseline

**Status:** Initial architecture baseline  
**Decision state:** Derived from accepted strategic direction; logical boundaries are proposed baseline, not finalized implementation decisions.  
**Source of truth:** The accepted decisions in `docs/strategy/core-archive-and-preservation-strategy.md` and `docs/strategy/PRODUCT_DIRECTION_AND_PRESERVATION_ECONOMICS.md`.

## 1. Purpose

This document begins the translation of Tessera's accepted strategy into an architecture that can be reviewed, decomposed into requirements, and eventually tested. It establishes the system's intended logical boundaries and the responsibilities that must remain distinct.

It does not select implementation technologies, network protocols, storage systems, consensus mechanisms, cryptographic schemes, deployment topology, token economics, or final governance mechanisms. Those choices require later evaluation against explicit requirements.

## 2. Evidence boundary and current repository state

At the time this baseline was created, the accessible repository tree contained the strategy documents under `docs/strategy/`; no application source, protocol implementation, contract source, deployment configuration, or test suite was present in the inspected repository tree.

Accordingly:

- This baseline is derived from documented strategic decisions, not from code inspection or reverse engineering.
- It does not claim that any proposed logical component already exists or is implemented.
- It does not verify deployed contracts, network behavior, storage integrations, or current product functionality.
- Existing implementation details must be reconciled against this baseline when their source repositories and artifacts are available.
- Conflicts between this baseline and verified implementation evidence must be recorded and resolved explicitly; neither should silently overwrite the other.

## 3. Product and system context

Tessera has two complementary horizons:

### 3.1 Near-term product

A usable Model Hub and CLI experience for publishing, discovering, downloading, and verifying model artifacts. The product should hide unnecessary infrastructure complexity without hiding material security, provenance, permission, licensing, or resource facts.

### 3.2 Long-term system

Open, decentralized model infrastructure that can operate through independently run nodes, services, indexes, storage providers, and compatible implementations without requiring a Tessera-operated central service.

The Hub is an important interface, not the system's mandatory control plane. First-party services may improve convenience, but must not become protocol or preservation dependencies.

## 4. System actors and external boundaries

The architecture must account for at least the following actor classes:

- **Model publishers and contributors:** publish model artifacts, versions, metadata, release evidence, and licensing information.
- **End users:** discover, retrieve, verify, and use models through accessible interfaces or independent tools.
- **Researchers and evaluators:** inspect provenance, reproduce evaluations where feasible, compare evidence, and publish independent findings.
- **Archive operators:** preserve selected artifacts and associated archival context.
- **Storage and retrieval providers:** store and serve artifact data under independently verifiable conditions.
- **Index and discovery operators:** maintain independently operated catalogs and discovery services.
- **Execution providers and operators:** offer optional compute and runtime services without controlling archival preservation.
- **Independent verifiers and tool builders:** verify identity, integrity, provenance, release evidence, and protocol behavior using independent implementations.
- **Governance and institutional participants:** maintain protocol and organizational processes within explicitly separated authority domains.
- **Rights holders, data contributors, and affected communities:** hold relevant rights, interests, restrictions, and contextual knowledge that must be represented and respected.

These are logical roles. One organization may perform multiple roles, but the architecture must not assume that different roles are independent merely because they have different names or interfaces.

## 5. Logical architecture domains

The following domains form the initial architecture map. They are responsibility boundaries, not a commitment to separate services, processes, repositories, or deployable units.

### 5.1 Core Archive and Preservation

**Primary responsibility:** preserve selected model artifacts and the archival context needed to identify, verify, interpret, and retrieve them over time.

Responsibilities include:

- Core Model Collection and Historical Registry distinction.
- Model and version identity, artifact manifests, metadata, and provenance.
- Preservation admission records and historical status.
- Artifact integrity evidence and verification history.
- Replication, preservation health, migration, recovery, and continuity records.
- Preservation of original artifacts alongside documented derivatives where possible.
- Honest representation of missing, restricted, unavailable, or non-executable artifacts.

**Boundary:** Core Archive preservation must not depend on commercial execution services, one storage provider, one index, or the continued operation of the official Hub.

### 5.2 Protocol and Decentralized Coordination

**Primary responsibility:** define the interoperable rules by which independent participants identify, announce, exchange, verify, and coordinate access to Tessera resources.

Responsibilities include:

- Open protocol specifications and versioning.
- Participant and resource references needed by protocol operations.
- Peer/service discovery and communication paths.
- Replication and coordination semantics.
- Shared-state and conflict handling appropriate to each data class.
- Compatibility, conformance, and independent implementation support.
- Protocol-level authorization and capability boundaries where required.

**Boundary:** Protocol rules must remain distinct from application policies, institutional administration, and individual operator policies. No single first-party implementation should be the only valid implementation.

### 5.3 Storage, Replication, and Retrieval

**Primary responsibility:** provide multiple independently operable ways to retain and retrieve artifact data.

Responsibilities include:

- Adapters or integration boundaries for different storage and transport systems.
- Copy location and operator relationship records.
- Retrieval attempts, availability observations, and integrity checks.
- Replication diversity and independence assessment.
- Transfer, resumption, repair, and migration support.
- Separation of durable-storage claims from current retrievability.

**Boundary:** No storage network, gateway, provider, or transport is the universal source of truth. A storage identifier or proof alone must not be presented as proof of current complete retrieval.

### 5.4 Discovery and Indexing

**Primary responsibility:** make models, versions, archival records, evidence, and available retrieval paths discoverable through multiple independent indexes and interfaces.

Responsibilities include:

- Searchable model and version catalogs.
- Index synchronization and export.
- Publisher and artifact history.
- Filters and discovery metadata.
- Freshness, source, verification, and availability indicators.
- Independent index construction and operation.

**Boundary:** Discovery is separate from preservation, availability, and permission. An index listing does not guarantee that an artifact is preserved, retrievable, verified, or redistributable.

### 5.5 Model Hub and User Experience

**Primary responsibility:** provide an approachable user-facing workflow over the underlying open system.

Responsibilities include:

- Publishing and intake workflows.
- Model discovery and detail presentation.
- Download, integrity verification, and practical-use guidance.
- Accessible, multilingual, graduated interfaces.
- Clear presentation of provenance, licensing, restrictions, uncertainty, and resource requirements.
- Transparent indication of local versus external operations.

**Boundary:** The Hub is replaceable and optional. It must not become the exclusive route to the archive, protocol, or user data.

### 5.6 CLI and Independent Developer Interfaces

**Primary responsibility:** provide scriptable, automatable, and composable access to the same underlying capabilities and integrity rules exposed by other clients.

Responsibilities include:

- Publishing, discovery, retrieval, and verification commands.
- Stable machine-readable outputs and documented interfaces.
- Automation and agent integration.
- Access to advanced diagnostics and reproducible workflows.
- Compatibility with independent tools.

**Boundary:** CLI is an important interface, not a prerequisite for ordinary users or the sole definition of the product API.

### 5.7 Model Execution and Compute Ecosystem

**Primary responsibility:** support optional execution and deployment pathways across multiple runtimes, hardware environments, and providers.

Responsibilities include:

- Execution environment and dependency descriptions.
- Provider and runtime interoperability.
- Workload execution and resource measurement.
- Deployment portability and transformation records.
- Execution history and behavior observations.
- Separation of original artifacts from optimized or converted execution forms.

**Boundary:** Execution is a long-term ecosystem capability, architecturally and economically separate from Core Archive preservation. The archive must remain useful even if execution services are unavailable.

### 5.8 Identity, Security, and Trust

**Primary responsibility:** provide reusable security and evidence capabilities without creating a universal identity authority or an all-powerful trusted service.

Responsibilities include:

- Model, version, artifact, publisher, participant, and software-component identity distinctions.
- Authentication and authorization separation.
- Key and credential lifecycle boundaries.
- Integrity, signatures, attestations, and release authenticity evidence.
- Capability scope, delegation, expiry, and revocation semantics.
- Privacy-preserving participation and data minimization.
- Threat modeling, abuse resistance, and security incident evidence.

**Boundary:** A signature, identity claim, integrity check, or successful authentication proves only the claim within its scope. None alone establishes content truth, licensing permission, safety, or behavioral quality.

### 5.9 Evidence, Knowledge, and Evaluation

**Primary responsibility:** preserve the context and history required to interpret claims about models, data, experiments, evaluations, and system events.

Responsibilities include:

- Provenance and lineage records.
- Training-data and contributor-rights evidence.
- Release and publisher claims.
- Evaluation methods, results, and limitations.
- Model behavior drift and service evolution.
- Research disagreement, corrections, negative results, and historical reassessment.
- Evidence disclosure constraints and uncertainty representation.

**Boundary:** Tessera preserves and organizes evidence; it is not an exclusive authority on scientific truth, model capability, or the validity of every claim it records.

### 5.10 Governance and Institutional Continuity

**Primary responsibility:** maintain the distinct governance and institutional processes required for a decentralized ecosystem and a durable preservation mission.

Responsibilities include:

- Protocol governance and evolution.
- Institutional administration and financial stewardship.
- Core Archive admission and preservation prioritization.
- Independent operator participation.
- Transparency, conflict management, accountability, and continuity.
- Protection against concentration and capture.

**Boundary:** Protocol governance, institutional management, archive admission, and independent operation are distinct authority domains. No governance body receives a general power to delete independently held preserved copies.

## 6. Cross-cutting architectural qualities

The following qualities apply across the relevant domains rather than belonging to a single component:

1. **Decentralization and replaceability:** avoid mandatory single points of control, service, storage, indexing, or execution.
2. **Verifiability:** make important claims independently checkable and expose the scope and limits of evidence.
3. **Identity separation:** distinguish model identity, version identity, artifact identity, location, publisher, and derivative relationships.
4. **Integrity and provenance separation:** integrity of bytes does not prove origin, authorization, legality, or truth.
5. **Privacy and data minimization:** disclose only what is needed; preserve useful evidence without assuming public exposure of sensitive information.
6. **Interoperability and portability:** use documented interfaces and portable records; avoid unnecessary lock-in.
7. **Historical continuity:** corrections and updates must not silently erase prior states or evidence.
8. **Failure tolerance:** support partial operation, delayed synchronization, recovery, and independent alternatives.
9. **Accessibility and user autonomy:** provide graduated access paths without sacrificing meaningful transparency or security.
10. **Resource and economic sustainability:** make operational dependencies and costs visible; do not make Core Archive survival contingent on speculative or execution-market revenue.
11. **Legal and rights-aware operation:** distinguish preservation, access, download, redistribution, and execution permissions.
12. **Evolvability:** support protocol and format change without silent loss of identity, evidence, or historical interpretability.

## 7. Critical separation rules

The architecture must preserve these distinctions:

| Distinction | Required architectural consequence |
|---|---|
| Preservation vs. discovery | An index is not the archive; index failure must not destroy preserved artifacts. |
| Preservation vs. distribution | Retaining an artifact and making it publicly downloadable are separate decisions. |
| Distribution vs. execution | Downloading a model does not require Tessera to execute it. |
| Core Archive vs. execution economy | Archive preservation must not depend on execution revenue or providers. |
| Identity vs. location | Moving an artifact must not change its logical identity. |
| Integrity vs. provenance | A matching digest does not prove who published the artifact. |
| Publisher claim vs. independent verification | Claims must retain their source and verification status. |
| Model vs. version vs. derivative | Each must retain distinct identity and explicit relationships. |
| Protocol vs. application policy | A client or service policy must not silently become a network-wide protocol rule. |
| Authentication vs. authorization | Proving control of an identity does not grant unrestricted capabilities. |
| Evidence preservation vs. public disclosure | Retaining evidence does not imply that all evidence is public. |
| Technical operability vs. practical usability | A model may run technically yet remain inaccessible to many users. |
| Execution vs. reproducibility | Successful execution does not prove historical behavioral equivalence. |
| Decentralized participation vs. effective independence | Multiple visible participants may still share common control or dependencies. |

## 8. Initial end-to-end conceptual flows

These flows describe responsibilities and evidence boundaries, not finalized protocols.

### 8.1 Publish and preserve a model

1. A publisher or contributor submits an artifact and available release information.
2. Intake captures the artifact, claimed identity, version, source, license and restriction information, and provenance evidence.
3. Validation checks artifact structure and integrity without treating those checks as proof of publisher authenticity or legal permission.
4. Admission decisions are recorded separately from technical validation.
5. Accepted Core Archive artifacts enter preservation planning and replication.
6. Independent verification and retrieval evidence are recorded over time.
7. Discovery indexes expose the record and its status without becoming the authoritative preservation dependency.

### 8.2 Discover, retrieve, and verify

1. A user discovers a model through the Hub, CLI, or an independent index.
2. The client obtains model identity, version information, metadata, permission context, and candidate retrieval paths.
3. The client retrieves artifact data from one or more available sources.
4. The client verifies the received bytes against the relevant integrity evidence.
5. The client separately inspects provenance, release authenticity, licensing, and verification limitations.
6. The client presents the result and practical-use requirements without implying that successful retrieval guarantees safe or suitable use.

### 8.3 Independently operate archive or network services

1. An independent operator adopts the open specifications and publishes its service capabilities.
2. Other participants discover the operator through available independent paths.
3. Data and records are exchanged under protocol-defined semantics.
4. Receivers verify data and evidence independently rather than trusting the operator's assertions.
5. Failures, conflicts, and service observations are recorded without allowing one operator to rewrite the historical record.

### 8.4 Execute a model through an optional provider

1. A user selects an execution environment or provider independently of archival preservation.
2. The client identifies the exact model artifact and required components.
3. The execution path records relevant conversions, runtime dependencies, configuration, and resource context.
4. The provider executes the workload under its own service and security boundaries.
5. Results and execution conditions may be recorded for comparison or reproducibility.
6. Provider unavailability must not affect the continued preservation or independent retrieval of the model artifact.

## 9. Architecture decisions intentionally left open

This baseline does not decide:

- Storage networks, transport protocols, peer discovery, or replication algorithms.
- Consensus, shared-state, or conflict-resolution mechanisms.
- Model and metadata identifier formats.
- Metadata schemas, manifest formats, or index federation protocols.
- Cryptographic algorithms, signature formats, key custody, or recovery mechanisms.
- Smart-contract responsibilities or on-chain/off-chain boundaries.
- Node roles, deployment topology, or service decomposition.
- Runtime, container, virtualization, accelerator, or execution provider choices.
- Token issuance, incentive design, pricing, or governance voting mechanisms.
- Legal entity structure, jurisdiction, or final rights-review process.
- Exact Core Archive admission thresholds, service levels, or funding commitments.
- Dataset preservation scope for the first release.

These decisions must be made only after requirements, threat models, operational constraints, and trade-offs are documented.

## 10. Current architecture review stage

The initial architecture baseline artifacts have been produced: requirements taxonomy and traceability, system context and trust boundaries, domain responsibility and interfaces, threat and failure analysis, logical data model and lifecycle states, and six domain contracts.

The next work is **cross-document consistency and gap resolution**, not another document-generation sequence. It should:
1. reconcile requirement wording, threat traceability, and domain ownership;
2. resolve material authority, rights, disclosure, and non-deletion ambiguities;
3. separate first-product requirements from long-term network and execution capabilities;
4. identify which open technical decisions are sufficiently constrained for comparative evaluation;
5. reconcile the architecture with implementation repositories, deployed contracts, and operational evidence when those sources are available.

No technology or deployment choice should be made merely to fill a document section.

## 11. Baseline status

This document is an initial logical architecture baseline. It is ready for structured requirements extraction, but it is not yet a complete system architecture, implementation specification, security assessment, or confirmation of existing implementation behavior. Its domain boundaries and conceptual flows must be validated and refined through traceability, trust-boundary analysis, and later technical evidence.


## 12. First Product Architecture — Model Hub + CLI

**Status:** Recommended first-release architecture boundary. This section translates accepted product direction and existing requirements into a practical first-product scope. It does not select implementation technologies or claim that the described capabilities already exist.

### 12.1 Product objective and release boundary

The first usable product is a **Model Hub + CLI** that makes model publishing, discovery, retrieval, and integrity verification straightforward. It is the first usable interface to Tessera's preservation infrastructure, not the infrastructure's sole authority or mandatory access point.

The first release should focus on model artifacts and their associated release information. The artifact model should remain extensible to other artifact classes, but full dataset ingestion, preservation, preview, and distribution are deferred until model workflows are reliable and dataset-specific rights, privacy, scale, and cost requirements have been designed.

The first release is not required to deliver a complete peer-to-peer network, global consensus, token economy, execution marketplace, or DAO. It must, however, preserve the architectural conditions that allow independent clients, indexes, storage operators, and archive participants to work without requiring permission from or continuous availability of a Tessera-operated service.

### 12.2 Primary users and essential jobs

| User role | Essential job in the first product |
|---|---|
| Model user / researcher | Find a model, understand its version and status, retrieve the intended artifact, and verify the received bytes. |
| Publisher / contributor | Submit a model release with its files, metadata, source, and available rights/provenance information; inspect validation results and submission status. |
| Archive curator / operator | Review candidates, make scoped Core or Historical Registry decisions, and monitor preservation evidence and known gaps. |
| CLI user / developer | Automate publishing, discovery, retrieval, verification, and record export using the same semantics as the Hub. |
| Independent operator / integrator | Consume portable records and operate a compatible client, index, or storage/retrieval service without depending on the official Hub. |

### 12.3 First-release capabilities

**P0 — Foundational behavior that must shape the first release**

- Stable model, version, and artifact identities, with explicit derivative relationships.
- Clear separation of Core Model Collection records from Historical Registry records.
- Distinct and visible states for record existence, admission, rights/access, integrity, preservation, and current retrievability.
- Portable canonical records and artifact references; the Hub is a replaceable client.
- Local integrity verification that does not require the Hub or a Tessera-operated verification server.
- No single storage provider, gateway, or retrieval path as an architectural dependency for Core preservation.
- Safe intake boundaries: bounded parsing, no execution of submitted artifact code during security-sensitive inspection, and explicit treatment of incomplete or externally dependent packages.
- Separation of authentication from authorization and of policy definition from local enforcement.

**P1 — Minimum credible user-facing product**

- Hub discovery and model/version detail pages with source, provenance, rights, completeness, preservation, and verification limitations presented distinctly.
- Contributor publishing flow with upload/intake validation and a clear pending/rejected/accepted outcome; upload must not imply Core admission or public redistribution.
- A scoped curation workflow for Core Model Collection and Historical Registry decisions, with recorded rationale and evidence.
- Download and retrieval from supported, replaceable sources, with interruption-safe transfer where practical and local post-retrieval integrity verification.
- CLI commands and machine-readable output for the same publish, discover, retrieve, verify, and export semantics exposed by the Hub.
- User-visible disclosure when an operation contacts an external provider or transfers user-controlled data.
- Accessible Hub workflows; the CLI is an additional interface, not a prerequisite for ordinary users.

**P2 — Progressive network expansion**

- Broader independent archive-node participation and coordination.
- More complete peer discovery, synchronization, replication coordination, and partition reconciliation.
- Multiple independently operated indexes and richer federated discovery.
- More advanced provider health, redundancy-independence, and continuity reporting.

P0 constraints must not be weakened merely because a complete P2 network is deferred. The first release can be operationally simple, but its records, interfaces, and failure behavior must not assume that the official Hub or one provider is permanently available.

### 12.4 Essential end-to-end product workflows

**A. Publish and submit**

1. The contributor selects a model release and submits its files and available metadata.
2. Intake creates or resolves model/version/artifact references without silently merging uncertain identities.
3. The system records source, acquisition, manifest, completeness, rights assertions, and available provenance separately.
4. Files and metadata pass bounded structural and integrity checks; submitted code is not executed as part of security-sensitive inspection.
5. The contributor receives a result that distinguishes validation, missing components, rights uncertainty, and submission status.
6. Submission enters the applicable review path. It does not automatically become a Core record or a public download.

**B. Curate and admit**

1. The curator reviews the candidate, its evidence, portfolio fit, completeness, and known risks.
2. A scoped decision records whether the candidate belongs in the Core Model Collection, the Historical Registry, or neither.
3. Core admission is permitted only for the exact scope eligible under the published rights, legal, privacy, and security policy.
4. For an eligible Core scope, public-download availability follows the published policy without a second discretionary approval gate. Admission itself does not create redistribution rights.
5. Where files cannot appropriately be redistributed, metadata and historical evidence may still be considered for the Historical Registry without implying possession of or access to the files.

**C. Discover and inspect**

1. The user searches through the Hub, CLI, or another compatible index.
2. Results identify the record and exact version/artifact scope, with source and index freshness context.
3. The client distinguishes Core admission from Historical Registry presence, and current retrievability from integrity or authenticity.
4. The user can inspect available provenance, rights/access restrictions, completeness, and known uncertainty before retrieval.

**D. Retrieve and verify**

1. The client resolves one or more eligible retrieval references for the exact artifact.
2. The user or client selects an available source; the source and any external service interaction are visible.
3. Retrieved bytes are checked locally against the applicable integrity reference and exact scope.
4. The result distinguishes complete, partial, failed, mismatched, and unverifiable retrieval.
5. Integrity success is not presented as proof of publisher authenticity, license permission, behavioral safety, or runtime compatibility.

**E. Preserve and monitor**

1. A Core admission decision creates a scoped preservation obligation and plan.
2. Storage operations produce attributable copy declarations and observations.
3. Integrity checks and retrieval observations are recorded with source and freshness.
4. The system reports declared, observed, integrity-checked, and recently retrievable states separately.
5. Degradation, provider loss, and recovery update current preservation health without erasing historical observations or overstating continuity.

### 12.5 Logical product building blocks

The first release should be designed around the following logical building blocks. These are responsibility boundaries, not a mandate to deploy separate microservices.

| Building block | Responsibility | Must not become |
|---|---|---|
| Hub client | Accessible visual workflows for discovery, submission, inspection, retrieval, and verification. | The canonical authority or exclusive route into Tessera. |
| CLI and machine interface | Automation, scripting, direct record access, retrieval, verification, and export. | A weaker implementation with different integrity or provenance rules. |
| Canonical record and evidence layer | Model/version/artifact identity, manifests, provenance, rights assertions, admission history, and preservation evidence. | A projection owned by the search index or a provider. |
| Intake and validation | Submission capture, bounded parsing, completeness assessment, and initial checks. | An automatic admission or rights-approval mechanism. |
| Admission and curation workflow | Scoped Core/Historical Registry decisions and recorded rationale. | A general authority to erase independent copies or rewrite evidence. |
| Preservation and retrieval coordination | Copy planning, provider adapters, retrieval references, integrity observations, and recovery status. | A dependency on one storage network, gateway, or operator. |
| Discovery index | Searchable projections, filtering, ranking context, and freshness. | The source of truth for identity, admission, rights, or preservation. |
| Protocol and interoperability boundary | Portable references, version/capability semantics, and exchange with compatible participants. | A requirement that all participants use the official Hub or a central Tessera server. |
| Security and policy enforcement | Scoped authorization, disclosure decisions, safe processing, and explicit local/external action boundaries. | A single central runtime gate required for every independent operation. |

A small number of deployable units may host these responsibilities initially. Keep the logical boundaries explicit and the contracts testable; do not introduce microservices, distributed consensus, or a bespoke orchestration layer without a demonstrated need.

### 12.6 Minimum independence and launch acceptance checks

The first release should not be called decentralization-ready merely because it stores data on a decentralized network. At minimum, demonstrate:

1. A user can verify a previously retrieved artifact locally while the official Hub and its backend are unavailable.
2. The CLI can consume portable record references and use a compatible index endpoint other than the default Tessera index.
3. A compatible independent client can inspect and verify records without using the official Hub.
4. Index data can be exported and rebuilt without changing canonical model or artifact identities.
5. Core artifact retrieval can use replaceable sources; the first-party gateway is not the only valid path.
6. Loss of one provider or index does not rewrite canonical records or falsely mark an artifact as permanently unavailable or preserved.
7. A submitted artifact cannot become publicly downloadable merely because upload or structural validation succeeded.
8. Integrity, provenance, rights, completeness, and preservation states remain distinct in both Hub and CLI output.
9. Malformed or oversized input is bounded before expensive processing, and inspection does not execute submitted code.
10. User-visible and machine-readable results disclose material external transfers and verification limitations.

These checks establish a credible first-product independence baseline. They do not claim that the full decentralized network, long-term redundancy, or permanent availability has been delivered.

### 12.7 Explicitly deferred from the first release

Unless a later evidence-based decision changes the scope, defer:
- model execution hosting, inference marketplace, and compute-provider economics;
- token issuance, token-based incentives, and DAO voting;
- full dataset binary preservation, dataset previews, and dataset-specific processing;
- universal peer-to-peer synchronization and global consensus;
- advanced governance automation and broad community admission voting;
- a custom browser, model runtime, or execution sandbox;
- guarantees of permanent availability, universal censorship resistance, or recall/deletion of independently held copies.

The data model and open interfaces should avoid foreclosing these capabilities, but the first product must not carry their implementation or operational complexity prematurely.

### 12.8 Product architecture status and unresolved implementation choices

This is a recommended product boundary and logical architecture, not an implementation plan. The repository inspected for this baseline contains strategy and architecture documentation; it does not provide application source or deployment evidence from which to map these responsibilities to existing code.

The following remain open for a later comparative decision: concrete record and manifest formats; API and transport choices; index implementation; storage/retrieval adapters; identity and key model; deployment topology; observability; and the exact first-release preservation service level. These decisions should be compared against the workflows and acceptance checks above rather than chosen in isolation.


## 13. First-Release Workflow & Component Mapping

**Status:** Recommended logical mapping for the first Model Hub + CLI release. This section maps the five essential workflows to existing domain responsibilities and canonical contracts. It does not define deployable service boundaries, API schemas, wire formats, database structures, or technology selections.

### 13.1 Mapping rules

1. A component is a logical responsibility. Multiple components MAY run in one application or deployment unit, provided authority boundaries remain explicit and testable.
2. Each authoritative record is written by its owning domain. A caller may request a change but cannot gain ownership by hosting, indexing, or displaying the record.
3. Hub and CLI are clients of the same domain semantics. They MUST NOT implement different rules for identity, rights, admission, integrity, or preservation.
4. Canonical records and portable references are distinct from derived index projections, cached views, and provider-specific locations.
5. Each workflow reports accepted, completed, partial, pending, conflict, denied, unavailable, invalid, and failed outcomes as applicable. A successful transport request is not proof of successful domain operation.
6. Every external dependency is replaceable where the underlying function permits it. The first release may use a limited set of hosted operators, but must not encode their URLs, identities, or continued availability as canonical truth.
7. No workflow may infer rights, authenticity, completeness, preservation, or availability from a different status dimension.

### 13.2 Shared logical components

| Component | Primary responsibility | Authoritative owner / boundary |
|---|---|---|
| Hub client | Accessible discovery, inspection, submission, curation, retrieval, and result presentation | D-07; no canonical archive authority |
| CLI client | Scriptable equivalents of Hub operations, portable references, verification, and export | D-07; same domain semantics as Hub |
| Client/interface adapter | Maps client actions to domain operations and exposes consistent machine/human outcomes | D-07; must not bypass domain authorization |
| Intake and package inspector | Captures submissions, bounds parsing, inventories components, assesses completeness | D-02 |
| Identity and release verifier | Resolves model/version/artifact relations and records scoped integrity/authenticity findings | D-03 |
| Evidence and rights context | Stores attributed claims, source lineage, rights assertions, disputes, and disclosure context | D-09 for claims/evidence; D-08 for disclosure/authorization |
| Archive curation | Records scoped Core or Historical Registry decisions and rationale | D-01, under applicable D-11 policy |
| Preservation/retrieval coordinator | Plans and observes copies, transfers, retrieval, recovery, and migration | D-04 |
| Storage/retrieval adapters | Interact with selected external or independently operated sources | Adapter implementation; observations and operation records owned by D-04 |
| Discovery index | Search projections, filtering, ranking context, freshness, and coverage | D-06; never canonical authority |
| Protocol/portability boundary | Portable record references, capability/version semantics, exchange conventions | D-05; no authority over exchanged records |
| Security and policy enforcement | Authentication, scoped authorization, safe processing, disclosure checks, and security evidence | D-08; enforcement occurs at the operation boundary |
| Policy and institutional context | Supplies applicable policy versions and authority records | D-11; does not directly mutate other domains' records |

D-05 is deliberately limited in the first release to portable reference and interface semantics, documented version/capability declarations, and conformance expectations. Full peer discovery, global synchronization, and network-wide coordination remain P2.

### 13.3 Workflow 1 — Discover and inspect a model release

**User outcome:** Find a model or version and understand what the record actually establishes before deciding to retrieve it.

**Logical path:**
1. Hub or CLI submits a query to D-06.
2. D-06 returns index projections with canonical references, source attribution, coverage, and freshness context.
3. The client resolves relevant canonical records through their owning domains: D-03 for identity/release, D-01 for archive class/admission, D-04 for preservation and retrieval observations, D-09 for claims/evidence, and D-08 for disclosure/access constraints.
4. The client presents distinct status dimensions and links to evidence or source records where disclosure permits.
5. If a field is unavailable or stale, the client labels it accordingly instead of filling it from an unrelated signal.

**Data read:** query and filters; model/version/artifact references; index projection and snapshot; identity relations; release claims and verification findings; archive record and admission history; manifest/completeness assessment; rights/disclosure assertions; preservation/copy/retrieval observations; source and freshness metadata.

**Interfaces required:** SearchRecords; ExplainSearchResult; GetIndexFreshness/GetIndexCoverage; ResolveIdentity; GetVerificationHistory; GetArchiveRecord; GetPreservationState; retrieve scoped claims/evidence; EvaluateDisclosure or equivalent authorization-aware read.

**Authority and dependencies:** D-06 owns only the index view. Canonical facts remain with D-01/D-03/D-04/D-08/D-09. The workflow depends on one available index for the initial convenience experience, not for record existence. Portable references and exportable records allow another index/client to replace it.

**Failure behavior:** stale index, unavailable source domain, partial federation, conflicting identities, restricted evidence, and unsupported query features must be distinguishable from “no results.” Cached data must retain its source and observation time. A missing index result is not proof that a model does not exist.

**Priority:** P0 portable identities, honest status separation, disclosure enforcement, and source/freshness attribution; P1 usable search, filters, detail pages, and evidence inspection; P2 richer federation and independent index discovery.

### 13.4 Workflow 2 — Retrieve and locally verify an exact artifact

**User outcome:** Retrieve the intended artifact from an eligible source and verify the received bytes without trusting the Hub or retrieval provider.

**Logical path:**
1. Hub or CLI selects an exact model/version/artifact scope and obtains its manifest and eligible retrieval references.
2. D-08 evaluates the actor's authorization and applicable disclosure/access constraints; the client must not infer redistribution permission from record visibility or archive admission alone.
3. D-04 or a selected adapter attempts retrieval from one or more declared sources, preserving source and operation context.
4. The client receives the bytes and independently checks them against the applicable integrity reference using a local verification capability.
5. The client reports complete, partial, failed, mismatch, or unverifiable outcomes, with the exact scope checked.
6. Provenance/authenticity and rights context are displayed separately from byte-integrity success.

**Data read/written:** exact artifact and manifest references; component scope; integrity reference and method context; rights/access assertion and authorization result; retrieval source; operation reference; transfer progress; partial/final outcome; local verification result and limitations.

**Interfaces required:** GetManifest/GetArtifactReference; ResolveEligibleRetrievalSources; AuthorizeRetrieval; RetrieveArtifact or scoped transfer operation; RecordRetrievalObservation; VerifyArtifactIntegrity; GetVerificationHistory.

**Authority and dependencies:** D-03 owns artifact identity and integrity findings; D-04 owns retrieval operation and copy observations; D-08 owns authorization/disclosure rules. A provider supplies bytes and its own claims, not canonical integrity or authenticity. The local verification path must not require a live Hub or central verification server.

**Failure behavior:** interrupted or partial transfer is not success; timeout is an ambiguous operation outcome and must be resolved by operation reference/status query where possible; digest mismatch is reported, not silently retried against a different expected identity; unavailable source does not mean the artifact is absent; external provider contact and data transfer are disclosed.

**Priority:** P0 local verification, exact artifact scope, replaceable retrieval references, bounded transfer handling, and honest partial/failure results; P1 practical download/resume and supported source adapters; P2 multi-source optimization and decentralized retrieval coordination.

### 13.5 Workflow 3 — Submit and validate a model release

**User outcome:** A contributor can submit a release and receive a clear validation and review status without the act of upload granting archive admission or public redistribution.

**Logical path:**
1. Hub or CLI creates an intake case through D-02 after D-08 authorizes the requested intake operation.
2. The contributor supplies files, declared model/version/source information, manifest context, rights assertions, and available provenance evidence.
3. D-02 captures the submission, inspects package structure under resource limits, records missing/external components, and produces a scoped completeness assessment.
4. D-03 resolves or proposes identity relations and records integrity/release verification findings within their respective scopes; D-09 preserves source claims and supporting evidence.
5. The intake case records validation outcomes and routes the candidate for curation; it remains pending until a separate D-01 decision.
6. The contributor receives accepted-for-review, needs-information, rejected-at-intake, or other explicit outcome, with reasons and unresolved issues.

**Data read/written:** intake case; submitter and authorization scope; source/acquisition context; model/version/artifact references; manifest and component inventory; integrity references; completeness assessment; release and rights claims; evidence references; parser/security findings; operation history and disposition.

**Interfaces required:** CreateIntake; AttachArtifact; InspectPackage; AssessCompleteness; ResolveIdentity/RegisterIdentityRelation; SubmitReleaseEvidence; VerifyIntegrityEvidence; RegisterClaim/CaptureEvidence; EvaluateDisclosure; GetIntakeEvidence.

**Authority and dependencies:** D-02 owns intake and completeness records; D-03 owns canonical identity relationships and verification findings; D-09 owns claims/evidence; D-08 controls authorization and disclosure. D-01 is not invoked as an automatic consequence of upload or successful validation.

**Failure behavior:** malformed or oversized inputs are bounded before expensive work; submitted code is not executed during security-sensitive inspection; incomplete packages and external dependencies are explicit; duplicate or ambiguous identities create a review/conflict path rather than destructive merging; partial upload is not a completed submission; rights unknown or disputed remains unknown/disputed.

**Priority:** P0 safe bounded intake, explicit identity/manifest/completeness semantics, and strict separation from admission; P1 usable upload/submission and validation feedback; P2 richer automated source monitoring and broad external ingestion.

### 13.6 Workflow 4 — Curate and record archive admission

**User outcome:** An authorized curator makes a scoped, evidence-backed decision between Core Model Collection, Historical Registry, deferment, or rejection.

**Logical path:**
1. D-01 obtains the intake package and evidence references from D-02/D-03/D-09, rights and disclosure assessments from D-08, and relevant preservation/cost context from D-04/D-12 where available.
2. The curation interface presents the exact model/version/artifact scope, completeness, identity conflicts, rights status, known risks, portfolio context, and missing evidence.
3. An authorized curator records a decision with rationale, scope, evidence, applicable policy version, and actor/authority context.
4. Core admission is recorded only for a scope eligible under the published rights, legal, privacy, and security policy. Public-download consequences follow the accepted archive policy for that eligible Core scope; admission does not create rights.
5. A Historical Registry decision records historical significance without implying that files are retained or redistributable.
6. A deferred or rejected decision preserves the rationale and any permitted historical evidence; later reassessment is a new record/event, not a silent overwrite.
7. D-06 updates its projection from the canonical decision; it does not make the decision.

**Data read/written:** candidate and intake references; identity and release findings; manifest/completeness; rights/disclosure assertions; evidence and disputes; portfolio and preservation context; policy version; curator authority; admission decision, scope, rationale, and reassessment history.

**Interfaces required:** GetIntakeEvidence; GetVerificationHistory; RetrieveClaimsAndEvidence; EvaluateDisclosure; GetPreservationFeasibility/CostContext; RecordAdmissionDecision; GetArchiveRecord; RecordReassessment; publish canonical change/reference for D-06 projection refresh.

**Authority and dependencies:** D-01 owns archive admission; D-11 supplies institutional policy/authority context; D-08 evaluates disclosure/authorization; D-09 preserves supporting claims/evidence. Storage, index, publisher, or Hub operators cannot unilaterally change admission. Curator workflow may initially be human-operated and hosted, but the resulting decision record and policy context must be portable.

**Failure behavior:** missing or conflicting rights evidence blocks ordinary Core public-download admission until resolved under policy; unavailable evidence is not treated as permission; a failed index update does not undo the decision; a timeout after submission is resolved by decision/operation reference before retry; later restrictions append a scoped access reassessment without erasing the original decision or implying that independent copies can be recalled.

**Priority:** P0 explicit authority, scope, rights/disclosure separation, append-preserving decisions, and no upload-to-admission shortcut; P1 curation interface and review queue; P2 broader community nomination and distributed curation tooling.

### 13.7 Workflow 5 — Preserve, monitor, and recover admitted artifacts

**User outcome:** Archive operators can establish and report preservation activity honestly, detect degradation, and coordinate recovery without making a provider receipt or a single successful check look like permanent preservation.

**Logical path:**
1. A Core admission decision from D-01 defines the preservation scope and obligation.
2. D-04 creates a preservation plan and coordinates storage/replication operations through replaceable adapters.
3. Operators/providers return attributable copy declarations and observations; D-04 records the source, time, scope, and limitations.
4. Integrity checks compare retrieved bytes with the canonical integrity reference; retrieval checks establish only the tested retrieval scope and time.
5. D-04 derives preservation health from distinct evidence dimensions and records degradation, recovery, migration, and retirement events.
6. D-01 exposes the archive-level preservation status and history; D-06 may project it for discovery with freshness context.
7. Loss of one provider triggers reassessment/recovery where possible; it does not rewrite the artifact identity or historical copy observations.

**Data read/written:** Core admission and preservation scope; preservation obligation/plan; provider/operator references; copy assertions and observations; replication and independence context; integrity and retrieval findings; operation progress and failure records; migration lineage; preservation health; cost/continuity context where available.

**Interfaces required:** GetArchiveRecord/GetPreservationScope; CreatePreservationPlan; DeclareCopy/RecordCopyObservation; StartTransfer/Replicate/Retrieve; VerifyArtifactIntegrity; RecordIntegrityFinding; RecordRetrievalFinding; AssessPreservationHealth; RecordDegradation/Recovery/Migration; GetPreservationState.

**Authority and dependencies:** D-01 owns admission and archive-level preservation status; D-04 owns operational copy, transfer, retrieval, recovery, and migration records; D-03 owns artifact identity/integrity reference semantics; D-08 governs access and authorization. Providers are replaceable operators, not authorities on archive admission or permanent availability. D-12 cost reporting informs sustainability but does not grant archive or protocol authority.

**Failure behavior:** distinguish Declared, Observed, Integrity-Checked, and Recently Retrievable; preserve stale observations as historical; partial replication does not imply full completion; a provider's disappearance or deletion of its local copy triggers a new observation/recovery attempt; migration creates lineage and does not silently change artifact identity; no majority vote silently replaces an integrity reference; no successful spot-check guarantees future availability.

**Priority:** P0 distinct preservation evidence states, replaceable provider boundary, integrity/retrieval separation, and append-preserving operation history; P1 basic copy coordination, health reporting, and operator recovery workflow; P2 independent multi-operator replication coordination, richer independence analysis, and network-wide recovery.

### 13.8 Cross-workflow contracts and failure rules

The five workflows share the following mandatory interface behavior:

- **Identity references:** all commands and results identify the exact model, version, artifact, and scope involved. Names and URLs are not identity.
- **Authorization:** each state-changing operation is authorized by the owning domain at the point of action. Authentication alone is insufficient.
- **Idempotency and ambiguity:** state-changing requests carry stable operation references where feasible. A timeout is not proof of non-execution; clients query the authoritative owner before repeating a potentially duplicative action.
- **Partial results:** responses identify completed and incomplete sub-operations, affected components, and recovery/retry guidance where known.
- **Concurrency/conflict:** expected record versions or preconditions are checked where relevant. Conflicts are surfaced; no client silently overwrites a newer canonical record.
- **History and correction:** material updates append claims, findings, decisions, observations, or corrections with lineage. Current views may be derived without erasing history.
- **Disclosure:** public index projections, search snippets, exports, logs, and diagnostics apply D-08 disclosure constraints; evidence retention does not imply public exposure.
- **External dependencies:** clients disclose external provider interactions and data transfers. Failure of an optional provider, index, or Hub does not invalidate canonical records.
- **Machine and human parity:** Hub and CLI expose equivalent semantic outcomes. Human-friendly presentation may differ, but machine-readable output must preserve uncertainty and scope.
- **Observability:** record operation identity, source, scope, outcome, and relevant timing without leaking restricted artifact contents, credentials, or sensitive user data.

### 13.9 Initial deployment grouping — proposal, not a service decomposition decision

For the first release, the recommended operational shape is deliberately small:

1. **Client layer:** Hub and CLI, sharing documented domain-interface semantics and verification behavior.
2. **First-party application layer:** a limited hosted implementation may initially host intake, curation, canonical record management, and the default discovery index. These are operational conveniences, not permanent central authorities; canonical records must be exportable and independently interpretable.
3. **Preservation integration layer:** D-04 coordination with one or more initially supported storage/retrieval adapters. Adapter selection and replication service levels remain open; no single adapter may be embedded as the only valid future path.
4. **Local verification capability:** available to CLI and suitable Hub/client workflows without a required call to the official backend.
5. **External/independent boundary:** compatible indexes, storage/retrieval sources, verifiers, and future archive operators can be integrated through portable references and documented contracts. Full P2P coordination is not a launch dependency.

This grouping is a deployment simplification only. It does not collapse D-01 through D-09 into one authority, nor does it approve permanent centralized hosting. Microservices, message brokers, global consensus, or full peer-to-peer synchronization are not justified by the first-release workflows alone.

### 13.10 Readiness for technical comparison

The workflow map now constrains the following comparative decision areas without selecting an option:

| Decision area | Required comparison criteria | Primary workflows |
|---|---|---|
| Client/API interaction model | Hub/CLI parity, local verification, portability, authorization, offline/partial behavior | All five |
| Canonical record and metadata representation | Stable identity, append-preserving history, exportability, versioning, partial knowledge | All five |
| Index/search approach | Rebuildability, freshness, independent operation, multilingual discovery, disclosure-safe projections | 1 |
| Artifact storage and retrieval | Replaceability, resumable/partial transfer, multiple sources, integrity verification, operator independence | 2, 5 |
| Identity, signature, and integrity evidence | Exact scope, independent verification, key transitions, long-term interpretability | 1–5 |
| Authentication and authorization | Scoped capabilities, local/hosted operation, policy enforcement, revocation and privacy boundaries | 2–4 |
| Intake inspection and package handling | Resource limits, hostile-input safety, completeness, no submitted-code execution | 3 |
| Admission workflow | Human authority, auditable rationale, policy version, rights and disclosure constraints | 4 |
| Preservation operations | Copy observations, recovery, migration, health reporting, cost visibility | 5 |
| Protocol compatibility | Portable references, version negotiation, independent clients and operators, conformance | 1, 2, 5 |

The next technical-design step should compare options against these criteria and the existing OTD register. It should not begin with a preferred stack or assume that every logical component needs a separate service.

### 13.11 Scope and evidence limitation

This mapping is a proposed first-release design derived from the architecture baseline, requirements taxonomy, domain responsibility map, logical data model, and six canonical contracts. It is not evidence that these components or workflows have been implemented. Mapping to existing contracts, deployed systems, repositories, or operational services requires inspection of those implementation sources separately.


## 14. Technical Decision Preparation

**Status:** Decision sequencing and comparison framework. No technology, vendor, protocol, database, cryptographic algorithm, or deployment topology is selected by this section.

### 14.1 Decision principles

1. Compare options against the five first-release workflows and their failure cases, not against feature lists or popularity.
2. Resolve foundational data and trust semantics before selecting infrastructure that would encode them.
3. Prefer portable, inspectable, replaceable standards and components where they satisfy the requirements; avoid bespoke mechanisms without a demonstrated gap.
4. Keep the first deployment operationally small while preserving logical ownership and independent operation boundaries.
5. Treat security, privacy, resource bounds, exportability, and failure recovery as pass/fail constraints where applicable, not optional scoring bonuses.
6. Do not select a technology solely because it is already familiar, available on one chain, or convenient for the first hosted deployment.
7. A decision may be deferred when the first release can preserve a clean interface and the evidence needed to choose is not yet available.

### 14.2 Recommended decision sequence

| Sequence | Decision group | Existing OTD links | Why this order | First-release disposition |
|---|---|---|---|---|
| 0 | Product boundary and acceptance constraints | Architecture Baseline §12–13; requirements priorities | Establishes what the first release must prove and what it explicitly does not promise | Baseline established; refine measurable acceptance tests during design |
| 1 | Canonical identity, record, metadata, and manifest representation | OTD-001, OTD-002, OTD-010 | Every workflow depends on stable references, exact scopes, portable records, and preserved history | Foundational; compare first |
| 2 | Integrity, signatures, publisher evidence, and key lifecycle | OTD-005, with OTD-006 dependencies | Retrieval, release verification, and long-term evidence depend on clear trust and verification boundaries | Foundational semantics; compare interoperable formats and lifecycle approaches |
| 3 | Domain interface and client/API interaction model | OTD-008 in part; Architecture Baseline §13.10 | Hub and CLI need equivalent semantics, explicit outcomes, and portable operations before infrastructure is bound to clients | First-release decision; keep transport and protocol versioning distinct |
| 4 | Authentication, authorization, capabilities, and disclosure enforcement | OTD-006 | Must protect intake, retrieval, curation, and restricted evidence without creating one mandatory central gate | First-release decision; compare after operation and authority boundaries are fixed |
| 5 | Intake inspection, package handling, and admission workflow | OTD-009 | Depends on canonical manifests, identity, safe parsing, rights representation, and authority boundaries | First-release behavior required; implementation may remain human-operated and bounded |
| 6 | Canonical record persistence and index/search implementation | OTD-002, OTD-007 | Persistence must preserve canonical semantics; index must remain a replaceable projection | First-release decision; compare separately rather than selecting one database for both by default |
| 7 | Artifact storage, retrieval adapters, and preservation operations | OTD-003 | Depends on artifact identity, manifests, integrity references, and operation semantics | Basic first-release capability; advanced replication strategy may be staged |
| 8 | Portable protocol references and compatibility/conformance | OTD-004, OTD-008 | Depends on stable records and interfaces; full network coordination is not required to launch | Minimal first-release portability; full peer coordination is P2 |
| 9 | Deployment topology, observability, and operational service levels | OTD-003 and operational requirements; not a single existing OTD | Requires workflow, security, and provider boundaries to be understood | Decide only to the level needed for a credible first release; validate with operational evidence |

This sequence is a dependency order, not a requirement to complete every decision in a strictly serial process. Some comparisons can proceed in parallel once their input contracts are stable.

### 14.3 First-release decision scope

**Must be resolved before implementation choices are committed:**
- Stable and portable model, version, artifact, and derivative references.
- Canonical record, manifest, evidence, and history representation requirements.
- Exact integrity scope and the distinction between integrity, authenticity, provenance, rights, and preservation.
- Shared operation semantics for Hub and CLI, including partial, pending, conflict, denied, and ambiguous outcomes.
- Authentication and authorization boundaries for state-changing and restricted operations.
- Safe intake and package inspection requirements.
- Separation of canonical records from replaceable index projections.
- Retrieval references and local verification independent of the official Hub.
- Export, recovery, and migration expectations sufficient to avoid irreversible lock-in.

**May be implemented simply at first, without weakening the contract:**
- A hosted default index and a limited set of first-party application components.
- Human-operated archive curation.
- A small number of storage/retrieval adapters.
- Basic preservation coordination and transparent status reporting.
- A documented portable interface before broad independent peer discovery exists.

**Must not become first-release prerequisites:**
- Global peer discovery, universal P2P synchronization, or network-wide consensus.
- A DAO, token issuance, token voting, or a proprietary economic coordination mechanism.
- Model execution hosting or an execution marketplace.
- A custom cryptographic scheme, custom identity network, or custom storage network.
- Full federation across every possible index and provider.

### 14.4 Comparison criteria and hard gates

Each candidate option should be assessed against the following common criteria:

| Criterion | Required question | Gate |
|---|---|---|
| Correctness and scope | Can it represent exact model/version/artifact scope and avoid conflating status dimensions? | Hard gate |
| Portability and interoperability | Can independent clients and operators consume/export the records without the official Hub? | Hard gate for canonical formats and critical interfaces |
| Security and privacy | Does it support scoped authorization, safe handling of hostile inputs, and disclosure boundaries? | Hard gate |
| Integrity and provenance | Can verification be performed independently, with attributable evidence and explicit limitations? | Hard gate |
| Failure behavior | Are partial operations, timeouts, conflicts, stale observations, and recovery represented honestly? | Hard gate |
| Replaceability | Can an index, provider, or hosted component be replaced without changing canonical identity? | Hard gate for replaceable infrastructure |
| Operational burden | Can a small team deploy, monitor, update, and recover it reliably? | Weighted comparison |
| Maturity and maintenance | Is it maintained, documented, auditable, and supported by a credible ecosystem? | Weighted comparison |
| Performance and scale | Does it meet demonstrated first-release workloads without premature complexity? | Weighted comparison |
| Cost and sustainability | Are direct, indirect, migration, and long-term operating costs understandable? | Weighted comparison |
| Licensing and governance | Are licenses, dependencies, control surfaces, and exit paths acceptable? | Hard gate where incompatible; otherwise weighted |
| Long-term preservation | Can records and verification evidence remain interpretable through upgrades and provider changes? | Hard gate for canonical evidence; weighted for infrastructure |

An option that fails a relevant hard gate should not be rescued by a high aggregate score. Weighted scoring is useful only among candidates that satisfy the non-negotiable requirements. Unknowns must be recorded as unknowns, not assigned optimistic scores.

### 14.5 Evidence required before final selection

For each decision, prepare a short decision record containing:

1. The precise decision question and scope.
2. Requirements, workflows, threat scenarios, and failure cases that constrain it.
3. A small candidate set, including a standards-based or simpler alternative where credible.
4. Evidence from official specifications, maintenance history, security advisories/audits, compatibility tests, and independent implementations where relevant.
5. A small proof-of-concept or conformance test only where documentation cannot settle a material question.
6. Migration, export, replacement, and rollback implications.
7. Operational and economic costs, including ongoing maintenance.
8. Decision, rejected alternatives, assumptions, unresolved risks, and conditions that would trigger reconsideration.

A proof of concept demonstrates a bounded property; it does not establish production security, long-term availability, or full protocol interoperability.

### 14.6 OTD register disposition for the first release

| OTD | Recommended treatment now |
|---|---|
| OTD-001 — Identity formats | Bring into the first foundational comparison |
| OTD-002 — Metadata, manifest, portable record formats | Bring into the first foundational comparison |
| OTD-003 — Storage, replication, retrieval | Compare basic adapter and retrieval requirements now; defer advanced replication economics and topology until workload/continuity evidence exists |
| OTD-004 — Peer discovery and coordination | Define the minimum portable boundary only; defer full peer coordination |
| OTD-005 — Integrity, signature, attestation, long-term evidence | Bring verification semantics and interoperable evidence formats into foundational comparison |
| OTD-006 — Authentication, authorization, capability, key lifecycle | Resolve first-release operation boundaries and compare suitable mechanisms |
| OTD-007 — Index federation, synchronization, export | Decide replaceable index and export requirements; defer broad federation |
| OTD-008 — Protocol versioning and conformance | Define interface/version compatibility needed by first clients; defer full network protocol governance |
| OTD-009 — Intake validation and admission workflow | Resolve first-release workflow and safe inspection requirements; do not treat as a database/technology choice |
| OTD-010 — Evidence schema and temporal/conflict semantics | Resolve the canonical evidence requirements before implementation-specific schema selection |
| OTD-011 — Execution integration | Defer; outside first-release core |
| OTD-012 — Governance mechanisms and institutional/legal structure | Keep policy and authority records representable; defer governance machinery |
| OTD-013 — Preservation funding and incentives | Capture cost/continuity evidence when available; defer incentive mechanism selection |
| OTD-014 — Dataset scope and preservation | Keep out of first-release binary-preservation scope unless a separately justified narrow requirement emerges |

### 14.7 Immediate next work

The next useful technical comparison should begin with a compact **Canonical Data & Identity Decision Pack** covering OTD-001, OTD-002, and the relevant parts of OTD-010. It should define evaluation questions and compare plausible standards/formats without prematurely designing a database.

In parallel, prepare the **Integrity & Trust Decision Pack** for OTD-005 and the security-relevant dependencies of OTD-006. Do not select a cryptographic algorithm or identity provider until exact verification and key-lifecycle requirements are mapped.

Only after these foundations are sufficiently clear should the work move to API/client architecture, persistence/indexing, and storage/retrieval options.

### 14.8 Decision status and evidence limitation

This section establishes sequencing, scope, comparison criteria, and evidence expectations. It does not select technologies or establish implementation status. Existing OTD entries remain open until an explicit, evidence-backed decision is recorded. The current architecture repository does not by itself establish which application components, deployed contracts, or operational services already exist; those must be inspected separately before a decision depends on them.


## 15. Canonical Data & Identity Decision Pack — Comparative Assessment

**Status:** Comparative architecture assessment and recommended direction. The recommendations below are proposed design defaults, not final technology selections or implementation approval. They refine OTD-001, OTD-002, and relevant parts of OTD-010.

### 15.1 Decision questions

This pack addresses four related but separate questions:

1. How should Tessera identify logical records such as models, versions, artifacts, manifests, and evidence?
2. How should Tessera identify and verify exact file bytes independently of storage location?
3. How should a record refer to content that may be retrieved from different providers or networks?
4. How should canonical metadata and manifests be represented, validated, versioned, and made reproducibly hashable or signable?

These questions must not be collapsed into one identifier or one serialization format.

### 15.2 Identifier classes that must remain distinct

| Identifier/reference class | What it identifies | Required stability |
|---|---|---|
| Model Record ID | A continuing model lineage | Stable across renames, hosting changes, and releases |
| Model Version / Release ID | A distinct version or release subject | Stable for that release identity; different releases remain distinct even if labels match |
| Artifact Record ID | A logical artifact subject in Tessera's identity graph | Stable across relocation, mirroring, and provider changes |
| Manifest Revision ID | One immutable description of a package/release scope | New revision for material content or scope changes |
| Evidence / Claim / Decision ID | An attributable assertion, observation, finding, or decision | Stable for its recorded historical subject |
| Content Fingerprint | Exact bytes under a named digest method and scope | Recomputed from bytes; method and scope are explicit |
| Content Address / Retrieval Reference | A way to locate or request content through a specific addressing ecosystem | Replaceable and potentially provider/network-specific |
| Acquisition / Occurrence ID | A particular receipt or observation of bytes from a source | Distinct for each materially distinct acquisition context |

An identifier for a logical record MUST NOT be substituted for a byte fingerprint, and a content address MUST NOT silently become the only identity of the record it locates.

### 15.3 Logical record identifier options

| Option | Strengths | Limitations for Tessera | Assessment |
|---|---|---|---|
| Content-derived identifier for every record | Naturally binds identifier to a particular representation; useful for immutable content objects and deduplication | A model identity is not a fixed byte object; metadata corrections or new evidence change representation; identity becomes coupled to canonicalization and hash choices; does not naturally represent mutable lineage | Reject as the universal record-ID model; retain for immutable content representations where useful |
| Opaque random identifier (UUIDv4-class) | Can be generated independently without a central allocator; does not intentionally disclose creation time; widely understood and supported | Does not encode type or meaning; uniqueness is probabilistic; sorting by creation time requires separate time fields | Strong candidate for logical record identities |
| Time-ordered opaque identifier (UUIDv7-class) | Independently generated; sortable by embedded time; standardized; can help index locality | Exposes approximate creation time; clocks and generation behavior affect ordering; ordering is not proof of causal order or authority | Useful operational candidate, but its time disclosure must be justified |
| Human-readable names or publisher labels | Convenient for display and search | Mutable, ambiguous, duplicated, localized, and controlled by external parties | Descriptive aliases only; never canonical identity |
| Sequential database IDs | Simple within one authority and compact | Central allocator/deployment coupling; poor fit for independent creation and export/import across operators | Not suitable as the portable canonical identity |

**Recommended direction:** use opaque, independently generated record identifiers for logical records, with record type and schema/contract context represented separately. Keep publisher labels, names, aliases, and external platform identifiers as attributed references rather than primary identity.

UUIDv4-class and UUIDv7-class identifiers remain candidates for comparison. UUIDv7 is standardized as a time-ordered UUID in RFC 9562, but its timestamp characteristic creates a privacy trade-off; UUIDv4-class random identifiers avoid intentionally embedding creation time. Neither is selected in this pack. The decision should consider language/runtime support, collision handling, indexing behavior, privacy, and offline generation.

### 15.4 Artifact identity and content addressing options

| Option | Strengths | Limitations | Assessment |
|---|---|---|---|
| Raw digest as the sole Artifact Record ID | Directly tied to bytes; simple verification and deduplication | Cannot represent distinct acquisition/provenance contexts; couples record identity to digest algorithm; does not identify model/version role; a digest alone is not authenticity or rights evidence | Reject as the sole artifact-record identity |
| Opaque Artifact Record ID plus one or more fingerprint assertions | Separates logical identity from byte verification; supports multiple algorithms and later cryptographic migration; retains provenance and occurrence history | Requires explicit linking and conflict rules; duplicate byte objects may have multiple logical records | Recommended canonical model |
| Content-addressed identifier such as CID as the sole Artifact Record ID | Useful for content-addressed retrieval and self-describing content references; avoids location-specific addressing | Ecosystem-specific representation and processing choices; chunking/DAG layout can affect identifiers; couples canonical identity to addressing/content representation; does not replace source/acquisition records | Support as an optional content-address/retrieval reference, not as universal canonical identity |
| Provider URL or storage key | Directly usable for retrieval from a known service | Mutable, provider-specific, may expire or disappear, and can point to substituted bytes | Retrieval location only; never canonical identity |

**Recommended direction:** an Artifact Record has an opaque stable record ID and one or more attributed Content Fingerprint Assertions. Each fingerprint assertion states the exact byte scope, digest method/parameters, source or verifier, time context, and finding status. A particular IPFS CID, OCI digest reference, URL, object key, or other provider/network address is stored separately as a content-address or retrieval reference.

This preserves Tessera's provider independence and allows the same bytes to be referenced by multiple addressing systems without merging their acquisition histories or publisher claims.

### 15.5 Content fingerprint and addressing considerations

The architecture should support algorithm agility and multiple fingerprint assertions over time. It should not assume that one digest remains the only acceptable method for the entire preservation lifetime.

A fingerprint record must distinguish:
- the exact byte subject and whether it refers to a whole file, a package, a block, or another explicitly defined scope;
- the digest method and parameters;
- the digest value;
- who produced or verified the assertion;
- when and under what tool/context it was produced;
- whether the assertion is publisher-declared, independently recomputed, disputed, stale, or otherwise qualified.

A CID is a structured content address containing information such as a multihash and codec. It is not necessarily interchangeable with a plain digest of the original whole file. IPFS documentation also describes how chunking and DAG processing choices can affect the resulting CID. Therefore, Tessera must not compare a CID string to a raw file digest as if they were the same representation.

**Candidate use:** study CIDv1 and OCI-style content descriptors as interoperability patterns. Do not make either IPFS or OCI a mandatory Tessera dependency. OCI descriptors are useful precedent for carrying media type, digest, and byte size together; their container-image manifest model should not be adopted wholesale without proving that it fits model-release packages.

### 15.6 Metadata and manifest representation options

| Option | Strengths | Limitations for Tessera | Assessment |
|---|---|---|---|
| JSON with a published schema | Human-readable, broad tooling, straightforward HTTP/CLI integration, accessible to independent implementations | Requires explicit schema/version rules; ordinary JSON serialization is not automatically byte-deterministic; numbers and Unicode handling need defined constraints | Strong first-release candidate |
| JSON + JSON Schema | Adds a standard validation vocabulary and reusable schema tooling while preserving JSON accessibility | Schema validation cannot prove truth, rights, authenticity, completeness, or semantic consistency by itself | Recommended validation approach if JSON is selected |
| JSON + JCS canonicalization | Defines a repeatable canonical JSON representation suitable for hashing/signing; keeps ordinary JSON as the exchange representation | Constrained I-JSON/ECMAScript number model; does not normalize Unicode; requires strict implementation conformance and explicit rules for unsupported values | Strong candidate for deterministic metadata representation |
| Deterministic CBOR | Compact binary representation; RFC 8949 defines deterministic encoding requirements suitable for reproducible encoding when profile rules are fixed | Less directly inspectable by humans; tooling and debugging can be less familiar; a Tessera-specific profile and interoperability tests would still be required | Credible alternative if size, binary transport, or constrained environments justify it |
| Bespoke binary format | Can be optimized for a narrow workload | Creates specification, tooling, migration, and interoperability burden; difficult to justify before evidence of a standards gap | Do not pursue for the first release |
| Adopt an ecosystem-specific manifest unchanged | Can improve compatibility with a particular ecosystem | May encode assumptions about containers, model hosting, storage, or execution that do not cover Tessera's archive, evidence, rights, and historical registry semantics | Reuse proven patterns and adapters; do not outsource Tessera's canonical semantics to one ecosystem |

**Recommended direction for comparative testing:** start with JSON as the candidate exchange representation, a versioned JSON Schema for structural validation, and JCS as a candidate deterministic representation for cryptographic operations. Keep deterministic CBOR as the principal alternative to test, not as an automatic rejection.

This is not yet a final selection. Before adoption, test representative Tessera records, including multilingual metadata, large manifests, unknown/partial fields, exact number handling, schema evolution, canonicalization across independent implementations, and signature/hash reproducibility.

Important limitation: JCS provides deterministic representation under its defined JSON constraints; it does not establish that two semantically equivalent records are identical if they differ in application-level meaning, nor does it normalize Unicode strings. Tessera must define semantic normalization and validation rules separately, without silently changing source text.

### 15.7 Manifest structure: recommended semantic pattern

Tessera's manifest should remain a Tessera-owned semantic contract, even if it borrows proven descriptor patterns from OCI or content-addressed ecosystems.

At minimum, each immutable manifest revision should identify:
- manifest record ID and revision;
- exact model/version/release scope;
- author/source and whether the manifest is declared, captured, inspected, or assembled;
- component descriptors with role, requirement status, presence status, and source context;
- artifact record references where resolved;
- optional fingerprint assertions and retrieval/content-address references;
- explicit external dependencies, missing components, restricted components, and unknowns;
- parent/superseding manifest revision where applicable;
- schema/contract version and relevant processing/inspection context.

Each component descriptor should keep separate:
1. the logical Artifact Record reference;
2. one or more byte fingerprint assertions;
3. optional content-address and retrieval references;
4. the component's role and relationship to the release;
5. its declared/observed presence and verification state.

A manifest describes a package scope. A Completeness Assessment is a separate finding against a particular manifest revision, scope, and assessment method. Structural validity of a manifest does not prove completeness or usability.

### 15.8 Record immutability, revision, and signatures

Recommended baseline rules:

1. Logical record IDs remain stable for the lifetime of the record.
2. Material changes to a manifest, claim, or policy-bearing record create a new immutable revision or linked record; they do not silently alter previously published bytes.
3. A current view may point to the preferred revision, but historical revisions remain addressable and attributable.
4. Corrections and supersession are explicit relationships with source, reason, and time context.
5. Cryptographic signatures, where used, bind to a defined immutable representation and identify the exact schema/canonicalization/signature context.
6. A signature proves control of the relevant signing key over the signed representation within its cryptographic scope; it does not alone prove real-world identity, legal authority, truth, rights, or safety.
7. Key rotation, compromise, revocation, and algorithm migration add new evidence and findings; they do not rewrite the historical signature event.
8. Unknown fields and extension handling must be explicit. Implementations must not silently discard security-relevant fields and then report successful verification of the original record.

### 15.9 Candidate standards and patterns for evaluation

The following are candidates or reference patterns, not approved dependencies:

- **RFC 9562 UUIDs:** standardized opaque identifier family, including random and time-ordered variants.
- **RFC 8785 JCS:** deterministic JSON representation for cryptographic hashing/signing under its defined constraints.
- **RFC 8949 CBOR:** binary data representation with deterministic encoding rules.
- **JSON Schema 2020-12:** structural validation of JSON record shapes.
- **IPFS CIDv1 / Multiformats:** self-describing content-address references; optional interoperability target.
- **OCI content descriptors:** useful precedent for associating media type, digest, and byte size; not a complete Tessera model manifest.

These standards solve different problems. No one of them supplies the complete Tessera identity, provenance, rights, archive, or completeness model.

### 15.10 Recommended direction and remaining open choices

**Recommended architecture direction:**
- Opaque stable IDs for logical records.
- Separate, attributable fingerprint assertions for exact bytes.
- Separate content-address and provider retrieval references.
- Versioned, immutable manifest revisions with explicit component descriptors.
- Separate completeness assessments.
- A portable human-readable metadata representation as the first candidate, with deterministic canonicalization for cryptographic operations.
- Algorithm and format agility, with explicit schema/contract versions and migration lineage.

**Still open for evidence-backed selection:**
- UUIDv4-class versus UUIDv7-class or another interoperable opaque identifier.
- Whether artifact record IDs are generated by intake operators, registrars, or any conforming participant, and how duplicate/conflicting registration is reconciled.
- Initial digest algorithm(s), future migration policy, and exact byte-scope conventions.
- JSON/JCS profile versus deterministic CBOR profile, including cross-language conformance.
- Whether an OCI-inspired descriptor subset is sufficient or a dedicated Tessera descriptor schema is required.
- Exact manifest revision, extension, unknown-field, and compatibility rules.
- Signature envelope and key lifecycle choices, handled jointly with the Integrity & Trust Decision Pack.

### 15.11 Conformance cases required before adoption

Any selected approach must pass at least these cases:

1. Same model name from two unrelated publishers does not collapse model identities.
2. Same version label from different releases remains distinguishable.
3. Identical bytes acquired from two sources may share a verified fingerprint while preserving separate occurrence and provenance records.
4. A filename, URL, gateway, or provider change does not change the artifact record identity.
5. A byte change produces a different fingerprint result and cannot silently mutate the historical artifact subject.
6. A derivative receives its own artifact identity and explicit lineage.
7. Different manifest revisions remain independently addressable and verifiable.
8. Unknown or external components are not interpreted as absent or included.
9. Two independent implementations produce the same deterministic representation for the same conforming record.
10. Unsupported numeric values, duplicate keys, malformed encodings, and ambiguous canonicalization are rejected or handled by explicit rules.
11. Unicode strings are preserved and semantic normalization is not applied silently.
12. A schema-valid record with false or unsupported claims is not presented as fact merely because validation passed.
13. A signature over a prior manifest revision does not validate a materially changed revision.
14. A content address from one storage ecosystem can coexist with other retrieval references without changing canonical identity.
15. A record export can be imported by an independent implementation while preserving IDs, revisions, source attribution, and unknown states.

### 15.12 Sources and scope of external standards review

The comparative observations above use the following primary specifications and project documentation:
- RFC 9562 defines UUID formats, including UUIDv7 and UUIDv4.
- RFC 8785 defines JCS and its constraints for deterministic JSON representation.
- RFC 8949 defines CBOR and deterministic encoding requirements.
- JSON Schema's official specification site identifies 2020-12 as the current specification version.
- IPFS specifications define CIDv1 as a self-describing content address using multicodec and multihash; IPFS documentation distinguishes CIDs from raw file hashes and describes content-addressing behavior.
- OCI Image Specification describes content descriptors containing media type, digest, and byte size.

These sources establish what the standards describe, not that they are automatically the right choices for Tessera. No implementation, interoperability benchmark, security audit, or production-scale test has been performed as part of this assessment.


## 16. Integrity & Trust Decision Pack — Comparative Assessment

**Status:** Comparative architecture assessment and recommended direction. Recommendations are proposed design defaults, not final cryptographic selections or implementation approval. This pack refines OTD-005 and the relevant OTD-006 dependencies.

### 16.1 Decision boundary

Tessera must not compress distinct trust questions into one signature or one trusted/untrusted flag.

| Question | Evidence required | What it does not prove by itself |
|---|---|---|
| Are these bytes unchanged relative to a reference? | Recomputed digest over an explicitly defined byte scope, compared with an attributed reference | Who published them, whether they are safe, or whether they are authorized |
| Did a particular key sign this exact statement? | Valid signature over a precisely defined immutable representation | Real-world identity, authority, truth, rights, or safety |
| Is the signing key associated with an expected publisher identity? | An independently evaluated key-to-identity binding and its trust policy | That the publisher's claim is true or that the publisher was authorized for every action |
| Was the key valid and controlled at the relevant time? | Key lifecycle evidence, time context, compromise/revocation/transition history, and applicable policy | Perfect knowledge of when an undisclosed compromise began |
| Is there evidence that a statement existed by a certain time? | Trusted timestamp or independently verifiable transparency-log inclusion evidence | Truth of the statement or correctness of the log operator's clock without additional trust assumptions |
| Is the artifact's production history supported? | Provenance attestations, source evidence, and independent verification | That every claim in the attestation is true merely because it is signed |

The verifier must report these results separately. “Signature valid” must never be displayed as a general “model trusted” conclusion.

### 16.2 Integrity evidence: digest and scope

**Recommended direction:**
- Use cryptographic digests as byte-integrity evidence, not as publisher identity.
- Every digest assertion must name the algorithm, exact byte scope, value, producer/verifier, time context, and status.
- Independently recompute digests after acquisition, transfer, repair, migration, and relevant periodic checks.
- Preserve old digest assertions and record algorithm migration as a new linked verification event.
- Do not let a majority of copies redefine the expected digest. A mismatch is a finding requiring investigation, not an automatic reference update.

**Algorithm choice remains open.** The comparison should include widely supported standardized hash families with mature independent implementations and explicit long-term migration paths. SHA-2 (including SHA-256/SHA-512) and SHA-3 are candidates for evaluation. A newer or faster digest must not be selected solely on speed or popularity. The evaluation must consider interoperability, platform support, implementation maturity, collision/preimage security assumptions, performance on very large model files, streaming support, and future migration.

A manifest may contain multiple digest assertions for the same exact byte scope. The record must distinguish which algorithm/reference is currently required by policy and which are historical or supplementary. It must not imply that two different digest algorithms produce comparable digest strings.

### 16.3 Signature and attestation format options

| Option | Strengths | Limitations and risks | Assessment |
|---|---|---|---|
| Bespoke signature JSON | Can be tailored to a narrow record | Requires custom parsing, canonicalization, algorithm agility, multi-signature, and interoperability rules; easy to create ambiguous signing scope | Reject |
| JWS | Widely deployed JSON-oriented signature format; defined protected headers and signing input | Does not supply publisher identity policy, key lifecycle, transparency, or provenance semantics; exact payload and detached/unencoded payload profiles need care | Candidate where JSON/Web interoperability is a priority |
| COSE | Standardized CBOR-oriented signing structures; supports signed data and multiple-signature patterns | Binary-oriented and less human-readable; must choose correct structure/profile and define application semantics and key discovery | Strong candidate for compact/binary exchange |
| DSSE envelope | Separates payload type and payload from signature envelope; designed to avoid relying on payload canonicalization for the signature input; supports multiple signatures | Does not define a publisher trust root or lifecycle policy; payload semantics and signer identity policy remain external | Strong candidate for attestations and portable evidence |
| in-toto Statement + predicates | Separates subject, predicate type, and predicate-specific claims; useful for supply-chain/provenance evidence | Built around software supply-chain attestations; Tessera's archive, rights, historical, and preservation records require Tessera-specific predicates or separate contracts | Strong interoperability candidate for provenance evidence, not a replacement for all canonical records |
| Sigstore Bundle | Packages signature content and verification material, including certificates and transparency evidence | Its normal trust workflow depends on Sigstore's identity/certificate/log infrastructure; not a universal offline or network-neutral trust root | Optional evidence profile/integration, never a mandatory trust dependency |

**Recommended direction:** do not invent a Tessera signature envelope. Evaluate DSSE as the leading general-purpose attestation envelope, with in-toto Statement/predicate structures for claims about artifact production and supply-chain steps. Evaluate COSE as the principal compact/binary alternative and JWS where JSON/web interoperability gives a concrete benefit.

The final envelope decision must verify:
- exact signed payload and authenticated payload type;
- multiple signatures and independent signers;
- detached or embedded payload behavior;
- key identifiers as hints rather than trust assertions;
- algorithm identification and downgrade resistance;
- safe parsing before and after signature verification;
- extension and unknown-field rules;
- offline verification and portable evidence bundles;
- cross-language test vectors and independent implementation support.

A signature must bind to an immutable representation or exact payload bytes under a specified profile. If the payload is structured metadata, the profile must say whether the exact serialized bytes are signed or whether a canonical representation is used. It must not leave this implicit.

### 16.4 Publisher identity and key-to-identity binding

A publisher is not identical to a public key, account, email address, domain name, organization, or legal person. Tessera must model these as distinct entities and preserve the evidence connecting them.

Potential binding approaches:

| Approach | Strengths | Limitations | Tessera assessment |
|---|---|---|---|
| Self-asserted public key | Works offline; no central identity provider; simple to publish | Anyone can create a key and claim any publisher name; requires an independent trust-on-first-use or out-of-band verification policy | Accept as a claim, not as verified publisher identity |
| Domain-controlled proof | Can bind a key or publisher claim to control of a domain through a published challenge/statement | Domain control is not legal identity or necessarily control of a model project; domain can expire or be compromised | Useful one evidence source among several |
| Platform/account identity (e.g. source-hosting account) | Familiar and practical for users; may provide signed or authenticated release context | Platform-specific; account compromise, transfer, or policy changes; platform is not a universal identity authority | Optional attributable evidence, not sole canonical authority |
| Certificate-based PKI | Standardized chain validation and explicit certificate validity constraints; supports organization and service identities | Requires trust anchors, issuance policy, revocation/expiry handling, and certificate ecosystem dependencies | Candidate for certain institutional or service publishers |
| OIDC-backed short-lived identity via Sigstore | Reduces long-lived signing-key management; ties a signing event to an authenticated workload or user identity and certificate | Depends on identity provider, certificate authority, and transparency ecosystem; identity claim may represent a workflow/account rather than a durable publisher entity | Optional profile for CI/workflow and compatible publishers |
| Threshold/multi-party authorization | Can reduce dependence on one signing key or person; supports role separation | Operationally more complex; signer independence and threshold policy must be justified; does not automatically solve identity attribution | Important candidate for high-impact institutional/archive assertions, not a universal publisher requirement |

**Recommended direction:** use a plural-evidence identity model. A publisher record can be linked to multiple keys, accounts, domains, certificates, and organizational claims through time-bounded, attributable binding evidence. Each binding has a scope and verification status. No single external identity provider is mandatory for participation.

A publisher may be pseudonymous or use a project identity where appropriate. Tessera must not require a permanent real-world identity for every contributor. Stronger identity assurance may be required for particular privileged actions, but the policy and authority scope must be explicit.

### 16.5 Trust models: centralized, key-based, keyless, and threshold

**A. Long-lived key-based signing**
- Advantages: offline signing and verification; no mandatory identity provider or transparency service; durable publisher-controlled key.
- Risks: private-key custody and backup; loss and compromise; difficult recovery and public-key distribution.
- Suitable as a supported mode, provided key lifecycle and historical evidence are first-class.

**B. Keyless/short-lived certificate signing (Sigstore-style)**
- Advantages: avoids long-lived private-key custody for many workflows; identity-bound short-lived certificates; transparency evidence can help establish that signing occurred while the certificate was valid.
- Risks: online identity provider and certificate authority dependencies at signing time; trust-root and log-operator assumptions; workflow identity is not automatically a durable publisher identity; offline verification requires the relevant bundle and trust material.
- Suitable as an optional profile for CI and compatible publishers, not the sole network trust model.

**C. Threshold/multi-signature signing**
- Advantages: reduces single-key failure and supports organizational separation of duties.
- Risks: key coordination and recovery complexity; thresholds can fail operationally; several keys may still share one controller or infrastructure.
- Suitable for narrowly scoped high-impact authority, such as archive policy/root metadata, where independence can be demonstrated. Do not impose it on every publisher.

**D. Trust-on-first-use / local trust decisions**
- Advantages: decentralized and usable where no external identity service exists.
- Risks: first contact can be intercepted; users need clear change warnings and independent corroboration.
- Suitable as an explicit low-assurance option, never silently upgraded to verified identity.

**Recommended direction:** support more than one trust path, expose the assurance basis and unresolved risks, and ensure that no optional trust service becomes a protocol requirement. A verification result must identify the trust policy/root set used and its version.

### 16.6 Transparency logs and timestamp evidence

Transparency logs can make signing and key-transition events independently auditable, but they are not truth oracles.

Sigstore's Rekor model provides an append-only log with verifiable inclusion and signed tree-head evidence. Its own security documentation notes that long-term trust requires log monitoring and that short time windows have additional timestamp trust considerations.

**Recommended direction:**
- Preserve transparency proofs and signed checkpoints as optional evidence attached to the relevant signing or transition event.
- Allow more than one independent log or witness ecosystem over time.
- Define how clients verify inclusion, consistency, checkpoint signatures, and stale log views.
- Preserve locally held evidence bundles so verification does not require the original online service to remain available.
- Do not make one Tessera-operated or third-party transparency log the exclusive authority for publisher identity or artifact authenticity.
- Treat a log entry as evidence that a statement was logged by a system under stated assumptions, not proof that the statement is true.

A transparency log can support historical interpretation and make equivocation or backdated claims harder, but cannot guarantee that every event was submitted, that all clients see the same view, or that the log operator is honest without monitoring and independent witnesses.

### 16.7 Key lifecycle and historical verification

Key lifecycle must be an append-preserving evidence process, not a mutable “current public key” field.

Each key record and event should support:
- key identity and public material reference;
- key purpose, permitted scope, and associated publisher/role;
- creation/activation evidence and time context;
- binding evidence and policy under which the key was trusted;
- rotation, replacement, expiry, suspension, revocation, loss, and compromise claims;
- source and authority of each lifecycle event;
- effective-time assertion versus time the event became known;
- transition signatures or other continuity evidence where available;
- dispute status and conflicting claims;
- affected signatures, releases, or records, where known.

**Critical distinction:** the time a key was revoked or declared compromised is not necessarily the time compromise began. Tessera must retain both the asserted effective time and the observed/recorded time, with uncertainty. It must not automatically invalidate every historical signature, nor automatically trust every signature timestamped before a later compromise report.

Verification should be able to return scoped outcomes such as:
- cryptographically valid, identity binding verified under policy X;
- cryptographically valid, signer identity unknown;
- valid signature, key later reported compromised, compromise start uncertain;
- signature predates a documented key transition and has supporting timestamp evidence;
- invalid signature;
- unverifiable due to missing key, evidence, algorithm support, or trust root;
- conflicting lifecycle evidence.

A key rotation is a new linked event, not a replacement that erases the old key. Recovery after loss or compromise requires an explicit recovery authority or independent evidence path; it must not rely solely on the compromised key to authorize its own replacement.

### 16.8 Lessons from TUF and role separation

The Update Framework (TUF) is a useful reference for repository/update metadata trust, even though Tessera is not simply a software updater.

Relevant patterns include:
- separate roles for root, targets, snapshot, and timestamp metadata;
- distinct keys and thresholds for roles;
- metadata expiry and version checks to detect stale/rollback metadata;
- delegated authority scoped to defined targets;
- root rotation with continuity through signatures from old and new root thresholds;
- clients retaining trusted version state to detect rollback.

**Recommended direction:** borrow the concepts of role-scoped keys, threshold policy for high-impact roots, version/expiry/rollback protections, and explicit delegation. Do not copy TUF wholesale as the Tessera publisher identity or archive protocol. Tessera's long-lived historical records and preservation evidence need different semantics from an update client's current repository view.

### 16.9 Authority separation and key purpose

Keys must not acquire broad authority merely because they are associated with a publisher or organization.

At minimum, distinguish:
- publisher release-signing keys;
- CI/build/workflow identity credentials;
- archive admission and institutional decision keys;
- protocol/root metadata keys, if such a trust role is eventually adopted;
- node/operator authentication credentials;
- user authentication and authorization credentials.

A key authorized to sign a model release must not automatically be able to admit it to the Core Model Collection, change protocol trust roots, assert legal rights, or delete historical evidence.

Delegation must be explicit, scoped, time-bounded where applicable, and revocable through a separately governed lifecycle. Authentication proves control of a credential in a context; authorization determines what action is permitted.

### 16.10 Relevance of existing Sepolia contracts

The project has stated that Tessera contracts are deployed and working on Sepolia. This assessment does not inspect or verify those contracts and makes no assumption about their current schema, signature verification, key custody, upgradeability, event semantics, or authority model.

Before deciding any on-chain/off-chain trust boundary, the required evidence is:
- exact deployed contract addresses and chain/network identifiers;
- verified source and compiler/build metadata for the deployed bytecode;
- current ABI and relevant event definitions;
- which identity, digest, release, admission, or governance claims the contracts actually store or verify;
- who can call each state-changing function and under what authorization;
- upgrade/admin roles and their constraints;
- whether signatures are verified on-chain or merely referenced;
- how contract events are indexed, exported, and independently checked;
- what happens if the chain, RPC providers, indexers, or contract interfaces become unavailable.

Until that review, treat blockchain records as a possible evidence/coordination source, not the assumed canonical identity or trust root. On-chain inclusion can prove that a transaction/event was recorded under the chain's consensus assumptions; it does not by itself prove the truth or legality of the submitted claim.

### 16.11 Recommended direction and unresolved choices

**Recommended architecture direction:**
1. Separate byte integrity, signature validity, publisher identity, authorization, provenance, timestamp evidence, and trust policy outcomes.
2. Use standard signature/attestation envelopes rather than a bespoke format; evaluate DSSE/in-toto and COSE first, with JWS where its deployment context is useful.
3. Support long-lived publisher keys and optional keyless/workload identity profiles; do not require a single identity provider.
4. Model publisher-to-key bindings as scoped, time-aware evidence, not immutable facts.
5. Make key lifecycle append-preserving and retain both effective-time and observed-time claims.
6. Use role separation and threshold policies only for clearly justified high-impact authority.
7. Treat transparency logs as optional, independently verifiable evidence with explicit operator and monitoring assumptions.
8. Preserve offline verification bundles and independent verification capability.
9. Keep all trust results scoped and explainable; no universal “trusted model” flag.
10. Keep chain-specific anchoring optional until the deployed Sepolia contracts and their authority boundaries are inspected.

**Still open for evidence-backed selection:**
- Initial digest algorithm set and migration thresholds.
- Signature envelope/profile: DSSE/in-toto, COSE, or a justified combination.
- Signature algorithm(s), key formats, and cryptographic agility policy.
- Publisher identity assurance profiles and trust-root distribution.
- Key generation, storage, backup, hardware protection, rotation, compromise response, and recovery policy.
- Threshold values and independence criteria for institutional/root roles.
- Timestamp and transparency-log profile, witnesses, and offline evidence format.
- Exact on-chain/off-chain responsibility of existing Sepolia contracts.
- Long-term and post-quantum migration strategy, including how historical evidence will remain interpretable.

### 16.12 Required conformance and adversarial cases

Before adopting any profile, require tests for at least:

1. Correct digest of exact bytes succeeds; a one-byte modification fails.
2. Digest of a package is not confused with digest of a component or a CID/DAG representation.
3. A valid signature over one manifest revision does not validate a modified revision.
4. A valid signature from an unknown key is reported as cryptographically valid but identity-unverified.
5. A key bound to Publisher A cannot silently be presented as Publisher B's key.
6. A key authorized for release signing cannot perform archive admission or root-policy changes.
7. Multiple independent signers can be represented and verified where the selected envelope supports them.
8. Malformed, ambiguous, duplicate, oversized, or unsupported signature structures fail safely under resource limits.
9. Key rotation preserves historical keys and signature records.
10. A later compromise report does not erase historical evidence or cause unsupported claims about the exact compromise start time.
11. A compromised key cannot authorize its own recovery or replacement without the separately defined recovery path.
12. Expired, revoked, suspended, and unknown key states remain distinguishable.
13. Stale or rolled-back trust metadata is detected where the chosen profile claims to protect against it.
14. Transparency inclusion and consistency proofs are checked; a log entry alone is not interpreted as proof of claim truth.
15. Verification works offline from a complete evidence bundle and explicitly reports missing trust material.
16. Independent implementations agree on signature input, payload type, key identification, and verification results.
17. A publisher identity provider outage does not invalidate previously preserved, independently verifiable evidence without a stated reason.
18. A chain/RPC/indexer outage does not make local verification of the artifact's bytes impossible.
19. Conflicting identity-binding and key-lifecycle evidence is preserved and surfaced rather than silently resolved.
20. Algorithm migration adds new evidence without rewriting or falsely upgrading old verification results.

### 16.13 Primary standards and project references

The comparative assessment draws on:
- RFC 8032, EdDSA (Ed25519 and Ed448), as a signature-algorithm specification and test-vector source.
- RFC 9421, HTTP Message Signatures, as a standardized profile for signing selected HTTP message components, not as a general artifact-signing trust model.
- in-toto Attestation Framework v1.2 and its envelope specification, including the DSSE recommendation and multi-signature requirements.
- Sigstore documentation for keyless signing, Fulcio identity certificates, Rekor transparency evidence, bundles, and security assumptions.
- The Update Framework specification for role-scoped trust, threshold signatures, metadata expiry, rollback protection, and root-key rotation.

These references establish available mechanisms and their documented assumptions. They do not establish that Tessera has implemented them, that any single profile is suitable without testing, or that the existing Sepolia contracts implement these semantics. No cryptographic implementation, contract audit, deployment verification, or security test was performed as part of this assessment.


## 17. Domain API & Client Interaction Decision Pack — Comparative Assessment

**Status:** Comparative architecture assessment and recommended direction. The recommendations are proposed design defaults, not final API schemas, transport selections, or implementation approval. This pack refines the API/interaction work implied by OTD-004, OTD-006, OTD-007, and OTD-008, and the existing domain/interface contracts.

### 17.1 First distinction: domain contracts are not network APIs

Tessera must keep two layers conceptually separate:

1. **Domain/application interfaces:** define operations, inputs, outputs, ownership, authorization, invariants, state transitions, and failure semantics between logical domains.
2. **External/client interfaces:** expose selected capabilities to Hub, CLI, independent clients, operators, and compatible implementations over a transport.

A domain interface may initially be an in-process interface in one deployable application. Exposing it over a network does not change the domain's ownership or authority. Conversely, a network endpoint does not become authoritative merely because it hosts or proxies a domain operation.

**Recommended direction:** define technology-neutral domain operation contracts first. Implement them initially within a small number of deployment units. Add network adapters at explicit trust boundaries. Do not define domain ownership in terms of REST endpoints, gRPC services, queues, repositories, or microservices.

### 17.2 Interaction styles within and between domains

| Interaction style | Strengths | Limitations | Assessment |
|---|---|---|---|
| Direct synchronous command/query interface | Simple control flow; easy to reason about in a small deployment; straightforward local testing | Tight runtime coupling; long-running operations can exceed request lifetimes; careless cross-domain calls can blur ownership | Recommended default for local application/domain calls, with strict contracts and bounded work |
| Asynchronous operation with status/result resource | Handles long-running intake, inspection, replication, and recovery; client can disconnect and resume; makes pending/partial states explicit | Requires durable operation tracking, status retention, and retry/reconciliation rules | Recommended for long-running or externally dependent workflows |
| Domain events / notifications | Decouples observers; supports indexing, monitoring, audit projections, and delayed consumers | Delivery may be duplicated, delayed, reordered, or missed; consumers can become stale; events must not become competing canonical authority | Use selectively as notifications/evidence of state changes, with source references and reconciliation |
| Shared database access across domains | Initially convenient | Bypasses ownership and authorization boundaries; couples schema and migration; allows silent mutation | Reject as a cross-domain integration contract |
| Synchronous distributed calls between many small services | Independent deployment and scaling when justified | Adds network failure, timeouts, distributed tracing, versioning, and operational burden to ordinary domain interactions | Do not adopt for the first release absent measured deployment or isolation requirements |

### 17.3 Network API style options

| Option | Strengths | Limitations for Tessera | Assessment |
|---|---|---|---|
| HTTP resource-oriented API (REST-style) with JSON | Broad client support; easy use from browsers, CLI, scripts, and independent implementations; works with standard HTTP semantics, caching, conditional requests, and streaming | Requires discipline in resource/action modeling; large or complex workflows may need explicit operation resources; JSON schemas alone do not define domain truth | Strong first-release default |
| gRPC / Protocol Buffers | Strong typed service contracts and generated clients; efficient binary messages; unary and streaming RPCs; deadlines and cancellation support | Browser interoperability generally requires additional infrastructure or gRPC-Web; generated-code/toolchain burden; binary payloads less inspectable; HTTP/2 and streaming operational considerations | Keep as a possible specialized/internal or future high-throughput interface, not the default public API |
| GraphQL | Flexible client-selected read projections; useful for aggregating related data into tailored views | Adds schema/resolver complexity; authorization and cost controls must apply per field/path; partial-data errors can complicate domain outcome semantics; mutations do not remove the need for explicit operation contracts | Not recommended as the canonical write interface or first-release API |
| JSON-RPC | Simple request/response method model; usable over several transports; can suit local tools | Less aligned with standard HTTP resource semantics and conditional requests; method catalogs can become a bespoke RPC surface; tooling and caching semantics need additional design | Viable alternative, but no demonstrated advantage over HTTP resource/action patterns |
| Message broker / event-stream API | Useful for high-volume asynchronous integrations and independent consumers | Introduces broker operations, delivery semantics, retention, replay, access control, and eventual consistency concerns; can become an accidental central dependency | Defer broker dependency; keep event contracts transport-neutral and add broker adapters only when needed |

**Recommended direction:** use HTTP semantics with a resource-oriented API and JSON representations as the first external API candidate. Describe it with OpenAPI. This is a candidate architecture, not a final route or schema design.

Use explicit operation resources for work that is accepted but not complete. Use direct streaming or resumable transfer mechanisms for large artifacts rather than encoding model binaries inside ordinary JSON API responses.

### 17.4 API description and contract documentation options

- **OpenAPI:** strong candidate for describing HTTP endpoints, request/response schemas, authentication mechanisms, and machine-readable API capabilities. Current official specification versions include the 3.1 and 3.2 lines. Select a supported version only after confirming toolchain compatibility.
- **Protocol Buffers service definitions:** appropriate if gRPC is selected for a specific interface; do not make Protobuf the canonical model-record format merely because it describes RPC messages.
- **AsyncAPI:** candidate for documenting event-driven interfaces independently of a specific broker or transport. It does not require adopting Kafka, RabbitMQ, or any broker.
- **Handwritten prose alone:** necessary for explaining authority, invariants, and failure semantics, but insufficient as the only machine-readable contract for independent clients.

**Recommended direction:** keep normative domain semantics in technology-neutral contract documentation and schemas; use OpenAPI for the first HTTP surface. Add AsyncAPI only when a real event interface is defined. Avoid generating canonical domain semantics solely from framework annotations or code.

### 17.5 Hub, CLI, and independent client interaction model

The Hub and CLI must be different user experiences over equivalent domain capabilities, not separate implementations of business rules.

**Recommended logical model:**

1. **Domain/application capability layer:** owns workflow orchestration and invokes the authoritative domain interfaces.
2. **Client-facing adapters:** Hub adapter, CLI adapter, and any future independent client adapter.
3. **Remote API adapter:** exposes authorized capabilities over a documented network boundary.
4. **Local capability path:** supports local artifact inspection, byte-integrity verification, manifest validation, and evidence-bundle verification without requiring the official Hub.
5. **Provider adapters:** isolate storage, identity, index, and external-service specifics behind replaceable interfaces.

The same command or workflow semantics should be reused by Hub and CLI wherever the capability is available. Client presentation, authentication UX, and local preferences may differ; canonical validation, authorization, integrity, and provenance rules must not.

The CLI must not be merely a thin wrapper that requires the official Hub for all meaningful operations. It should support:
- remote operations against a compatible API endpoint;
- local verification and inspection without that endpoint;
- explicit selection of compatible index or retrieval sources where supported;
- stable machine-readable output for scripts and agents;
- clear distinction between local-only results and remote authoritative outcomes.

### 17.6 Request context and operation envelope

A state-changing request should carry the applicable subset of:

- operation reference / idempotency key;
- operation type and target canonical record references;
- actor and client identity context;
- authentication evidence reference and authorization scope;
- expected record revision or preconditions;
- request purpose and policy/contract version where relevant;
- correlation/trace reference;
- client deadline or bounded wait preference;
- explicit requested side-effect scope.

The operation reference identifies the attempted operation, not the target record. Reusing the same operation reference with materially different request content must be rejected or handled by an explicit conflict rule.

**Recommended direction:** define a common technology-neutral operation context. Map it to HTTP headers and body fields in the HTTP adapter, rather than allowing each endpoint to invent different retry, actor, or precondition semantics.

### 17.7 Outcomes, errors, and partial success

All interfaces must preserve the existing domain outcome distinctions. At minimum:

- completed successfully;
- accepted/pending;
- partially completed, with completed and incomplete sub-operations identified;
- conflict with current canonical state or preconditions;
- denied by authorization or policy;
- invalid input or failed validation;
- unavailable dependency;
- timeout/unknown completion status;
- failed with a known failure boundary;
- unverifiable or incomplete evidence where verification is the operation.

An HTTP status code or gRPC status is only the transport-level summary. The response must carry domain-level outcome details and relevant operation/record references. Clients must not infer that a timeout means the operation did not execute.

For HTTP APIs, RFC 9457 Problem Details is a strong candidate for a consistent machine-readable error envelope. Domain-specific problem types can extend it without replacing the common structure. Partial success and accepted asynchronous work should not be misrepresented as generic errors or generic success.

### 17.8 Retry, idempotency, concurrency, and ambiguous outcomes

**Recommended baseline:**
- Queries are repeatable and do not mutate canonical state.
- State-changing operations use explicit operation references where duplicate execution would matter.
- The owning domain defines the idempotency scope, retention, and replay behavior.
- A repeated operation reference with the same request returns the known operation/result; a different request under the same reference is a conflict.
- Clients query operation status or the authoritative owner after an ambiguous timeout before retrying.
- Preconditions include an expected record revision/version where concurrent updates could overwrite one another.
- Conditional HTTP requests such as ETag/If-Match are candidates for mapping those preconditions at the network boundary.
- Retries use bounded backoff and respect deadlines, rate limits, and retryability classifications.
- A retry must not create a second admission, duplicate preservation obligation, or duplicate external charge merely because the first response was lost.

HTTP's method idempotency semantics are useful but do not replace application-level operation references for complex workflows. A nominally idempotent transport method can still trigger separately recorded events or external side effects.

### 17.9 Long-running operations and artifact transfer

Separate control-plane workflow from artifact data transfer.

**Control plane** handles:
- submission and validation requests;
- operation acceptance and status;
- authorization and policy checks;
- manifest/evidence references;
- retrieval planning and provider selection;
- completion findings and durable history.

**Data plane** handles:
- large artifact upload/download;
- streaming and resumable transfer;
- chunk/range transfer where supported;
- provider-specific transfer authorization and expiry;
- local digest computation and post-transfer verification.

A successful upload transport is not a successful release submission. A successful download transport is not a successful integrity verification.

For long-running operations, the first response should distinguish accepted from completed and return a stable operation reference. The client can poll or resume later. Notifications or callbacks may be added, but polling/status retrieval must remain available so clients are not forced to maintain a persistent connection.

### 17.10 Events, webhooks, and subscriptions

Events are useful for informing indexes, monitoring tools, and independent operators that something changed. They are not a replacement for canonical reads from the owning domain.

**Recommended event envelope fields:**
- event ID and event type;
- source domain and source canonical record reference;
- source record revision or operation reference;
- event schema/version;
- event time assertion and observed/publication time where distinct;
- correlation/causation references;
- minimal disclosure-safe payload or a reference to the authoritative record;
- integrity/authenticity evidence where required by the trust profile.

Consumers must tolerate duplicates, delay, reordering, and gaps. They should be able to reconcile from authoritative records or exported snapshots. Events should not be treated as globally ordered or exactly-once delivery unless a specific transport and scope can prove the relevant guarantee.

For the first release:
- no mandatory message broker;
- no requirement for permanent client subscriptions;
- use status polling and limited webhooks/notifications only where a concrete workflow benefits;
- preserve exportable event/history records and reconciliation paths.

### 17.11 Authentication, authorization, and trust boundaries

- Authentication establishes a credential or actor context; authorization is evaluated by the domain that owns the requested action.
- A client gateway may perform preliminary checks, but it must not bypass or replace the owning domain's authorization decision.
- Authorization must be scoped to operation, subject, role/capability, and relevant context.
- Delegated credentials and service-to-service calls must preserve the initiating actor and delegation chain where applicable.
- A client must not gain authority merely because it can call an internal interface or reach a network endpoint.
- External API errors and logs must avoid disclosing secrets, private metadata, or existence of restricted records beyond the caller's permission.
- Local verification operations should clearly state which checks need no network and which require external trust material or fresh evidence.

No identity provider, authorization framework, API gateway, or token format is selected here.

### 17.12 API and contract versioning

Tessera must version distinct things separately:
- canonical record schema;
- domain operation contract;
- external API surface;
- event schema;
- protocol specification;
- client implementation.

A change to an HTTP route does not necessarily change the canonical record schema; a new record field does not necessarily require a new protocol major version.

**Recommended compatibility policy:**
- additive, backward-compatible changes are preferred;
- unknown optional fields are preserved where the data model permits and are not silently interpreted as known semantics;
- removal or reinterpretation of fields is breaking and requires a documented migration path;
- clients negotiate or declare supported contract/API versions where needed;
- deprecated versions have an explicit support window and migration guidance;
- independent conformance fixtures test old/new client and server combinations;
- protocol compatibility must not depend on the official Hub's release cadence.

### 17.13 Pagination, filtering, and query semantics

Discovery and evidence APIs should define:
- stable pagination behavior and continuation references;
- explicit sort order and tie-breaking;
- filter semantics and allowed query complexity;
- freshness and source attribution for index-derived results;
- distinction between no result, unavailable source, restricted result, and incomplete query;
- bounded response size and resource limits;
- snapshot/consistency context where pagination spans changing data.

A cursor must not imply a global immutable snapshot unless the index explicitly provides one. Index query results remain derived views and must expose source/freshness limitations.

### 17.14 First-release recommendation

**Recommended first-release interaction architecture:**

1. Technology-neutral domain contracts with explicit command/query boundaries and record ownership.
2. A small deployment topology; logical domains may be modules in one application.
3. HTTP resource-oriented API with JSON as the first external API candidate.
4. OpenAPI description for the public/compatible HTTP surface.
5. RFC 9457 Problem Details-compatible machine-readable error structure, extended with Tessera domain outcome details.
6. Explicit operation resources for long-running workflows.
7. HTTP conditional requests and application-level operation references for concurrency and safe retries.
8. Direct/resumable artifact transfer paths separated from metadata/control APIs.
9. Shared Hub/CLI application semantics, with local verification paths independent of the Hub.
10. Event contracts documented independently; no broker dependency until justified by measured needs.

**Explicitly deferred:** gRPC as the default public API, GraphQL as the canonical interface, mandatory event broker, microservice decomposition, global event ordering, exactly-once delivery claims, permanent streaming connections, and Hub-only CLI operation.

### 17.15 Open decisions requiring later evidence

- Exact HTTP resource/action model and route conventions.
- Whether the HTTP API is hosted by one first-party service initially or exposed through multiple compatible operators.
- Exact OpenAPI version based on tooling support and schema dialect compatibility.
- Request/response schema composition and generated-client policy.
- Operation resource lifecycle, status retention, and cancellation semantics.
- Idempotency-key format, scope, retention, and replay response rules.
- ETag/version precondition mapping and conflict response conventions.
- Artifact transfer protocol and resumability profile.
- Authentication, authorization, delegated capability, and token choices.
- Webhook/event delivery, signing, replay protection, and reconciliation format.
- API discovery, endpoint selection, and independent operator trust.
- Rate limits, quotas, abuse controls, and public service-level commitments.
- Whether any specific high-throughput or streaming boundary justifies gRPC or another transport.

### 17.16 Conformance and failure cases

Any selected interface model must demonstrate:

1. Hub and CLI produce equivalent canonical outcomes for equivalent authorized requests.
2. Local artifact verification succeeds without contacting the official Hub when all required local inputs are available.
3. A domain cannot mutate another domain's canonical record by writing its local copy or projection.
4. An unauthorized request is rejected by the owning domain even when it reaches the application through an internal caller.
5. A timeout after a state-changing request can be reconciled without duplicate admission or duplicate external side effects.
6. Reusing an operation reference with different request content is detected.
7. A stale expected revision produces a conflict rather than silently overwriting newer state.
8. A long-running operation remains discoverable after client disconnection or process restart.
9. Partial completion identifies successful and unsuccessful sub-operations and their current states.
10. An unavailable provider is distinguishable from invalid content or failed verification.
11. A successful upload does not imply release acceptance; a successful download does not imply integrity success.
12. Event consumers tolerate duplicate, delayed, reordered, and missing notifications and can reconcile from authoritative state.
13. API/schema evolution preserves old-client behavior or returns explicit compatibility errors.
14. Pagination under concurrent index updates does not silently claim snapshot consistency.
15. Large artifacts are transferred without requiring JSON/base64 embedding in ordinary metadata responses.
16. Error responses are machine-readable, disclosure-safe, and do not leak sensitive internal details.
17. Independent clients can discover and use the documented API without proprietary SDKs.
18. A compatible independent implementation can operate without depending on the official Hub or its deployment topology.
19. Rate limits, request-size limits, parsing limits, and cancellation do not permit trivial resource exhaustion.
20. Transport-level success/failure is not confused with domain-level completion, authorization, or verification.

### 17.17 Primary standards and references

- OpenAPI Specification 3.1.2 and 3.2.x: language-agnostic descriptions for HTTP APIs and machine-readable tooling.
- RFC 9110: HTTP semantics, including method semantics, conditional requests, and idempotent methods.
- RFC 9457: Problem Details for HTTP APIs.
- gRPC official guides: RPC, deadlines, streaming, and performance trade-offs.
- GraphQL Specification: schema/query execution and partial-data error behavior.
- AsyncAPI Specification 3.0: protocol-agnostic descriptions for message-driven APIs.

These references describe available standards and their intended scope. They do not establish a final Tessera API design or justify adopting their associated runtime infrastructure. No API implementation, load test, interoperability test, or deployment assessment was performed in this decision pack.


## 18. Canonical Persistence & Index Architecture Decision Pack

**Status:** Comparative architecture assessment and recommended direction. This pack defines persistence and indexing requirements and recommends implementation patterns. It does not select a database product, search engine, cloud provider, storage network, or final physical schema.

### 18.1 Scope and governing separation

Tessera must distinguish three separate data responsibilities:

1. **Canonical record persistence:** durable, attributable, versioned records and decisions owned by their respective logical domains.
2. **Discovery/index persistence:** replaceable derived projections, query structures, ranking data, and snapshots.
3. **Artifact storage:** model files and other large binary artifacts, addressed by artifact identity and integrity references, not by database row identity.

These responsibilities may share infrastructure initially, but MUST remain separate in authority, interfaces, lifecycle, export, and recovery. A shared database deployment does not create shared domain authority. A search index does not become canonical because it is faster or more complete. A blob/object store does not establish artifact identity or preservation status merely because it contains bytes.

### 18.2 Canonical record persistence patterns

| Pattern | Strengths | Limitations | Assessment |
|---|---|---|---|
| Relational transactional database | Transactions, constraints, explicit relationships, mature query and migration practices, concurrency control, and clear ownership boundaries | Schema migrations require discipline; append-preserving history needs explicit modeling; horizontal distribution and independent replication require additional design | Strong first-release operational persistence candidate |
| Document database | Flexible nested records; natural fit for JSON-shaped objects and evolving metadata | Cross-record invariants and relationships can be harder to enforce; transaction and query behavior vary; schema flexibility can conceal inconsistent records | Possible for selected bounded document workloads, not the default canonical system |
| Append-only event/record log | Preserves history and attribution; supports replay and derived projections; useful for evidence and decision lineage | Replay and projection versioning add complexity; current-state queries need materialization; event sourcing everywhere is operationally expensive | Adopt append-preserving record semantics; do not require a universal event-sourced architecture |
| Git-like versioned storage | Human-readable diffs and history; useful for public specifications, reviewable policy, and some static record collections | Poor default for high-volume concurrent operational writes, access control, and large structured query workloads; repository history is not automatically domain authorization | Useful for selected public artifacts and governance/specification workflows, not the universal operational store |
| Content-addressed record/blob storage | Integrity-addressed retrieval and deduplication potential; portable immutable objects | Content address proves byte identity only; mutable references, authorization, discovery, and retention still need explicit mechanisms | Use as a complementary immutable-object/reference pattern where justified, not as the entire persistence model |
| Blockchain / replicated consensus state | Shared ordering and independently verifiable inclusion under specific consensus assumptions | Cost, throughput, privacy, upgrade, governance, and data-size constraints; inclusion does not prove truth, rights, or preservation of external bytes | Not the default canonical record database; use only for narrowly justified protocol functions after separate assessment |

**Recommended direction:** a transactional persistence layer for operational canonical records, combined with append-preserving immutable assertions/decisions and explicit revision/history links. This is a logical pattern, not a commitment to PostgreSQL or another product.

Do not apply full event sourcing to every domain by default. Preserve historical facts and decisions where they matter; use current-state projections/materialized views for efficient operations, with traceable links to their source records.

### 18.3 Canonical record storage model

The persistence design should distinguish:

- stable logical record identity;
- record type and owning domain;
- immutable revision or assertion identity where applicable;
- current preferred/current operational view;
- source, actor, and authority evidence;
- asserted time, observed time, and recorded time where materially distinct;
- references to related canonical records;
- disclosure classification and access constraints;
- schema/contract version;
- correction, dispute, supersession, and predecessor relationships;
- integrity metadata for the stored record representation where required.

**Recommended rules:**

1. A domain writes only record families it owns, under its authorization and validation rules.
2. Cross-domain references use stable canonical identifiers, not database-local primary keys exposed as global identities.
3. Material historical assertions and decisions are append-preserving. A correction creates a linked correction/supersession record rather than silently rewriting history.
4. Operational indexes such as current status, latest revision, or preferred record may be updated transactionally, but must remain reconstructable from retained canonical history or explicitly documented source records.
5. A database transaction boundary must not be presented as a global transaction across independent domains or operators.
6. External provider IDs, URLs, object keys, and index document IDs remain references/locations, not canonical identity.
7. Unknown, incomplete, disputed, restricted, stale, and unavailable values remain explicit states; they must not be converted into empty defaults or positive assertions.
8. Canonical record export must preserve identity, relationships, revision history, provenance, and disclosure restrictions.

### 18.4 Authority and deployment topology

The logical authority model must survive changes in deployment:

- Each canonical record family has one logical owning domain.
- The first release may operate a limited first-party persistence deployment for the domains it operates.
- This first-party deployment is an initial operator of those capabilities, not a permanent global authority over all independent participants.
- Independent compatible operators must be able to maintain records within their own authority and publish/replicate portable references or evidence according to protocol rules.
- Replication of a record does not transfer its authorship or authority.
- A mirror, cache, backup, or index must disclose whether it is the source, an authorized replica, or a derived projection.
- A disagreement between independent records must remain attributable and representable; the system must not silently pick a winner because one copy is hosted by Tessera.
- Protocol-level rules for shared ordering, conflict handling, or cross-operator acceptance remain separate decisions under D-05/OTD-004 and OTD-008.

Do not design one universal database whose availability or administrative control is required for the whole network to operate.

### 18.5 Persistence transaction and consistency requirements

**Recommended first-release behavior:**

- Enforce atomicity for a single domain's local state transition where the underlying persistence mechanism supports it.
- Validate preconditions and expected record revisions before material updates.
- Keep the canonical write and its required history/operation record in the same local transaction where feasible.
- Treat cross-domain workflows as coordinated operations with explicit pending, completed, partial, conflict, and failed states—not as one assumed distributed ACID transaction.
- Use durable operation records or an equivalent recovery mechanism for workflows that cross external providers or long-running processes.
- Use idempotency references to reconcile retries and ambiguous outcomes.
- Use an outbox or equivalent reliable handoff pattern when a committed canonical change must trigger asynchronous indexing/notification; consumers must still tolerate duplicate delivery.
- Make eventual consistency explicit for projections and independent replicas.
- Do not promise global instantaneous consistency or a universal total order across domains/operators.

A successful database commit proves only the local persistence operation under that store's assumptions. It does not prove that an index was updated, a remote replica exists, a file is retrievable, or another operator accepted the record.

### 18.6 Index architecture patterns

| Pattern | Strengths | Limitations | Assessment |
|---|---|---|---|
| Query canonical transactional store directly | Fewer moving parts; avoids projection lag for simple bounded queries | Search and ranking workloads can interfere with writes; complex multilingual/full-text discovery may be limited; remote federation is difficult | Suitable for basic administrative and exact-reference queries, not the sole discovery architecture |
| Separate derived search index | Search-specific indexing, ranking, filtering, multilingual analysis, and independent scaling; rebuildable from source records | Eventual consistency; projection lag and poisoning risks; requires source/freshness attribution and rebuild tooling | Recommended first-release discovery pattern |
| Materialized relational read models | Good for structured browse/filter views and predictable queries; relatively simple operations | Less capable for advanced full-text/relevance search; schema and refresh management remain necessary | Useful complementary read model |
| Federated independent indexes | Supports operator diversity, alternate ranking policies, independent coverage, and discovery without one official index | Results differ in freshness, coverage, identity matching, and trust; cross-index deduplication and pagination are difficult | Long-term target; start with exportable and replaceable indexes |
| Peer-to-peer distributed search | Potentially reduces dependence on central discovery operators | Harder abuse resistance, privacy, consistency, quality control, and operational reliability; requires protocol coordination | Defer broad P2P search until network participation justifies it |

**Recommended direction:** separate discovery index from canonical persistence. Use the canonical store for authoritative record reads and writes; use one or more derived indexes for search and browse. Keep simple exact-ID and administrative queries available through the owning domain where useful.

The first release can operate a default first-party index, but clients and independent operators must not be forced to treat it as the only valid discovery source.

### 18.7 Index projection contract

Every index projection should retain, as applicable:

- source canonical record ID and record type;
- source owner/domain and source revision;
- source observation or ingestion context;
- index identity and operator;
- projection schema/version;
- indexed fields and transformation/ranking profile;
- indexing time and source freshness information;
- known omissions, unavailable sources, and restricted fields;
- links or resolvable references to inspect the authoritative source where permitted.

An index MUST NOT silently invent canonical facts or promote a derived classification into a source-domain assertion. Transformations and ranking may be index-specific, but their provenance and material limitations must be inspectable.

Search results must distinguish at least:
- no match in this index;
- source not indexed or coverage unknown;
- source unavailable during indexing;
- result stale relative to known source state;
- record restricted or partially disclosed;
- conflicting source assertions;
- canonical record exists but artifact availability is unknown;
- index entry exists but archive admission is absent or unknown.

An index result is a query result relative to that index's coverage, freshness, and ranking context—not a complete statement about Tessera or the wider ecosystem.

### 18.8 Index updates, snapshots, and recovery

**Recommended lifecycle:**

1. A canonical owner commits a new record/revision or a correction.
2. A durable change notification or reconciliation process makes the change available to the indexer.
3. The indexer validates source identity, schema version, authorization/disclosure eligibility, and source revision.
4. It updates the derived projection while retaining source references and indexing provenance.
5. The index records freshness/lag and any rejected or unprocessed items.
6. Periodic reconciliation compares source revisions with indexed revisions.
7. A rebuild can create a new index generation from eligible exported/source records.
8. The operator validates the new generation before switching query traffic.
9. The prior generation remains available for rollback or investigation according to retention policy.

A snapshot must identify its scope, source coverage, generation, creation time, schema/profile version, and known omissions. Snapshot existence does not prove complete coverage or current freshness.

**Recommended safety rule:** build a new index generation separately and switch it into service only after validation. Do not destroy the last usable index generation before the replacement is accepted.

### 18.9 Export, portability, and independent rebuild

Export is a first-class capability, not an emergency-only backup.

Canonical export should support:
- record identities and types;
- complete retained revisions and correction/supersession links within the authorized export scope;
- provenance and evidence references;
- manifest and completeness information;
- archive admission and preservation history;
- disclosure labels and access restrictions;
- schema/contract versions and migration guidance;
- integrity metadata and an export-level inventory/check manifest;
- explicit unavailable, omitted, or restricted components.

Index export should support:
- index identity/operator and profile;
- source coverage and source revision references;
- projection schema/version;
- ranking/transformation metadata where practical;
- snapshot and freshness context;
- known omissions and restrictions;
- a rebuild recipe or documented source requirements.

Exporting an index does not substitute for exporting canonical records. Exporting record metadata does not imply that the corresponding model binaries are included or redistributable.

An independent implementation should be able to import eligible canonical exports, preserve their provenance and history, construct its own index, and produce a documented comparison of imported coverage and rejected/incompatible records.

### 18.10 Backup, disaster recovery, and retention

Distinguish:
- **backup:** recovery copy of a particular persistence deployment;
- **replica:** independently operated copy intended to improve continuity;
- **export:** portable representation for migration or independent operation;
- **index snapshot:** recoverable derived search generation;
- **artifact preservation copy:** a copy of the model artifact under D-04's evidence model.

Recommended requirements:
- backups must be encrypted and access-controlled according to data classification;
- backup restore must be tested, not merely reported as successful by a backup job;
- recovery must preserve record identities, revisions, and correction lineage;
- restoration must not roll back accepted history without explicit reconciliation;
- independent replicas must not be counted as independent merely because they use different names or endpoints under shared control;
- backup retention and deletion policies must respect rights, privacy, and legal constraints without creating a general administrative ability to erase independent preserved copies;
- recovery point and recovery time objectives must be stated only after operational and economic evidence exists.

Do not treat a backup in the same account, region, operator, or administrative control domain as sufficient proof of independence.

### 18.11 Data partitioning, tenancy, and disclosure

The physical design must not presume all records are public. It must support public, restricted, private, and selectively disclosed information according to D-08 policy and the relevant record contract.

**Recommended principles:**
- partitioning is an operational optimization, not an authority boundary;
- tenant or operator isolation must be explicit where private or delegated data exists;
- authorization is enforced before protected fields are returned or projected;
- indexes receive only fields they are permitted to process and disclose;
- logs and analytics avoid copying sensitive payloads unnecessarily;
- exports preserve disclosure labels and do not silently widen access;
- public index projections must not leak restricted metadata through counts, autocomplete, facets, error differences, or timing where material;
- deletion, withdrawal, correction, and restricted visibility are separate operations with distinct semantics and retained evidence as applicable.

### 18.12 Schema evolution and data migration

Canonical record schemas, physical database schemas, index projection schemas, and export formats must be versioned separately.

Recommended approach:
- use explicit schema versions and validation at ingress;
- prefer additive compatible fields and explicit semantic evolution;
- preserve unknown optional data when safe and meaningful;
- reject or quarantine unsupported critical semantics rather than silently discarding them;
- define deterministic migrations with provenance, source version, destination version, tool/version, and outcome;
- retain source records or migration evidence where a transformation could lose meaning;
- support staged rollout where old and new readers coexist;
- rebuild derived indexes from canonical sources after projection/schema changes;
- test export/import across supported versions;
- do not use a database migration as an excuse to rewrite immutable historical assertions.

The physical schema must not become the only specification of canonical meaning.

### 18.13 First-release recommendation

**Recommended first-release architecture:**

1. Use a transactional persistence mechanism for canonical operational records, with explicit domain ownership and append-preserving history.
2. Model immutable assertions, decisions, and material revisions as separately identifiable records with lineage; maintain efficient current-state views without erasing history.
3. Keep large model artifacts outside the canonical metadata database, under the separate D-04 storage/retrieval architecture.
4. Use a separate, replaceable derived index for discovery and browse/search workloads.
5. Support simple authoritative lookup by canonical ID through the owning domain.
6. Make indexing asynchronous where useful; expose source revision, freshness, and incomplete processing.
7. Provide durable export and independent index rebuild from eligible canonical records.
8. Use generation-based index rebuild and safe cutover/rollback.
9. Keep the initial deployment operationally small; a shared database engine or deployment may host multiple logical domains only if ownership and access boundaries remain enforceable.
10. Make first-party persistence and indexing replaceable by compatible operators over time; do not encode their provider-specific IDs as canonical identities.

**Not recommended for the first release:** universal event sourcing, a mandatory blockchain database, a single search engine as canonical authority, mandatory global consensus, a mandatory distributed database cluster, or a P2P search network.

### 18.14 Open technical decisions

The following remain open and must be compared against actual data volume, query shape, operational skills, security, licensing, and deployment evidence:

- relational database product and supported version;
- physical schema strategy: normalized tables, JSON columns, or a carefully bounded hybrid;
- transaction isolation and concurrency strategy;
- record revision and operation-log implementation details;
- index/search engine and multilingual analysis support;
- index update transport and reconciliation cadence;
- event/outbox implementation details;
- canonical export serialization and packaging profile, coordinated with OTD-002;
- record-level integrity/signature coverage and export verification profile;
- backup encryption, key custody, retention, and tested recovery targets;
- multi-operator replication and conflict semantics;
- access-control implementation, field-level disclosure, and tenant isolation;
- migration tooling and supported compatibility windows;
- operational topology and cost model.

This pack recommends architectural patterns only. It does not select PostgreSQL, SQLite, MongoDB, Elasticsearch/OpenSearch, Redis, Kafka, IPFS, a blockchain, or any other implementation technology.

### 18.15 Conformance and failure cases

Any selected persistence/index design must demonstrate:

1. A domain cannot modify another domain's authoritative record by direct database access or index mutation.
2. A database-local identifier is not mistaken for canonical model, version, or artifact identity.
3. Material correction creates traceable history and does not silently erase the prior assertion.
4. A committed canonical record remains discoverable by authoritative ID even if the search index is unavailable.
5. Search-index loss does not destroy canonical records or artifact bytes.
6. A full index rebuild from eligible source records preserves source references and reports omissions.
7. An exported canonical record set can be imported by an independent implementation without requiring the official Hub.
8. Export preserves revisions, provenance, disclosure labels, and correction/supersession links.
9. A stale index entry is identified as stale where source freshness is known.
10. A missing index entry is not presented as proof that a canonical record does not exist.
11. Conflicting source assertions remain attributable and are not silently collapsed into one truth.
12. Duplicate or reordered change notifications do not corrupt the projection.
13. A missed notification is repaired by reconciliation.
14. A failed index generation can be rolled back without losing the last usable generation.
15. A partial import/export identifies completed, omitted, restricted, and failed records.
16. A database restore does not silently discard newer accepted history or correction lineage.
17. A cross-domain workflow interrupted between commits is represented as pending/partial and can be reconciled.
18. Restricted fields do not leak through public search results, facets, autocomplete, exports, or error responses.
19. Schema evolution preserves old records or returns explicit incompatibility outcomes.
20. Artifact bytes, canonical metadata, index documents, backups, and replicas remain separately identifiable and independently verifiable.
21. A first-party database or index outage does not imply that independent compatible operators have lost their own records or indexes.
22. Recovery and replica independence claims are tested against shared operator, account, region, and administrative failure domains.

### 18.16 Relationship to existing decisions and references

This pack operationalizes existing requirements and contracts rather than replacing them:

- Canonical Data & Identity Decision Pack: stable logical identity, manifest revision, portable record formats, and evidence separation.
- Canonical Data Contracts: record-specific ownership, append-preserving corrections, partial knowledge, export, and source attribution.
- Logical Data Model: Index Projection and query snapshot are derived records owned by D-06.
- Domain Responsibility Map: D-06 owns index-specific structures, snapshots, query behavior, and freshness—not the canonical facts it indexes.
- Requirements: ARCH-006, IDX-001, IDX-002, IDX-003, IDX-005, PRT-005, PRT-006, and related SEC/EVD requirements.

The next architecture work should address artifact storage, retrieval, replication, and preservation adapters (OTD-003), while keeping canonical persistence and index design independent from any one storage network or provider.


## 19. Artifact Storage, Retrieval & Preservation Architecture Decision Pack

**Status:** Comparative architecture assessment and recommended direction. This pack defines storage/retrieval requirements and an integration sequence. It does not select a storage network, provider, commercial plan, replication algorithm, or final durability target.

### 19.1 Scope and non-negotiable distinctions

Tessera must keep the following concepts separate:

1. **Artifact identity:** stable logical identity of an artifact, independent of filename, provider, URL, CID, or storage location.
2. **Byte integrity:** whether retrieved bytes match a stated fingerprint over a stated scope and algorithm.
3. **Content address:** a system-specific identifier derived from content or a content structure; it is a reference, not Tessera's canonical artifact identity.
4. **Storage location/provider reference:** where a copy is asserted to exist or may be retrieved.
5. **Copy assertion:** a provider/operator claim that it retains a copy.
6. **Copy observation:** an attributed observation of a copy at a particular time and by a stated method.
7. **Integrity finding:** evidence that inspected or retrieved bytes match or fail to match a reference.
8. **Retrieval observation:** evidence that an identified path returned requested bytes at a stated time and under stated conditions.
9. **Preservation obligation/plan:** intended targets, replication goals, checks, and recovery actions; not proof that targets have been achieved.
10. **Preservation health:** a time-sensitive assessment derived from evidence, not a permanent property of an artifact.

The existing four states remain mandatory and distinct: **Declared Storage**, **Observed Copy**, **Integrity-Checked Copy**, and **Recently Retrievable Copy**. No single state implies the next. A recent retrieval does not prove long-term retention; a storage proof does not necessarily prove user-facing retrieval; a valid digest does not prove that any copy still exists.

### 19.2 Storage architecture layers

The architecture should separate these capabilities, even when one implementation provides more than one:

- Artifact packaging: immutable artifact files, package structure, manifests, completeness information, and original/derivative relationships.
- Content addressing and integrity: byte digests, chunk/Merkle structures, content identifiers, and verification.
- Storage adapters: write, retain, inspect, retrieve, remove own local copy where permitted, and report provider-specific evidence.
- Routing and discovery: locate possible providers/peers for an artifact reference.
- Transfer: streaming, range/chunk transfer, resumption, parallel retrieval, and local staging.
- Replication coordination: select targets, initiate copies, monitor completion, and assess independence.
- Verification: validate exact bytes, chunks, package structure, and manifest completeness after transfer or migration.
- Preservation monitoring: schedule checks, record evidence, detect degradation, and initiate recovery.
- Policy and rights enforcement: determine what may be stored, mirrored, served, or redistributed and under what conditions.

These are logical responsibilities, not a requirement for separate services. A first release may implement several in one application and use a small number of adapters.

### 19.3 Storage and distribution option comparison

| Option | Primary role and strengths | Important limitations / risks | Tessera assessment |
|---|---|---|---|
| Operator-managed filesystem or object storage, including S3-compatible systems | Mature operations; predictable direct upload/download; access controls, lifecycle policies, multipart transfer, checksums, and broad tooling | Depends on operator/account/region and commercial continuity; provider durability claims are not Tessera-wide guarantees; lock-in and shared failure domains remain possible | Useful adapter and operational fallback, but never the sole preservation path or authority |
| IPFS | Open protocols for content addressing, routing, and peer-to-peer transfer; CIDs and block verification support content-addressed retrieval; independent operators can run nodes | IPFS is not itself a storage provider; persistence requires nodes/providers to retain data through pinning; routing does not guarantee a live provider; gateways and pinning services can concentrate control | Strong first decentralized integration candidate, provided Tessera tracks retention, provider control, and retrieval evidence independently |
| Filecoin | Decentralized storage marketplace with storage providers, deals, collateral/economic terms, and proofs of storage over time; storage and retrieval roles can be distinct | Deal duration/renewal and payment are operational obligations; proof of storage is not identical to convenient retrieval; retrieval availability, latency, and cost need separate measurement; chain/economic dependencies | Strong candidate for a long-duration preservation adapter and storage evidence; not a complete retrieval strategy by itself |
| Arweave | Network designed around long-term immutable data storage and transaction-based publication; an alternative permanence-oriented model | Immutability and public persistence may conflict with rights, privacy, or correction requirements; data seeding, gateway distribution, indexing, and high-bandwidth access are separate concerns; cost and network assumptions require evaluation | Candidate for carefully scoped public archival objects, not a universal storage backend or a place for every record and payload |
| BitTorrent | Mature peer-assisted distribution; concurrent downloaders can share verified pieces and reduce origin bandwidth | Distribution protocol, not a retention contract; availability depends on seeders and metadata/peer discovery; no inherent long-term preservation obligation or archival governance | Useful optional transfer/distribution path, especially for popular artifacts; never count a torrent descriptor or swarm announcement as a preserved copy |
| Direct independent operator nodes and institutional mirrors | Clear operational accountability and potential geographic/administrative diversity; can support local verification and recovery | Requires onboarding, monitoring, capacity planning, funding, and evidence; nominally different nodes may share hidden infrastructure/control | Essential operating model for decentralization; count independence based on evidence, not node count |
| Other decentralized storage networks | Can add diversity, pricing alternatives, and resilience | Different retrieval semantics, incentives, proof models, maturity, and tooling; integrating many networks too early increases complexity | Keep adapters open; add after evidence of material benefit and successful conformance testing |

**Key distinction:** IPFS, Filecoin, Arweave, BitTorrent, and conventional object storage are not interchangeable products solving the same layer. They can complement one another. Tessera should compare capabilities and failure domains, not rank them as if they were equivalent storage vendors.

### 19.4 Findings from current protocol documentation

- IPFS documentation describes IPFS as protocols for addressing, routing, and transferring data—not as a storage provider. Pinning is the mechanism by which a node or service commits to retaining data against garbage collection. Retrieval still requires finding providers and fetching blocks. [IPFS concepts](https://docs.ipfs.tech/concepts/what-is-ipfs/), [persistence](https://docs.ipfs.tech/concepts/persistence/), [retrieval lifecycle](https://docs.ipfs.tech/concepts/lifecycle/), [how IPFS works](https://docs.ipfs.tech/concepts/how-ipfs-works/).
- Filecoin documentation distinguishes storage providers from retrieval providers and describes storage deals with terms such as size, price, duration, and collateral. Proofs and deal state are important storage evidence, but retrieval remains a separate concern. [Filecoin storage model](https://github.com/filecoin-project/filecoin-docs/blob/main/getting-started/what-is-filecoin/storage-model.md), [built-in actors](https://docs.filecoin.io/reference/built-in-actors).
- Arweave documentation distinguishes the base network's storage/permanence role from gateway indexing, caching, seeding, and high-bandwidth distribution responsibilities. Its immutability-oriented model must be assessed separately from access and rights workflows. [Arweave motivation and ecosystem](https://docs.arweave.org/developers/development/motivation), [HTTP API](https://docs.arweave.org/developers/arweave-node-server/http-api).
- BitTorrent's BEP 3 describes peer-assisted distribution in which peers exchange pieces and verify piece hashes. This supports distribution integrity at piece scope but does not establish a long-term retention commitment. [BEP 3](https://www.bittorrent.org/beps/bep_0003.html).
- Conventional object-storage APIs can support upload/download checksums and multipart integrity checks, but those checks validate transfer/object integrity within that provider's scope; they do not prove independent replication or long-term availability. [Amazon S3 integrity documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html).

These are descriptions of documented capabilities, not an independent audit of current networks, providers, economics, or service performance.

### 19.5 Provider-neutral adapter contract

Every storage/retrieval adapter should expose equivalent logical operations, even when the underlying network cannot support all of them:

- Prepare an exact artifact/package reference and required integrity scope.
- Initiate storage and return a durable operation reference plus provider-specific receipt/reference where available.
- Inspect what the adapter/operator can currently observe about the copy and its retention status.
- Retrieve the exact requested object or report a typed failure.
- Resume an interrupted transfer where supported.
- Verify retrieved bytes locally against the requested digest and package structure; provider claims alone are insufficient.
- Report attributable deal, pin, receipt, proof, node, or object metadata with scope and freshness.
- Remove only the adapter/operator's own copy when policy and law permit; this cannot imply deletion of independent copies.
- Enumerate provider-specific references associated with an artifact where supported.
- Declare supported operations, size limits, retention semantics, retrieval semantics, and known limitations.

The adapter must not fabricate support for a capability. If an underlying network cannot establish a state, return unknown/not supported rather than a positive assertion.

A provider receipt, CID, deal ID, transaction ID, torrent info hash, URL, or object key is stored as provider-specific evidence/reference, not as Tessera's canonical artifact ID.

### 19.6 Canonical preservation records and evidence

D-04 should own the following logical records or equivalent contract objects:

- preservation obligation/plan and scope;
- target copy and desired diversity profile;
- operator/provider identity and control/failure-domain evidence;
- provider-specific storage reference;
- copy assertion and issuer;
- copy observation and observation method/time;
- storage proof/deal/pin/receipt evidence and exact claim scope;
- retrieval attempt, source path, result, byte count, and time;
- integrity verification result, algorithm, digest scope, verifier, and evidence reference;
- transfer/resumption and migration operations;
- recovery action and outcome;
- health assessment, input evidence, freshness, and uncertainty;
- costs, renewal/expiry obligations, and continuity risks where known.

Historical observations remain attributable. New evidence updates current health assessment but does not erase prior failures or make old evidence appear current.

### 19.7 Replication diversity and independence

Copy count alone is an inadequate resilience metric. Effective independence must consider:

- beneficial ownership and operational control;
- cloud provider and underlying infrastructure;
- administrative credentials and account ownership;
- geographic and jurisdictional concentration;
- network, power, and facility dependencies;
- funding source and commercial continuity;
- shared software, gateway, or coordination dependencies;
- ability to retrieve without a single provider or gateway;
- independent verification and repair capability.

A three-node deployment under one operator, one cloud account, and one region is not equivalent to three independent operators. A storage network with many nominal providers may still exhibit concentration in the relevant failure domain.

**Recommended direction:** record independence dimensions and evidence separately. Do not collapse them into a single unqualified redundancy number. Where evidence is missing, mark independence unknown rather than assume diversity.

Preservation tiers may specify different desired copy diversity, check frequency, recovery expectations, and cost envelopes. Exact copy counts, geographic targets, check intervals, and service-level commitments remain open until capacity, cost, and operator evidence exist.

### 19.8 Replication workflow

A provider-neutral workflow should follow this sequence:

1. Resolve the exact canonical artifact and manifest/completeness scope.
2. Confirm the artifact is eligible for the requested storage, replication, and disclosure operation.
3. Stage the exact original bytes and verify expected integrity before transfer.
4. Select candidate targets using policy, cost, capacity, provider capability, and effective-independence evidence.
5. Initiate copies independently and record operation references and provider receipts.
6. Observe completion from each target; distinguish accepted, pending, partial, failed, and unknown outcomes.
7. Where possible, retrieve each completed copy through an independent path and verify exact bytes locally.
8. Record proof/deal/pin/retention evidence with scope and freshness.
9. Reconcile target state periodically and after provider/network incidents.
10. Trigger repair or migration when a copy is lost, stale, unverifiable, or no longer economically/operationally sustainable.
11. Reassess preservation health without erasing historical failure or overstating current coverage.

A successful write response from a provider is not sufficient to mark a copy integrity-checked or recently retrievable.

### 19.9 Retrieval architecture and user experience

Retrieval should be planned across multiple candidate paths, such as:
- direct provider/object endpoint;
- independent HTTP gateway;
- native network client/peer retrieval;
- BitTorrent or other peer-assisted distribution where available;
- independently operated mirror;
- local cache or previously verified local copy.

A retrieval planner may rank candidate paths by expected availability, latency, cost, integrity-verification support, access policy, and provider diversity. Ranking is a strategy, not a trust decision: all retrieved bytes must be checked against the canonical integrity reference.

The user-facing workflow should:
- show that retrieval is in progress and from which class of source;
- support resumption and retry without silently changing artifact identity;
- distinguish provider unavailable, not found, access denied, timeout, incomplete transfer, and integrity mismatch;
- permit another path after failure;
- verify the complete artifact/package locally before reporting successful download;
- disclose when a gateway, provider, or third party is contacted;
- avoid implying that one successful download proves future availability.

Do not require users to install a blockchain wallet, run a full node, or understand network-specific terminology for ordinary download workflows. Advanced operator and developer controls can expose those details.

### 19.10 Integrity, chunking, and transfer safety

- Preserve exact original artifact bytes and their whole-artifact digest scope.
- Chunking, compression, encryption, packaging, or network-specific DAG construction must not silently replace the original artifact identity or fingerprint.
- Where a network uses chunk/Merkle commitments, record the relationship between the network commitment and original artifact bytes, including codec, chunking, and packaging parameters where required.
- Verify each chunk/block where supported and verify the reconstructed complete artifact against the canonical whole-artifact fingerprint.
- A CID or piece hash may commit to a network-specific representation; it must not be assumed to equal a plain digest of the original file.
- Use bounded resource limits for archive extraction, decompression, nested packages, chunk counts, file counts, and transfer size.
- Treat provider responses, gateways, peers, and imported metadata as untrusted inputs.
- Quarantine mismatching or incomplete copies; do not overwrite the canonical digest based on a majority of provider responses.
- Record whether verification was performed by the client, an independent operator, or a provider, and the exact scope of the result.

### 19.11 Migration, repair, and provider exit

Migration is not one generic operation. Preserve the existing distinctions:
- location migration: same stored bytes, new address/provider;
- storage migration: copy moved between storage systems while preserving bytes;
- format transformation: bytes changed, creating a derivative/new artifact identity and lineage;
- metadata migration: records converted while preserving meaning and provenance;
- cryptographic migration: integrity/signature/key mechanisms changed with explicit lineage and re-verification.

A provider exit, deal expiry, pin removal, gateway shutdown, or loss of a local copy should trigger a continuity workflow:
1. detect and record the event or stale evidence;
2. identify remaining verified/retrievable copies;
3. assess whether effective independence and policy targets are still met;
4. retrieve from a surviving path;
5. verify exact bytes before writing a replacement;
6. store and verify the replacement through an alternative adapter/operator;
7. update current preservation health while retaining failure and migration history.

A migration must not silently turn a derivative or re-encoded file into the original artifact.

### 19.12 Retention, immutability, rights, and privacy

Tessera's non-deletion-by-design principle applies to independent preserved copies and protocol authority: no single Tessera administrator or governance actor can erase all independently held copies. It does not mean every provider is technically prevented from deleting its own copy, nor that every item must be written to an immutable public network.

Storage policy must distinguish:
- Core Archive public preservation objects;
- Historical Registry records whose binaries are not held or cannot be redistributed;
- restricted evidence and private operational metadata;
- temporary intake/quarantine objects;
- user-controlled or non-archive uploads;
- derived artifacts and transformed copies.

Immutable or difficult-to-retract networks should only be used when the artifact and associated metadata are eligible for public, durable publication under applicable rights and policy. Do not place secrets, private credentials, restricted personal data, or sensitive operational evidence on public immutable storage. Corrections should be represented in canonical records; where bytes cannot be withdrawn from a network, Tessera must not falsely claim that correction erased prior copies.

Rights, legal obligations, privacy, and safety policy may affect admission and storage eligibility. These are reasons to prevent unsuitable content from entering inappropriate preservation paths and to disclose remediation limits, not reasons to create an unlimited central deletion authority.

### 19.13 Economics and continuity

Storage cost is not just upload price. Assess:
- initial ingestion and packaging;
- storage duration and renewal;
- retrieval and egress;
- replication and repair;
- periodic integrity/retrieval checks;
- indexing/metadata and gateway costs;
- operator hardware, bandwidth, and maintenance;
- network fees, token volatility, and conversion risk where applicable;
- migration and exit costs;
- cost of maintaining independent operators and funding continuity.

A nominal one-time payment or long-duration deal does not by itself prove that all retrieval, indexing, gateway, or user-support costs are covered. No storage provider or token incentive should become a hidden source of authority over archive admission or governance.

Before selecting long-term storage commitments, Tessera needs representative model-size distributions, expected archive growth, retrieval demand, geographic constraints, budget scenarios, and renewal/exit assumptions.

### 19.14 First-release recommendation and integration sequence

**Recommended architecture direction:**

1. Implement D-04 as a provider-neutral preservation and retrieval coordinator with explicit storage-adapter capabilities.
2. Preserve original bytes and whole-artifact integrity references independently from network-specific addresses.
3. Support local/operator-managed storage as a baseline adapter for development, testing, and independent operators; do not make a Tessera-owned hosted bucket mandatory.
4. Prioritize an IPFS-compatible adapter as the first decentralized integration candidate, with explicit pin/retention evidence, independent node/provider diversity, and retrieval checks. IPFS itself must not be described as a guarantee of persistence.
5. Keep a generic HTTP/object-storage adapter available for institutions and operators that need conventional infrastructure, while treating it as one failure domain and not the archive's only copy.
6. Define BitTorrent as an optional peer-assisted distribution adapter, not a preservation backend.
7. Evaluate Filecoin as a separate long-duration storage adapter after modeling deal lifecycle, retrieval paths, renewal, cost, and operator independence.
8. Evaluate Arweave only for carefully scoped public immutable archival objects after rights, privacy, cost, seeding, gateway, and retrieval analysis.
9. Do not require all networks for the first usable product. The architecture must support multiple independent adapters; integration should be staged and measured.
10. Require local post-retrieval integrity verification regardless of which network or provider delivered the bytes.
11. Make preservation status evidence-based and time-sensitive; publish gaps and unknowns rather than promises of permanence.
12. Keep Core Archive economically and operationally independent from optional model execution or compute markets.

This is a recommended sequence, not an approval to implement or a final commitment to IPFS, Filecoin, Arweave, BitTorrent, or any commercial provider.

### 19.15 Open technical decisions

- canonical whole-artifact digest algorithm and supported multi-digest policy (coordinated with OTD-005);
- network-specific content-address and packaging profiles (CIDv1, codecs, CAR, OCI descriptors, torrent metainfo, and mappings);
- adapter interface schema and capability negotiation;
- initial adapter implementation and support matrix;
- IPFS node, pinning, routing, and gateway topology;
- Filecoin deal selection, retrieval providers, renewal and payment operations;
- Arweave eligibility profile, upload/seeding, gateway and indexing strategy;
- BitTorrent metadata, tracker/DHT, web-seed and client support profile;
- chunk size, resumable transfer, parallelism, and repair strategy;
- replication target selection and evidence thresholds;
- independent operator verification and shared-failure-domain model;
- preservation tiers, copy diversity targets, and check schedules;
- backup and recovery of adapter coordination state;
- encryption-at-rest and key custody requirements for restricted/non-public storage;
- retention, rights, withdrawal, and legal response procedures;
- cost model, funding reserve, and provider exit/migration thresholds;
- retrieval service objectives and user-facing availability language.

No storage network, provider, token, payment rail, replication count, or durability SLA is finalized here.

### 19.16 Conformance and failure cases

Any selected storage/retrieval architecture must demonstrate:

1. Artifact identity remains unchanged when the same bytes move between providers or networks.
2. Provider IDs, CIDs, URLs, deal IDs, transaction IDs, and torrent hashes are not treated as canonical artifact identity.
3. A provider write receipt alone does not create an integrity-checked or recently retrievable state.
4. A copy assertion is distinguishable from an independently observed copy.
5. A storage proof/deal/pin claim is recorded with exact scope and does not automatically imply user-facing retrieval.
6. A recently retrieved copy is verified locally against the canonical byte-integrity reference.
7. A network-specific chunk/Merkle/CID representation can be mapped to the original artifact without confusing digest scopes.
8. Corrupt, incomplete, substituted, or malicious provider responses are detected and quarantined.
9. A failed provider or gateway can be bypassed using an independent retrieval path where one exists.
10. A missing provider does not erase canonical identity, evidence, or remaining copy references.
11. An interrupted transfer can resume or restart without creating a false completed state.
12. Partial replication reports completed and outstanding targets separately.
13. Duplicate or reordered provider notifications do not corrupt preservation state.
14. A provider renewal/deal expiry/pin removal is detected or represented as explicit unknown when no evidence is available.
15. A replacement copy is verified before the old copy is considered safely migrated.
16. A format transformation creates a derivative identity and retains lineage to the original.
17. Independence assessments detect shared operator, account, region, infrastructure, and administrative dependencies where evidence is available.
18. Nominal node count is not reported as independent replication count without control/failure-domain evidence.
19. Immutable public storage is rejected for objects whose rights, privacy, or policy profile is incompatible.
20. Historical Registry-only entries do not imply that model bytes are stored or downloadable.
21. Artifact download success is not reported until the complete requested artifact has passed local verification.
22. Retrieval failures distinguish not found, unavailable, denied, timeout, incomplete, and integrity mismatch.
23. A first-party storage provider outage does not invalidate independent operator copies or local verification.
24. Exported preservation records retain provider references, evidence scope, timestamps, and migration lineage.
25. Preservation health reports stale observations and unknown coverage rather than presenting old success as current availability.
26. Storage, retrieval, replication, and repair costs can be attributed to the relevant artifact/preservation scope without granting funders authority over admission.

### 19.17 Primary references

- IPFS documentation: [What IPFS is and is not](https://docs.ipfs.tech/concepts/what-is-ipfs/), [persistence and pinning](https://docs.ipfs.tech/concepts/persistence/), [retrieval lifecycle](https://docs.ipfs.tech/concepts/lifecycle/), [content routing and transfer](https://docs.ipfs.tech/concepts/how-ipfs-works/).
- Filecoin documentation: [storage model](https://github.com/filecoin-project/filecoin-docs/blob/main/getting-started/what-is-filecoin/storage-model.md), [built-in actors and storage proofs/deals](https://docs.filecoin.io/reference/built-in-actors), [protocol API](https://docs.filecoin.io/reference/built-in-actors/protocol-api).
- Arweave documentation: [network motivation and ecosystem responsibilities](https://docs.arweave.org/developers/development/motivation), [HTTP API](https://docs.arweave.org/developers/arweave-node-server/http-api), [syncing and packing](https://docs.arweave.org/developers/mining/overview/syncing-and-packing).
- BitTorrent: [BEP 3 peer protocol](https://www.bittorrent.org/beps/bep_0003.html).
- Conventional object-storage integrity example: [Amazon S3 object integrity](https://docs.aws.amazon.com/AmazonS3/latest/userguide/checking-object-integrity.html).

No live network benchmarking, provider reliability audit, legal assessment, cost model, node deployment, or integration test was performed in this pack.

## 20. Protocol Compatibility & Independent Operator Architecture Decision Pack

**Status:** Comparative architecture assessment and recommended design direction. This pack refines Contract 6, Sections 12–17, and OTD-004/OTD-008. Recommendations establish semantic defaults and interoperability constraints; they do not select a wire format, transport, peer-discovery stack, consensus mechanism, identity provider, or deployment topology.

### 20.1 Scope and governing boundary

This pack addresses how independently operated implementations can recognize compatible participants, exchange portable records and evidence, coordinate bounded operations, and evolve without requiring the official Hub or a first-party network service.

It does not define a complete wire protocol or authorize implementation. It must be read with:
- Section 12, First Product Architecture;
- Section 13, First-Release Workflow & Component Mapping;
- Section 15, Canonical Data & Identity Decision Pack;
- Section 16, Integrity & Trust Decision Pack;
- Section 17, Domain API & Client Interaction Decision Pack;
- Section 18, Canonical Persistence & Index Architecture Decision Pack;
- Section 19, Artifact Storage, Retrieval & Preservation Architecture Decision Pack;
- Contract 6 — Protocol & Decentralized Coordination.

**Governing recommendation:** define an open, versioned protocol as a set of interoperable semantics and conformance requirements over the existing canonical domain contracts. Keep transport bindings, client APIs, artifact-transfer mechanisms, and implementation versions separate. Independent implementations may adopt only the roles and profiles they can actually support.

The protocol is not a global database, universal identity authority, or consensus layer. It coordinates exchange; domain owners remain authoritative for their own records and decisions.

### 20.2 Five version dimensions that must not be conflated

Tessera must represent and evolve these dimensions independently:

| Version dimension | What it governs | Change examples | Compatibility consequence |
|---|---|---|---|
| Protocol specification version | Shared interaction semantics, negotiation, message behavior, and normative rules | New interaction, changed conflict semantics, revised negotiation rules | May require protocol compatibility negotiation; breaking semantic changes require an explicit protocol major boundary |
| Canonical record/schema version | Meaning and structure of a domain-owned record or evidence object | New optional field, revised required field, changed field meaning | Must preserve historical interpretation; schema migration does not automatically imply a protocol major change |
| Artifact/package format version | Layout and interpretation of model files, manifests, package indexes, and transfer containers | New packaging profile, chunk map, manifest encoding | Must be declared and validated independently of protocol version |
| Capability/profile version | A named optional feature set or role-specific conformance profile | Retrieval-resume profile, index snapshot profile, evidence exchange profile | Negotiated only when required by an operation; unsupported optional profiles must not block unrelated base functions |
| Implementation version | A particular client, node, Hub, CLI, or service build | Bug fix, runtime upgrade, implementation release | Informational and diagnostic; it is not evidence of protocol conformance or trustworthiness |

A single implementation release may support multiple protocol versions, record schemas, and profiles. A protocol version must not be used as a proxy for every underlying schema or package version.

**Recommended version expression:** each exchanged object or capability declares the version namespace and value to which it belongs. Version identifiers must be unambiguous and machine-comparable. A SemVer-like major/minor/patch convention is a reasonable candidate for published protocol specifications, but its exact rules and syntax remain open until a normative protocol specification is written.

### 20.3 Compatibility policy and evolution rules

Adopt the following compatibility defaults:

1. **Backward compatibility by default:** additive optional capabilities and fields are preferred when they do not alter existing meanings.
2. **No silent reinterpretation:** changing the meaning, scope, unit, authority, or validation semantics of an existing field is breaking even if its serialized type remains unchanged.
3. **Unknown optional fields:** readers should preserve unknown fields when safely possible and when the record format permits round-trip preservation. They must not invent semantics for them.
4. **Unknown critical fields or extensions:** reject or quarantine the affected operation/object when ignoring the unknown element could change security, authority, integrity, permission, or correctness. Report the unsupported element explicitly.
5. **Extension namespaces:** extensions must be namespaced, documented, collision-resistant, and explicit about whether they are advisory or critical. An extension must not silently override a canonical field or domain-owned decision.
6. **Explicit capability negotiation:** a participant must not infer support merely because an endpoint responds or because a peer advertises a newer version.
7. **Deprecation before removal:** publish rationale, affected versions/profiles, migration guidance, and a support/retirement window. Avoid indefinite support promises that cannot be funded.
8. **Breaking changes:** require a documented reason, migration path, compatibility statement, test fixtures, and retained historical specification. A breaking change must not rewrite the interpretation of old canonical records.
9. **No mandatory flag-day upgrade:** where feasible, old and new implementations should coexist during a defined transition. If safe coexistence is impossible, the incompatibility and its operational consequences must be explicit.
10. **No compatibility by guesswork:** unsupported or ambiguous behavior returns an explicit unsupported/incompatible outcome rather than silently falling back to a weaker security or integrity mode.

Protocol governance determines the published normative specification through the applicable governance process. Local operators may decline a version or capability, but must not misrepresent a local restriction as a universal protocol rule.

### 20.4 Negotiation and capability model

A participant/service description should be able to declare, at minimum:
- supported protocol version range or explicit supported versions;
- supported role/profile identifiers and their versions;
- supported record/schema families where relevant;
- supported artifact/package and retrieval profiles where relevant;
- optional operations and feature capabilities;
- security and authorization requirements for protected operations;
- resource limits and relevant operational constraints;
- implementation identifier/version for diagnostics;
- endpoint references and the time/context of the announcement.

Negotiation should follow these rules:

- Select only a mutually supported protocol version and the minimum required capability set for the requested operation.
- Negotiate optional profiles independently; failure to negotiate an unrelated profile must not disable base discovery or local verification.
- Bind the negotiated result to the session or operation context so that later messages cannot silently change the negotiated semantics.
- Reject downgrade attempts that remove a required security or integrity property. Where downgrade is permitted for compatibility, disclose the reduced capability explicitly.
- Treat advertised capabilities as claims. A successful operation and conformance evidence provide stronger, scoped evidence than an announcement.
- Allow local policy to impose stricter limits than the protocol minimum, while reporting the resulting denial or restriction accurately.

The exact negotiation handshake and encoding are open technical decisions. No particular transport handshake or cryptographic identity mechanism is selected.

### 20.5 Independent operator roles and minimum viable participation

The network should support role-specific operation rather than requiring every participant to run a monolithic full node.

| Logical operator role | Primary responsibility | Minimum independent capability | Must not implicitly control |
|---|---|---|---|
| Archive operator/curator | Maintain its own archive records and admission decisions within its authority | Publish portable records and decision evidence; expose export/reconciliation paths | Other archives' admission decisions or independent copies |
| Storage operator | Retain its own artifact copies and report scoped storage observations | Accept/store, enumerate own references, inspect, retrieve, and report evidence within declared capabilities | Canonical artifact identity or global preservation status |
| Retrieval operator | Serve artifact bytes or coordinate retrieval from supported sources | Return exact requested scope, transfer status, and source information; support integrity verification by receivers | The canonical integrity reference or permission to redistribute |
| Index operator | Build and serve its own discovery projection | Ingest portable records, preserve source/freshness references, export and rebuild its index | Canonical records, archive admission, or other indexes' rankings |
| Verifier | Independently inspect records, manifests, evidence, signatures, and artifact bytes | Perform declared local checks and report method, scope, inputs, and limitations | Publisher identity, rights, or universal trust decisions |
| Gateway/relay | Provide optional connectivity, routing, or protocol translation | Disclose its role, limits, dependencies, and any transformations | Exclusive access, canonical authority, or an unqualified end-to-end verification claim |
| Publisher/client | Publish claims or consume discovery/retrieval services | Use documented interfaces and preserve attribution and request scope | Archive admission or other operators' local policies |

One operator may implement multiple roles, but role separation and authority boundaries remain in force. A participant is not required to implement every role to be useful or conformant to a narrower profile.

**Recommended first-release operator posture:** support independent index, verifier, storage/retrieval, and compatible client operation as separable capabilities. A complete peer-to-peer replication node is not a prerequisite for Hub/CLI use or local verification.

### 20.6 Participant identity, endpoint metadata, and discovery

Participant identity, service identity, endpoint location, and operational control are separate concepts.

A participant/service announcement should carry or reference:
- stable participant and service identifiers, where assigned;
- declared role(s) and supported profiles;
- endpoint URI(s), protocol binding, and endpoint purpose;
- supported versions and capability declarations;
- operator-controlled status and scope of the assertion;
- publication/observation time context and expiry or refresh guidance;
- evidence references for identity, key control, ownership, or operational claims where available;
- known dependencies or relationship disclosures when material and supported;
- privacy and access constraints for non-public endpoints.

Rules:
1. An endpoint URL is a location, not an identity.
2. DNS, TLS, certificates, signing keys, account names, and legal entities may contribute evidence but are not interchangeable identity proofs.
3. A participant may operate several services; a service may move endpoints without changing the logical participant identity if the relevant identity evidence supports continuity.
4. Key rotation, compromise, ownership change, and service transfer must be represented as scoped, time-aware evidence and not silently overwrite prior assertions.
5. Announcements expire or become stale according to an explicit freshness policy. Old announcements must not be displayed as current health.
6. No global reputation score or mandatory real-world identity is introduced by this pack.

**Discovery recommendation:** support multiple independent discovery paths and portable, exportable participant/service directories. Bootstrap lists, public registries, DNS, index announcements, or peer referrals may be useful mechanisms, but none is the sole required authority. A participant should be able to configure or obtain alternative discovery sources and verify the records it receives.

No specific discovery protocol, DHT, registry, naming system, or bootstrap operator is selected.

### 20.7 Portable exchange objects and domain authority

Protocol exchange should carry or reference these logical object classes without changing their ownership:

| Exchange object | Authoritative owner | Receiver behavior |
|---|---|---|
| Canonical model/version/artifact records and manifests | D-03 for identity/release records; D-02 for intake/package records; D-01 for archive records, within each defined scope | Validate schema/version and preserve origin, revision, and source references |
| Evidence, provenance, and verification findings | Owning evidence/verification domain, including D-03 and D-09 by record type | Preserve claim/observation/finding distinctions and method/scope/time context |
| Preservation copy, retrieval, replication, and migration observations | D-04 for its own operations and observations | Treat remote statements as attributed assertions until independently checked |
| Index projections and snapshots | Each D-06 index operator | Treat as derived, source-attributed, freshness-qualified views; never canonical truth |
| Artifact and storage references | Domain/operator that asserts the reference; canonical artifact identity remains separate | Resolve through permitted paths and verify received bytes locally |
| Protocol/profile/conformance declarations | D-05 for normative specification and conformance definitions; each implementation for its own claims | Validate declared version/profile and distinguish self-assertion from test evidence |
| Rights, disclosure, and authorization evidence | D-08 and the relevant owning domain/source | Enforce applicable local/domain policy; unknown permission is not permission |

Exchange formats must preserve canonical IDs, digest algorithm and scope, schema/version context, provenance, source attribution, temporal context, and relevant authorization/disclosure constraints. Network-specific identifiers such as CIDs, URLs, provider IDs, deal IDs, endpoint IDs, or transaction references remain references, not replacements for canonical identities.

Large model artifacts and evidence payloads should normally be transferred through the relevant data plane or referenced by portable retrieval descriptors. The protocol must not require every peer to relay full model binaries or all restricted evidence.

### 20.8 Synchronization, reconciliation, and conflict behavior

Tessera should define interoperable exchange and reconciliation semantics without assuming a single globally synchronized state.

Recommended behavior:
- Exchange records, snapshots, and observations with explicit source, revision, and time context.
- Permit incremental exchange and full snapshot/export recovery where supported.
- Treat duplicate delivery as safe and identify repeated operations/messages with stable references.
- Retain delayed and reordered observations; do not infer that later receipt means later occurrence.
- Preserve conflicting assertions and their origins. A receiving implementation may create a reconciliation finding but must not silently overwrite either source.
- Use the owning domain's rules for canonical correction, supersession, and admission decisions.
- Do not resolve conflicts by peer count, first arrival, endpoint popularity, or majority vote.
- Permit local operation during partitions where safe, while marking results as partial, stale, or incomplete.
- Reconcile after reconnection using explicit versions/revisions and conflict handling rather than assuming all peers share one event order.
- Support export/import and independent rebuild for records and indexes within the relevant disclosure policy.

A split-brain view is a state of conflicting or incomplete knowledge, not permission to invent a global winner. Protocol-level convergence may be appropriate for particular derived data structures in the future, but is not a first-release requirement and must not override canonical domain authority.

### 20.9 Security and abuse-resistance requirements

All remote participants and received content are untrusted by default. Compatibility does not imply trust.

A conforming implementation must address:
- malformed, oversized, deeply nested, or computationally expensive messages and records;
- parser and deserialization limits before expensive cryptographic or storage operations;
- replayed, duplicated, reordered, and cross-context messages;
- spoofed participant/service announcements and endpoint substitution;
- compromised or rotated keys and stale identity evidence;
- Sybil identities, collusion, and false appearance of operator diversity;
- resource-exhaustion attempts, request floods, expensive queries, and unbounded replication requests;
- unauthorized retrieval, disclosure, or propagation of restricted records;
- malicious or substituted artifact chunks and mismatched digest scopes;
- equivocation, in which a participant presents inconsistent claims to different recipients;
- downgrade attempts and unsupported-extension ambiguity;
- gateway or relay transformations that obscure origin or verification boundaries.

Minimum controls:
1. Bound message size, nesting, parsing work, transfer size, concurrency, and request rate.
2. Validate structure and declared version before invoking expensive operations.
3. Authenticate or authorize only to the degree required by the operation; do not require global identity for public read/verification functions without justification.
4. Bind authorization to operation, resource, scope, and relevant time/expiry.
5. Preserve origin and delegation context when intermediaries relay requests or evidence.
6. Use replay/deduplication controls and operation references for state-changing or resource-consuming actions.
7. Verify artifact bytes locally against the applicable integrity reference, regardless of the peer or gateway used.
8. Keep security findings and identity evidence scoped; no single key, certificate, or operator announcement proves all trust properties.
9. Make rate limits and local restrictions explicit without presenting them as protocol-wide policy.
10. Record failed, denied, malformed, and suspicious interactions at a disclosure-appropriate level without exposing secrets or sensitive user activity.

No mandatory blockchain identity, global PKI hierarchy, universal reputation mechanism, or consensus-based trust score is selected.

### 20.10 Partial connectivity and graceful degradation

The protocol and compatible clients must remain useful under intermittent connectivity and independent service failure.

| Failure condition | Expected behavior |
|---|---|
| Official Hub unavailable | Independent clients and indexes continue where their data and endpoints are available; local verification remains possible |
| One discovery source unavailable | Use alternative configured/discovered sources; disclose incomplete discovery coverage |
| Index stale or partitioned | Return source and freshness context; do not claim global completeness |
| Peer unavailable or slow | Retry within bounded policy or use an alternative; distinguish timeout from absence |
| Protocol version mismatch | Negotiate a supported version or return explicit incompatibility; do not silently downgrade critical protections |
| Optional profile unsupported | Continue unrelated base operations; report only the unsupported capability |
| Network partition | Allow safe local work; preserve pending/conflicting states and reconcile later |
| Partial record/evidence transfer | Identify missing components and retain resumable/repair context where supported |
| No network / air-gapped environment | Permit local inspection and verification using supplied records, manifests, trust material, and artifacts; disclose freshness limits |
| Gateway/relay failure | Bypass it where another route exists; do not make it a mandatory trust or availability dependency |

Offline verification can establish only what the available local inputs and trust material support. It must not imply current revocation status, current endpoint health, or fresh preservation availability when those facts require network evidence.

### 20.11 Conformance profiles, test suites, and certification

Conformance should be role- and capability-specific. A single all-or-nothing “Tessera node” badge would obscure meaningful differences between clients, indexes, storage operators, and verifiers.

Recommended profile families:
- **Base Protocol Participant:** version negotiation, message validation, source attribution, bounded processing, and explicit failure outcomes.
- **Portable Record Consumer/Producer:** schema/version handling, canonical reference preservation, unknown-field rules, and export/import behavior.
- **Independent Index:** projection provenance, freshness, snapshot/export, and rebuild behavior.
- **Storage/Retrieval Operator:** scoped copy references, transfer outcomes, resumability where claimed, and integrity evidence boundaries.
- **Independent Verifier:** reproducible local checks with explicit method, scope, and limitations.
- **Archive Operator:** archive-record authority boundaries, admission history, and preservation evidence exchange.

Each profile must publish:
- normative requirements and supported version range;
- required versus optional capabilities;
- machine-readable test vectors and expected outcomes;
- negative/adversarial cases;
- known exclusions and unsupported features;
- test suite version and result provenance.

**Certification recommendation:** conformance must be independently testable and self-asserted profiles must be distinguishable from externally tested results. Third-party certification or attestation may be offered as an optional trust signal, but must not be mandatory for protocol participation or exclusive access to the network. Certification does not confer canonical authority, archive admission, or universal trust.

Test suites and fixtures should be openly available and runnable without a proprietary official service. Independent implementations must be able to test against fixtures and one another.

### 20.12 Protocol change process and implementation lifecycle

Normative protocol changes should include:
- a public proposal and stable change identifier;
- the problem, scope, and affected domains/requirements;
- security, privacy, rights, and operational impact assessment;
- compatibility classification and migration guidance;
- updated schemas/specifications and conformance fixtures;
- review and decision provenance under the applicable governance process;
- publication of the final version and historical versions;
- a deprecation/retirement statement where relevant.

This pack does not choose a voting mechanism, token role, DAO, foundation structure, or final governance composition. It requires only that the normative process be open, versioned, reviewable, and independent of one implementation's release cadence.

Implementations should publish supported protocol/profile versions and known limitations. An implementation release must not silently change protocol semantics without updating its conformance declaration.

### 20.13 First-release recommendation and staged adoption

**Recommended architecture direction:**

1. Treat Contract 6 and the canonical domain contracts as the semantic foundation; do not invent a parallel set of canonical records inside the protocol.
2. Define separate version identifiers for protocol specifications, record schemas, artifact/package formats, capability profiles, and implementations.
3. Adopt additive compatibility by default, explicit handling of unknown critical extensions, and documented breaking-change/migration rules.
4. Define a minimal negotiation/capability declaration sufficient for clients and independent operators to identify supported operations.
5. Support role-specific independent operation; do not require every participant to run a full node or implement every role.
6. Make participant/service announcements attributed, time-qualified, freshness-aware, and explicitly non-authoritative.
7. Support multiple independent discovery sources and portable exports; no mandatory first-party bootstrap or registry.
8. Exchange canonical records, evidence references, index projections, and artifact/storage references while preserving domain ownership and source context.
9. Use bounded, incremental exchange and reconciliation semantics; no global instantaneous consistency or global consensus requirement.
10. Require local artifact verification and explicit disclosure of stale/partial/offline knowledge.
11. Publish open role-specific conformance profiles, fixtures, and adversarial test cases; keep third-party certification optional.
12. Keep protocol semantics independent of HTTP API versioning and transport selection. Existing Section 17 HTTP/JSON recommendation remains a first external API candidate, not the wire-protocol decision for all peer communication.
13. Defer full P2P synchronization, DHT/peer-routing selection, global shared-state replication, consensus, mandatory event brokers, blockchain identity, and token-gated participation.

This is a design recommendation and staged adoption direction, not approval to implement a specific network stack or claim that a decentralized network currently operates.

### 20.14 Open technical decisions

The following remain open for later evidence-based comparison:
- normative protocol version syntax and release lifecycle;
- exact negotiation message and downgrade-protection design;
- canonical wire/message encoding and schema composition;
- extension namespace and criticality conventions;
- participant/service identifier and endpoint-description formats;
- discovery source, bootstrap, peer referral, and routing mechanisms;
- identity/key evidence and endpoint binding mechanisms;
- record synchronization, snapshot, cursor, and reconciliation formats;
- event/notification transport and replay protection;
- artifact transfer and resumability profiles;
- authorization and delegated capability representation across operators;
- operator independence evidence and shared-failure-domain assessment;
- profile-specific resource limits and conformance thresholds;
- optional certification/attestation governance and assurance levels;
- protocol support windows and retirement policy.

No transport, message encoding, peer-discovery technology, consensus system, global identity mechanism, or implementation framework is selected.

### 20.15 Conformance and adversarial cases

Any future protocol implementation and independent operator ecosystem must demonstrate:

1. Protocol, record-schema, artifact-format, capability-profile, and implementation versions are represented independently.
2. A client can negotiate a mutually supported protocol version without assuming that the newest version is supported.
3. An unsupported optional capability does not block unrelated base protocol operations.
4. A downgrade that removes a required security/integrity property is rejected or explicitly surfaced.
5. Unknown optional fields survive safe round-trip exchange where the format permits.
6. Unknown critical fields/extensions are not silently ignored.
7. A field's meaning cannot be changed under an additive-compatible version declaration.
8. A deprecated version has visible status and migration guidance.
9. A client can distinguish a self-asserted conformance profile from independently tested evidence.
10. A storage-only operator can participate without implementing archive admission, indexing, or governance roles.
11. An independent index can be exported and rebuilt without the official Hub.
12. A verifier can inspect supplied artifacts and evidence offline and state the limits of stale trust/revocation information.
13. An endpoint change does not silently change participant identity or erase prior identity evidence.
14. An expired/stale service announcement is not presented as current availability.
15. A peer announcement is not promoted automatically into canonical identity, preservation, or integrity evidence.
16. A receiver preserves source, revision, scope, and time context for exchanged records and observations.
17. Duplicate and reordered messages do not create duplicate canonical operations or erase history.
18. Conflicting observations remain attributable and visible; peer count and first-arrival order do not decide canonical truth.
19. A network partition permits safe local progress while exposing incomplete or conflicting knowledge.
20. Reconnection and reconciliation preserve delayed observations and do not assume a global event order.
21. A malicious peer cannot use oversized or deeply nested messages to bypass resource limits.
22. Replay or cross-context reuse of an operation request is detected or safely deduplicated.
23. A Sybil cluster is not represented as independent operator diversity solely by its number of identities.
24. A gateway/relay cannot make an unverified transformation appear to be an end-to-end verified result.
25. Unauthorized requests do not disclose restricted record existence or evidence beyond permitted scope.
26. Artifact chunks returned by different peers are assembled and checked against the exact applicable integrity scope.
27. A peer's successful response is not confused with completed retrieval, preservation, or verification.
28. An unavailable discovery source does not make other independent sources unusable.
29. The protocol remains usable without a mandatory official Hub, registry, gateway, or first-party bootstrap service.
30. Independent implementations can run the conformance suite without proprietary SDKs or exclusive official infrastructure.
31. A protocol upgrade does not silently reinterpret previously recorded canonical records or evidence.
32. A local operator policy restriction is reported as local policy, not misrepresented as a universal protocol prohibition.

### 20.16 Relationship to existing requirements and decisions

This pack refines, but does not replace:
- PRT-001 through PRT-006: independent operation, open semantics, authority separation, compatibility, partial connectivity, and conformance;
- IDX-001 through IDX-005: independent indexes, provenance, freshness, export/rebuild, and index integrity;
- SEC-001 through SEC-010: authorization, disclosure, untrusted inputs, abuse resistance, and evidence handling;
- IDV-001 through IDV-007: identity, provenance, signatures, verification, and key lifecycle;
- STR-001 through STR-009: storage/retrieval independence, replication evidence, and continuity;
- UX-001 through UX-006: equivalent Hub/CLI semantics, independent verification, and user-facing uncertainty;
- EVD-001 through EVD-008: source attribution, temporal context, conflict, and evidence lineage.

It also preserves the existing decisions that:
- canonical IDs, byte digests, CIDs, and provider locations are distinct;
- canonical record authority remains with the owning domain;
- corrections and conflicts preserve history;
- index projections are rebuildable and non-authoritative;
- D-04 storage adapters remain replaceable;
- local verification does not require the official Hub when sufficient local inputs are available;
- protocol participation does not imply global consensus or universal trust.

No new requirement identifiers are introduced in this pack. OTD-004 and OTD-008 remain open at the technology-selection level; their semantic constraints and recommended compatibility posture are now more precisely bounded.

### 20.17 Primary references and evidence boundary

The design direction is consistent with the general principles found in:
- RFC 9110, HTTP Semantics, for explicit protocol semantics and version-independent method behavior at the HTTP boundary;
- RFC 9457, Problem Details for HTTP APIs, for machine-readable error reporting at the API boundary;
- OpenAPI Specification, for describing HTTP API surfaces independently of domain authority;
- AsyncAPI Specification, for describing message-driven interfaces without mandating a broker;
- RFC 8785, JSON Canonicalization Scheme, RFC 8949, CBOR, and JSON Schema 2020-12, as candidate record/serialization technologies already identified in Section 15;
- The Update Framework (TUF), as a reference for explicit roles, versioning, expiry, and rollback protection—not as a complete Tessera protocol;
- in-toto and DSSE, as reference approaches for attributable evidence and attestations—not as a finalized protocol envelope.

These references are candidates or conceptual references, not a selection of the Tessera wire protocol or implementation stack. No interoperability test, peer-network deployment, live discovery experiment, security audit, load test, or independent operator assessment was performed in this pack.

## 21. Deployment Topology, Observability & Operational Service Levels Decision Pack

**Status:** Final planned architecture decision pack before technology comparison. This section defines deployment boundaries, operational responsibilities, observability, recovery expectations, and honest service-level reporting. It does not select hosting vendors, cloud providers, orchestration platforms, monitoring products, database products, or numeric service-level objectives.

**Closure intent:** Sections 12–21, together with the requirements, context, domain, threat, lifecycle, and contract documents, form the architecture baseline for the next technology-comparison stage. Further architecture packs are not planned by default. A narrowly scoped amendment is justified only if a concrete contradiction, missing acceptance constraint, or technology decision blocker is discovered during comparison or validation. The existence of an interesting adjacent topic is not sufficient reason to open another phase.

### 21.1 Scope and governing principles

The purpose of this pack is to translate the accepted logical architecture into a practical operating model without prematurely choosing infrastructure.

The design must preserve these principles:

1. Logical domain ownership does not imply one process, container, service, or deployment per domain.
2. The first usable Model Hub + CLI release should have a small operational footprint and avoid distributed-system complexity without a demonstrated need.
3. First-party hosted services may provide convenience and initial coordination, but must not become mandatory trust or availability dependencies for independent compatible operation.
4. Hub and CLI retain equivalent domain semantics; local verification and portable records remain usable without the official Hub when required inputs are available.
5. Canonical records, derived indexes, model artifacts, operational telemetry, and backups remain distinct data classes with distinct authority and recovery rules.
6. Failures are reported at the scope actually affected. A failed interface, index, provider, or deployment unit must not be presented as total network failure.
7. Service-level statements must be measurable, scoped, time-bounded, and supported by observed evidence. No absolute availability or permanence guarantee is implied.
8. Security, privacy, rights, and disclosure constraints apply to logs, metrics, traces, backups, incident records, and diagnostics—not only user-facing data stores.

### 21.2 Deployment units and recommended first-release topology

**Recommended first-release deployment grouping:**

| Deployment unit | Responsibilities that may be colocated | Required boundary |
|---|---|---|
| User clients | Hub web application and CLI distribution | Clients do not own canonical records or bypass domain authorization. CLI retains local inspection and verification capabilities. |
| First-party application unit | Domain/application orchestration; intake workflows; identity/evidence operations; archive curation; API adapters; authorization enforcement | Logical domain ownership remains explicit. Internal module boundaries and domain interfaces remain testable. No shared unrestricted mutation of another domain's records. |
| Canonical persistence unit | Transactional canonical operational records and append-preserving history | Only owning domain operations can make authoritative changes. Backup/export and recovery are independently testable. |
| Discovery/index unit | Search and browse projections, snapshots, freshness and coverage state | Derived and replaceable. Rebuildable from eligible canonical sources; its outage does not destroy canonical records. |
| Artifact transfer and preservation unit | D-04 coordinator, storage/retrieval adapters, transfer workers, integrity checks, preservation observations | Provider-specific operations are isolated. Large artifacts are not routed through ordinary metadata/API paths. Local verification remains independent. |
| Operational support unit | Metrics, logs, traces, alerting, incident records, backup orchestration | Must not become a source of canonical domain truth. Telemetry disclosure and retention are controlled. |

These are logical deployment groupings, not a mandate for six separate servers or services. In a first deployment, the application, canonical persistence, and index may be hosted with a small number of managed components, provided their data and authority boundaries are maintained. The D-04 transfer workers may be separate when long-running transfers, resource isolation, or provider credentials justify it.

**Recommended topology progression:**

- **Initial usable release:** one modest first-party application deployment, transactional canonical persistence, a replaceable search/index component, and separately managed artifact-transfer/storage adapters. Hub and CLI use the same application/domain contracts. A local verification path is available independently.
- **Early operational growth:** isolate resource-intensive intake inspection and artifact transfer; add independent index and storage operators; introduce redundancy only where measured availability, recovery, or isolation requirements justify it.
- **Network expansion:** allow independent operators to run compatible archive, index, storage/retrieval, and verifier roles. First-party endpoints become one set of optional endpoints among others.
- **Long-term ecosystem:** multiple operators and implementations can interoperate through the protocol and published conformance profiles. This does not require every operator to run every role or synchronize all state globally.

Do not begin with mandatory microservices, Kubernetes, a message broker, a distributed database, multi-region active-active writes, or a full P2P mesh. Each adds operational failure modes and should be justified by measured need.

### 21.3 Deployment boundaries, trust zones, and secrets

Deployment boundaries should follow risk and operational characteristics, not merely the twelve logical domain names.

Recommended separation:
- Public client/API ingress from internal persistence and administrative operations.
- Untrusted intake parsing and package inspection from privileged application control and canonical persistence.
- Large artifact transfer workers from ordinary request-serving capacity.
- Storage-provider credentials from archive-curation and protocol-governance authority.
- Index/search infrastructure from canonical write paths.
- Operational administration from public user and operator interfaces.
- Production secrets from development/test environments and build pipelines.

Minimum controls:
1. Apply least privilege to processes, service identities, credentials, and operator roles.
2. Scope provider credentials to the required storage operation and target; rotate and revoke them through an auditable process.
3. Do not expose database administration, worker control, internal metrics, or debug endpoints publicly by default.
4. Treat uploaded archives, manifests, metadata, remote records, and provider responses as untrusted input.
5. Keep parsing and inspection bounded by file size, nesting, CPU, memory, time, concurrency, and decompression limits.
6. Separate secret material from logs, traces, crash reports, and diagnostic exports.
7. Make deployment configuration and security-relevant changes attributable and reviewable.
8. Ensure that a compromise of a convenience service does not grant universal authority over independent operators or copies.

No specific container, VM, hardware isolation, secrets manager, identity provider, or network segmentation product is selected.

### 21.4 Operational ownership and responsibility

Operational responsibilities must be explicit even when one organization initially performs several roles.

| Responsibility | Accountable operational role | Required evidence |
|---|---|---|
| Application deployment and release | Application operator | Release identity, configuration/version, deployment result, rollback record |
| Canonical persistence and recovery | Persistence operator under owning-domain controls | Backup status, restore tests, transaction/recovery evidence, integrity checks |
| Index freshness and rebuild | Index operator | Source watermark/revision, lag, coverage, rebuild generation and omissions |
| Artifact transfer and provider integration | D-04 operator/adapter owner | Operation references, provider response, transfer status, verification outcome |
| Preservation monitoring and recovery | Preservation operator, with archive-level reporting by D-01 | Copy observations, integrity/retrieval checks, degradation and recovery history |
| Security incident handling | Designated security response authority | Scope, timeline, evidence preservation, containment and remediation record |
| Protocol compatibility | D-05 specification/conformance maintainers; each implementation operator for its own support | Supported versions/profiles, test suite version, known limitations |
| User support and status communication | Product/service operator | User-visible incident/status statements with scope and timestamps |

A role assignment does not grant ownership of records outside that role. The first-party organization may initially operate several components, but its operational convenience must not be represented as decentralized independence.

### 21.5 Observability model

Observability must answer four questions:
- Is the component functioning?
- Which workflow or operation is affected?
- What evidence supports the reported status?
- What user, artifact, provider, or privacy scope may be exposed by the diagnostic data?

Use three complementary telemetry classes:

**Metrics**
- Request/operation volume, success, partial, pending, conflict, denied, timeout, and failure rates.
- Latency distributions by operation class, not only aggregate request latency.
- Queue depth, age of oldest pending operation, worker saturation, and retry rates.
- Intake parsing resource use and rejected/limited input counts.
- Canonical persistence health, transaction failures, backup age, and restore-test status.
- Index freshness lag, coverage, rebuild status, and source unavailability.
- Artifact transfer throughput, completion/partial rates, retry counts, integrity mismatches, and provider-specific failures.
- Preservation observation age, retrieval-check outcomes, copy diversity evidence, and unresolved recovery gaps.
- Security events such as repeated authorization failures, malformed input, rate limiting, and suspected replay/abuse.

**Structured logs**
- Operation reference, component/domain, outcome, error class, source/provider reference where disclosure permits, and relevant timing.
- Record or artifact references only where operationally necessary and policy-permitted.
- No passwords, tokens, private keys, signed authorization material, raw restricted artifact content, or unnecessary personal data.
- Explicit redaction and retention rules; logs are not a shadow archive of private evidence.

**Distributed traces/correlation**
- Correlate a workflow across client, application, domain operation, worker, and provider adapter using opaque correlation/operation references.
- Preserve causal links for retries and asynchronous work.
- Do not treat trace ordering as canonical event ordering or proof of a domain state transition.
- Prevent trace attributes from leaking secrets, restricted identifiers, or sensitive user behavior.

Telemetry must be useful even if the primary observability vendor is unavailable. Exportable operational records and documented metric meanings should avoid lock-in to one monitoring service.

### 21.6 Health, readiness, and status semantics

Do not reduce the entire system to a single green/red health indicator.

Expose separate health dimensions:
- **Process health:** the process is running and responsive.
- **Readiness:** the component can safely accept the class of work it claims to support.
- **Dependency health:** required dependencies are reachable or an explicitly supported degraded mode is active.
- **Workflow health:** critical user workflows are completing within their measured expectations.
- **Data freshness:** indexes, observations, and cached views are current enough for their stated purpose.
- **Preservation health:** evidence-backed state of copies, integrity checks, retrieval checks, and unresolved gaps.
- **Protocol compatibility:** supported versions/profiles and current conformance status for the implementation.
- **Security posture:** known material incidents, unsupported components, and unresolved high-severity findings where disclosure is appropriate.

A component may be process-healthy while a workflow is degraded. A service may be unavailable while independent copies, indexes, or verifiers remain operational. User-facing status must identify the affected scope and avoid implying global network state from one operator's view.

Health endpoints should not disclose sensitive configuration, dependency credentials, internal topology, or detailed vulnerability information.

### 21.7 Service-level objectives and honest availability reporting

**Recommendation:** establish service-level indicators and collect baseline measurements before committing to numeric service-level objectives or service-level agreements.

Initial indicator families:

| Service/workflow | Candidate indicator | Important qualification |
|---|---|---|
| Hub/API access | Successful authorized requests and latency by operation class | Exclude or separately classify user errors, denied requests, and unsupported operations |
| CLI/local verification | Completion of local checks and reproducibility across supported environments | Must distinguish checks possible offline from checks requiring fresh external evidence |
| Intake | Submission acceptance, validation completion, and pending-case age | Upload receipt is not validation or archive admission |
| Canonical record operations | Availability and correctness of authoritative reads/writes | Index availability is not a substitute for canonical record availability |
| Discovery | Query success, freshness lag, coverage, and partial-source rate | Search results are index-specific, not globally complete |
| Artifact retrieval | Complete retrieval rate, latency/throughput, and integrity-verification success | Report by artifact size/class and source; a provider response is not verified download |
| Preservation | Age and outcome of integrity/retrieval observations; known copy gaps and recovery time | No finite observation proves permanent availability |
| Protocol interoperability | Conformance suite results and supported-version coverage | Self-asserted support is not independent certification |

Rules:
1. Define each indicator's measurement boundary, denominator, exclusions, and data source.
2. Publish the observation period and measurement vantage point.
3. Separate first-party service objectives from network/ecosystem observations.
4. Report partial, stale, restricted, and unknown outcomes instead of excluding them in a way that makes reliability appear better than it is.
5. Do not promise global availability, permanent preservation, zero data loss, censorship resistance in every jurisdiction, or universal retrieval.
6. Set numeric targets only after representative workload, user expectations, provider dependencies, budget, and operational capacity are measured.
7. A service-level objective is an operational target, not a guarantee that independent operators or external networks meet the same target.
8. Any public commitment must identify the responsible operator and the remedy/limitations if the target is missed.

No uptime percentage, RPO, RTO, retrieval latency, retention duration, or durability SLA is finalized here.

### 21.8 Backup, restore, disaster recovery, and continuity

Backup and recovery must follow data authority and data class.

| Data class | Recovery approach | Required validation |
|---|---|---|
| Canonical records and append-preserving history | Encrypted, access-controlled backups plus portable exports where permitted | Restore into an isolated environment; validate record integrity, history, ownership, and revision continuity |
| Index projections and search state | Rebuild from eligible canonical sources; snapshots may reduce recovery time | Rebuild test, source coverage report, freshness/watermark verification |
| Artifact bytes | Independent preservation copies and provider-neutral retrieval paths; backups are additional evidence, not the only preservation plan | Retrieve and verify exact bytes against canonical integrity references |
| Adapter/provider coordination state | Back up operational references and pending operation state; reconstruct from provider evidence where possible | Reconcile in-flight/ambiguous operations without duplicate charges or false completion |
| Configuration and deployment definitions | Versioned, reviewed, reproducible configuration and release artifacts | Restore a known deployment and verify secret separation |
| Secrets and credentials | Separate encrypted recovery and rotation procedures with restricted custody | Controlled recovery exercise and post-recovery rotation where appropriate |
| Logs, metrics, and traces | Retain according to operational/security purpose and disclosure policy | Verify retention, access control, and deletion/expiry behavior |

Recovery rules:
- Define recovery objectives separately for each data class and workflow; do not assume one RPO/RTO fits everything.
- Test restoration, not merely backup creation.
- Preserve canonical record history and evidence lineage through recovery.
- Treat stale or missing provider state as unknown until reconciled.
- Do not replay an uncertain external operation blindly; query or inspect its authoritative operation/provider reference first.
- Recovered artifact copies are not integrity-checked until verification completes.
- Keep disaster-recovery credentials and procedures independent enough to remain usable when the primary deployment is compromised or unavailable.
- Document the limits of recovery where all independent copies or required keys have been lost.

### 21.9 Incident response, change management, and capacity

Operational procedures should cover:
- service degradation and dependency outages;
- suspected compromise of credentials, signing keys, or operator endpoints;
- malformed or malicious intake and resource exhaustion;
- data corruption, integrity mismatch, and preservation-copy loss;
- unauthorized disclosure or access-control failure;
- incompatible release or protocol-version deployment;
- backup failure and unsuccessful restore;
- provider exit, price change, or retrieval-path degradation.

For each incident class, define detection signals, containment authority, evidence preservation, user/operator communication, recovery validation, and post-incident correction. Incident response must not introduce an unbounded emergency authority over canonical archive records or independent copies.

Changes to application, schemas, protocol profiles, storage adapters, and operational configuration should be separately identifiable. Use staged rollout and rollback where safe. A rollback must not silently roll back canonical history or erase already observed external side effects. Database/schema migrations require tested forward and recovery procedures; some migrations may be forward-only and must say so.

Capacity planning should measure:
- model/artifact size distributions and archive growth;
- upload/download bandwidth and egress costs;
- concurrent intake and inspection resource use;
- storage and index growth;
- retrieval demand and hot/cold access patterns;
- replication, integrity-check, and repair workload;
- backup size, restore time, and retention cost;
- operator support and incident-response burden.

Apply quotas and admission controls to protect shared resources, but distinguish local service limits from protocol-wide eligibility or archive-admission policy.

### 21.10 First-release operational acceptance criteria

Before calling the first release operationally ready, demonstrate at minimum:

1. Hub and CLI use equivalent domain outcomes for the five first-release workflows.
2. Local artifact verification works without the official Hub when the required artifact, manifest, integrity reference, and trust material are locally available.
3. Loss of the first-party index does not destroy canonical records and an eligible index can be rebuilt.
4. Loss of one storage provider is visible and does not invalidate independent copies or canonical artifact identity.
5. Long-running intake, transfer, and preservation operations survive client disconnection and can be reconciled after restart.
6. A timeout after an external side effect does not trigger blind duplicate execution.
7. Partial, stale, conflicting, denied, unavailable, and integrity-failure outcomes remain distinguishable in telemetry and user-facing status.
8. Resource limits are enforced on untrusted intake and remote protocol messages.
9. Logs, metrics, traces, backups, and incident exports do not expose secrets or restricted content beyond their authorized purpose.
10. Canonical records can be restored from backup and validated without relying on the search index.
11. Artifact recovery is followed by local integrity verification before it is reported as verified.
12. At least one documented degraded-mode exercise covers an unavailable Hub or index and one covers an unavailable storage/retrieval provider.
13. Backup restoration and operational credential recovery have been exercised, not merely documented.
14. Service indicators can be measured and their scope, exclusions, and freshness are documented.
15. Public status language does not imply global network health or permanent availability from first-party monitoring alone.
16. Independent operators can understand the published operational and compatibility requirements without access to private first-party infrastructure.

These are architecture acceptance criteria. They are not evidence that the current implementation already passes them.

### 21.11 Open technical decisions retained for the technology-comparison stage

The following choices should be compared after the complete workflow and operational constraints are considered:
- initial hosting model and deployment provider, including self-managed versus managed components;
- process/container/VM packaging and isolation approach;
- application runtime and deployment/release mechanism;
- canonical database product and backup/restore tooling;
- index/search product and rebuild strategy;
- worker/queue execution mechanism for long-running tasks, without assuming a mandatory broker;
- metrics/logging/tracing standards and observability stack;
- secrets management, access control, and operational identity mechanisms;
- backup encryption, custody, retention, and recovery tooling;
- artifact transfer workers and storage-adapter deployment model;
- health/readiness/status endpoint conventions;
- staged rollout, migration, rollback, and incident tooling;
- measured initial service objectives and capacity/cost thresholds.

These are implementation decisions, not reasons to create another strategic architecture phase. Each comparison must trace back to the workflows, requirements, threat cases, domain contracts, and this operational pack.

### 21.12 Final architecture baseline closure criteria

The architecture baseline is ready to move into technology comparison when the following are true:

- The first-release scope and five essential workflows are explicit.
- Domain ownership, trust boundaries, and cross-domain contracts are defined.
- Canonical identities, records, evidence, integrity, provenance, and lifecycle distinctions are explicit.
- Storage, retrieval, preservation, and migration semantics are defined independently of providers.
- Hub/CLI/API semantics and local verification boundaries are defined.
- Protocol compatibility and independent operator roles are bounded without prematurely choosing a network stack.
- Threats, failure modes, recovery principles, and disclosure constraints are documented.
- Deployment groupings and operational acceptance criteria are clear enough to compare implementation options.
- Remaining technical decisions are visible in the OTD/open-decision lists and can be evaluated against shared criteria.
- No unresolved strategic contradiction prevents a technology choice.

**What happens next is not another architecture pack.** The next activity is a consolidated technology comparison against the existing OTD register and the criteria in Section 14. The comparison should group dependent choices, identify hard gates, present viable alternatives and trade-offs, recommend a coherent first-release stack, and leave only evidence-dependent choices open. It must not turn every implementation detail into a new architecture phase.

A narrowly scoped architecture amendment may be made only if technology comparison reveals a concrete semantic gap or contradiction that cannot be resolved within the existing decisions. Otherwise, the architecture-design phase is closed.

### 21.13 Status and limitations

This pack defines a recommended operational architecture and acceptance baseline. It is not a deployment plan, vendor selection, production readiness review, business continuity certification, security audit, capacity test, or proof of service availability.

No hosting provider, database, search engine, orchestration platform, monitoring product, numeric SLO/SLA, RPO/RTO, or production topology has been selected. No deployment, backup restoration, failover exercise, load test, or incident-response exercise was performed in this pack.
