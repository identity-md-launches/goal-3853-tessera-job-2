# Tessera — System Context & Trust-Boundary Model

**Status:** Initial architecture model  
**Version:** 0.1  
**Decision state:** Derived from accepted strategy and initial architecture requirements. Trust zones and boundary descriptions are analytical models; they are not protocol, deployment, or cryptographic decisions.

**Companion documents:**
- `docs/architecture/architecture-baseline.md`
- `docs/architecture/requirements-taxonomy-and-traceability.md`

## 1. Purpose

This document identifies the actors, systems, information exchanges, authority boundaries, and trust assumptions that shape Tessera's architecture.

Its central premise is that Tessera is not one trusted application. It is an ecosystem of users, independent operators, clients, indexes, storage providers, publishers, verifiers, and optional execution services. Each participant may be honest, mistaken, compromised, unavailable, or malicious. Trust must therefore be scoped to a particular claim, operation, resource, and time.

This is a logical security and system-context model. It does not claim that the current implementation has these boundaries, nor does it select a network topology, protocol, identity system, storage backend, cryptographic mechanism, or deployment architecture.

## 2. Modeling principles

1. **Trust is scoped, not inherited.** Trust in one claim or operation does not automatically extend to another.
2. **No participant is universally trusted.** A first-party service, node, publisher, index, provider, or governance participant must be assessed within its role.
3. **Evidence is not authority.** A signature or record can support a claim; it does not grant unrestricted permissions or establish the truth of every statement.
4. **Verification is independent where practical.** A receiver should be able to check critical properties without relying solely on the party asserting them.
5. **Authority is explicit and bounded.** Every action that changes shared state, controls access, or affects preservation must have a defined authority source and scope.
6. **Data classification follows the information, not the interface.** A public Hub does not make every underlying record public.
7. **Independent operation must be real.** Different service names do not imply independent control, infrastructure, funding, or jurisdiction.
8. **Failure is expected.** Partial connectivity, stale records, malicious inputs, provider loss, and conflicting observations are normal design conditions.
9. **Historical states matter.** Corrections, revocations, migrations, and disputes must preserve relevant history.
10. **Preservation is not endorsement.** Archiving a model or evidence item does not certify its quality, safety, legality, or scientific validity.

## 3. System context

### 3.1 System-of-interest

The Tessera system-of-interest consists of interoperable capabilities and records for:

- model and artifact identity;
- intake and preservation workflows;
- metadata, provenance, and evidence;
- storage, replication, and retrieval coordination;
- discovery and independent indexing;
- protocol participation and interoperability;
- Hub, CLI, and other clients;
- optional model execution integrations;
- governance and institutional processes.

These capabilities may eventually be implemented by multiple independent components and operators. Their logical grouping here does not prescribe process or service boundaries.

### 3.2 External actor and system register

| Actor / system | Primary interaction with Tessera | What Tessera may receive or expose | Trust posture |
|---|---|---|---|
| End user | Discover, submit, retrieve, verify, export, or execute models | Queries, selected artifacts, preferences, credentials/capabilities, local data | User intent is authoritative for their own actions; supplied content remains untrusted input. |
| Publisher / model author | Publish artifacts, metadata, release claims, signatures, and licensing information | Artifacts, release statements, identity claims, provenance assertions | Claims require scoped verification; publisher statements are not self-validating. |
| Dataset creator / contributor | Provide datasets, documentation, rights, consent, and provenance context | Data, metadata, restrictions, contributor attribution | Rights and consent claims need context; public availability is not blanket permission. |
| Core Archive curator / steward | Assess candidates and make documented admission/prioritization decisions | Candidate records, evidence, review decisions | Trusted only within explicitly assigned institutional authority; decisions remain reviewable and historically recorded. |
| Independent archive operator | Retain and serve artifact copies and records | Artifact data, manifests, storage observations, operator claims | Untrusted for claims about its own service until independently checked. |
| Storage provider | Store and return artifact data under service terms | Artifact bytes, identifiers, storage receipts/proofs, retrieval responses | Storage claims and returned bytes require independent validation. |
| Retrieval gateway / relay | Facilitate access or transfer | Requests, traffic metadata, artifact data | May observe or restrict traffic; must not become an authoritative source of truth. |
| Independent index operator | Index and expose model and archive records | Metadata, references, freshness and source claims | Index results are discovery hints, not proof of preservation or correctness. |
| Hub / CLI / third-party client | Present workflows and invoke capabilities | User requests, metadata, artifact data, verification results | Client implementation may be faulty or compromised; critical checks should not rely solely on UI assertions. |
| Independent verifier / researcher | Inspect and verify artifacts, provenance, claims, and evaluations | Evidence, test results, reproduction reports | Findings are scoped and attributable; independent results may conflict. |
| Execution provider / runtime operator | Execute models or workloads | Model artifacts, prompts/data, configuration, outputs, resource measurements | May see sensitive inputs and outputs; provider claims and results require context and verification. |
| Governance participants | Propose and decide protocol or institutional changes within defined scope | Proposals, votes/decisions, disclosures, records | No role receives universal authority; concentration and conflicts must be assessed. |
| External standards / software projects | Supply formats, libraries, protocols, runtimes, or dependencies | Specifications, packages, updates, attestations | Dependencies are not trusted merely because they are popular or widely used. |
| Rights holders / affected communities | Communicate rights, restrictions, objections, or contextual corrections | Notices, evidence, permissions, sensitive context | Claims require appropriate handling and review; privacy and confidentiality apply. |
| Public observers / auditors | Inspect public records and verify claims | Public metadata, specifications, audit records, evidence summaries | Publicly visible information may still be incomplete or stale; transparency is not proof by itself. |

A single organization or person may occupy several roles. Where roles overlap, the architecture and governance records must expose material conflicts and shared control rather than treating the roles as independent parties.

## 4. Trust zones

Trust zones are conceptual groupings based on control, exposure, and consequence. They do not imply that every item in a zone has identical sensitivity.

### TZ-1 — User-controlled environment

Includes user devices, local files, local credentials, client configuration, and user-selected execution or storage tools.

Assumptions:
- Devices may be lost, compromised, shared, or misconfigured.
- A client may be malicious or contain vulnerabilities.
- User-controlled local data should not be transmitted without an explicit operation or clearly disclosed product behavior.
- User intent and local authorization must be distinguished from permissions granted by remote services.

Required controls:
- Minimize local secrets and sensitive data exposure.
- Make local versus remote operations visible.
- Verify downloaded artifacts independently where feasible.
- Avoid requiring the official client for core verification.
- Do not silently upload user content or telemetry as a prerequisite for basic use.

### TZ-2 — Tessera-operated institutional services

Includes any official Hub, institutional APIs, curation tools, documentation services, and organization-operated infrastructure.

Assumptions:
- These services can fail, be compromised, become unavailable, or be subject to institutional/legal pressure.
- First-party status does not make their outputs infallible.
- Institutional continuity may change over time.

Required controls:
- Keep institutional services replaceable where they are not explicit protocol dependencies.
- Separate institutional administration from protocol authority and independent node operation.
- Preserve exportable records and independent verification paths.
- Record privileged actions and material decisions.
- Do not give these services universal deletion or network-control authority.

### TZ-3 — Independent network participants

Includes independently operated nodes, archive services, peers, indexes, and community infrastructure.

Assumptions:
- Participants may be Sybil identities, colluding operators, compromised machines, or unreliable services.
- Operators may share ownership, hosting, funding, jurisdiction, or upstream dependencies.
- Participants may disappear or intentionally withhold data.

Required controls:
- Authenticate or validate only what is necessary for the relevant operation.
- Verify received data and claims rather than trusting peer assertions.
- Assess effective independence, not only participant count.
- Support multiple discovery and retrieval paths.
- Limit resource consumption and authority per participant.

### TZ-4 — External storage, transport, and gateway systems

Includes storage networks, conventional hosting, content delivery, gateways, relays, and transfer services.

Assumptions:
- External systems may change policies, pricing, APIs, access rules, or availability.
- A service may return incomplete, stale, substituted, or corrupted content.
- Gateways may observe metadata or selectively block access.

Required controls:
- Keep artifact identity independent of provider-specific identifiers.
- Validate retrieved content against trusted integrity evidence.
- Maintain provider alternatives and exportable references.
- Distinguish storage commitments/proofs from actual retrievability.
- Avoid exposing sensitive information unnecessarily through requests and traffic patterns.

### TZ-5 — External publishers, datasets, and evidence sources

Includes publishers, model registries, source-control platforms, research repositories, datasets, documentation, and third-party claims.

Assumptions:
- Sources may be inaccurate, compromised, removed, revised, or intentionally deceptive.
- Multiple sources may repeat one underlying claim and therefore not be independent corroboration.
- Public access does not establish redistribution rights.

Required controls:
- Preserve source, acquisition context, version, and relevant timestamps.
- Distinguish direct observation from publisher assertion and later inference.
- Retain uncertainty and conflicting records.
- Record rights and restrictions separately from technical integrity.
- Do not treat source disappearance as proof of any particular motive or as a grant of rights.

### TZ-6 — Optional execution and compute providers

Includes hosted inference, rented compute, runtime environments, accelerators, model-serving platforms, and third-party execution markets.

Assumptions:
- Providers may inspect submitted inputs, retain outputs, modify runtime behavior, or report inaccurate measurements.
- Execution environments change independently of model artifacts.
- Provider unavailability must not compromise the archive.

Required controls:
- Make data exposure and provider involvement explicit.
- Keep execution optional and replaceable.
- Record relevant runtime and configuration context where feasible.
- Separate provider assertions from independent measurements.
- Preserve Core Archive operation independently of compute services.

### TZ-7 — Governance and institutional decision processes

Includes protocol governance, institutional boards or stewards, archive admission processes, financial oversight, and accountability processes.

Assumptions:
- Participants may have conflicts of interest or coordinated incentives.
- Formal decentralization can conceal concentrated effective control.
- Governance decisions may be disputed or later corrected.

Required controls:
- Separate authority domains and document the scope of each.
- Disclose material conflicts and record recusals.
- Preserve decision history, reasons, and review outcomes.
- Do not grant exceptional unbounded emergency authority.
- Do not allow governance decisions to erase independent preserved copies.

## 5. Information classification and handling

The following is an initial logical classification. It is not a final legal classification scheme or a decision to make every record public.

| Class | Examples | Default handling principle |
|---|---|---|
| **C0 — Public specifications and public records** | Protocol specifications, public model metadata, public archive status, public governance decisions | Publish in portable, independently accessible forms where rights and safety permit. |
| **C1 — Public artifact and release evidence** | Public model files, manifests, hashes, publisher signatures, public release notes | Expose only according to rights and redistribution status; preserve provenance and verification scope. |
| **C2 — Operational and service observations** | Retrieval results, replication health, service status, cost and performance observations | Publish useful summaries while limiting sensitive infrastructure, operator, and user metadata. |
| **C3 — User or contributor-controlled information** | Local files, private annotations, unpublished submissions, personal credentials, private prompts | Keep under user/contributor control; disclose only for a clearly scoped operation with appropriate authorization. |
| **C4 — Restricted or sensitive evidence** | Personal data, confidential source material, vulnerability details under coordinated disclosure, protected community knowledge | Minimize collection; restrict access and document the basis, scope, and review of restrictions. |
| **C5 — Secrets and security-critical material** | Private keys, recovery secrets, authentication tokens, service credentials | Never place in public archive records; protect through dedicated secret-handling boundaries and least privilege. |

Cross-cutting handling rules:

- A record may contain fields from more than one class; classify and protect fields at the appropriate granularity.
- Hashing or encrypting sensitive data does not automatically make its metadata harmless.
- Public metadata may reveal relationships, activity, or timing even when artifact contents remain private.
- Evidence retention, public disclosure, download, redistribution, and execution are separate operations.
- The system must not claim that confidential evidence was publicly verified when only a restricted reviewer could inspect it.
- Data retention and deletion behavior must respect the distinction between user-controlled local data, pending submissions, and independently replicated public records.

## 6. Principal trust boundaries

A trust boundary exists where data, authority, or execution crosses between actors or zones. Each crossing needs explicit validation and a defined failure response.

| Boundary | Crossing | Main risks | Required architectural response |
|---|---|---|---|
| **TB-01 Client ↔ Tessera service** | User requests, metadata, credentials/capabilities, uploads, downloads | Account compromise, malicious client, overcollection, confused-deputy behavior | Scoped authorization, input validation, transparent data flows, minimal disclosure, independently verifiable results. |
| **TB-02 Client ↔ peer/node** | Discovery, requests, manifests, artifact chunks, responses | Malicious peers, spoofing, resource exhaustion, corrupt or partial data | Peer validation appropriate to operation, resource limits, content integrity checks, resumable transfer. |
| **TB-03 Node ↔ node** | Replication, announcements, shared records, service observations | Sybil attacks, collusion, replay, conflicting state, dependency concentration | Explicit protocol semantics, provenance for observations, bounded authority, conflict preservation, independent verification. |
| **TB-04 Archive ↔ storage provider** | Artifact writes, reads, storage claims, renewal and health observations | Data loss, withholding, substitution, false storage claims, provider lock-in | Provider abstraction, independent integrity checks, retrieval testing, copy/operator independence records. |
| **TB-05 Index ↔ source/archive** | Metadata ingestion, updates, references, freshness observations | Poisoned indexes, stale records, selective omission, identity confusion | Source attribution, freshness indicators, portable exports, independent index reconstruction. |
| **TB-06 Publisher ↔ intake** | Artifacts, release claims, signatures, licenses, provenance | Malicious packages, false identity, malware, rights ambiguity, metadata injection | Untrusted-input handling, sandboxed/limited parsing where applicable, integrity checks, separate authenticity and rights review. |
| **TB-07 Evidence source ↔ evidence record** | Claims, observations, research results, corrections | Fabrication, selective context, false corroboration, manipulated timestamps | Preserve source and context, classify claim type, lineage and temporal uncertainty, independent corroboration assessment. |
| **TB-08 Client/user ↔ execution provider** | Model, prompt/data, configuration, outputs, telemetry | Sensitive-data exposure, malicious runtime, output manipulation, hidden retention | Explicit provider selection and disclosure, scoped data sharing, execution context records, provider alternatives. |
| **TB-09 Governance process ↔ protocol/institution** | Proposals, decisions, policy changes, privileged actions | Capture, conflicts, authority escalation, retroactive rule changes | Separate authority domains, transparent versioned decisions, reviewability, bounded capabilities. |
| **TB-10 External dependency ↔ Tessera component** | Packages, libraries, runtimes, APIs, standards, updates | Supply-chain compromise, abandonment, license changes, silent behavior changes | Dependency provenance, version pinning where appropriate, update review, alternatives, reproducible validation where feasible. |

## 7. Data-flow context

### 7.1 Publish and preserve

1. Publisher or contributor submits an artifact and associated claims.
2. Intake treats files and metadata as untrusted input and records their source and acquisition context.
3. Validation checks structure and integrity; authenticity, rights, and safety claims remain separate.
4. The appropriate curator or process records an admission decision within its authority.
5. Preservation services place copies with selected operators/providers.
6. Independent checks record retrieval and integrity observations.
7. Indexes publish discoverable records with accurate status and source context.

Trust boundaries crossed: TB-06, TB-04, TB-05, and potentially TB-07.

### 7.2 Discover, retrieve, and verify

1. A client queries one or more indexes or peers.
2. The client obtains model/version identity, manifests, source context, permissions, and retrieval candidates.
3. The client retrieves data from one or more providers or peers.
4. The client verifies received bytes against applicable integrity evidence.
5. The client separately evaluates publisher authenticity, provenance, rights, and uncertainty.
6. The client communicates which checks succeeded, failed, or could not be performed.

Trust boundaries crossed: TB-01, TB-02, TB-03, TB-05, and TB-04.

### 7.3 Replicate and recover

1. An operator selects an artifact and a replication/recovery action within its authority.
2. Data is retrieved from an available source and verified.
3. A new copy is stored with another operator or provider.
4. The new copy is checked independently.
5. The system records the operator, location reference, time context, integrity result, and known dependency relationships.
6. Failed or conflicting observations remain visible for later reassessment.

Trust boundaries crossed: TB-03 and TB-04.

### 7.4 Execute a model

1. User selects a model artifact and an execution path.
2. The client identifies the exact artifact and required components.
3. The user is informed of material data exposure to the selected provider.
4. The provider receives only the data and permissions required for the workload.
5. Execution context and results are recorded where authorized and appropriate.
6. The archive remains independent of execution availability and outcome.

Trust boundaries crossed: TB-01, TB-08, and TB-10.

### 7.5 Governance and protocol evolution

1. A participant submits a proposal or reports an issue.
2. The proposal enters the appropriate governance domain.
3. Conflicts, authority, evidence, and review requirements are assessed.
4. A decision is recorded with scope, rationale, version, and applicable process.
5. Protocol changes are published through compatible, independently verifiable channels.
6. Independent implementations can inspect and adopt the change without depending on an exclusive official service.

Trust boundaries crossed: TB-09 and TB-10.

## 8. Authority boundaries

The system must distinguish the authority to make a statement, the ability to perform an operation, and the ability to verify an outcome.

| Role | May assert or decide within scope | Must not implicitly control |
|---|---|---|
| Publisher | Release metadata, authorship claims, release signatures, offered license terms | Independent verification outcome, archive-wide admission, other operators' copies |
| Storage operator | Status of its own storage service and local copy | Global preservation truth, other operators' copies, model identity |
| Index operator | Contents and ranking of its own index | Canonical model identity, archive admission, artifact integrity |
| Hub operator | Behavior and presentation of its client/service | Protocol validity, exclusive access, independent records |
| Archive curator | Admission/prioritization of the curated Core Model Collection within defined process | Deletion of independent copies, universal protocol authority |
| Execution provider | Conditions and results of its own execution service | Artifact identity, archival status, independent reproduction outcome |
| Independent verifier | Findings supported by its methods and evidence | Exclusive truth authority or unilateral rewriting of source records |
| Governance body | Decisions within its explicitly defined governance scope | Unbounded authority over all participants, services, or preserved copies |
| User | Choices and permissions over user-controlled resources and operations | Rights over third-party material or independently held records |

This table is a boundary model, not a final permission matrix. Exact authorization rules remain an open design task.

## 9. Threat and abuse scenarios to carry into the threat model

The following scenarios are in scope for subsequent threat analysis. Listing a scenario does not assert that it has occurred.

### 9.1 Identity and evidence attacks
- A publisher identity is impersonated or a signing key is compromised.
- A malicious publisher supplies a validly hashed but misleading or harmful artifact.
- Multiple records repeat a claim from one source and are mistaken for independent corroboration.
- A malicious actor substitutes a derivative for an original while preserving a familiar name.
- Timestamps or historical references are manipulated to create false ordering or provenance.

### 9.2 Network and storage attacks
- A provider claims to store an artifact but cannot return it.
- A peer returns partial, corrupted, stale, or substituted data.
- A set of nominally independent providers shares hidden operational control.
- An index selectively omits records or promotes malicious entries.
- A network partition or gateway restriction makes one retrieval path unavailable.

### 9.3 Client and execution attacks
- A compromised client misreports verification results.
- A malicious package exploits a parser or metadata-processing component.
- An execution provider retains sensitive inputs or manipulates reported results.
- A runtime dependency is compromised or silently changes behavior.
- A user is induced to grant a broader capability than the requested operation requires.

### 9.4 Governance and economic attacks
- Funding or infrastructure concentration is used to influence decisions.
- Multiple apparent participants are coordinated by one controlling party.
- A privileged role attempts to extend its authority beyond its defined scope.
- A change process introduces incompatible behavior or erases relevant history.
- Preservation obligations become dependent on an unstable or speculative revenue source.

## 10. Trust assumptions and explicit non-assumptions

### 10.1 Assumptions the architecture may use cautiously

- Some participants will provide honest and useful information.
- Some operators will maintain reliable services.
- Some claims can be independently corroborated.
- Users may choose to trust particular providers for convenience.
- External standards and implementations may offer useful interoperability.

These are operational expectations, not universal guarantees.

### 10.2 Assumptions the architecture must not make

- The official Tessera service is always available or always correct.
- A publisher's signature proves the artifact is safe, lawful, or high quality.
- A digest proves who published a file.
- A storage receipt proves present retrieval availability.
- A large number of peers proves independent redundancy.
- A public dataset or model can automatically be redistributed.
- A successful execution proves reproducibility.
- A popular index is complete or neutral.
- A governance decision can erase independent copies.
- Multiple services are independent merely because they have different operators' display names.
- A timestamp from one participant proves globally authoritative event order.

## 11. Design consequences

The context and trust model imposes the following design consequences:

1. Define data and authority contracts at every trust boundary.
2. Make untrusted input handling explicit for artifacts, metadata, manifests, evidence, and protocol messages.
3. Separate identity resolution, integrity verification, provenance assessment, rights decisions, and behavioral evaluation.
4. Ensure that critical verification can be performed by independent clients.
5. Record provenance and freshness for observations obtained from peers, indexes, and providers.
6. Design resource limits and abuse controls for unauthenticated or weakly authenticated operations.
7. Treat privacy leakage through metadata, timing, network requests, and operator relationships as part of the threat model.
8. Keep user data, institutional records, public archive records, and secrets in distinct handling domains.
9. Ensure no single client, gateway, index, provider, or governance role can silently become a universal authority.
10. Provide recovery and migration paths that preserve historical context and expose gaps.
11. Record when a property cannot be verified rather than converting missing evidence into success.
12. Make service and operator independence assessable through documented control and dependency information.

## 12. Open decisions

The following remain intentionally unresolved:

- Concrete identity and authentication mechanisms.
- Peer discovery, routing, relay, and transport design.
- Protocol message formats and shared-state semantics.
- Storage-provider qualification and independence measurement.
- Exact data classification, retention, and disclosure policy.
- Artifact intake sandboxing and malware-analysis architecture.
- Rights review and dispute workflows.
- Capability and authorization model.
- Secret/key custody and recovery.
- Trust or reputation signals, if any, and their limits.
- Governance process implementation and legal structure.
- Execution-provider isolation and sensitive-input handling.
- Incident response coordination and vulnerability disclosure mechanisms.

No centralized trust authority, global reputation score, mandatory real-world identity, or single provider is approved by this document.

## 13. Next work

The Domain Responsibility & Interface Map and Threat Model & Failure Analysis have been produced. This context model should now be used as a consistency reference while reviewing:

- whether each actor's authority matches the domain ownership and interface contracts;
- whether rights, privacy, and disclosure boundaries remain distinct from retention and preservation;
- whether any first-party service has accidentally become a mandatory trust or availability dependency;
- whether the trust assumptions are realistic for the first product and for later independent network operation.

The next evidence-dependent step is reconciliation with actual implementation repositories, deployed contracts, and operational workflows when those sources are available.

## 14. Status and limitations

This document is an initial system-context and trust-boundary model derived from strategy and requirements. It is not a completed threat model, security audit, privacy impact assessment, legal assessment, or implementation verification. It does not establish that any listed control currently exists. All boundaries and assumptions must be refined against implementation evidence as repositories, contracts, deployment artifacts, and operational workflows become available.
