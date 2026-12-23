# Tessera — Threat Model & Failure Analysis

**Status:** Initial architecture threat model  
**Version:** 0.1  
**Decision state:** Threats and controls are derived from accepted strategy and the current architecture baselines. Mitigations are architectural requirements or design proposals unless explicitly marked as an existing strategic constraint. No implementation effectiveness is asserted.

**Companion documents:**
- `docs/architecture/architecture-baseline.md`
- `docs/architecture/requirements-taxonomy-and-traceability.md`
- `docs/architecture/system-context-and-trust-boundary-model.md`
- `docs/architecture/domain-responsibility-and-interface-map.md`

## 1. Purpose and scope

This document analyzes how Tessera's logical architecture could be attacked, misused, disrupted, or rendered unreliable. It covers the Core Archive and the surrounding ecosystem: intake, identity, provenance, storage, replication, retrieval, protocol coordination, discovery, clients, authorization, evidence, execution, governance, and sustainability.

The threat model is intended to:
- identify assets and security, privacy, integrity, availability, and governance objectives;
- define attacker classes and realistic capabilities;
- trace attack paths across trust boundaries and domains;
- identify preventive, detective, containment, and recovery controls;
- distinguish threats that can be mitigated from risks that can only be reduced or transparently accepted;
- produce testable follow-up requirements and verification work.

This is an architecture-level analysis, not a penetration test, cryptographic review, privacy impact assessment, legal opinion, or audit of deployed contracts or code. It does not establish that any control is implemented.

## 2. Security objectives and protected assets

Tessera must protect more than confidentiality. For a preservation network, integrity, provenance, availability, historical continuity, and authority boundaries are equally important.

| Asset | Security / resilience objective | Consequence if compromised |
|---|---|---|
| Preserved artifact bytes | Detect corruption, substitution, and unauthorized transformation | Loss of archival integrity or misleading retrieval |
| Model/version/artifact identities | Preserve stable, unambiguous identity and lineage | Confusion between original, release, and derivative |
| Manifests and completeness records | Accurately describe files, components, and dependencies | Incomplete or unusable preservation presented as complete |
| Publisher and release evidence | Preserve attributable claims and verification scope | Impersonation or false authenticity claims |
| Archive admission and status history | Preserve legitimate, reviewable decisions | Manipulated collection or false preservation status |
| Independent copies and operator relationships | Sustain recoverability across genuinely independent operators | Correlated loss or hidden concentration |
| Retrieval and integrity observations | Report current evidence and uncertainty accurately | False claims of availability or successful recovery |
| Protocol specifications and shared records | Preserve interoperability and historical semantics | Network fragmentation, incompatible behavior, or capture |
| User data, private submissions, and local preferences | Prevent unauthorized disclosure and control transfer | Privacy harm, loss of autonomy, or user distrust |
| Credentials, keys, and capabilities | Prevent theft, escalation, replay, and misuse | Unauthorized actions or identity compromise |
| Restricted evidence and personal information | Limit access and disclosure to authorized scope | Exposure of sensitive persons, sources, or communities |
| Indexes and discovery metadata | Resist poisoning, omission, and misleading status | Users retrieve malicious or misrepresented artifacts |
| Evaluation records and research context | Preserve methods, data, conditions, and uncertainty | False scientific claims or irreproducible conclusions |
| Execution inputs, outputs, and runtime context | Limit data exposure and preserve honest attribution | Confidentiality loss or misleading execution claims |
| Governance and institutional records | Preserve legitimate authority, accountability, and history | Capture, arbitrary policy change, or unreviewable decisions |
| Funding and cost records | Reveal concentration and continuity risks | Hidden dependency or unsustainable preservation obligations |
| Software dependencies and build/release artifacts | Detect supply-chain compromise and preserve traceability | Compromised clients, nodes, parsers, or verification tools |

### 2.1 Security objectives

1. **Integrity:** unauthorized or accidental modification must be detectable; correction must not erase relevant history.
2. **Authenticity:** claims about publishers, releases, and operators must be attributable and independently assessable.
3. **Availability and recoverability:** loss of one service, provider, operator, or route must not imply loss of the archive where independent copies exist.
4. **Confidentiality and privacy:** private user data, restricted evidence, and secrets must not become public by default.
5. **Authorization:** every privileged operation must be bounded by resource, purpose, scope, and applicable duration.
6. **Interoperability:** independent implementations must be able to inspect, verify, and participate without exclusive first-party infrastructure.
7. **Historical continuity:** identities, evidence, decisions, migrations, and corrections must retain meaningful lineage.
8. **Epistemic integrity:** source assertions, observations, inferences, and verified findings must remain distinguishable.
9. **Governance integrity:** no actor or coalition should silently obtain universal authority through funding, infrastructure, identity, or software control.
10. **Operational sustainability:** preservation status must not overstate durability where funding, redundancy, or operator continuity is weak.

## 3. Attacker and failure model

Threats may be deliberate, accidental, environmental, or systemic. A malicious actor is not required for every failure.

| Actor / failure source | Capabilities or conditions | Typical objectives / effects |
|---|---|---|
| Malicious publisher or contributor | Submit crafted artifacts, false metadata, misleading claims, malicious dependencies | Impersonation, malware delivery, provenance manipulation, rights ambiguity |
| Compromised publisher account or signing key | Issue apparently authentic release claims or replacement artifacts | Supply-chain compromise, malicious update, false continuity |
| Malicious or compromised node operator | Withhold, corrupt, replay, selectively serve, or misreport data | Disruption, manipulation, resource abuse |
| Sybil participant or coordinated operator group | Create many apparent participants or identities; share hidden control | Fake redundancy, manipulate coordination, amplify false claims |
| Storage or gateway provider | Observe traffic, restrict access, alter responses, change terms, disappear | Censorship, privacy leakage, lock-in, availability loss |
| Index operator | Selectively include/exclude, reorder, delay, or mislabel records | Search manipulation, censorship, malicious promotion |
| Malicious client or compromised endpoint | Misrepresent status, exfiltrate local data, request excess permissions | User deception, credential theft, privacy breach |
| Execution provider | Observe prompts/data, retain outputs, modify runtime, falsify measurements | Data extraction, output manipulation, false performance claims |
| Dependency maintainer or supply-chain attacker | Compromise package, build pipeline, update channel, or signing process | Code execution, backdoor, verification bypass |
| Governance insider or captured institution | Abuse privileges, conflicts, process manipulation, policy changes | Capture, censorship, unauthorized authority expansion |
| Funder or infrastructure sponsor | Apply financial, hosting, or operational leverage | Influence archive priorities or governance |
| External legal, political, or coercive actor | Compel a provider/operator or disrupt infrastructure within its jurisdiction | Access restriction, data disclosure, service shutdown |
| Opportunistic attacker | Exploit public endpoints and weak validation at scale | Resource exhaustion, spam, parser exploitation |
| Environmental/operational failure | Hardware failure, provider insolvency, network partition, staff loss, disaster | Data loss, delayed recovery, institutional discontinuity |
| Research/evaluation error | Incorrect methods, contaminated data, mistaken attribution | False claims without malicious intent |

### 3.1 Attacker capability assumptions

The architecture should assume an attacker may:
- control one or more accounts, keys, clients, nodes, providers, or dependencies;
- control multiple nominally separate participants through shared ownership or infrastructure;
- observe public network traffic and some metadata;
- delay, reorder, replay, suppress, or selectively forward messages;
- submit malformed, oversized, ambiguous, or adversarially structured inputs;
- exploit implementation defects or compromised update channels;
- exploit economic incentives, governance conflicts, or institutional pressure;
- combine valid credentials with actions outside the credential holder's legitimate authority.

The architecture should not assume an attacker can break correctly implemented modern cryptography at will, compromise every independent operator simultaneously, or defeat all physical and organizational safeguards. Such events remain residual catastrophic risks rather than normal design premises.

### 3.2 Failure classes

- **Component failure:** crash, bug, corruption, misconfiguration, or resource exhaustion.
- **Communication failure:** partition, delay, replay, reordering, censorship, or route loss.
- **Dependency failure:** provider/API/package/standard becomes unavailable, incompatible, or compromised.
- **Human/process failure:** mistaken review, lost expertise, key mishandling, conflicts, or incomplete handover.
- **Economic failure:** funding loss, cost escalation, provider exit, or correlated insolvency.
- **Adversarial failure:** intentional deception, sabotage, coercion, or capture.
- **Epistemic failure:** false inference, poor evidence, biased evaluation, or unjustified confidence.

## 4. Threat-analysis method and severity

Threats are described using:
- **Asset:** what is at risk.
- **Attack path:** how the threat crosses a boundary or exploits a responsibility.
- **Impact:** what can happen.
- **Controls:** prevention, detection, containment, and recovery.
- **Residual risk:** what remains even after controls.

Severity labels are qualitative:
- **Critical:** may cause irreversible archive loss, systemic authority capture, broad secret exposure, or widespread compromise of verification.
- **High:** may compromise a major security objective, create durable misinformation, or disrupt multiple independent participants.
- **Medium:** bounded impact, recoverable disruption, or localized misinformation/privacy harm.
- **Low:** limited impact with straightforward detection and recovery.

Severity is an initial architecture assessment, not a measured risk score. Likelihood and risk acceptance require implementation, operational, and economic evidence.

## 5. Threat register

### T-01 — Malicious artifact or parser exploitation

**Severity:** High  
**Assets:** intake services, client devices, node availability, artifact integrity.

**Attack path:** An attacker submits a malformed or deliberately complex model package, archive, metadata document, tokenizer, configuration, or nested dependency. A parser, previewer, scanner, or indexing component processes it with excessive privileges or resources.

**Impact:**
- remote code execution or memory corruption in a processing component;
- denial of service through decompression bombs, recursion, oversized structures, or pathological inputs;
- compromise of downstream nodes or clients that automatically inspect content;
- false completeness or integrity status if validation is confused with safe execution.

**Controls:**
- treat every submitted byte and metadata field as untrusted;
- separate parsing and inspection from execution;
- impose explicit size, depth, count, time, memory, and expansion limits;
- use constrained processing environments for risky formats;
- maintain parser/dependency provenance and update review;
- distinguish structural validity, integrity, malware analysis, and behavioral safety;
- preserve rejected-input evidence safely where retention is justified.

**Detection and recovery:** parser crash and resource telemetry; adversarial corpus and fuzz testing; quarantine affected processing paths; revoke compromised releases/clients with historical evidence retained; reprocess artifacts using corrected tooling.

**Residual risk:** unknown parser vulnerabilities and malicious formats may evade static inspection. No scanner can guarantee that an artifact is safe.

**Traceability:** ART-001–005; SEC-001, SEC-006; PRT-006.

### T-02 — Publisher impersonation or signing-key compromise

**Severity:** Critical  
**Assets:** publisher identity, release authenticity, model lineage, user trust.

**Attack path:** An attacker steals or misuses a publisher credential, compromises an upstream account, exploits ambiguous identity resolution, or publishes a malicious release that appears to originate from a trusted source.

**Impact:** users accept a substituted or malicious release; false provenance spreads into indexes and downstream archives; trust in historical release records is damaged.

**Controls:**
- distinguish publisher identity, release claim, artifact integrity, and rights;
- retain original source references and acquisition context;
- model key transitions, expiration, revocation, and compromise disclosures as historical events;
- support independent publisher verification and corroboration;
- avoid treating a valid signature as proof of safety or authorization beyond its scope;
- provide explicit states for unknown, disputed, revoked, and compromised evidence.

**Detection and recovery:** compare independent source records and release channels; preserve both the earlier and disputed release evidence; publish scoped warnings; reassess downstream copies and evaluations without silently rewriting history.

**Residual risk:** a compromised publisher may issue correctly signed malicious releases before compromise is detected; identity recovery may be disputed.

**Traceability:** IDV-001–006; SEC-002, SEC-007; EVD-002, EVD-003.

### T-03 — Artifact substitution, derivative confusion, or identity collision

**Severity:** High  
**Assets:** artifact bytes, stable identity, model/version lineage, evaluation records.

**Attack path:** A peer, provider, publisher, or index substitutes a derivative, quantized, repackaged, or unrelated artifact under a familiar name or ambiguous identifier. Alternatively, an identity scheme permits collision or alias confusion.

**Impact:** users retrieve the wrong artifact; evaluations are attributed to the wrong version; historical preservation claims become misleading.

**Controls:**
- separate model, version, artifact, and derivative identities;
- bind integrity evidence to exact bytes and declared manifests;
- preserve transformation lineage and source-to-derivative relationships;
- do not inherit authenticity, licensing, or preservation status automatically;
- require clients to display exact identity and verification scope.

**Detection and recovery:** byte-level verification; independent identity resolution; compare manifests and lineage; flag ambiguous records and preserve competing claims.

**Residual risk:** users may still choose the wrong artifact or misunderstand complex lineage; identity semantics require careful usability design.

**Traceability:** ARCH-002, ARCH-003; ART-003; IDV-001, IDV-002; IDX-003.

### T-04 — False preservation claims and unavailable copies

**Severity:** Critical  
**Assets:** Core Archive status, copies, retrieval observations, public confidence.

**Attack path:** An operator or provider claims to retain an artifact but deletes it, never stored it, stores only fragments, or cannot retrieve it. A stale receipt or old observation is presented as current evidence.

**Impact:** Tessera overstates preservation; an artifact becomes unrecoverable after other copies fail; users make decisions based on false availability.

**Controls:**
- distinguish declared storage, observed copy, integrity-checked copy, and recently retrievable copy;
- attach source and freshness to every status observation;
- conduct periodic retrieval and integrity checks appropriate to the preservation tier;
- measure effective operator and infrastructure independence;
- maintain recovery procedures and multiple retrieval routes;
- never convert a provider receipt alone into proof of current availability.

**Detection and recovery:** scheduled and independently initiated retrieval tests; reconcile copy observations; prioritize recovery from remaining verified sources; report gaps honestly.

**Residual risk:** a copy can disappear immediately after a successful check; no finite check frequency proves permanent availability.

**Traceability:** STR-001–007; ARCH-004; IDX-003, IDX-004; ECO-002.

### T-05 — Sybil identities, collusion, and false redundancy

**Severity:** Critical  
**Assets:** network coordination, replication diversity, evidence corroboration, governance integrity.

**Attack path:** One actor creates or controls many apparent nodes, indexes, reviewers, funders, or evidence sources. Participants may also share cloud providers, beneficial ownership, funding, legal jurisdiction, software control, or upstream data sources.

**Impact:** fake decentralization, manipulated coordination or curation signals, correlated storage loss, false independent corroboration, governance capture.

**Controls:**
- assess independence through control and dependency evidence, not participant count;
- distinguish identity count from operator, ownership, hosting, funding, and jurisdiction diversity;
- record provenance relationships among evidence sources;
- avoid simple majority assumptions for artifact integrity or truth;
- limit influence and resource allocation by scoped, abuse-resistant rules;
- preserve minority and conflicting observations.

**Detection and recovery:** dependency and relationship analysis; independent audits; anomaly detection; disclose uncertainty in independence assessments; diversify providers and operators.

**Residual risk:** beneficial ownership and covert coordination may be difficult or impossible to establish, especially across jurisdictions and pseudonymous participants.

**Traceability:** SEC-001; GOV-003; STR-004; EVD-001, EVD-002.

### T-06 — Peer protocol manipulation and network abuse

**Severity:** High  
**Assets:** protocol availability, node resources, shared records, user privacy.

**Attack path:** Malicious peers send malformed messages, replay stale announcements, exploit parsing differences, flood requests, eclipse a participant's view, selectively suppress updates, or exploit inconsistent version handling.

**Impact:** denial of service, inconsistent network views, poisoned discovery, delayed replication, privacy leakage, or protocol fragmentation.

**Controls:**
- validate message structure and semantic constraints at ingress;
- impose per-peer and global resource budgets;
- design replay resistance and request correlation where required;
- preserve source and freshness for peer observations;
- support multiple peers and routes to reduce eclipse/censorship risk;
- define version negotiation and explicit unsupported behavior;
- publish conformance cases and independent test vectors.

**Detection and recovery:** protocol fuzzing; peer diversity monitoring; partition and message-reordering simulations; isolate abusive peers without treating one operator as global authority; rebuild state from independently verifiable records.

**Residual risk:** network partitions and censorship cannot be eliminated; a participant may have a temporarily incomplete view.

**Traceability:** PRT-001–006; SEC-001, SEC-006; IDX-004.

### T-07 — Index poisoning, omission, and ranking manipulation

**Severity:** High  
**Assets:** discovery integrity, user decisions, archive visibility.

**Attack path:** An index operator or attacker manipulates metadata ingestion, search ranking, freshness, identity matching, or inclusion. Malicious records may be promoted while legitimate records are omitted or mislabeled.

**Impact:** users are directed to malicious or unsuitable artifacts; historical coverage becomes biased; index results are mistaken for authoritative archive status.

**Controls:**
- keep indexes replaceable and independently rebuildable;
- expose source, freshness, coverage, and known verification limitations;
- distinguish index presence from archive admission, preservation, availability, and authenticity;
- allow multiple independent indexes and direct record retrieval;
- preserve provenance for indexed fields and ranking signals where material.

**Detection and recovery:** compare independent indexes and source records; rebuild from portable records; publish corrections with lineage; provide direct verification independent of ranking.

**Residual risk:** users may rely on a convenient index and never inspect alternatives; ranking quality and neutrality remain contextual.

**Traceability:** IDX-001–004; PRT-002, PRT-006; UX-002.

### T-08 — Client compromise, deceptive presentation, or confused deputy

**Severity:** Critical  
**Assets:** user data, credentials, authorization decisions, verification outcomes.

**Attack path:** A compromised official or third-party client misrepresents verification, silently uploads local data, requests broader capabilities than needed, substitutes a download, or uses a user's authority for another purpose.

**Impact:** credential theft, unauthorized actions, privacy breach, malicious artifact acceptance, loss of user autonomy.

**Controls:**
- ensure critical verification can be reproduced outside the client;
- use explicit operation and data-disclosure summaries;
- scope capabilities to resource, purpose, and duration;
- separate authentication from authorization;
- make local and remote actions distinguishable;
- provide portable CLI/API access with equivalent verification semantics;
- avoid trusting UI labels as proof of backend state.

**Detection and recovery:** independent verification tools; signed/reproducible releases where feasible; client integrity and update checks; revoke compromised credentials/capabilities; publish client compromise notices and affected-version scope.

**Residual risk:** a compromised endpoint can observe user actions and secrets while in use; a user may accept a misleading interface.

**Traceability:** UX-002–005; SEC-002–006; IDV-005.

### T-09 — Credential theft, capability escalation, and replay

**Severity:** Critical  
**Assets:** user accounts/keys, privileged operations, governance and operator capabilities.

**Attack path:** Credentials are phished, stolen from a device, leaked in logs, replayed, delegated too broadly, or used after their intended purpose or validity. A service treats identity proof as unrestricted authorization.

**Impact:** unauthorized publication, access to restricted evidence, destructive local operations, governance abuse, or service compromise.

**Controls:**
- separate identity, authentication, authorization, and delegation;
- define least-privilege capabilities with explicit resource/action/purpose scope;
- support expiry and revocation semantics where applicable;
- protect secrets from ordinary logs and evidence records;
- require receiving domains to enforce authorization independently;
- record privileged actions without leaking secret material;
- avoid mandatory permanent real-world identity for ordinary public participation.

**Detection and recovery:** anomalous-use monitoring; credential rotation and revocation procedures; audit capability scope and delegation; contain compromised principals while retaining attributable history.

**Residual risk:** endpoint compromise and coercion can defeat controls; revocation propagation may be delayed in disconnected environments.

**Traceability:** SEC-002–007; GOV-004.

### T-10 — Privacy leakage through metadata and network observation

**Severity:** High  
**Assets:** user identity, research interests, contributor relationships, sensitive evidence, operational privacy.

**Attack path:** A provider, index, relay, peer, or observer correlates queries, timing, IP/network metadata, artifact requests, contribution patterns, or public identifiers. Hashes and encrypted payloads may still reveal relationships or activity.

**Impact:** profiling, censorship, targeted coercion, exposure of confidential research or community relationships, re-identification.

**Controls:**
- minimize data collected and transmitted for each operation;
- classify metadata as potentially sensitive;
- disclose provider and third-party visibility where material;
- separate public archive records from user-local activity;
- avoid requiring unnecessary real-world identity;
- support privacy-preserving access patterns where feasible;
- document residual traffic-analysis risks rather than promising anonymity.

**Detection and recovery:** privacy threat reviews; traffic and metadata analysis in test environments; reduce retention and correlation surfaces; notify affected parties when a material exposure is confirmed.

**Residual risk:** network-level observers may infer activity even when payloads are protected; perfect anonymity is not a realistic default guarantee.

**Traceability:** SEC-004, SEC-005; UX-004, UX-005; PRT-001.

### T-11 — Restricted evidence or personal-data disclosure

**Severity:** Critical  
**Assets:** personal data, confidential sources, protected community knowledge, vulnerability details.

**Attack path:** A restricted record is indexed, exported, replicated, logged, or exposed through an interface that assumes all archive-associated data is public. A reviewer or operator accesses evidence beyond their scope.

**Impact:** irreversible disclosure, personal or community harm, legal exposure, source retaliation, security risk.

**Controls:**
- classify data at field/record level where needed;
- separate retention, indexing, access, disclosure, redistribution, and execution permissions;
- minimize sensitive evidence collection;
- enforce authorization at each access boundary;
- keep secrets out of public records and ordinary logs;
- provide reviewable disclosure decisions and access records;
- avoid promising public verification when evidence was restricted.

**Detection and recovery:** access audits, export tests, privacy scanning, incident containment, removal from controllable caches and indexes where lawful and appropriate, and transparent disclosure of limits. Independent copies may not be retractable.

**Residual risk:** once sensitive information is publicly replicated, complete recall may be impossible. This makes prevention and minimization especially important.

**Traceability:** SEC-005; EVD-002; GOV-004; ARCH-005.

### T-12 — Evidence fabrication, laundering, and false corroboration

**Severity:** High  
**Assets:** provenance records, research conclusions, archive admission rationale, historical knowledge.

**Attack path:** An actor fabricates evidence, strips context, manipulates timestamps, republishes another source's claim through multiple channels, or presents derived inference as direct observation.

**Impact:** false confidence, distorted historical record, incorrect admission or prioritization, reputational harm, scientific misinformation.

**Controls:**
- classify claims as assertion, observation, inference, evaluation, or dispute;
- preserve source lineage, acquisition context, processing steps, and uncertainty;
- identify common upstream sources and avoid counting copies as independent corroboration;
- preserve conflicting and negative findings;
- retain correction and reassessment history;
- separate evidence integrity from the truth of the claim.

**Detection and recovery:** source comparison; provenance graph review; independent replication; reassessment with new evidence; publish corrections without erasing prior states.

**Residual risk:** authenticity of a record does not establish truth; sophisticated collusion and unknown sources may remain unresolved.

**Traceability:** EVD-001–005; IDV-003, IDV-004; GOV-004.

### T-13 — Governance capture and authority escalation

**Severity:** Critical  
**Assets:** protocol independence, archive admission, institutional continuity, non-deletion principle.

**Attack path:** A coalition exploits funding, infrastructure, identity concentration, conflicts, opaque procedures, or emergency claims to gain effective control. A role expands its privileges beyond its defined domain or attempts to impose institutional policy as protocol law.

**Impact:** censorship, arbitrary exclusion, capture of protocol evolution, misuse of archive admission, loss of independent operation, attempted deletion or suppression.

**Controls:**
- separate protocol governance, institutional administration, archive curation, and node operation;
- define scope and authority for every privileged action;
- disclose material conflicts and record recusals;
- preserve decision rationale, version, review, and accountability history;
- assess effective concentration and shared control;
- avoid unbounded emergency authority;
- ensure no governance capability can erase independently held copies.

**Detection and recovery:** independent governance audits; public decision and dependency records; appeal/review processes; forkable/open specifications; independent operator continuity.

**Residual risk:** legal coercion, informal influence, and coordinated capture cannot be eliminated by technical design alone. Governance legitimacy requires sustained institutional and community practice.

**Traceability:** GOV-001–006; PRT-003, PRT-004; ECO-003.

### T-14 — Economic coercion and preservation collapse

**Severity:** Critical  
**Assets:** long-term archive availability, operator diversity, institutional continuity.

**Attack path:** A single funder, provider, sponsor, token market, or execution business becomes a critical dependency. Costs rise, a provider exits, funding is withdrawn, or economic influence is exchanged for decision authority.

**Impact:** copies expire, operators leave, preservation priorities are distorted, or Core Archive continuity fails.

**Controls:**
- separate Core Archive obligations and accounting from optional execution economics;
- measure costs, renewal commitments, and funding concentration;
- maintain a continuity reserve and diversified funding pathways as operational strategy permits;
- disclose material dependencies and unfunded obligations;
- avoid treating speculative token value or execution revenue as guaranteed preservation funding;
- preserve portable data and migration paths.

**Detection and recovery:** periodic sustainability scenarios; provider and funding concentration review; staged migration; transparent preservation-gap reporting; prioritization based on documented risk and mission.

**Residual risk:** no architecture can guarantee permanent funding or eliminate global economic shocks.

**Traceability:** ECO-001–004; STR-004, STR-007; GOV-003, GOV-005.

### T-15 — External dependency or software supply-chain compromise

**Severity:** Critical  
**Assets:** clients, nodes, parsers, verification tools, protocol implementations, build and release integrity.

**Attack path:** A dependency, maintainer account, package registry, build system, update channel, compiler/toolchain, or release signing process is compromised. Malicious code enters a component that handles secrets, artifacts, or verification.

**Impact:** silent data exfiltration, false verification, remote compromise, corrupted records, widespread compromise across nominally independent operators using the same dependency.

**Controls:**
- maintain dependency inventories and provenance;
- review high-impact dependency changes and updates;
- separate build, release, and runtime trust where feasible;
- pin or constrain versions where justified while maintaining a security update path;
- use reproducible or independently verifiable builds where practical;
- minimize shared critical dependencies across independent implementations;
- retain tool and version context for verification results.

**Detection and recovery:** vulnerability and compromise monitoring; independent build comparisons; dependency audits; rapid scoped revocation and replacement; re-verification of affected outputs and artifacts.

**Residual risk:** upstream compromise may be discovered late; reproducible builds reduce but do not eliminate trust in toolchains and source review.

**Traceability:** SEC-001, SEC-007; PRT-002, PRT-006; ART-005; EVD-004.

### T-16 — Cryptographic obsolescence or long-term evidence failure

**Severity:** High  
**Assets:** artifact integrity evidence, signatures, identity history, long-term verification.

**Attack path:** Algorithms weaken, keys are lost or compromised, formats become unsupported, timestamps lose evidentiary value, or evidence cannot be interpreted after tools and standards disappear.

**Impact:** inability to validate historical claims, ambiguous identity transitions, false confidence in obsolete signatures, or loss of integrity assurance.

**Controls:**
- preserve algorithm, key, format, and verification context with evidence;
- plan cryptographic agility and transition procedures;
- preserve old evidence while adding new attestations or verification records;
- avoid silently rewriting historical verification states;
- retain portable specifications and test vectors;
- distinguish historical validity at a time from present-day cryptographic strength.

**Detection and recovery:** periodic cryptographic review; transition exercises; re-attestation where evidence and authority permit; independent interpretation tooling.

**Residual risk:** future cryptanalytic advances or lost key history may make some claims unverifiable. New attestations cannot retroactively prove every past event.

**Traceability:** SEC-007; IDV-005, IDV-006; EVD-002, EVD-003.

### T-17 — Time manipulation and ordering ambiguity

**Severity:** High  
**Assets:** provenance, release history, evidence chronology, governance sequence.

**Attack path:** A participant supplies false timestamps, clocks drift, events are replayed, records arrive out of order, or a system treats one local clock as globally authoritative.

**Impact:** false chronology, mistaken key/release ordering, misleading evidence lineage, disputes over governance or admission sequence.

**Controls:**
- record time source and uncertainty where material;
- distinguish event time, observation time, ingestion time, and publication time;
- preserve causal references and sequence evidence without assuming global clock certainty;
- allow late-arriving and conflicting events;
- avoid inferring truth from timestamps alone.

**Detection and recovery:** clock anomaly checks; cross-source comparison; explicit uncertainty labels; chronology reassessment with preserved original records.

**Residual risk:** precise global ordering may be impossible in disconnected or adversarial environments.

**Traceability:** EVD-002, EVD-003; IDV-003; PRT-005.

### T-18 — Denial of service and resource exhaustion

**Severity:** High  
**Assets:** intake, nodes, indexes, retrieval, public APIs, operator resources.

**Attack path:** Attackers flood submissions, queries, transfers, parsing jobs, expensive verification, or replication requests; they exploit unbounded work or asymmetric request costs.

**Impact:** service outage, increased operating costs, delayed preservation, degraded participation for ordinary users.

**Controls:**
- set bounded resource budgets for unauthenticated and authenticated operations;
- validate cheaply before expensive processing;
- support backpressure, quotas, prioritization, and cancellation;
- isolate expensive or risky workloads;
- make retry behavior safe and avoid amplification loops;
- preserve fair access and avoid permanent exclusion based solely on wealth or identity.

**Detection and recovery:** resource telemetry; load and abuse testing; circuit breakers and queue controls; alternate providers and nodes; recovery without losing accepted records.

**Residual risk:** public systems remain vulnerable to sufficiently large distributed attacks and capacity shocks.

**Traceability:** SEC-001; ART-001; PRT-005; UX-001; ECO-002.

### T-19 — Migration, recovery, and format obsolescence failure

**Severity:** Critical  
**Assets:** long-term artifact availability, metadata interpretation, identity and evidence continuity.

**Attack path:** A storage provider, file format, schema, runtime, or service becomes obsolete; migration is incomplete, corrupts files, drops metadata, or changes identities. Recovery uses an unverified source or loses lineage.

**Impact:** permanent loss or semantic degradation; false claims that a migrated copy is identical or complete.

**Controls:**
- preserve source artifacts and migration lineage;
- verify migrated bytes and record transformations;
- maintain format and dependency context;
- test export/import and recovery before relying on a path;
- preserve original records and schemas where possible;
- distinguish bit-preserving migration from semantic conversion.

**Detection and recovery:** periodic restoration drills; independent comparisons; migration manifests; rollback to verified sources; publish gaps and uncertainty.

**Residual risk:** some formats or dependencies may become impossible to interpret; semantic equivalence may not be provable.

**Traceability:** STR-005–007; ART-002, ART-004; ARCH-005; EVD-002.

### T-20 — Execution provider data exposure or result manipulation

**Severity:** High  
**Assets:** user prompts/data, model outputs, execution records, research validity.

**Attack path:** A hosted provider retains sensitive inputs, modifies the runtime or model, returns manipulated outputs, hides hardware/runtime context, or reports inaccurate measurements.

**Impact:** confidentiality breach, misleading evaluation, false reproducibility claims, user harm.

**Controls:**
- execution remains opt-in and separate from preservation;
- disclose what data leaves the user environment and who receives it;
- minimize submitted data and permissions;
- record exact artifact identity and known runtime/provider context;
- distinguish provider assertions from independent measurements;
- allow alternative providers and local execution where feasible;
- avoid treating successful execution as proof of exact reproduction.

**Detection and recovery:** independent repeat runs; compare outputs and runtime context; provider audits where available; disclose uncertainty and affected records.

**Residual risk:** remote execution necessarily exposes submitted data to some part of the execution environment; opaque hardware and runtime behavior may limit verification.

**Traceability:** EXE-001–005; SEC-004, SEC-005; EVD-004, EVD-007.

### T-21 — Rights, licensing, and legal-status misrepresentation

**Severity:** High  
**Assets:** contributor rights, archive legitimacy, access continuity, institutional reputation.

**Attack path:** A publisher or contributor supplies inaccurate license information; an index infers rights from public availability; a derivative inherits a license incorrectly; a rights holder's notice is ignored or misattributed.

**Impact:** unauthorized redistribution, wrongful restriction, legal exposure, contributor harm, or unjustified removal of access.

**Controls:**
- separate technical integrity, provenance, authorship, license assertion, and legal assessment;
- preserve license source, version, scope, and uncertainty;
- do not infer redistribution rights from public access or archive admission;
- represent rights disputes and notices as attributed, reviewable records;
- keep retention, access, and redistribution decisions distinct;
- obtain appropriate review for jurisdiction-specific questions.

**Detection and recovery:** periodic rights-record review; source verification; scoped access changes where justified; preserve decision history and avoid silently rewriting provenance.

**Residual risk:** legal interpretation can be contested and jurisdiction-dependent; technical architecture cannot resolve every rights dispute.

**Traceability:** ART-004, EVD-006; SEC-005; GOV-004.

### T-22 — Evaluation manipulation, dataset leakage, and false capability claims

**Severity:** High  
**Assets:** model evaluations, scientific integrity, archive representation, user decisions.

**Attack path:** A publisher or evaluator manipulates benchmarks, contaminates test data, cherry-picks results, hides resource use, or claims capabilities unsupported by independent evidence.

**Impact:** distorted model comparisons, misleading research, poor adoption decisions, biased archive priorities.

**Controls:**
- preserve evaluation data, methods, versions, configurations, and resource context;
- distinguish self-reported claims from independent evaluations;
- retain negative, conflicting, and minority results;
- record contamination and leakage history when known;
- avoid collapsing multidimensional evaluation into a universal score;
- support independent reassessment.

**Detection and recovery:** reproduce selected evaluations; inspect provenance and benchmark lineage; compare independent methods; append corrections and revised findings.

**Residual risk:** evaluation can remain biased or incomplete even when methodology is disclosed; full reproduction may be impossible.

**Traceability:** EVD-001–007; EXE-002, EXE-003, EXE-005; ARCH-006.

### T-23 — Governance or operator record equivocation

**Severity:** High  
**Assets:** governance history, protocol versions, archive decisions, operator accountability.

**Attack path:** A participant presents different versions of a decision or state to different audiences, suppresses an earlier record, or claims an action was authorized under a version that was not applicable.

**Impact:** inconsistent network behavior, disputes, hidden policy changes, loss of accountability.

**Controls:**
- version and preserve decision records;
- identify authority, scope, effective time, and superseded versions;
- provide independent record replication and verification;
- distinguish local policy from shared protocol rules;
- preserve signed or otherwise attributable statements without treating attribution as proof of legitimacy.

**Detection and recovery:** compare independent copies and publication channels; reconstruct decision lineage; publish equivocation evidence and scoped findings.

**Residual risk:** isolated participants may receive inconsistent views during partitions; resolving legitimacy may require governance processes beyond technical evidence.

**Traceability:** GOV-001, GOV-004, GOV-006; PRT-003, PRT-004; EVD-003.

## 6. Failure-mode and recovery analysis

This section focuses on service and institutional failures that may occur without an attacker. It complements the threat register.

| Failure scenario | Immediate effect | Required system behavior | Recovery evidence / limitation |
|---|---|---|---|
| Official Hub unavailable | First-party user interface is inaccessible | Independent clients, CLI, and direct records remain usable for supported core functions | Verify equivalent workflow through an independent client |
| One index disappears | Search coverage or convenience declines | Other indexes and direct record sources remain usable; no identity or archive state is lost | Rebuild from portable records; completeness depends on available sources |
| One storage provider exits | Copies at that provider become unavailable or at risk | Identify affected copies, retrieve from alternatives, migrate and verify replacements | Record which copies were recovered and which remain missing |
| One operator deletes its local copy | Redundancy decreases | No authority over other copies; update copy observations and trigger recovery if needed | Independent retrieval confirms surviving copies; no guarantee if all copies are gone |
| Network partition | Participants have incomplete or divergent views | Permit bounded local operation; preserve conflicting observations; avoid false global-finality claims | Reconcile after connectivity returns without erasing history |
| Replication is interrupted | New copy may be incomplete | Mark partial/pending; do not count as verified copy until integrity checks pass | Resume or restart from verified source |
| Index receives stale metadata | Search result may misstate current state | Expose freshness and source; do not let index override authoritative records | Re-index and append correction |
| Publisher key is suspected compromised | Authenticity of affected releases is uncertain | Preserve old evidence; flag scope and uncertainty; do not silently rewrite publisher history | Independent investigation and key-transition evidence |
| Curator or steward becomes unavailable | Admission/review queue slows | Existing records and independent preservation continue; succession process governs delegated authority | Handover and continuity records; no undocumented privilege transfer |
| Funding source is withdrawn | Renewals and operations may be at risk | Expose funding gap, prioritize by documented policy, activate continuity planning | Cost and obligation report; no guarantee of replacement funding |
| External format becomes unsupported | Future interpretation/retrieval becomes harder | Preserve original bytes and format documentation; plan validated migration | Migration tests may preserve bytes but not full semantics |
| Execution market fails | Optional execution workflows decline | Archive, discovery, retrieval, and verification continue | Provider alternatives or local execution if available |
| Critical dependency is compromised | Affected software versions may be unsafe | Isolate/update affected components; preserve evidence; independently verify critical records | Scope may remain uncertain until investigation completes |
| Cryptographic algorithm is deprecated | Historical assurance weakens | Preserve old evidence and add transition evidence where justified | New evidence does not prove every past event retroactively |
| Governance process is disputed | Participants may disagree on policy validity | Preserve competing decisions and authority claims; avoid silent unilateral rewrite | Resolve through defined dispute processes; technical system records but does not replace legitimacy |

### 6.1 Recovery principles

- Recovery must not silently convert uncertain state into success.
- A replacement copy is not considered verified until the applicable checks complete.
- A migration must preserve source identity and transformation lineage.
- Conflicting records remain available for assessment.
- Recovery authority is scoped; it does not create a general power to erase or rewrite independent history.
- The system must report unrecovered gaps and the evidence supporting its current status.

## 7. Cross-cutting control architecture

Controls should be layered. No single mechanism—cryptographic, economic, social, or operational—solves all threat classes.

| Control family | Required properties | Main domains |
|---|---|---|
| Input and parser safety | Bounded parsing, validation, isolation, adversarial testing | D-02, D-05, D-06, D-07 |
| Identity and provenance | Stable identities, attributed claims, key lifecycle, lineage | D-03, D-09 |
| Integrity verification | Exact-byte verification, manifests, migration checks, independent clients | D-02, D-03, D-04, D-07 |
| Authorization | Least privilege, explicit scope/purpose, delegation limits, local enforcement | D-08 and all operation-owning domains |
| Privacy and disclosure | Data minimization, classification, explicit provider disclosure, restricted evidence controls | D-07, D-08, D-09, D-10 |
| Network resilience | Peer diversity, resource limits, partial-failure semantics, portable protocols | D-04, D-05, D-06 |
| Preservation resilience | Independent copies, retrieval testing, recovery, migration, cost visibility | D-01, D-04, D-12 |
| Evidence integrity | Source lineage, claim typing, uncertainty, correction history | D-03, D-09, D-11 |
| Supply-chain security | Dependency inventory, provenance, release validation, independent builds where feasible | All implementation domains |
| Governance integrity | Authority separation, conflict disclosure, historical decisions, independent operation | D-01, D-05, D-11, D-12 |
| Sustainability | Cost measurement, funding diversity, continuity scenarios, separation from execution economics | D-01, D-04, D-10, D-12 |

## 8. Risk priorities for architecture and product sequencing

The following priorities are recommended for design attention. They are not a statement that all mitigations must be implemented in the first release.

### P0 — Foundational constraints

1. Exact artifact identity and integrity verification; no silent substitution.
2. Safe handling of untrusted artifacts and metadata.
3. Explicit separation of authentication, authorization, and authority.
4. Accurate representation of preservation, availability, and verification states.
5. No mandatory central service for core independent operation.
6. Protection of secrets and restricted evidence.
7. Domain-specific authority and non-deletion boundaries.
8. Recovery and replication semantics that do not overstate durability.
9. Separation of Core Archive from execution and speculative economics.

### P1 — First usable product and early network

1. Publisher/release provenance and key-transition history.
2. Independent client verification and portable records.
3. Index freshness, source attribution, and replaceability.
4. Privacy-aware user workflows and clear provider disclosure.
5. Resource limits and abuse resistance on public operations.
6. Evidence lineage, uncertainty, and correction history.
7. Supply-chain and release integrity for critical software.
8. Funding and provider dependency visibility.

### P2 — Network and ecosystem expansion

1. Stronger Sybil/collusion and effective-independence analysis.
2. More mature peer diversity and eclipse/censorship resistance.
3. Long-term cryptographic transition exercises.
4. Advanced execution integrity and reproducibility assessment.
5. Longitudinal evaluation manipulation and dataset contamination analysis.
6. Expanded recovery and disaster exercises across jurisdictions and operators.

### P3 — Long-term capabilities

1. Mature independent governance and institutional succession mechanisms.
2. Long-term evidence interpretation and historical reassessment tooling.
3. Broader privacy-preserving participation and metadata-risk reduction.
4. Advanced cross-network preservation and economic resilience models.

## 9. Reconciliation of threat-derived requirements

The proposed additions from the initial threat review have now been reconciled against the requirements baseline. Eleven new requirement identifiers were added. ART-006 was merged into the existing ART-003 requirement to avoid duplicate obligations.

| Original proposal | Reconciliation | Reason |
|---|---|---|
| SEC-008 | Added as SEC-008 | Explicit resource limits for untrusted external inputs. |
| SEC-009 | Added as SEC-009 | Safe parsing and isolation of risky artifact inspection. |
| STR-008 | Added as STR-008 | Explicitly distinguishes declared, observed, integrity-checked, and recently retrievable copies. |
| STR-009 | Added as STR-009 | Makes effective independence and shared dependencies inspectable. |
| IDV-007 | Added as IDV-007 | Preserves scoped publisher-key compromise and transition history. |
| IDX-005 | Added as IDX-005 | Makes discovery source/freshness/verification limitations explicit. |
| SEC-010 | Added as SEC-010 | Makes external data-transfer disclosure and minimization testable. |
| EVD-008 | Added as EVD-008 | Distinguishes independent corroboration from copied/common-source claims. |
| GOV-007 | Added as GOV-007 | Makes authority scope and review history explicit for privileged actions. |
| ECO-005 | Added as ECO-005 | Makes material continuity dependencies and unfunded obligations reportable. |
| EXE-006 | Added as EXE-006 | Makes execution disclosure/provider/artifact/runtime context explicit. |
| ART-006 | Merged into ART-003 | Existing ART-003 already covers derivative identity; its scope now explicitly includes source-byte identity, migration lineage, and completeness gaps. |

The requirements matrix is the authoritative location for the reconciled requirement wording, priority, and verification approach. This threat model retains the reconciliation rationale and threat linkage. No implementation or control effectiveness is implied by adding a requirement.

## 10. Residual risks and unavailable guarantees



The following cannot be eliminated by architecture alone:

- **Permanent availability:** no finite number of copies guarantees survival under correlated catastrophe, coercion, or total loss.
- **Truth of claims:** signatures, hashes, and provenance establish limited properties, not universal truth.
- **Endpoint compromise:** a fully compromised user device can expose data and actions available to that device.
- **Traffic analysis:** metadata and timing may reveal activity even when content is protected.
- **Legal and political coercion:** independent operators may be subject to different laws and pressures.
- **Covert collusion:** beneficial control and coordination may be hidden or impossible to prove.
- **Scientific uncertainty:** methods and conclusions can be wrong without malicious intent.
- **Rights disputes:** legal status may be ambiguous, contested, or jurisdiction-dependent.
- **Economic continuity:** funding and provider availability cannot be guaranteed indefinitely.
- **Future cryptographic change:** future advances may weaken historical evidence despite planned transitions.

Tessera should report these limits accurately. It must not market mitigations as absolute guarantees.

## 11. Verification and validation plan

Threat controls should be verified through a portfolio of methods:

1. **Threat-model review:** confirm each high-impact asset and trust boundary has relevant threats and controls.
2. **Adversarial input testing:** fuzz parsers, manifests, metadata, protocol messages, and import/export paths.
3. **Integrity and substitution testing:** corrupt, truncate, reorder, replace, and migrate artifact data.
4. **Authorization testing:** attempt cross-scope access, overbroad delegation, replay, expired capability use, and confused-deputy operations.
5. **Privacy testing:** observe network requests, logs, exports, and provider interactions for unintended disclosure.
6. **Interoperability testing:** use independent clients, indexes, nodes, and verification implementations.
7. **Partition and failure testing:** simulate outages, delays, reordering, provider loss, and interrupted replication.
8. **Sybil and collusion exercises:** model shared ownership, infrastructure, funding, and upstream evidence sources.
9. **Governance tabletop exercises:** simulate conflicts, capture attempts, key personnel loss, disputed decisions, and unauthorized authority escalation.
10. **Recovery drills:** restore from independent copies and validate the complete artifact and metadata lineage.
11. **Supply-chain exercises:** simulate compromised dependencies, signing keys, and update channels.
12. **Sustainability scenarios:** test provider exit, funding withdrawal, and cost escalation against preservation obligations.

Each result should record the tested implementation and version, configuration, environment, evidence, limitations, and remediation status. A passing test must not be represented as proof against untested threat classes.

## 12. Open decisions

The following remain open and should be decided only after requirements and candidate designs are compared:

- concrete sandboxing/isolation model for intake and artifact inspection;
- resource-budget and abuse-control policy by operation;
- identity and key compromise recovery semantics;
- capability representation, delegation, and revocation behavior under partitions;
- storage observation and retrievability measurement model;
- effective-independence evidence and its limitations;
- privacy-preserving discovery and retrieval mechanisms;
- protocol replay protection and peer-diversity strategy;
- evidence-source relationship representation;
- audit-record integrity and confidentiality mechanisms;
- supply-chain assurance and reproducible-build scope;
- cryptographic transition and long-term timestamp/evidence strategy;
- disaster recovery tiers and preservation service objectives;
- governance review and dispute process implementation.

No specific cryptographic algorithm, identity provider, consensus mechanism, storage network, sandbox technology, database, or monitoring stack is selected here.

## 13. Next work

The threat-derived requirements in Section 9 have been reconciled with the traceability matrix. The logical data model and six initial domain contracts are also available.

The next review should validate that the highest-priority threats are addressed by explicit requirements, domain ownership, lifecycle rules, and conformance expectations. Particular attention is needed for untrusted-input isolation, authorization boundaries, privacy leakage, rights disputes, and correlated preservation failure.

Technology selection should follow this consistency review and first-product scope definition, not precede them.

## 14. Status and limitations

This is an initial architecture threat model based on accepted strategy and current logical architecture documents. It is not a completed security assessment, implementation audit, formal verification, legal review, or proof of deployed controls. Threat severity is qualitative and must be revisited with concrete architecture, code, deployment, operator, and economic evidence.
