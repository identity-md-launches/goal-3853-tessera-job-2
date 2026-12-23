# Tessera — Requirements Taxonomy & Traceability Matrix

**Status:** Initial requirements baseline  
**Version:** 0.1  
**Decision state:** Requirements are derived from accepted strategic decisions. Priority and verification approaches are initial architecture recommendations. They do not approve a specific implementation or technology.

**Companion document:** `docs/architecture/architecture-baseline.md`

## 1. Purpose and interpretation

This document translates Tessera's accepted strategic direction into an initial set of architectural and product requirements. It establishes stable requirement identifiers so that later design decisions, implementation work, tests, and reviews can trace back to the strategy.

This is a structured first baseline, not a claim that every sentence in the strategy has already been decomposed into a complete requirement. Requirements will be refined, split, merged, or retired as evidence and architecture work progress. Changes must preserve traceability and explain their rationale.

## 2. Requirement classification

Keep four kinds of statements separate:

| Classification | Meaning | Approval status |
|---|---|---|
| **SD — Strategic Decision** | A direction explicitly accepted in the strategy documents. | Accepted at strategy level. |
| **AR — Architectural Requirement** | A necessary or strongly implied system property derived from one or more accepted decisions. | Included in this baseline; subject to refinement and validation. |
| **DP — Design Proposal** | A suggested way to organize or satisfy requirements. | Not approved merely by appearing here. |
| **OTD — Open Technical Decision** | A technology, protocol, algorithm, schema, or operational choice that remains unresolved. | Must be evaluated later against requirements. |

A requirement is not a technology choice. For example, "support multiple independent retrieval paths" is a requirement; selecting a particular storage network or transport is an open technical decision.

## 3. Priority model

Priority describes when the requirement must be addressed in the architecture and delivery plan, not whether it is strategically important.

- **P0 — Foundational:** must shape the initial architecture and its trust/data boundaries. Deferring it risks fundamental redesign or loss of the project's defining properties.
- **P1 — First usable product:** needed for a credible initial Hub/CLI workflow or the minimum safe preservation lifecycle.
- **P2 — Network and ecosystem expansion:** important for independent operators, broader decentralization, and long-term resilience; may be delivered incrementally after the first usable product.
- **P3 — Long-term capability:** strategic direction that should not be blocked by the initial product, but whose future compatibility must not be needlessly foreclosed.

Priority is provisional. A P2 capability may still impose a P0 architectural constraint.

## 4. Strategic source register

The source keys below refer to accepted decisions and sections in the strategy documents, not to new decisions introduced by this matrix.

| Source key | Strategic source |
|---|---|
| **S-01** | Decentralization-first infrastructure; no mandatory Tessera-operated central service; independent nodes and implementations. |
| **S-02** | Core Model Collection and Historical Registry; balanced historical and representative preservation. |
| **S-03** | Separation of preservation, discovery, distribution, access, and execution. |
| **S-04** | Artifact, model, version, and derivative identity; provenance and historical references. |
| **S-05** | Integrity verification, release authenticity, publisher evidence, and independent verification. |
| **S-06** | Metadata portability, knowledge stewardship, migration, recovery, and long-term interpretability. |
| **S-07** | Storage/provider/network independence; replication, retrieval, resilience, and continuity. |
| **S-08** | Hub and CLI usability; inclusive access, user autonomy, and provider neutrality. |
| **S-09** | Model execution as a long-term capability separate from Core Archive preservation. |
| **S-10** | Identity, privacy, authentication, authorization, key management, and zero-trust security. |
| **S-11** | Open protocol specifications, compatibility, conformance, and independent implementations. |
| **S-12** | Governance separation, capture resistance, accountability, and institutional continuity. |
| **S-13** | Evidence integrity, provenance, uncertainty, disagreement, and independent reassessment. |
| **S-14** | Scientific evaluation, reproducibility, model behavior history, and research integrity. |
| **S-15** | Rights, licensing, contributor recognition, privacy, and jurisdictional constraints. |
| **S-16** | Sustainable preservation economics, funding diversity, and independence from speculative or execution revenue. |
| **S-17** | Historical, linguistic, geographic, cultural, and knowledge diversity in archive representation. |
| **S-18** | Accessibility, equitable participation, education, and public benefit. |
| **S-19** | Software supply-chain, cryptographic, runtime, and toolchain independence. |
| **S-20** | Peer communication, time, shared-state, computation, and verification independence. |

The source of truth for the full wording and qualifications remains the strategy documents. These short keys are navigation aids, not substitutes for them.

## 5. Requirements taxonomy

The initial taxonomy is:

1. **ARCH — Archive identity and preservation**
2. **ART — Artifact intake, packaging, and completeness**
3. **IDV — Identity, provenance, and release verification**
4. **STR — Storage, replication, retrieval, and continuity**
5. **PRT — Protocol, interoperability, and independent operation**
6. **IDX — Discovery and indexing**
7. **UX — Hub, CLI, accessibility, and user autonomy**
8. **SEC — Security, privacy, and authorization**
9. **EVD — Evidence, knowledge, and evaluation**
10. **EXE — Model execution and compute ecosystem**
11. **GOV — Governance and institutional continuity**
12. **ECO — Economics and sustainability**

## 6. Initial requirements traceability matrix

### 6.1 Archive identity and preservation (ARCH)

| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| ARCH-001 | The system shall distinguish the Core Model Collection, containing artifacts actually preserved, from the Historical Registry, which may contain records without retained or redistributable model files. | S-02, S-03 | P0 | Inspect record types and user-facing states; test that registry-only records never imply file availability. |
| ARCH-002 | Every preserved model shall have a stable logical identity independent of its current name, publisher, hosting platform, and storage location. | S-04 | P0 | Move or mirror an artifact and verify identity continuity; test historical aliases and references. |
| ARCH-003 | Each model release/version shall be distinguishable from other versions, and derivatives shall have their own identities with explicit relationships to their sources. | S-04 | P0 | Test version and derivative graphs; verify that derivative metadata and status are not silently inherited. |
| ARCH-004 | Preservation status, retrieval availability, integrity status, provenance status, redistribution permission, and execution capability shall be represented as distinct properties. | S-02, S-03, S-05, S-15 | P0 | State-model review and negative tests for invalid status conflation. |
| ARCH-005 | The archive shall preserve historical records and corrections without silently overwriting prior states or erasing material evidence. | S-06, S-13 | P0 | Replay record history; verify correction lineage and historical export. |
| ARCH-006 | Core Archive selection and preservation records shall retain the rationale, evidence, and relevant uncertainty behind decisions. | S-02, S-13, S-17 | P1 | Audit sample decisions from evidence to recorded rationale; test export and later reassessment. |
| ARCH-007 | Archive representation shall support historical significance and ecosystem diversity rather than relying only on popularity, current demand, or commercial prominence. | S-02, S-17 | P1 | Review selection cases across dimensions; inspect coverage and documented gaps without imposing unapproved quotas. |

### 6.2 Artifact intake, packaging, and completeness (ART)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| ART-001 | Intake shall capture the artifact files and the available metadata, provenance, version, source, licensing, and release context as separate evidence-bearing fields. | S-04, S-05, S-15 | P1 | Intake fixtures with complete, partial, conflicting, and missing metadata. |
| ART-002 | The system shall distinguish model weights from associated components and dependencies needed to interpret or use a release, including configurations, tokenizers, adapters, code, and documented external dependencies where applicable. | S-06, S-14, S-19 | P1 | Completeness checks against representative model packages; report missing or external components. |
| ART-003 | Original artifacts shall remain distinguishable from converted, quantized, repackaged, reconstructed, or otherwise derived artifacts; intake and migration records shall preserve source-byte identity, transformation lineage, and known completeness gaps without silently replacing the source. | S-04, S-06, S-19 | P0 | Transformation and migration lineage tests; verify originals and completeness gaps remain explicit. |
| ART-004 | Intake shall not infer redistribution permission from public availability, publisher disappearance, or successful download. | S-15 | P0 | Rights-state tests for unknown, restricted, conflicting, and permissive licenses. |
| ART-005 | The system shall represent incomplete, unavailable, restricted, or externally dependent components explicitly rather than implying package completeness. | S-06, S-14, S-15 | P1 | Incomplete-package fixtures and user-facing disclosure review. |

### 6.3 Identity, provenance, and release verification (IDV)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| IDV-007 | Publisher key compromise, revocation, transition, and recovery claims shall be represented as scoped historical events without erasing earlier evidence. | S-05, S-10, S-19 | P1 | Key compromise, revocation, and transition simulations with historical verification. |
| IDV-001 | The system shall keep model identity, version identity, artifact identity, publisher identity, and storage location conceptually and operationally distinct. | S-04, S-05 | P0 | Identity-model review; relocation, republishing, and mirror test cases. |
| IDV-002 | File integrity evidence shall be distinct from publisher authenticity, release authorization, licensing, and behavioral safety claims. | S-05, S-15 | P0 | Adversarial test matrix showing that one successful check cannot satisfy unrelated claims. |
| IDV-003 | Publisher claims, signatures, attestations, checksums, and independent verification results shall retain their source, scope, time context, and verification status. | S-05, S-13 | P1 | Evidence provenance inspection and export/re-import tests. |
| IDV-004 | The system shall preserve conflicting, missing, expired, unverifiable, or historically valid evidence states rather than collapsing them into a single trusted/untrusted flag. | S-05, S-13 | P1 | Conflicting-evidence fixtures and historical verification tests. |
| IDV-005 | Independent clients shall be able to verify relevant artifact integrity and inspect available provenance/release evidence without relying exclusively on the official Hub. | S-01, S-05, S-11 | P1 | Verification using an independent client/tool and exported records. |
| IDV-006 | The system shall preserve publisher key and identity transition evidence where available, including rotation, loss, compromise, and ownership changes. | S-05, S-10, S-19 | P2 | Simulated key lifecycle and publisher-transition cases. |

### 6.4 Storage, replication, retrieval, and continuity (STR)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| STR-008 | Preservation status shall distinguish declared storage, observed copy, integrity-checked copy, and recently retrievable copy, including the source and freshness of each observation. | S-05, S-07 | P0 | State-transition, stale-observation, and retrieval-evidence tests. |
| STR-009 | Replication and recovery workflows shall record effective-independence evidence or known shared dependencies for copies where that information is available. | S-07, S-12, S-17 | P1 | Correlated-provider and shared-control scenario tests. |
| STR-001 | Core preservation shall not depend on a single storage provider, storage network, gateway, or retrieval path. | S-01, S-07 | P0 | Architecture dependency analysis and provider-outage tests. |
| STR-002 | The system shall distinguish a recorded storage claim or identifier from verified current retrievability of complete artifact data. | S-05, S-07 | P0 | Test unavailable, partial, stale, and corrupt retrieval responses. |
| STR-003 | Preservation records shall represent known copies, operators, last integrity checks, and observed retrieval state with appropriate freshness and uncertainty. | S-05, S-07 | P1 | Preservation-health record tests and stale-observation handling. |
| STR-004 | Replication independence shall account for shared ownership, infrastructure, jurisdiction, or other material common dependencies; nominal provider count alone is insufficient. | S-07, S-12, S-17 | P1 | Failure-domain and operator-dependency simulations. |
| STR-005 | Artifact transfer and recovery shall tolerate interruption and support safe resumption or restart without accepting incomplete or corrupted data as verified. | S-07, S-20 | P1 | Interrupted-transfer, resume, corruption, and recovery tests. |
| STR-006 | Migration and recovery shall preserve identity, provenance, metadata, and historical relationships, and shall record transformations and verification outcomes. | S-06, S-07, S-19 | P1 | Migration round-trip tests and before/after evidence comparison. |
| STR-007 | The system shall support preservation continuity planning and report known gaps; it shall not promise absolute availability or physical survival. | S-07, S-16 | P1 | Failure analysis, recovery exercises, and accuracy review of preservation claims. |

### 6.5 Protocol, interoperability, and independent operation (PRT)

| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| PRT-001 | Core network functions shall not require a Tessera-operated central server or mandatory first-party gateway to remain usable. | S-01, S-11 | P0 | Dependency graph review and first-party service outage tests. |
| PRT-002 | Protocol behavior and data exchange rules shall be specified openly enough to support independent implementations. | S-01, S-11 | P0 | Independent implementation exercise against published conformance cases. |
| PRT-003 | Protocol rules shall be separated from application policies, institutional administration, and individual operator policies. | S-11, S-12 | P0 | Responsibility and authority-boundary review; policy-conflict tests. |
| PRT-004 | Protocol evolution shall preserve compatibility by default where feasible, and breaking changes shall be explicit, justified, versioned, and historically documented. | S-06, S-11, S-19 | P1 | Compatibility test suites and upgrade/downgrade scenarios. |
| PRT-005 | Network operation shall tolerate partial failures, intermittent connectivity, delayed messages, and independent service outages without requiring global instantaneous consistency. | S-07, S-20 | P2 | Partition, delay, reordering, and partial-outage simulations. |
| PRT-006 | Protocol verification and conformance shall not depend exclusively on a proprietary tool or a single official implementation. | S-11, S-19 | P1 | Independent conformance harness and reproducible test vectors. |

### 6.6 Discovery and indexing (IDX)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| IDX-005 | Discovery interfaces shall expose source, freshness, and verification limitations and shall not imply archive admission or availability from index presence alone. | S-05, S-13 | P1 | Poisoned, stale, and conflicting index tests; presentation review. |
| IDX-001 | Models and archival records shall be discoverable through interfaces that are separable from the storage and preservation mechanisms. | S-01, S-03 | P1 | Operate discovery against an independent test archive and vice versa. |
| IDX-002 | Indexes shall be independently buildable, exportable, and replaceable without changing the underlying identity of models or artifacts. | S-01, S-04 | P1 | Rebuild an index from exported records and compare identity resolution. |
| IDX-003 | Discovery results shall distinguish record existence, preservation status, current availability, verification status, and access restrictions. | S-03, S-05, S-15 | P1 | Search-result state tests for every meaningful combination. |
| IDX-004 | Index freshness, source, and known verification limits shall be inspectable; index presence shall not be represented as authoritative proof. | S-05, S-13 | P2 | Stale and conflicting index tests; user-facing wording review. |

### 6.7 Hub, CLI, accessibility, and user autonomy (UX)

| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| UX-001 | A user shall be able to complete the essential supported publish, discover, retrieve, and verify workflows without understanding underlying decentralized infrastructure details. | S-08, S-18 | P1 | Task-based usability testing with non-specialist users. |
| UX-002 | The Hub shall be a replaceable client and shall not be the exclusive route to model records, retrieval, or verification. | S-01, S-08 | P0 | Complete equivalent workflows through independent clients. |
| UX-003 | CLI and machine-readable interfaces shall expose the same underlying integrity and provenance rules as the Hub rather than creating weaker parallel semantics. | S-08, S-11 | P1 | Cross-client conformance tests on shared fixtures. |
| UX-004 | The product shall distinguish local operations from actions involving external providers, remote services, or third parties. | S-08, S-10 | P1 | UI and command-output review; network-observation tests. |
| UX-005 | Users shall retain meaningful choice among compatible providers and tools, with export and portability for resources under their control. | S-01, S-08 | P1 | Provider substitution and user-data export tests. |
| UX-006 | Essential workflows shall offer accessible paths for users with different technical abilities; CLI shall not be a prerequisite where a usable interface is feasible. | S-08, S-18 | P1 | Accessibility review and moderated usability tests. |

### 6.8 Security, privacy, and authorization (SEC)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| SEC-008 | Every externally supplied artifact, metadata object, protocol message, and provider response shall be processed under explicit resource limits appropriate to its operation. | S-10, S-20 | P0 | Oversized, deeply nested, malformed, and adversarial-input tests. |
| SEC-009 | Security-sensitive parsing and inspection shall not require execution of submitted artifact code; risky processing shall be isolated from unrelated secrets and privileged operations. | S-05, S-10, S-19 | P0 | Architecture review, isolation tests, and malicious-package fixtures. |
| SEC-010 | User-facing and machine interfaces shall disclose material data transfers to external services and shall not transmit user-controlled private data beyond the authorized operation. | S-10, S-18 | P1 | Network-observation and consent-boundary tests. |
| SEC-001 | The architecture shall assume that participants, nodes, services, indexes, and providers may be faulty, compromised, dishonest, or unavailable. | S-01, S-10, S-20 | P0 | Threat-model coverage review and adversarial test plan. |
| SEC-002 | Identity, authentication, and authorization shall be separate concepts; possession of a key or control of an identity shall not imply unrestricted authority. | S-10 | P0 | Authorization boundary tests and capability misuse cases. |
| SEC-003 | Permissions and delegated capabilities shall be limited by scope and purpose, and where applicable by duration and revocation state. | S-10 | P1 | Least-privilege and delegation-expiry tests. |
| SEC-004 | Privacy-preserving participation and data minimization shall be supported; public participation shall not require a permanent real-world identity by default. | S-10, S-18 | P1 | Data-flow privacy review and anonymous/pseudonymous participation tests. |
| SEC-005 | Sensitive evidence and personal data shall have explicit disclosure boundaries; preservation shall not automatically imply public access. | S-10, S-13, S-15 | P0 | Access-control tests, disclosure review, and export tests. |
| SEC-006 | Security and verification failures shall be surfaced without silently downgrading checks or treating unavailable evidence as successful verification. | S-05, S-10, S-19 | P0 | Fault injection, downgrade tests, and negative-path UX review. |
| SEC-007 | Cryptographic and security mechanisms shall be replaceable over time without silently invalidating or erasing historical evidence. | S-06, S-10, S-19 | P1 | Algorithm-transition and historical-evidence verification exercises. |

### 6.9 Evidence, knowledge, and evaluation (EVD)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| EVD-008 | Evidence records shall distinguish independent sources from copied, derived, or commonly sourced claims where lineage is known. | S-13, S-17 | P1 | Coordinated false-corroboration fixtures and lineage review. |
| EVD-001 | Claims and records shall distinguish observed facts, source assertions, inferences, evaluations, opinions, and unresolved disputes. | S-13 | P1 | Schema and presentation review using adversarial evidence examples. |
| EVD-002 | Evidence shall retain source, context, relevant time information, processing history, and known limitations. | S-06, S-13, S-20 | P1 | Evidence lineage inspection and export/re-import tests. |
| EVD-003 | Corrections and reassessments shall add traceable history rather than silently replacing prior evidence or interpretations. | S-06, S-13, S-14 | P1 | Historical replay and reassessment test cases. |
| EVD-004 | Evaluation results shall be linked to the exact model/version, method, data, environment, configuration, and conditions known to have produced them. | S-14, S-19, S-20 | P1 | Reproducibility package completeness checks. |
| EVD-005 | The system shall preserve conflicting, negative, inconclusive, and minority findings where relevant, without implying that preservation constitutes endorsement. | S-13, S-14, S-17 | P2 | Test publication and display of conflicting research records. |
| EVD-006 | Training-data provenance and contributor rights shall represent confirmed, declared, inferred, possible, unknown, and disputed relationships distinctly. | S-14, S-15, S-17 | P2 | Provenance-state tests and rights-review scenarios. |
| EVD-007 | The system shall preserve model behavior and service evolution history without assuming that a stable model name or API implies stable underlying behavior. | S-14 | P2 | Version-drift fixtures and longitudinal comparison review. |

### 6.10 Model execution and compute ecosystem (EXE)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| EXE-006 | Execution workflows shall identify material input disclosure, provider, artifact identity, and known runtime context before and after execution. | S-09, S-10, S-14 | P1 | Execution data-flow and record-completeness tests. |
| EXE-001 | Model execution shall remain architecturally separate from Core Archive preservation and shall not be required for archive integrity, discovery, or retrieval. | S-03, S-09 | P0 | Architecture dependency review and execution-provider outage tests. |
| EXE-002 | Execution records shall identify the model artifact and relevant runtime, dependencies, configuration, hardware, and provider context to the extent known. | S-06, S-09, S-14, S-19 | P2 | Execution record completeness and provenance review. |
| EXE-003 | The system shall distinguish successful execution, exact reproduction, approximate reproduction, and functional similarity. | S-14, S-19 | P2 | Controlled repeat-run comparisons and status semantics tests. |
| EXE-004 | Users shall not be forced to use a Tessera-operated execution provider when compatible alternatives exist. | S-01, S-08, S-09 | P2 | Provider substitution and external execution workflow tests. |
| EXE-005 | Execution-provider claims and measurements shall retain their conditions and limitations and shall not be treated as independent proof merely because a provider reports them. | S-09, S-13, S-14 | P2 | Independent measurement comparison and evidence-source review. |

### 6.11 Governance and institutional continuity (GOV)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| GOV-007 | Material governance and privileged operational actions shall record authority scope, applicable policy/version, actor attribution, and review history without exposing secrets. | S-12, S-13 | P1 | Audit-completeness and record-equivocation scenarios. |
| GOV-001 | Protocol governance, institutional administration, archive admission, and independent node operation shall remain distinct authority domains. | S-01, S-12 | P0 | Authority matrix and privilege-boundary review. |
| GOV-002 | No governance or administrative role shall have a general capability to erase independently held preserved copies across the network. | S-01, S-12 | P0 | Capability review and multi-operator deletion-resistance tests. |
| GOV-003 | Governance and operational influence shall be assessed for effective concentration and shared control, not only nominal participant counts. | S-12, S-16, S-17 | P1 | Control-dependency and conflict-of-interest analysis. |
| GOV-004 | Material decisions, conflicts, exceptions, and accountability outcomes shall have appropriate records and reviewability while respecting protected information. | S-12, S-13 | P1 | Governance record audit and confidentiality exception review. |
| GOV-005 | Institutional continuity shall not depend on undocumented founder knowledge or permanent privileges held by particular individuals. | S-06, S-12, S-16 | P1 | Succession and operational handover exercise. |
| GOV-006 | Changes to protocol rules and institutional policies shall be versioned and historically traceable; institutional policy changes shall not silently rewrite protocol history. | S-11, S-12, S-13 | P1 | Policy/version history review and rollback scenarios. |

### 6.12 Economics and sustainability (ECO)


| ID | Architectural requirement | Sources | Priority | Verification approach |
|---|---|---|---|---|
| ECO-005 | Preservation continuity reporting shall identify material funding, provider, and renewal dependencies and disclose known unfunded obligations. | S-07, S-16 | P1 | Funding-loss and provider-exit scenario exercises. |
| ECO-001 | Core Archive preservation shall not depend on execution-market revenue, speculative token value, or a single funding source. | S-09, S-16 | P0 | Financial dependency and failure-scenario analysis. |
| ECO-002 | Preservation costs, renewal obligations, and known funding dependencies shall be measurable and reportable at an appropriate level. | S-07, S-16 | P1 | Cost-model review against storage and replication scenarios. |
| ECO-003 | Funding or sponsorship shall not automatically grant control over archive admission, protocol governance, or deletion authority. | S-12, S-16 | P0 | Governance privilege and sponsorship agreement review. |
| ECO-004 | The architecture shall allow different preservation funding arrangements without making a token or one payment mechanism mandatory. | S-16 | P2 | Funding-path design review and payment-provider substitution exercise. |

## 7. Cross-domain requirements and invariants

These invariants apply across multiple domains and should be checked in every relevant design review:

1. **No silent substitution:** an original artifact, identity, record, or evidence item must not be silently replaced by a derivative or later interpretation.
2. **No false implication:** discovery does not imply preservation; preservation does not imply redistribution; integrity does not imply authenticity; authenticity does not imply permission; execution does not imply reproducibility or safety.
3. **Independent verification:** critical claims must be inspectable or verifiable without trusting only the party making the claim.
4. **No hidden central dependency:** first-party convenience services must remain replaceable where they are not explicitly accepted trust anchors.
5. **Explicit uncertainty:** missing, conflicting, stale, inaccessible, and unverifiable information must remain distinguishable.
6. **Historical continuity:** corrections, migrations, key transitions, and protocol upgrades must preserve relevant history.
7. **Rights-aware access:** retention, discovery, retrieval, redistribution, and execution permissions must not be conflated.
8. **Separation of archive and execution:** the Core Archive must remain viable when compute providers, execution products, or related markets fail.

## 8. Initial dependency map

The following are logical dependencies, not deployment or service-call decisions.

| Domain | Depends on | Must remain independent from |
|---|---|---|
| Core Archive | Identity and evidence semantics; storage/retrieval capabilities; rights and admission decisions | Official Hub availability; execution providers; one storage network |
| Artifact Intake | Identity model; metadata and provenance capture; integrity validation; rights representation | A single publisher platform |
| Identity and Verification | Artifact identity; cryptographic evidence handling; independent verification rules | Official Hub as sole verifier |
| Storage and Retrieval | Artifact manifests and identity; integrity verification; operator/service descriptions | One provider, gateway, or transport |
| Protocol | Shared identity and data semantics; security and authorization boundaries | Institutional policy as an implicit protocol authority |
| Discovery and Indexing | Portable records; stable identities; source and freshness evidence | Core storage implementation; one official index |
| Hub and CLI | Protocol and domain interfaces; verification semantics; user-facing permission and status models | Exclusive authority over records or retrieval |
| Evidence and Evaluation | Model/version identity; provenance; time/context; tool and environment records | A single scientific or institutional authority |
| Model Execution | Artifact identity; runtime and dependency descriptions; user authorization | Core Archive uptime and funding |
| Governance | Explicit domain boundaries; historical records; transparent decision rules | Unbounded centralized emergency authority |
| Economics | Preservation health and cost records; funding and obligation records | Speculative token price or execution-market success |

## 9. Open technical decisions register

The register below identifies the decision areas. Their consolidated first-release dispositions and recommended technology direction are recorded in Section 13; deferred choices remain open rather than being implied as selected.

| OTD ID | Decision area | Requirements that constrain it |
|---|---|---|
| OTD-001 | Model, version, artifact, and derivative identifier formats | ARCH-002, ARCH-003, IDV-001 |
| OTD-002 | Canonical metadata, manifest, and portable record formats | ARCH-001, ART-001, ART-002, IDX-002 |
| OTD-003 | Storage backends, replication strategy, and retrieval transports | STR-001 through STR-007 |
| OTD-004 | Peer discovery, communication, and coordination mechanisms | PRT-001, PRT-005, PRT-006 |
| OTD-005 | Integrity, signature, attestation, and long-term evidence formats | IDV-002 through IDV-006, SEC-007 |
| OTD-006 | Authentication, authorization, capability, and key lifecycle mechanisms | SEC-002 through SEC-007 |
| OTD-007 | Index federation, synchronization, and export mechanisms | IDX-001 through IDX-004 |
| OTD-008 | Protocol versioning, conformance, and compatibility policy details | PRT-002 through PRT-006 |
| OTD-009 | Intake validation, package completeness, and admission workflow design | ART-001 through ART-005, ARCH-006 |
| OTD-010 | Evidence record schema, temporal semantics, and conflict representation | EVD-001 through EVD-007 |
| OTD-011 | Execution integration, runtime description, and provider abstraction | EXE-001 through EXE-005 |
| OTD-012 | Governance mechanisms and institutional/legal structure | GOV-001 through GOV-006 |
| OTD-013 | Preservation funding, cost allocation, and provider incentive mechanisms | ECO-001 through ECO-004 |
| OTD-014 | Dataset scope, preservation tiers, and rights-aware handling | ART-001, ART-004, EVD-006, ECO-002 |

## 10. Verification strategy

Verification must be layered. Passing one type of test must not be represented as proof of unrelated properties.

- **Requirements review:** each requirement has an owner domain, source trace, priority, and acceptance evidence.
- **Schema and state tests:** validate distinctions between identities, evidence types, permission states, and preservation states.
- **Unit and integration tests:** verify component behavior and cross-domain contracts.
- **Interoperability tests:** verify independent clients, indexes, operators, and implementations.
- **Adversarial tests:** exercise malicious participants, stale or conflicting evidence, corrupt artifacts, compromised providers, and resource abuse.
- **Failure and recovery exercises:** simulate provider loss, network partitions, interrupted transfers, index loss, and migration failures.
- **Usability and accessibility tests:** verify that essential workflows work for users with different technical abilities.
- **Independent review:** allow external parties to inspect specifications, test suites, evidence, and security assumptions.

A verification result must record what was tested, under which conditions, by which implementation/tool version, and what the result does not establish.

## 11. Coverage and completion criteria for this baseline

This baseline is suitable for the next architecture-design stage when:

- Each requirement has a stable identifier and strategic source mapping.
- The priority reflects the difference between foundational constraints and later capabilities.
- Each requirement has a plausible verification approach.
- Open technical decisions are visible and not accidentally presented as settled.
- Domain dependencies do not make the Hub, one provider, or execution services mandatory central dependencies.
- Requirements that constrain the first product are distinguishable from future capabilities.
- The system context and trust-boundary model can be derived without inventing missing strategic decisions.

## 12. Known gaps and next refinement

This remains an initial requirements baseline, not a complete verification specification. The system-context, domain, threat, lifecycle, and initial contract artifacts now exist; the following gaps remain:

1. Review every requirement for atomicity, testability, and clear ownership; split only where a real verification boundary requires it.
2. Define first-product scope separately from long-term network, governance, and execution capabilities.
3. Resolve material overlaps and boundaries in rights, disclosure, retention, public download, and non-deletion behavior.
4. Add measurable acceptance thresholds only when operational evidence and strategy justify them.
5. Reconcile the logical requirements with implementation repositories, deployed contracts, and operational evidence when those sources are available.
6. Select and document technical decisions only after their constraints, threat implications, and trade-offs are sufficiently clear.

No implementation status is implied by the presence of a requirement in this document.


## 13. Consolidated First-Release Technology Comparison & Recommendation

**Status:** Consolidated recommended baseline for the first usable Model Hub + CLI release. This section resolves the technology direction only to the level needed for a coherent first release. It does not authorize implementation, claim that a component already exists, select vendors, or close decisions that require implementation evidence.

### 13.1 Decision principles and hard gates

The recommendations are evaluated against the criteria in Architecture Baseline §14: correctness and scope, portability/interoperability, security/privacy, integrity/provenance, failure behavior, replaceability, operational burden, maturity/maintenance, performance/scale, cost/sustainability, licensing/governance, and long-term preservation.

The following are hard gates, not scoreable preferences:

1. No mandatory first-party Hub, identity provider, index, storage provider, gateway, or hosted service for independent verification and compatible participation.
2. Canonical records and domain authority remain separate from search projections, provider locations, and application interfaces.
3. Exact artifact integrity is independently verifiable after acquisition, transfer, repair, and migration.
4. Untrusted intake and artifact inspection are resource-bounded and isolated from privileged application control and canonical persistence.
5. Hub and CLI expose equivalent domain outcomes; local verification remains possible without the official Hub when required inputs are available.
6. Long-running and externally dependent operations preserve pending, partial, conflict, timeout/unknown, denied, unavailable, and failed outcomes.
7. Portable records, schemas, evidence, and conformance fixtures remain usable by independent implementations.
8. Core Archive remains independent of execution-market revenue and any one storage network.

A candidate that violates a hard gate is not acceptable merely because it is faster, cheaper, or easier to deploy.

### 13.2 Recommended first-release stack

| Area | Recommended baseline | Alternatives considered / disposition |
|---|---|---|
| Implementation language | TypeScript on a supported Node.js LTS release for the first-party API, Hub application logic, and CLI | Rust is a strong option for specialized verifiers or hostile-format parsers, but introducing a second implementation language is deferred unless parser isolation, library review, or measured performance demonstrates a concrete need. Keep domain contracts and conformance fixtures language-neutral. |
| Web client | React with TypeScript, consuming the documented HTTP API | Keep the UI replaceable. Do not put canonical domain semantics exclusively in client code or require a specific server-rendering platform. |
| API server | A modular TypeScript application using a lightweight HTTP framework; Fastify is the preferred initial candidate | Avoid microservices, GraphQL as the canonical interface, and gRPC as the default public API. Framework choice must not define domain ownership. |
| Domain/application structure | Modular monolith with explicit domain modules, owned records, command/query interfaces, and internal authorization checks | Do not split the twelve logical domains into twelve services. Use separate processes only for genuine trust, resource, or operational isolation boundaries. |
| CLI | TypeScript CLI using the same domain/application contracts where appropriate; support remote compatible endpoints and local verification | The CLI must not be a thin Hub-only wrapper. Machine-readable output and local verification are first-release requirements. |
| Canonical persistence | PostgreSQL as the transactional canonical-record store; relational columns for identity, ownership, lifecycle, and relationships; JSONB only for appropriately versioned extensible payloads | Prefer over a document database as the sole canonical store because Tessera requires transactions, explicit relationships, ownership, and append-preserving history. Keep schemas and exports independent of PostgreSQL. |
| Initial search/index | PostgreSQL full-text and structured search, with GIN where appropriate; treat all search results as derived projections | Do not add Elasticsearch/OpenSearch at launch. Introduce a dedicated index only when multilingual relevance, query scale, or indexing workloads demonstrate that PostgreSQL is insufficient. Keep export/rebuild and a replaceable index interface from day one. |
| Canonical record exchange | JSON with versioned JSON Schema 2020-12; JCS (RFC 8785) for defined deterministic hashing/signing representations | Deterministic CBOR (RFC 8949) remains the principal alternative for a future compact/binary profile. Do not invent a bespoke serialization format. JCS constraints and Unicode/number semantics must be explicitly tested. |
| Logical record identifiers | Opaque UUIDv4-class identifiers generated independently | UUIDv7 is not the default because its embedded timestamp exposes creation-time information. Record timestamps remain separate attributed evidence. Content digests, CIDs, URLs, and provider keys are not record IDs. |
| Artifact descriptors | Tessera-owned manifest semantics; borrow the useful descriptor pattern of media type, digest, and size | Do not adopt OCI image manifests wholesale or make an OCI registry a prerequisite. |
| Integrity | SHA-256 as the initial required whole-artifact digest profile, with algorithm and byte-scope identifiers recorded and a multi-digest migration path | SHA-512 and SHA-3 may be added as supplementary profiles after interoperability and performance testing. A digest is not publisher identity, provenance, permission, or safety evidence. |
| Signatures and attestations | DSSE envelope with in-toto Statement/predicate structures for applicable provenance and supply-chain claims | COSE is the principal compact/binary alternative; JWS is useful where a concrete web interoperability need exists. Do not invent a Tessera signature envelope. |
| Publisher identity and trust | Multiple attributable, scoped, time-qualified identity/key bindings; support publisher-controlled long-lived keys and optional keyless/workload-identity evidence | No single OIDC provider, certificate authority, Sigstore service, or transparency log is mandatory. Sigstore bundles are an optional evidence profile. |
| Key and authority separation | Distinct key purposes for publisher release signing, archive admission, protocol roots, operator authentication, and user credentials; TUF-inspired role separation, expiry, rollback protection, and root rotation | Threshold signing is reserved for high-impact roles where the independence and operational burden justify it; not every publisher action requires multi-party signing. |
| Authentication and authorization | Authentication adapters may support standard OIDC-compatible identity providers for first-party account UX; authorization remains scoped and enforced by the domain owning the operation | No global identity is required for public read or local verification. No external IdP becomes a protocol trust root. Capability/token representation and revocation details remain profile-level choices. |
| External API | HTTP resource-oriented API with JSON, described by OpenAPI 3.1.x; RFC 9457-compatible problem details plus Tessera domain outcome fields | HTTP is the first external client API, not the universal peer protocol. Keep transport, API version, record schema, and protocol version separate. |
| Long-running work | Durable operation records in PostgreSQL, with a separately runnable worker process and explicit operation references/status resources | No mandatory Kafka, RabbitMQ, or other broker at launch. Use a transactional outbox or equivalent durable notification record where projections/notifications need reliable handoff. |
| Artifact transfer | Separate data plane using streaming and resumable transfer where supported; verify locally after retrieval | Do not send model binaries through ordinary JSON metadata endpoints. A provider response is not a completed, verified retrieval. |
| Storage adapters | Operator-managed filesystem/object storage baseline plus a generic S3-compatible object-storage adapter | Keep provider credentials and locations outside canonical identity. Do not require a Tessera-owned bucket. |
| Decentralized storage integration | IPFS/Kubo as the first candidate integration, behind D-04's provider-neutral adapter; record pin/retention and retrieval observations independently | IPFS is addressing/routing/transfer infrastructure, not proof of permanent retention. Filecoin, Arweave, and BitTorrent are not mandatory first-release integrations; assess separately when their lifecycle and economics are justified. |
| Peer discovery and coordination | Configurable, multiple HTTP-based discovery/index sources and portable endpoint/service descriptions | Defer DHT/libp2p selection, full P2P synchronization, global consensus, and blockchain-based identity. The first release does not need a globally synchronized network. |
| Intake and admission | Asynchronous intake workflow; quarantine; bounded metadata/package inspection in a separate low-privilege process/container; human-controlled archive admission | Do not execute submitted models as part of intake. Structural validation, completeness assessment, rights review, and archive admission remain distinct outcomes. |
| Temporal evidence | Preserve asserted, observed, and recorded time separately, with source and uncertainty; use interoperable UTC timestamp representation | No global clock, timestamp authority, logical clock, or total event order is assumed. Receipt time does not overwrite claimed occurrence time. |
| Deployment | One modest Linux deployment using OCI-compatible containers where useful; application, PostgreSQL, and worker responsibilities remain logically separated | No mandatory Kubernetes, multi-region active-active, distributed database, or microservice fleet. Separate workers/services only when isolation or measured load requires it. |
| Observability | OpenTelemetry instrumentation with vendor-neutral export; structured logs and metrics with explicit redaction and retention | Avoid making a single monitoring vendor a runtime dependency. Do not place secrets, restricted artifact content, or unnecessary personal data in telemetry. |
| Backup and recovery | Encrypted PostgreSQL backups plus portable canonical exports; rebuildable index; independent artifact copies and retrieval/verification drills | A backup job is not proof of recoverability. Define and test recovery by data class before making numeric RPO/RTO or SLO commitments. |

### 13.3 Why this combination is preferred

The recommended combination minimizes first-release operational complexity while preserving the independence boundaries that make Tessera different from an ordinary centralized model catalog.

- **Modular monolith + PostgreSQL** gives transactional canonical records and clear domain ownership without multiplying network failure modes. PostgreSQL supports relational data and JSON processing in the same transactional system; its GIN indexing and full-text facilities provide a credible initial search baseline. This is not a claim that PostgreSQL will satisfy every future discovery workload.
- **TypeScript across the first-party application and CLI** reduces language and contract duplication for the first usable product. It is a delivery/maintenance recommendation, not a protocol requirement. A second independent implementation remains possible because schemas, test vectors, and protocol semantics are language-neutral.
- **JSON Schema + JCS** favors inspectability and broad tooling for records exchanged by people, scripts, and independent operators. Deterministic CBOR remains available if actual size or constrained-runtime measurements justify a binary profile.
- **HTTP + OpenAPI** makes the first external interface usable by browsers, CLI tools, and independent clients. Long-running work is represented as durable operations; artifact bytes use a separate transfer path.
- **DSSE/in-toto + optional Sigstore** reuses established evidence structures while avoiding mandatory dependence on one identity or transparency service.
- **PostgreSQL-backed asynchronous operations without a mandatory broker** handle disconnected clients and retries while avoiding a new central operational dependency.
- **Filesystem/object storage + an IPFS adapter** allows a practical first deployment and a decentralized integration path without making any single network canonical or mandatory.
- **Vendor-neutral observability and portable backups/exports** reduce operational lock-in and support independent recovery.

Official documentation supports the relevant standards and capabilities: UUIDv4/UUIDv7 are defined in RFC 9562; JCS in RFC 8785; deterministic CBOR in RFC 8949; JSON Schema 2020-12 is the current JSON Schema specification; OpenAPI 3.1.1 describes language-independent HTTP APIs; PostgreSQL documents transactional JSON support and GIN/full-text indexing; DSSE and in-toto define interoperable signing/attestation structures; IPFS documentation distinguishes content addressing, pinning, and retrieval; and OpenTelemetry is designed for vendor-neutral instrumentation. These references establish capabilities, not proof of Tessera-specific suitability or completed integration.

### 13.4 OTD dispositions

| OTD | Disposition | First-release treatment |
|---|---|---|
| OTD-001 | First-release decision required | Opaque UUIDv4-class logical IDs; distinct artifact fingerprints, CIDs, URLs, and provider references. |
| OTD-002 | First-release decision required | JSON + JSON Schema 2020-12; JCS for specified cryptographic representations; Tessera-owned manifest semantics. |
| OTD-003 | First-release baseline with later expansion | Filesystem/object-storage adapters and IPFS candidate integration; no final replication count, durability promise, or mandatory storage network. |
| OTD-004 | Deferred beyond minimum boundary | Configurable multiple discovery sources and HTTP endpoint descriptions; full peer discovery/coordination stack deferred to P2. |
| OTD-005 | First-release decision required, with cryptographic profile validation | SHA-256 initial digest profile; DSSE/in-toto direction; signature algorithm/library and long-term renewal profile require implementation-level review and conformance tests. |
| OTD-006 | First-release baseline with later expansion | Domain-owned authorization, scoped capabilities, optional OIDC-compatible first-party login, and separated key purposes; detailed cross-operator delegation/revocation profiles staged. |
| OTD-007 | First-release baseline with later expansion | Replaceable PostgreSQL-backed index, export and rebuild; broad federation and specialized search engines deferred until demonstrated need. |
| OTD-008 | First-release baseline with later expansion | Separate version dimensions, additive compatibility, capability declaration, OpenAPI-described HTTP API, and open conformance fixtures; full network protocol governance/negotiation details staged. |
| OTD-009 | First-release decision required | Quarantine, bounded isolated inspection, asynchronous status, separate completeness and admission decisions, and human-controlled Core Archive admission. |
| OTD-010 | First-release decision required | Typed evidence, source attribution, asserted/observed/recorded time distinction, append-preserving correction and conflict handling; no global ordering algorithm. |
| OTD-011 | Deferred (P2/P3) | Model execution/provider abstraction is outside the first-release core and must not become an archive dependency. |
| OTD-012 | Policy/governance decision outside technology stack | Preserve authority and decision records; do not select DAO, token voting, legal structure, or governance machinery as part of stack selection. |
| OTD-013 | Economics/policy decision outside technology stack | Measure provider and preservation costs; defer tokenomics, incentive mechanisms, and revenue assumptions. |
| OTD-014 | Deferred / separately scoped | Dataset preservation remains outside first-release binary-artifact scope unless a specific rights-cleared, costed use case is approved. |

### 13.5 Alternatives explicitly not recommended for the first release

- Twelve independently deployed microservices, Kubernetes, a distributed SQL database, or active-active multi-region writes without measured requirements.
- Kafka/RabbitMQ or another mandatory message broker before a real independent-consumer workload exists.
- Elasticsearch/OpenSearch as a mandatory first-release search dependency.
- GraphQL as the canonical write API or gRPC as the default public API.
- A bespoke metadata, manifest, signature, or serialization format.
- A single content address, storage provider, gateway, index, identity provider, or blockchain contract as canonical authority.
- Full P2P synchronization, DHT, global consensus, DAO, token-gated participation, or execution marketplace in the first release.
- Treating IPFS pinning, a provider receipt, an upload response, or a storage proof as equivalent to recently verified retrieval.
- Executing untrusted model artifacts during intake or treating structural validation as archive admission.

### 13.6 Remaining evidence-dependent decisions

The recommendation intentionally leaves the following implementation-level choices open until a concrete implementation and team/tooling context are available:

1. Exact TypeScript framework/package versions and build tooling.
2. Exact database schema, migration tooling, PostgreSQL version, and index definitions.
3. Exact API routes, operation-state schema, idempotency retention, and pagination conventions.
4. Exact authentication/session library, OIDC provider integrations, capability token representation, and revocation behavior.
5. Cryptographic library, signature algorithm profile, key custody implementation, and independent implementation review.
6. Specific archive-inspection process/container isolation mechanism and per-format resource budgets.
7. Specific filesystem/object-storage provider and IPFS deployment/operator arrangement.
8. Measured search relevance and scale thresholds for adopting a dedicated search engine.
9. Numeric SLOs, RPO/RTO, replication targets, and preservation service commitments.
10. Production hosting provider and cost model.

These are not reasons to reopen the architecture phase. They are bounded implementation and validation decisions under the accepted baseline.

### 13.7 Decision status and limitations

This section records a recommended first-release technology direction. It does not claim that the selected stack has been implemented, benchmarked, security-audited, deployed, or tested for interoperability. No repository application source, production deployment, or deployed contract was inspected as part of this comparison. In particular, no claim is made about the semantics or security of the existing Sepolia contracts.

The next work, when implementation is explicitly authorized, should apply this recommendation to the existing repositories and validate it through representative schemas, conformance fixtures, threat-driven tests, independent verification, parser/resource-limit tests, and operational recovery exercises. That is implementation and validation work—not another architecture-design phase.
