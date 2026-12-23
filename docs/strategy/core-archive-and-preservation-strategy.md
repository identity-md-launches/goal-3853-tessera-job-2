# Core Archive and Preservation Strategy

**Status:** Strategy decisions and proposals  
**Last updated:** 2026-12-21

This document records the current strategic direction for Tessera's model preservation work. It does not authorize implementation choices, legal conclusions, or automatic archival of candidate models.

## Accepted strategic direction

### 1. Historical + Representative Core Archive

Tessera's Core Archive should preserve both historically significant models and models that represent the breadth and diversity of AI development. Selection should not be limited to the newest or most popular models.

### 2. Two distinct archival collections

The archive distinguishes:

- **Core Model Collection:** models whose files Tessera actually preserves and integrity-checks.
- **Historical Registry:** historically significant models for which Tessera records available metadata, provenance, version/history information, and integrity identifiers, even when file preservation or public redistribution is not possible.

A Historical Registry entry must never imply that model files are held by Tessera or are available for download.

### 3. Two complementary preservation priorities

Tessera should pursue both:

- **Active & Trending Models:** current, popular, newly released, and repeatedly requested models. Eligible candidates may be admitted quickly, followed by review of sustained demand and long-term preservation value.
- **Historical & Representative Models:** historically, scientifically, or technically significant models; important architectural or modality milestones; and underrepresented or at-risk models.

Popularity is a legitimate product and acquisition signal, but it must not crowd out diversity or historical preservation. A currently popular model may later become historically significant.

### 4. Separate discovery, distribution, and preservation

These are related but distinct functions:

- **Discovery:** helping users find models they want now.
- **Distribution:** providing reliable, verifiable access and downloads.
- **Preservation:** making an explicit longer-term commitment to retain model files and/or historical records.

A model being discoverable or downloadable does not automatically mean it belongs in the permanently funded Core Model Collection.

### 5. Proactive preservation monitoring

Tessera should establish a proactive program that monitors models and sources for signals of possible disappearance or reduced availability, identifies candidates at risk, prioritizes them, and routes them for review.

Monitoring is not automatic archival. Every preservation or distribution decision remains subject to eligibility review, including rights and licensing, provenance, privacy, and applicable safety requirements.

### 6. Hybrid monitoring strategy

Tessera's monitoring approach should combine two complementary modes:

- **Curated monitoring:** continuously track selected, trusted sources and curated lists that are known to publish or maintain important models.
- **Broad discovery:** allow discovery of relevant models and emerging sources beyond the curated set, so the monitoring system does not become limited to a fixed list of platforms or publishers.

This hybrid direction is intended to balance signal quality and operational focus with breadth and the ability to detect models or sources outside established channels. The specific source list, discovery methods, monitoring cadence, and prioritization signals remain open questions.

Discovery or a monitoring alert does not trigger automatic preservation. Candidates must still pass the applicable eligibility and selection reviews.

### 7. Primary sources and secondary intelligence sources

Tessera's monitoring should distinguish sources that provide direct evidence from sources that help surface leads and context.

**Primary sources** are the preferred starting point for discovering models and verifying changes to their availability. The source landscape should include:

- **GitHub and code-hosting repositories:** model-related repositories, releases, source code, project activity, and maintainer announcements.
- **Official websites and direct publisher channels:** AI labs, companies, universities, research groups, and individual project or model publishers.
- **Independent developer communities and open-source projects:** communities and project spaces that may publish or discuss models outside major hosting platforms.
- **Model-hosting platforms:** including Hugging Face and other relevant hosts, treated as useful sources rather than the sole or authoritative center of Tessera's monitoring.

**Secondary intelligence sources** help identify leads, trends, and early warning signals, but should not by themselves be treated as authoritative proof that a model has disappeared, been restricted, or changed ownership or licensing. They should include both:

- **AI news and analysis publications:** specialist reporting and analysis about model releases, industry developments, policy changes, platform decisions, and restrictions.
- **Technical newsletters and discovery communities:** curated technical updates, independent project roundups, and community discussions that may surface new or overlooked models.

When a secondary source raises a relevant signal, Tessera should seek confirmation from the relevant primary source or other reliable evidence before recording the event as verified or acting on it.

The user has accepted including both news/analysis sources and technical newsletters/discovery communities. Specific publications, communities, source rankings, and monitoring methods have not yet been selected.

### 8. Model-level and publisher-level monitoring

Tessera's monitoring scope should cover both individual models and the entities or people that publish and maintain them. These are complementary monitoring targets:

- **Model-level monitoring:** track individual models and their known identifiers, versions, releases, files or manifests, availability, licensing information, and other relevant changes or disappearance signals.
- **Publisher-level monitoring:** track relevant AI labs, companies, universities, research groups, independent developers, and other publishers or maintainers. This can surface new model announcements, releases, project changes, publisher statements, and early signals before a model is widely indexed by hosting platforms.

Publisher-level signals should be linked to the relevant model or project when evidence supports that relationship. A publisher announcement or change should not automatically be treated as proof that every model associated with that publisher has changed status.

The user has accepted monitoring both models and publishers. The exact publisher identity model, source-to-publisher relationship rules, and monitoring methods remain open questions.

### 9. Persistent publisher profiles

Tessera should maintain persistent profiles for relevant model publishers and maintainers, including AI labs, companies, universities, research groups, independent developers, and other entities or individuals who publish or maintain models.

A publisher profile may connect:

- Known identity information and official websites, repositories, and accounts.
- Models and projects published, maintained, or contributed to by that publisher.
- Releases and significant project changes over time.
- Relevant announcements and public statements.
- Documented relationships with researchers, institutions, and other publishers.

These profiles should provide continuity across monitoring events and help Tessera build a navigable historical picture of the model ecosystem, rather than treating every announcement as an isolated item.

Relationships and identity claims must retain their evidence and confidence/provenance. Tessera should distinguish confirmed relationships from inferred, disputed, or unverified associations, and should not imply endorsement or affiliation where none is established.

The user has accepted persistent Publisher Profiles as a strategic direction. The exact profile schema, identity-resolution process, relationship taxonomy, update policy, and treatment of personal information remain open questions.

## Proposed operating framework

### Candidate assessment pipeline

1. **Candidate Discovery** — identify candidates across model repositories, research publications, labs, universities, and open communities.
2. **Eligibility Check** — assess provenance, rights, licensing, privacy, and safety.
3. **Individual Assessment** — assess historical, technical, scientific, and community significance, as well as disappearance risk.
4. **Portfolio Assessment** — determine what the candidate adds to the collection and whether it addresses a representation gap.
5. **Preservation Feasibility** — assess size, cost, integrity verification, replication, and long-term storage sustainability.
6. **Selection Decision** — record the outcome, rationale, evidence, and review date.

### Portfolio-aware selection

Selection should account for the collection as a whole rather than relying only on isolated model scores or rigid quotas. Relevant dimensions include architecture, modality, language, domain, scale, and origin.

Diversity is a tie-breaking and portfolio-shaping consideration when candidates have otherwise comparable preservation value. Fixed quotas are not currently adopted.

### Possible intake outcomes

- Core Model Collection
- Sponsored preservation
- Independent community archive
- Historical Registry
- Not selected at this time

These are proposed intake outcomes, not yet a finalized funding or governance model.

### Censorship-resilience and at-risk models

Tessera should consider models with alternative alignment approaches, including less-restricted or uncensored variants, as part of its broader model landscape. It should also monitor models that become difficult to access because of platform policy changes, publisher withdrawal, government restrictions, or other causes.

The reason for a model's removal or restriction should be recorded only when supported by evidence. Suggested classifications include:

- Government restriction
- Platform policy change
- Publisher withdrawal
- Copyright or licensing issue
- Privacy or safety concern
- Unknown or unverified reason

Tessera should not assume that every removal is censorship, nor should it promise to preserve or redistribute every removed model. Rights, privacy, safety, and applicable legal requirements remain eligibility constraints.

### Initial qualitative triage (accepted direction)

The initial candidate-triage process should use a simple qualitative classification rather than a numerical priority/risk scoring system. This is an intentional starting point: it keeps early decisions understandable and reviewable, and avoids implying numerical precision before Tessera has enough operational evidence to calibrate a scoring model.

The qualitative categories and their definitions remain to be designed. Tessera may later introduce a more structured or quantitative assessment as monitoring experience, historical data, and evaluation criteria mature. Moving to numerical scoring is a future option, not a commitment or a prerequisite for the initial program.

### Two-axis qualitative triage (accepted direction)

The initial qualitative triage should combine two independent dimensions rather than collapsing the nature of an event and the urgency of the response into one label:

1. **Event/model condition:** describe what was detected, such as a newly discovered model, an active or trending model, a model showing signs of reduced availability or possible disappearance, a model that has disappeared, or a material publisher, provenance, or licensing change.
2. **Response urgency:** describe how quickly Tessera should investigate or act, using a simple qualitative scale such as routine, monitor, urgent, and critical.

The two dimensions must remain independent. For example, a newly discovered model may require only routine review, while a historically important model showing credible signs of imminent disappearance may require urgent attention. An event category must not automatically determine its urgency; urgency should reflect the evidence, potential impact, and time sensitivity.

The examples above are an initial conceptual direction, not a finalized taxonomy. Exact labels, definitions, evidence thresholds, and escalation actions remain open for discussion. Numerical scoring may be considered later, after operational experience provides a basis for calibration.

### Proactive escalation before disappearance (accepted direction)

A candidate may warrant urgent or critical response before its files become unavailable. Tessera's triage should therefore account for credible advance warnings, not only confirmed disappearance. Examples include an official publisher announcement of an upcoming shutdown or withdrawal, a documented decision to discontinue a project, or a verified notice of an impending access restriction.

The urgency assigned should reflect the credibility of the evidence, the expected time window, the model's preservation significance, and the feasibility of taking timely action. An advance warning is a trigger for expedited investigation and eligibility review, not automatic permission to archive or redistribute the model.

### Evidence threshold for proactive escalation (accepted direction)

Informal activity signals alone—such as reduced maintainer activity, a lack of recent updates, or apparent repository inactivity—should not independently trigger urgent or critical escalation. Proactive escalation should be based on credible, verifiable evidence, such as an official publisher announcement or a documented impending restriction or withdrawal.

Informal signals may be retained as contextual research leads, but they are not sufficient on their own to establish imminent disappearance or justify urgent/critical status.

### Linked model and publisher histories (accepted direction)

Model-level monitoring histories should be linked to the relevant persistent Publisher Profiles. Users and monitoring workflows should be able to navigate in both directions: from a publisher profile to the histories of models associated with that publisher, and from a model's history to the profiles of its relevant publishers or maintainers.

These links must be evidence-backed and preserve the nature and confidence of each relationship (for example, published by, maintained by, or contributed to). A link must not imply ownership, endorsement, or responsibility beyond what the evidence supports. Where attribution is uncertain, disputed, or unverified, that status should remain explicit rather than being presented as a confirmed relationship.

Publisher-to-model relationships should be time-aware and historically preserved. When a model's publisher, maintainer, or contributor relationships change, Tessera should retain the earlier relationship and record the new one with the available effective dates or observed dates, evidence, and confidence status. Historical relationships should not be silently overwritten by the current relationship; the record should make clear which associations are current, ended, disputed, or unverified.

The exact relationship taxonomy, evidence model, date semantics, and process for correcting historical attribution remain open questions.

### Model-level monitoring history (accepted direction)

Tessera should maintain one consolidated monitoring-history record per model, rather than treating each detected alert as a separate top-level record. Multiple alerts and monitoring events concerning the same model should be appended to that model's history as distinct, time-ordered entries.

The model's history should retain alerts even when they are later found to be inaccurate, unsubstantiated, resolved, or otherwise non-actionable. Each event entry should preserve its original evidence and source, detection time, initial classification and urgency, subsequent verification or investigation outcome, status changes, and rationale for closure or correction where available.

This model-level history is intended to support auditability, improve monitoring quality, identify recurring false positives, and reduce repeated investigation of the same signal. An alert entry is not itself proof that the reported event occurred; the system must clearly distinguish the original report or signal from verified facts and later conclusions.

The exact record schema, retention period, access controls, and correction workflow remain open questions.

### Historical snapshots of public model and publisher information (accepted direction)

Tessera should retain periodic, time-stamped snapshots of relevant public information about models and publishers, in addition to recording detected changes and monitoring events. The goal is to help reconstruct what was publicly visible or reported at a particular point in time, rather than relying only on the latest state or on changes that monitoring happened to detect.

Snapshots should retain source provenance and capture time, and clearly distinguish the information observed at that time from later corrections, interpretations, or verified conclusions. They should complement—not replace—model-level monitoring histories, publisher profiles, and the time-aware history of relationships between them.

Snapshots are limited to textual information and metadata. Tessera should not preserve copies of source webpages, PDFs, images, or other original publication artifacts as part of this snapshot capability. The captured text and metadata should retain source references and capture timestamps so that their provenance and historical context remain clear.

Snapshots should be captured using both complementary mechanisms: (1) periodic snapshots on a defined schedule, to preserve a regular historical baseline even when no change is detected; and (2) event-triggered snapshots when a relevant change is detected, to capture developments close to when they occur. Event-triggered capture should supplement, not replace, the periodic baseline.

**Historical preservation of corrected metadata (accepted direction):** when a publisher or other authoritative source corrects previously published model or publisher information, Tessera should preserve the previously observed value and the corrected value as distinct, time-aware historical states rather than silently overwriting the earlier record. The correction should be linked to its source, observation/correction time, and available explanation or evidence. The record must distinguish what was previously published or observed from what is currently represented as corrected; retaining an old value does not mean Tessera continues to endorse it as accurate. The exact correction workflow, authority rules, and treatment of disputed corrections remain open questions.

**Preserving conflicting source claims (accepted direction):** when credible sources provide conflicting information about a model or publisher, Tessera should preserve the competing claims with their respective sources, observation/publication dates, and available supporting evidence rather than silently selecting one account and discarding the other. The record should make the disagreement explicit and distinguish verified facts, attributed claims, disputed interpretations, and unresolved questions. Later evidence or resolution may be added without erasing the earlier record. The exact source-authority rules, conflict taxonomy, and resolution workflow remain open questions.

**Claim-level confidence and verification status (accepted direction):** Tessera should record an explicit confidence/verification assessment for individual claims or facts, not merely display their source. The initial presentation may use qualitative labels such as confirmed, likely, unverified, and disputed. These are illustrative starting labels, not a finalized taxonomy. Confidence must be grounded in the available evidence and provenance, and should remain distinct from the source's identity or reputation and from whether a claim is currently disputed. Assessments may change when new evidence appears, but prior assessments and the reason for each change should remain in the historical record. The exact labels, definitions, evidence thresholds, and review process remain open questions.

**Multiple-source evidence for individual claims (accepted direction):** a single claim or fact should be linkable to multiple sources and supporting evidence, with each source's contribution, provenance, and observation/publication time retained separately. Tessera should distinguish genuinely independent corroboration from sources that merely repeat, quote, or derive their information from the same original source. Source count alone must not inflate confidence; confidence assessments should account for evidence independence, directness, quality, and any known dependencies between sources. The exact source-dependency model and corroboration rules remain open questions.

**Auditable reasoning and decision provenance (accepted direction):** Tessera should retain an auditable record of how a claim-level conclusion or confidence assessment was reached. This record should link the relevant claims, source materials/references, evidence items, source-dependency assessment, evaluation steps or rationale, and the resulting conclusion/status. It should also preserve when the assessment was made and subsequent revisions with their reasons, so reviewers can reconstruct and reassess the conclusion without silently overwriting prior reasoning. This is an evidence-and-rationale trail, not a requirement to expose private internal model reasoning or hidden chain-of-thought. The exact record structure, level of detail, reviewer roles, and update process remain open questions.

**Portable, machine-readable evidence-history exports (accepted direction):** Tessera should support exporting claim histories, source references, evidence links, confidence/verification assessments, conflicts, and assessment provenance in an open, machine-readable format. The export should be understandable and independently reviewable by researchers or external systems without requiring access to Tessera itself. This is an interoperability and auditability requirement; the specific format(s), schema/versioning, packaging, and privacy/rights filtering rules remain open questions.

The exact fields to capture, periodic schedule, event definitions and detection thresholds, storage and retention policy, handling of source deletions or corrections, and legal/privacy constraints remain open questions. Snapshotting public information does not by itself authorize preserving or redistributing underlying model files or other protected content.

**Source deletion does not automatically delete a previously captured snapshot (accepted direction):** when information is removed from its original public source, Tessera should retain the previously captured textual snapshot and metadata as part of the historical record rather than automatically deleting it. The disappearance or removal should itself be recorded as a subsequent event when detected, with its source and observation time. Retention of a historical snapshot does not imply that the information remains current, that its accuracy is guaranteed, or that it may be republished without restriction. Applicable privacy, rights, legal obligations, and correction requirements remain to be assessed; the detailed exception and takedown process is an open question.

**Persistent identifiers for historical records (accepted direction):** Tessera should assign stable, persistent identifiers to relevant entities and records—such as models, publishers, claims, evidence items, and historical events—so references remain resolvable when names, URLs, hosting platforms, or other mutable attributes change. Identifier continuity must not erase historical names or aliases, and records should preserve redirects or supersession relationships where an entity is merged, split, or re-identified. Identifier scope, syntax, resolution mechanism, governance, and interoperability with external identifier systems remain open questions.

**Externally usable persistent identifiers (accepted direction):** Tessera's persistent identifiers should be publicly referenceable and usable by external projects, researchers, archives, and tools—not restricted to internal Tessera use. The design should support stable resolution and documented interoperability so third parties can cite Tessera records without depending on Tessera's user interface. Public resolvability does not mean every associated record or data field must be public; access, privacy, rights, and safety controls still apply.

**Tessera-controlled record creation and modification (accepted direction):** although persistent identifiers should be publicly referenceable and usable by external projects, authority to create, amend, or curate the canonical Tessera records associated with those identifiers remains controlled by Tessera. External parties may cite, link to, and independently maintain their own records or evidence, but they do not receive write access to canonical Tessera records merely by using or referencing a Tessera identifier. Any future contribution or correction intake process, if desired, would be separately governed by Tessera; no external write or co-editing permission is adopted here.

**External submissions with Tessera review (accepted direction):** researchers, communities, and other external parties should be able to submit proposed corrections, additional evidence, or relevant information associated with Tessera identifiers. Submissions are proposals, not canonical record changes. Tessera retains exclusive authority to review, verify, accept, reject, or request clarification, and only accepted changes may be incorporated into the canonical Tessera record. The system should preserve appropriate provenance for accepted submissions and maintain a review/audit history; rejected or pending submissions must not be presented as verified canonical facts. Submission workflow, moderation criteria, attribution, abuse prevention, and whether submitter identity may be pseudonymous remain open questions.

**Attribution of accepted external contributions (accepted direction):** where an external researcher, community, or other party submits information or evidence that Tessera reviews and accepts into a canonical record, the public record should be able to acknowledge that contribution and show its contributor and contribution date, subject to the contributor's consent to attribution. Tessera should distinguish the original source of the evidence from the person or organization that submitted it, and distinguish submission from Tessera's verification and acceptance. If attribution is not consented to, the contribution may be acknowledged without publicly identifying the contributor, subject to the applicable privacy and safety rules. The exact attribution fields and consent workflow remain open questions. Identifier governance, resolution infrastructure, and the precise openness/licensing model remain open questions.

**External submission status tracking and decision explanations (accepted direction):** contributors should be able to track the status of each submission through a clear review lifecycle. Initial statuses should include **Under Review**, **Additional Information Required**, **Accepted**, and **Rejected**. When further information is required, Tessera should communicate what is missing or needs clarification. Accepted and rejected decisions should include an explanation of the outcome; rejection explanations should state the relevant reason at an appropriate level of detail. Status changes and decision rationales should be retained in the submission's audit history, with clear separation between submission workflow status and the verification status of any underlying claim. The exact notification mechanisms, response-time expectations, appeal/reconsideration process, and public-versus-private visibility of review notes remain open questions.

**Reconsideration of rejected external submissions (accepted direction):** a contributor should be able to request reconsideration of a rejected submission, particularly when they can provide new evidence, clarify previously ambiguous information, or identify a material issue that may have been overlooked during review. A reconsideration request does not automatically reopen or approve the submission; Tessera retains authority to determine whether the request warrants a further review and what outcome follows. The original rejection, its rationale, the reconsideration request, any new evidence, and the subsequent review outcome should remain linked in the audit history rather than silently replacing the earlier decision. The exact eligibility criteria, limits on repeated requests, reviewer assignment, and reconsideration workflow remain open questions.

**Independent review for reconsideration requests (accepted direction):** where operationally feasible, a reconsideration request should be reviewed by someone other than the reviewer who made the original rejection decision. This separation is intended to reduce individual bias and conflicts of interest and to provide a meaningful second look at the submission and any new evidence. If an independent reviewer is unavailable, Tessera should record that limitation and must not represent the reconsideration as independently reviewed. Reviewer assignment rules, conflict-of-interest handling, and escalation for disputed outcomes remain open questions.

**Scope of rejection explanations for contributors (accepted direction):** contributors should receive a concise, understandable explanation when a submission is rejected, identifying the main reason for the outcome without exposing detailed internal deliberations, private reviewer notes, sensitive information, or internal moderation/security procedures. The explanation should still be sufficiently specific to help the contributor understand the decision and, where appropriate, what kind of new evidence or clarification could support a reconsideration request. The exact explanation templates and disclosure boundaries remain open questions.

**Public visibility of external submissions (accepted direction):** external submissions and their review statuses should be publicly visible by default, so researchers and communities can see proposed corrections or evidence, follow the review process, and understand whether a submission is pending, requires additional information, accepted, or rejected. Public visibility must not expose private contact details, sensitive personal information, confidential evidence, security-sensitive moderation details, or information that cannot lawfully or safely be disclosed. Contributor attribution remains subject to the contributor's consent, as established above. Tessera should distinguish publicly viewable submission records from canonical verified facts: a visible submission or pending claim must never be presented as accepted or verified merely because it is public. The exact redaction rules, exceptions to public visibility, and treatment of sensitive or abusive submissions remain open questions.

**Community discussion and supporting or counter-evidence (accepted direction):** the public contribution process should allow community members to comment on visible submissions and provide relevant supporting or counter-evidence. Community input is an additional source of leads and evidence for Tessera's review; comments and votes must not directly change canonical records, determine verification status, or substitute for Tessera's own evidence assessment. Relevant contributions should retain provenance and be subject to moderation, privacy, safety, and abuse-prevention rules. Tessera remains responsible for evaluating the evidence, resolving or recording disputes, and making canonical acceptance decisions. The exact discussion features, moderation policy, evidence-quality controls, and whether comments are attached to submissions or claims remain open questions.

**Community feedback on evidence and comments (accepted direction):** community members should be able to provide lightweight feedback on the usefulness of submissions, evidence, and discussion contributions—for example, **Helpful** or **Not Helpful**. This feedback may help reviewers discover useful material and prioritize further examination, but it is not proof of factual accuracy and must not automatically change a claim's verification status, confidence assessment, or canonical record. Tessera's reviewers remain responsible for evaluating evidence quality, provenance, independence, and relevance. The exact voting eligibility, abuse resistance, display of aggregate feedback, and safeguards against popularity bias remain open questions.

**Contributor reputation based on contribution history (accepted direction):** Tessera should support a contributor reputation signal informed by the quality and outcomes of their previous contributions, such as the relevance, accuracy, provenance, and usefulness of evidence they have submitted over time. Reputation may help reviewers assess contribution history and prioritize review, but it must not be treated as proof that a new submission is correct, replace claim-level evidence assessment, or grant contributors authority to approve or modify canonical records. The system should account for corrections, disputed outcomes, contribution context, and the possibility of good-faith mistakes; it should avoid reducing reputation to raw submission volume or community votes. The exact reputation criteria, weighting, transparency, privacy, anti-gaming safeguards, and appeal/correction process remain open questions.

**Public contributor reputation profiles (accepted direction):** contributor reputation should be visible publicly on contributor profiles, rather than being an internal-only signal for Tessera reviewers. Public presentation should explain what the reputation reflects and its limitations, and should avoid implying that reputation guarantees the accuracy of any individual submission or gives the contributor authority over canonical records. The design should account for privacy and consent, pseudonymous participation where appropriate, contextual contribution history, good-faith corrections, and safeguards against manipulation or popularity bias. The exact metrics, display format, identity controls, and appeal/correction process remain open questions.

**Pseudonymous external contribution (accepted direction):** contributors should be allowed to participate and build a public contribution history under a pseudonym, without being required to disclose their real-world identity publicly. Public attribution and reputation should attach to the chosen pseudonymous profile where applicable. Tessera should minimize collection of real-world identity information and should not imply that a pseudonym has been independently identity-verified unless that verification has actually occurred. The exact account requirements, abuse-prevention controls, privacy protections, and circumstances (if any) in which additional identity checks may be required remain open questions.

**Editing submitted contributions with version history (accepted direction):** contributors should be able to edit their submissions after sending them. Edits must not silently overwrite the prior submission: Tessera should retain a version history showing the earlier and revised content, edit timestamps, and the contributor's pseudonymous or attributed identity as applicable. Reviewers should be able to distinguish the originally submitted material from later changes, and material edits may require renewed review. The exact rules for edits after acceptance or rejection, notification of reviewers and commenters, and how version history is displayed publicly remain open questions.

**Contributor self-withdrawal of pending submissions (accepted direction):** contributors should be able to delete/withdraw their own submission while it is still pending review (including **Under Review** or **Additional Information Required**). Once Tessera has issued a final decision (**Accepted** or **Rejected**), the contributor may not unilaterally delete the submission through this self-service action; any subsequent removal or restriction is governed by a separate Tessera policy. The detailed treatment of the review history, public visibility, and any legal or privacy-based removal exceptions remains open.

## Open questions

- Which specific sources should be included in the initial curated monitoring set?
- How should broad discovery identify relevant models and emerging sources outside that set?
- Which specific AI news publications, technical newsletters, and discovery communities should be monitored?
- How should Tessera identify, disambiguate, and maintain records for publishers and maintainers?
- How should publisher-to-model relationships be established and verified over time?
- What evidence and confidence levels should be used for publisher identity and relationship claims?
- How should personal information about individual researchers or developers be minimized and governed?
- What signals should indicate that a model is at risk of disappearing or becoming less available?
- How should disappearance risk and urgency be assessed?
- What review cadence and escalation process should apply to high-risk candidates?
- What are the final admission criteria and funding limits for the Tessera-funded Core Model Collection?
- How should sustained demand be measured without allowing popularity to dominate preservation priorities?
- What legal and operational review process is required for restricted, withdrawn, or less-restricted models?
- Which storage and replication guarantees can Tessera realistically make?

## Non-goals of this document

This strategy does not define implementation architecture, tokenomics, fixed category quotas, final scoring weights, or a blanket policy to mirror all content that disappears from other platforms.

### Contributor-initiated deletion of pending submissions

- A contributor may delete their own submission while it remains pending or under review, before a final decision has been issued.
- When a pending submission is deleted by its contributor, Tessera retains an internal audit record that the deletion occurred and when it occurred.
- The deleted submission's content is not displayed publicly after deletion.- This decision establishes the audit event and public-visibility outcome; detailed retention periods, access controls, and any legal or safety exceptions remain open.

- Deletion by the contributor is final from the contributor's perspective: once confirmed, the contributor cannot restore the deleted submission through the contribution interface. The internal audit record of the deletion remains subject to Tessera's applicable retention and access policies.

- Before completing a contributor-initiated deletion of a pending submission, Tessera must show an additional confirmation step that clearly explains the deletion is final and cannot be undone by the contributor.

- Tessera will not send contributors automatic notifications when a submission's review status changes. Contributors can check the status through the contribution interface.

- Contributors cannot independently withdraw or delete an appeal once submitted, even while it is pending review. Any exceptional handling of an appeal remains subject to Tessera's review and applicable policy.

- A contributor may submit a new appeal after an earlier appeal has been reviewed. A new appeal is not limited to a single attempt; it can present new evidence, clarification, or grounds that were not adequately addressed previously. Each appeal is reviewed and recorded as a distinct request, without erasing the history or outcome of earlier appeals.

- Contributors may submit an appeal at any time after a rejection; there is no time limit for submitting an initial or subsequent appeal. Each request remains subject to Tessera's review process and is recorded in the appeal history.

- Contributors may edit an appeal after submitting it. Tessera retains the previous versions with their timestamps and contributor attribution, so changes are traceable rather than silently overwriting the original. Material edits may require renewed review; detailed rules for when this happens remain open.

- Contributors cannot delete or withdraw an appeal after submitting it. The appeal and its version history remain part of the review record; any exceptional handling is governed by Tessera's applicable policy.

- Contributors cannot append new evidence to an already-submitted appeal. New evidence or additional grounds must be submitted through a separate new appeal, preserving the distinction and history of each request.

- Contributors may view the current status of an appeal and a concise explanation of the resulting decision, but they do not have access to reviewers' internal notes or deliberations.

- Appeal review is based exclusively on the information and evidence included in the submitted appeal. Contributors cannot exchange follow-up replies with reviewers or provide clarifications within that same appeal during its review. If they need to provide additional information, they must submit a separate new appeal under the existing appeal policy.

- A decision issued after reviewing an appeal is final for that appeal and cannot itself be appealed or challenged through another appeal, even if the contributor later obtains new evidence. The contributor may still submit a new appeal concerning the original rejection only where it presents genuinely new evidence or grounds, consistent with the policy allowing subsequent appeals; this does not reopen or overturn the already-final decision on the earlier appeal.

- Each appeal is assigned to a single reviewer who is responsible for reviewing the submitted information and issuing the appeal decision. Appeal decisions are not made by a multi-reviewer committee under this policy.

- The appeal reviewer does not have to be different from the reviewer who issued the original rejection. The same person may review the appeal; independent reassignment is not required by this policy.

- Contributors may see the identity of the reviewer who issued the appeal decision, alongside the appeal status and concise decision explanation. This does not grant access to the reviewer's internal notes or deliberations.

- Contributors may submit feedback on their appeal-review experience, including the clarity of the explanation, perceived fairness, and adherence to the stated process. This feedback is separate from the appeal decision and cannot change, reopen, or otherwise influence the outcome of that appeal.

- Feedback submitted by contributors about their appeal-review experience is internal to Tessera and is not publicly visible. It may be used internally to assess and improve the review process, but remains separate from the appeal outcome.

- Each contributor may submit appeal-review experience feedback only once per appeal, after the final decision. The submitted feedback cannot subsequently be edited or replaced by the contributor.

- Tessera does not provide a response or reply mechanism for the contributor's appeal-review experience feedback. The feedback remains a one-time internal submission and is not turned into a dialogue with the contributor.

- Appeal-review experience feedback is anonymous within Tessera: the team may review and use the feedback, but the feedback record is not linked to or displayed with the contributor's identity.

- Appeal-review experience feedback uses separate evaluations for multiple dimensions rather than a single overall score. Initial dimensions include clarity of the decision explanation, perceived fairness of the review, and adherence to the stated review process. The exact rating scale and any additional dimensions remain open.

- Appeal-review experience feedback is limited to the structured, separate dimension ratings. Contributors cannot add free-text comments alongside these ratings.

- Each appeal-review feedback dimension uses a five-star rating scale (1 to 5 stars), providing a simple numeric rating for each dimension. The exact meaning/description of each star level remains open.

- For each appeal-review feedback dimension, contributors may choose an explicit “Unable to assess” / “Not enough information” option instead of assigning a star rating when they lack sufficient information to evaluate that dimension. This option is distinct from a low rating and must not be interpreted as dissatisfaction.

- Tessera's team may view aggregate average ratings separately for each appeal-review feedback dimension. These aggregate results must not reveal contributor identities; the feedback remains anonymous within Tessera. The exact aggregation thresholds, display rules, and treatment of dimensions with insufficient responses remain open.

- Tessera's team may filter aggregate appeal-review feedback ratings by time period, in addition to viewing cumulative averages. Example periods such as the last 30 or 90 days are illustrative; the available period presets and any custom-range capability remain open.

- Tessera's team may compare aggregate appeal-review feedback ratings across different time periods to identify trends and assess whether contributors' reported experience is improving or deteriorating. Comparisons must retain the separate dimensions and anonymity safeguards; interpretation should account for response volume and the availability of “Unable to assess” responses.

- Tessera's team should be able to export appeal-review feedback reports for analysis outside the platform, with CSV and Excel as supported target formats. Exports must preserve the separate rating dimensions, relevant time-period and aggregate context, and anonymity safeguards; they must not expose contributor identities or enable re-identification through overly granular data. Exact export fields, aggregation thresholds, and format details remain open.

- Exported appeal-review feedback reports should contain data and tables only. Chart and graph generation is not required as part of the export capability; visual analysis may be handled separately outside Tessera.

- Appeal-review feedback report exports are initiated manually by authorized Tessera team members when needed. Automatic scheduled exports (such as weekly or monthly exports) are not required.

- Access to appeal-review feedback reports and the ability to export them are restricted to authorized Tessera administrators. Ordinary team members do not receive these permissions by default. The exact administrator roles, permission granularity, and audit requirements for viewing or exporting reports remain open.

- Tessera should maintain an audit log for every administrator action that views or exports appeal-review feedback reports, recording at minimum who performed the action and when it occurred. The exact event fields, retention period, access controls, and audit-log review process remain open.

- The audit log should also record failed or denied access attempts involving appeal-review feedback reports, including attempts by users who are not authorized to view or export them. The exact event fields and handling of unauthenticated attempts remain open.

- Authorized Tessera administrators should be able to review the audit log for appeal-review feedback report access and export activity through an interface within Tessera. The exact filtering, search, and display capabilities remain open.

- The audit log for appeal-review feedback report access and export activity is read-only: administrators may review its records through the Tessera interface, but they cannot manually edit or delete audit events. The exact retention, integrity-protection, and exceptional correction procedures remain open.

- If an audit-log event is found to contain an error, an authorized correction may be recorded as a new, documented event linked to the original. The original audit event must remain unchanged; the correction record should preserve the relationship to the original event. The exact authorization, correction fields, and review procedure remain open.

- Permission to add documented correction events to the audit log is restricted to specifically designated administrators, rather than being available to every administrator by default. The exact role definition, authorization workflow, and permission-management controls remain open.

- Every correction added to the audit log must itself be auditable. The correction record must identify the designated administrator who added it and when it was added, while remaining linked to the unchanged original event. The exact additional metadata and retention rules remain open.

- Adding an audit-log correction requires approval by a second designated administrator. The administrator who proposes the correction cannot approve their own correction; proposal and approval must be performed by different people. The exact approval workflow, eligible approver roles, and handling of urgent or exceptional cases remain open.

- If a proposed audit-log correction is rejected by the second designated administrator, Tessera must retain the rejected correction request and the reason for rejection in the audit history, without applying the proposed correction to the original event. The exact rejection fields and any resubmission process remain open.

- A designated administrator whose proposed audit-log correction was rejected may submit a new correction request when they have additional information, evidence, or justification. Each request and its outcome must remain separately recorded; a resubmitted request is subject to the same second-administrator approval requirement, and the proposer cannot approve their own request. The exact limits, timing, and resubmission workflow remain open.

- There is no fixed limit on the number of times a designated administrator may resubmit a rejected audit-log correction request. Each new request must present additional information, evidence, or justification, remain separately recorded with its outcome, and undergo approval by a second designated administrator who is not the proposer.

- The administrator who submits an audit-log correction request may see the identity of the second designated administrator who approves or rejects that request. The exact identity display, access scope, and any related privacy safeguards remain open.

- When a second designated administrator rejects a proposed audit-log correction, the requesting administrator may see a detailed explanation of the rejection, rather than only a brief summary. The exact explanation format and disclosure boundaries remain open.

- Audit-log correction requests, their review outcomes, and approval or rejection decisions are visible to all Tessera administrators, not only the administrators directly involved in a request. The exact visibility of supporting details and any sensitive-information redactions remain open.

- Audit-log correction requests and their review outcomes are restricted to administrators. Ordinary Tessera team members cannot view these requests or decisions; visibility is available to all administrators as specified above, not only those directly involved.

- Authorized Tessera administrators may export the audit log, including audit-log correction requests and their approval or rejection decisions, in CSV and Excel formats. Export access remains restricted to administrators; the exact export fields, filtering options, and safeguards against exposing sensitive information remain open.

- Audit-log exports, including correction requests and their review decisions, are initiated manually by authorized administrators when needed. Automatic scheduled or recurring exports are not required.

- Every export of the audit log, including audit-log correction requests and their approval or rejection decisions, must itself be recorded in the same audit log. Each export event must identify the administrator who performed it and the time it occurred. The exact event schema and any additional recorded export details remain open.

- The audit log must also record failed or denied attempts to export the audit log, including attempts by administrators or other users who lack the required export permission. The exact event fields and handling of unauthenticated attempts remain open.

- Authorized Tessera administrators should be able to search and filter the audit log. Initial useful filter dimensions include the responsible administrator, date or time range, operation/event type, and operation outcome (such as successful, failed, or denied). The exact search syntax, filter combinations, indexing, and interface behavior remain open.

- Authorized Tessera administrators should be able to open an individual audit-log event and inspect its recorded details, not only a summary. This includes the event data and any evidence or related records linked to that event, subject to applicable access controls and sensitive-information protections. The exact detail fields, evidence-link behavior, and redaction rules remain open.

- Authorized Tessera administrators should be able to view audit-log events in either ascending or descending chronological order. The default ordering should show the newest events first. The exact timestamp semantics and any additional sorting options remain open.

- The audit-log interface should support pagination rather than requiring all events to load at once. This should allow administrators to navigate large audit histories in manageable pages. The page size, navigation controls, and pagination strategy remain open.

- Administrators should be able to choose how many audit-log events are displayed per page. Example page sizes include 25, 50, and 100 events; the final available options remain an implementation detail to be determined.

- Administrators should be able to save their individual audit-log viewing preferences, including page size and chronological sort order, so those preferences are applied automatically on subsequent visits. The exact preference-storage mechanism and any additional preferences remain open.

- Audit-log viewing preferences must be stored independently for each administrator. One administrator's saved page size or sort order must not change or override another administrator's preferences.

- Administrators should be able to export the currently filtered or searched audit-log results, rather than being limited to exporting the entire audit log. The export should reflect the active search and filter criteria at the time it is initiated. Exact export behavior for pagination, selected columns, and result limits remains open.

- Before downloading an audit-log export, administrators should be able to preview the export contents so they can inspect which records and data will be included. The preview should reflect the active search and filter criteria. The exact preview layout, row limits, and treatment of very large exports remain open.

- During audit-log export preparation, administrators should be able to exclude specific records and/or fields from the export after reviewing the preview and before downloading the file. These exclusions affect the exported file only; they must not alter or delete the underlying audit-log records. The exact exclusion controls, permission boundaries, and safeguards against omitting required audit information remain open.

- When an audit-log export completes successfully, Tessera should show the responsible administrator a clear completion notification with a link to download the generated file. The exact notification presentation and download-link lifetime remain open.

- When an audit-log export completes successfully, Tessera must record the successful completion in the same audit log, identifying the administrator who initiated/performed the export and the time of completion. The exact event schema and any additional completion metadata remain open.

- The responsible administrator may download a successfully generated audit-log export more than once during the same export session, for as long as its download link remains valid. This does not require Tessera to retain the export file for later re-download after that session; the exact session boundary and link-validity behavior remain open.

- Before downloading an audit-log export, Tessera should display the number of records included in the generated export. This count should reflect the records actually selected for export after any applicable search, filtering, preview, and record-exclusion choices. The exact presentation and handling of exports with zero records remain open.

- Before an audit-log export download begins, Tessera should clearly display the final file format (CSV or Excel) that will be downloaded. The exact presentation remains open.

- Before downloading an audit-log export, Tessera should display the date and time when the export file was generated. The exact timestamp format and timezone presentation remain open.

- The final confirmation screen before downloading an audit-log export should warn the administrator that the exported file may contain sensitive information and that they are responsible for handling it securely. The exact warning text and any additional handling guidance remain open.

- Tessera should generate a cryptographic hash for each audit-log export file and display that hash to the administrator before download. This is a file-integrity reference and does not constitute a digital signature or authenticate the identity of the exporter. The hash algorithm, representation, and any verification workflow remain open.

- Tessera should provide the administrator with a one-click action to copy the generated audit-log export file hash to the clipboard. The exact interface presentation remains open.

- Tessera should allow the administrator to download the generated audit-log export hash as a separate plain-text file alongside the export. The exact filename, text format, and packaging/presentation remain open.

- The separate plain-text hash file should include the original audit-log export filename to identify which export file the hash belongs to. The exact text-file schema and any additional metadata remain open.

- The separate plain-text hash file should also include the date and time when the corresponding audit-log export file was generated. The exact timestamp format and timezone representation remain open.

### Audit Log export integrity hash retention

For every successful Audit Log export, Tessera retains the generated file's hash in the Audit Log entry for that export, alongside the operation metadata. This retained hash provides an integrity reference associated with the recorded export event. The hash algorithm and exact representation remain open.

- Although the generated hash is retained in the Audit Log entry for each successful export, it is not displayed in the administrator-facing detail view when that audit event is opened. The hash remains part of the event data; its visibility in other contexts remains governed by the applicable access and export rules.

- Audit Log exports in CSV and Excel formats should include the retained hash in the exported data for prior successful export events, as part of each event's recorded data. This does not change the decision not to display the hash in the administrator-facing detail view for an individual audit event. Exact column names and export-field presentation remain open.

### Audit Log retention policy

The default policy is to retain Audit Log records without a predefined expiration period. This is not an absolute prohibition on removal: narrowly scoped exceptions may be necessary to meet applicable legal, privacy, or other binding requirements. Any such exception must be documented and handled under an explicit, auditable policy rather than through routine age-based deletion. The exact exception criteria, authorization, process, and treatment of affected records remain open.

### Audit Log tamper resistance

Tessera should protect Audit Log records against unauthorized or silent alteration, deletion, or rewriting, including by users with administrative privileges. This protection should use multiple layers and include mechanisms for detecting and verifying the integrity of the audit history. The existing read-only policy for administrators remains in force: corrections are recorded as new, auditable events rather than changing original events. The specific integrity mechanisms, trust boundaries, key management, verification frequency, and response to detected tampering remain open for architectural design.

### Logical separation of the Audit Log

The Audit Log should be logically independent from Tessera's primary operational database. Its storage and protection boundaries should be designed so that compromise, corruption, or loss of the main application database does not automatically grant control over or destroy the audit history. The exact storage architecture, infrastructure separation, replication, access boundaries, and recovery procedures remain open for architectural design.

### Audit Log backup and disaster recovery

The Audit Log should have independent backups and a recovery capability designed to allow the audit history to be restored and its integrity verified even after complete loss of Tessera's primary system. Backup and recovery arrangements should preserve the Audit Log's logical separation and tamper-resistance objectives. The backup architecture, replication topology, backup cadence, retention tiers, recovery objectives, restore authorization, and verification procedures remain open for architectural design.

- At least one Audit Log backup copy should be kept in a storage location or environment independent of the primary infrastructure. This separation is intended to reduce the risk that compromise or a disaster affecting the primary environment will also destroy or expose every backup. The exact geographic separation, provider model, isolation controls, and number of copies remain open for architectural design.

- Restoring the Audit Log from backup should require approval by two authorized administrators. The person initiating the restoration must not be able to provide both approvals alone; the process should enforce separation between the requester and the second approver. The exact eligible roles, approval evidence, emergency handling, and restoration workflow remain open for architectural and policy design.

- Tessera should periodically test Audit Log backups through restoration exercises and integrity checks. Backup creation alone is insufficient: the tests should establish that backup copies are readable, restorable, and consistent with the Audit Log's integrity requirements. The testing cadence, scope, automation, evidence records, and handling of failed tests remain open for architectural design.

### Security monitoring for the Audit Log

Tessera should automatically monitor security-relevant activity involving the Audit Log and alert authorized administrators when unusual or suspicious patterns are detected. Examples include unauthorized access attempts, repeated denials of sensitive operations, and failures of Audit Log integrity verification. Monitoring should distinguish individual events from meaningful patterns and preserve enough evidence for investigation. The detection rules, thresholds, alert channels, escalation procedures, and response playbooks remain open for security and architectural design.

### Incident response for suspected Audit Log compromise

Tessera should have defined incident-response procedures for suspected tampering with or compromise of the Audit Log. Depending on the incident, the response should include containing or restricting affected operations, preserving relevant evidence, and initiating a documented investigation. Response actions must not delete, rewrite, or silently alter original audit records to conceal the incident; any necessary corrections or annotations should be recorded as new, traceable events under the established audit policy. The exact triggers, authority, containment measures, investigation workflow, escalation, and recovery criteria remain open for security and operational design.

### Separation of administrative authority over the Audit Log

No single administrator should be able to unilaterally bypass all security controls protecting the Audit Log. Sensitive powers should be separated so that critical actions require appropriate independent authorization and cannot be exercised by one administrator acting alone. This principle complements the existing dual-approval requirements for audit-log corrections and restoration. The exact role boundaries, separation-of-duties matrix, emergency access model, and approval requirements for other sensitive operations remain open for governance and security design.

## Decentralization-First Infrastructure and Governance

Tessera is intended to be decentralized at both the infrastructure and governance levels. Decentralization is a foundational architectural and governance constraint, not merely a preference for operating multiple servers.

- **Infrastructure independence:** The network must not depend on infrastructure centrally owned or controlled by the Tessera founding organization. Independent parties must be able to operate compatible nodes and services, including storage and distribution capabilities, without requiring the organization's permission for their continued operation.
- **Distributed governance:** Decision-making authority must not be monopolized by the founding organization. Tessera may operate infrastructure, contribute to the ecosystem, and participate in governance, but it must not possess unilateral authority over the entire network or all independently operated nodes.
- **Bounded governance powers:** Governance authority must have explicit limits. In particular, governance must not provide a unilateral, network-wide power to erase models, datasets, or other preserved material from independently operated parts of the network merely through an administrative decision.
- **Service optionality:** Services operated by the Tessera organization may improve usability, coordination, or discovery, but the core network must not require those services to remain available or under that organization's control.
- **Security and accountability remain necessary:** Decentralization does not eliminate authentication, authorization, auditability, or safeguards for sensitive operations. These capabilities must be designed so they do not create a centralized control point.
- **Legitimate constraints:** Copyright, privacy, safety, and binding legal obligations still require defined handling. Such constraints must not be treated as an unrestricted or hidden power to control or erase the wider network.

The detailed governance model, decision mechanisms, node responsibilities, protocol design, dispute handling, and implementation choices remain open and must be developed consistently with this principle.

### Protocol-Level Non-Deletion and Replicated Preservation

The intended preservation guarantee is a protocol- and architecture-level invariant, not merely a governance policy or an administrative permission rule.

- The protocol and associated smart contracts must not expose a governance or administrator operation capable of globally deleting preserved model or dataset content, or invalidating all independently held copies.
- Once content is accepted into the preservation network, the design must cause or coordinate replication across multiple independent parties and storage systems, so that the founding organization, a governance body, or control of a single service cannot remove it from the network.
- The design may use multiple complementary distribution and preservation systems (for example, IPFS, Filecoin, Arweave, and BitTorrent), subject to their distinct persistence, availability, and incentive properties. No single storage network or provider should be treated as an unconditional guarantee of permanent availability.
- An individual node or storage provider may be able to stop serving or delete its own local copy, but this must not give it the ability to erase copies held independently elsewhere. The preservation design must account for replication, independent custody, continued availability, and recovery when providers disappear.
- Governance may define admission, curation, discovery, or other bounded network policies, but it must not be able to override the protocol-level non-deletion invariant for content already preserved.
- The intended guarantee is resistance to network-wide or governance-driven deletion by design. It must not be represented as a literal guarantee against every conceivable physical catastrophe, simultaneous loss of all copies, cryptographic compromise, or failure of every independent storage provider.

The exact replication requirements, storage commitments, smart-contract constraints, upgradeability assumptions, economic incentives, and availability/recovery mechanisms require separate technical specification and verification.

## Decentralized, Layered Accountability and Event Records

The previous concept of a single, comprehensive, centrally administered Audit Log is superseded as the default architectural direction. Tessera will use a decentralized, layered accountability and event-records model, with each layer recording events within its own authority and operational scope.

- **Protocol and smart-contract records:** On-chain transactions and protocol events are the authoritative records for actions actually executed by the contracts. Off-chain systems must not be presented as authoritative records of on-chain state.
- **Independent node records:** Each node operator is responsible for operational, storage, distribution, security, and availability records for the nodes and services they operate. One operator must not have administrative control over another operator's private operational records.
- **Organization records:** Tessera may maintain internal security, access, operational, and governance records for systems and resources operated by the Tessera organization. These records do not confer authority over the wider network or independently operated nodes.
- **No mandatory global administrative console:** A centralized dashboard, global monitoring service, or organization-wide administrative Audit Log is not a prerequisite for the decentralized network to function. Optional tools may aggregate publicly available or explicitly shared events, while preserving their provenance and limitations.
- **Accountability without centralized control:** Records should be verifiable and tamper-evident where appropriate, with clear provenance, scope, and responsible operator. Decentralized accountability must not recreate a central authority capable of controlling the network.
- **Scope sensitive controls to real authority:** Administrative roles, multi-factor authentication, dual approval, export controls, backup procedures, and incident response apply to the organization or node operator that actually controls the relevant resources. They are not universal governance requirements for every network participant.
- **Reassess prior administrative feature decisions:** Previously discussed detailed Audit Log features (including centralized reports, export workflows, correction requests, approval chains, and organization-wide monitoring) are not automatically requirements for the decentralized protocol or network. Retain only those that serve a clearly identified operator or organizational need; defer, simplify, or discard the rest as appropriate.

The design should favor protocol-native evidence, independently verifiable records, and lightweight operator-level accountability over a monolithic administrative subsystem. Detailed event schemas, retention policies, interoperability, optional aggregation, and operator tooling remain open for later design based on demonstrated needs.

## Decentralized Identity and Trust Model

Tessera's identity and trust model should support participation without requiring a centrally issued account or disclosure of a participant's real-world identity.

- **Self-controlled identities:** Participants should be able to use independently controlled cryptographic identities, keys, and compatible wallets. Tessera-operated account services must not be a mandatory identity provider for network participation.
- **No universal real-name requirement:** Ordinary users and contributors should not be required to disclose their legal identity merely to use or participate in the network. Pseudonymous participation should be supported where compatible with the relevant activity and applicable obligations.
- **Verifiable publisher identity:** Model publishers should be able to establish continuity and authenticity through verifiable keys, signatures, provenance records, and other independent evidence, without necessarily exposing a personal legal identity.
- **Separate identity, reputation, and authority:** A participant's identity, reputation, and permissions are distinct concepts. Reputation alone must not grant administrative or governance authority.
- **Evidence-based, plural trust:** Trust assessments should be based on verifiable evidence and provenance, including signatures and independent sources where available. Tessera must not be the sole issuer or arbiter of identity and trust across the network.
- **Scoped permissions:** Any permissions should be limited to the resources, contracts, services, or governance processes in which the identity has a legitimate role. Possession of a recognized identity must not imply broad network control.

Specific identity standards, key recovery, revocation, Sybil resistance, privacy-preserving credentials, and activity-specific verification requirements remain open for later technical design.

## Community Funding and Sponsorship

Tessera should support a diversified, community-oriented funding model for its preservation mission and ecosystem operations.

- **General donations:** Individuals and organizations may contribute to the overall operation of Tessera and support of its Core Archive.
- **Targeted preservation donations:** Contributors may direct donations toward the preservation of a particular model, dataset, or clearly defined preservation effort, subject to Tessera's eligibility, rights, safety, and preservation policies.
- **Institutional sponsorship:** Universities, research laboratories, companies, and other institutions may sponsor preservation work or contribute resources.
- **In-kind contributions:** Support may include storage capacity, bandwidth, infrastructure, technical work, research, or other useful resources, not only money.
- **No purchased governance or preservation control:** A donor or sponsor does not acquire authority over the archive, the network, preservation decisions, or the ability to delete or suppress preserved content by virtue of providing funding or resources.
- **Funding diversification:** Tessera should avoid making its long-term preservation mission dependent on a single donor, sponsor, institution, or funding channel.

Donation mechanisms, allocation transparency, sponsorship terms, reporting, and any applicable restrictions remain to be designed.

## Long-Term Financial Sustainability

Tessera should pursue a diversified funding model that can support preservation and network operations over the long term, rather than relying exclusively on donations or a single funding source.

- **Donations:** General and targeted community donations remain an important funding channel.
- **Institutional funding:** Grants and support from universities, research institutions, foundations, and other aligned organizations may fund preservation and public-interest infrastructure.
- **Optional commercial services:** Tessera may offer optional paid services to organizations, such as advanced model-management or distribution capabilities, provided these services do not make core preservation or independent network participation dependent on payment to Tessera.
- **In-kind support:** Storage, bandwidth, infrastructure, research, and technical contributions can reduce operating costs.
- **Long-term preservation reserve:** Tessera should aim to build a financial reserve dedicated to sustaining the Core Archive and other long-term preservation commitments, helping them withstand interruptions in donations, grants, or sponsorship.
- **Funding does not confer control:** No funding source or commercial customer acquires governance authority, ownership of preservation decisions, or unilateral deletion or suppression rights through its financial contribution.

Specific funding allocations, reserve targets, financial instruments, operating budgets, and any token-based mechanisms remain open until realistic storage costs, archive scale, and operating requirements can be assessed.

## Storage-Agnostic Architecture and External Storage Interoperability

Tessera's preservation architecture should remain storage-agnostic and interoperable with multiple independent storage and distribution systems. Tessera should not make the continued preservation or retrieval of its archive dependent on a single external network, provider, protocol, or service.

The architecture should:

- Support multiple storage and distribution backends through a consistent integration layer, rather than binding archive identity or preservation metadata to one provider.
- Preserve stable model identities, provenance, manifests, and cryptographic content-integrity identifiers independently of the storage backend used for any particular copy.
- Allow archived content to be replicated across different systems and, where practical, migrated or re-replicated to alternative backends without changing its identity or historical provenance.
- Distinguish storage, retention/persistence, integrity verification, retrieval, and distribution as related but separate capabilities. A system that can distribute content does not necessarily guarantee its long-term retention; a storage commitment does not by itself guarantee convenient or continuous retrieval.
- Treat external networks and services as complementary integration options, not as individually sufficient guarantees of permanent preservation or availability.
- Avoid building a proprietary Tessera storage network as an initial requirement. Any future Tessera-operated storage infrastructure should be justified by demonstrated needs and should complement, not undermine, independent participation and interoperability.

IPFS, Filecoin, Arweave, BitTorrent, and other systems are examples of possible integrations, not final technology selections. Their suitability, operational characteristics, economic models, and integration priorities remain subject to separate evaluation.

## Preservation When Publishers Discontinue Support or Disappear

The Core Archive's proactive preservation program should treat a publisher's discontinuation of support, withdrawal of a model, or disappearance as a signal that may increase preservation risk and response urgency. Such events should prompt timely investigation and, where supported by credible evidence, expedited candidate assessment before model files or reliable source information become unavailable.

- **Discontinuation is not loss of significance:** A model does not lose its historical, scientific, technical, or representative value merely because its publisher stops maintaining or supporting it.
- **Publisher disappearance increases risk, not automatic admission:** A company closing, a developer becoming inactive, or a publisher disappearing may raise the urgency of assessment, but does not by itself guarantee admission to the Core Model Collection. Selection remains portfolio-aware and subject to the established eligibility and preservation-feasibility reviews.
- **No assumption that rights become available:** The end of a company or publisher's activity does not automatically transfer copyright, licensing rights, or redistribution permission to Tessera. Provenance, rights, licensing, privacy, and applicable safety requirements must still be assessed.
- **Preserve according to the available lawful scope:** Where file preservation and public redistribution are supportable, an eligible model may be preserved in the Core Model Collection. Where files cannot be preserved or redistributed, Tessera may retain the available historical, technical, provenance, version, and integrity information in the Historical Registry, without implying that the files are held or downloadable.
- **No automatic removal of previously preserved models:** A publisher's later discontinuation, disappearance, or release of a successor does not by itself remove an already admitted model or erase its preserved version history. Existing preservation commitments remain subject to the archive's established principles and applicable requirements.
- **Evidence-led early warning:** Signals such as official end-of-support notices, announced project closures, planned repository or file withdrawal, confirmed publisher shutdowns, and documented loss of official access should be recorded with their sources and verification status. Informal inactivity may prompt investigation but should not alone establish imminent disappearance or justify urgent/critical escalation.

This policy connects publisher-level monitoring and proactive escalation to the Core Archive's admission framework. It establishes the strategic response to discontinuation and publisher disappearance; detailed evidence thresholds, response timelines, operational procedures, and legal handling remain open for later design.

## Integrity Verification of Preserved Model Files

Tessera's preservation process should treat cryptographic integrity verification as a continuing requirement, not merely an intake-time check. The existence of multiple copies does not by itself establish that those copies remain complete, authentic, or uncorrupted.

- **Baseline integrity records:** When model files are admitted and preserved, Tessera should create cryptographic integrity identifiers for the preserved content and associate them with the relevant version record and manifest.
- **Verification across preservation operations:** Integrity should be checked when files are ingested, replicated, transferred, retrieved for preservation operations, or migrated between storage backends, as appropriate to the operation.
- **Periodic verification:** Preserved copies should be checked periodically so that corruption, accidental modification, truncation, or other divergence can be detected even when no retrieval or migration is taking place.
- **Independent copy comparison:** Where multiple copies exist, their integrity evidence should be independently comparable against the trusted preservation record and, where appropriate, against other verified copies. A majority of matching copies must not automatically override the trusted original integrity record.
- **Recovery from verified copies:** If a copy is found to be damaged or inconsistent, recovery should use a copy that independently passes verification against the trusted integrity record. The recovery event and its evidence should be recorded; the damaged copy must not silently redefine the preserved artifact.
- **Preserve the distinction between integrity and authenticity:** A matching cryptographic hash demonstrates that content matches the bytes represented by that hash; it does not, by itself, prove who published the model, whether the publisher's claims are true, or whether the model is safe or legally redistributable.

This establishes continuous, evidence-based integrity verification as a preservation principle. Specific hash algorithms, manifest formats, verification schedules, replication policies, repair procedures, and operational responsibilities remain open for later technical design.

## Model Provenance and Authenticity Evidence

Tessera should preserve evidence about where each model and version originated, how its publisher or maintainer is identified, and how the archived files were obtained and handled. Provenance records should make it possible to assess the strength and limitations of the attribution rather than presenting an unsupported source claim as fact.

- **Record origin and acquisition sources:** For each preserved model version, record the known publisher or maintainer, original repository or hosting location, release identifier, source URLs or references, acquisition date, and the method or channel through which Tessera obtained the files, where available.
- **Retain publication evidence:** Preserve relevant evidence supporting the model's publication and attribution, such as release announcements, official documentation, repository history, signed release artifacts, checksums, manifests, and publisher statements. Record the source and observation time of each item.
- **Verify publisher identity where possible:** Use cryptographic signatures, publisher-controlled keys, verified accounts, established repository history, and independent corroborating sources where available. A claimed publisher identity must not be treated as verified solely because a file or webpage names that publisher.
- **Record the chain of custody:** Document material steps in the acquisition and preservation path, including transfers, repackaging, format conversion, extraction, or other transformations. Preserve the relationship between the acquired source artifact and the exact files admitted to the archive.
- **Represent uncertainty and disputes:** Provenance and attribution claims should carry explicit verification status and supporting evidence. Tessera should distinguish confirmed, likely, unverified, and disputed claims, and retain competing credible claims rather than silently presenting uncertain attribution as settled.
- **Keep authenticity distinct from integrity:** Cryptographic hashes can establish that preserved bytes match a recorded digest, but do not independently prove the publisher, authorship, release status, or legitimacy of the source. Likewise, a valid publisher signature supports attribution only to the extent that the signing key and its relationship to the publisher can be established.
- **Preserve historical evidence when sources disappear:** If an original repository, publisher website, or other source later becomes unavailable, Tessera should retain the provenance evidence and source references already collected, together with their capture dates and verification status. A historical record of a source does not imply that the source remains accessible or that every claim it contained was verified.

These provenance records should connect to the archive's version history, publisher profiles, monitoring history, and integrity manifests. This establishes the strategic requirements for provenance and authenticity evidence; specific schemas, signature standards, trust and key verification procedures, evidence-retention rules, and chain-of-custody controls remain open for later design.

## Standardized Model Metadata and Portable Records

Tessera should maintain structured, consistent metadata records for models and their individual versions. These records should support discovery and understanding within Tessera while remaining portable and useful to external tools, services, and archives.

- **Model-level records:** Each model should have a stable identity and a structured record for its name, known publishers and contributors, purpose and description, architecture or model type, supported modalities, languages and tasks, and relevant licensing or usage information, to the extent known and applicable.
- **Version-level records:** Each version should have its own record for publisher-provided version identifiers, release and preservation dates, associated files and sizes, integrity manifests or digests, source and provenance references, relevant runtime requirements or dependencies, and evidence-backed relationships to other versions or derivatives.
- **Attribute claims to their sources:** Metadata supplied by a publisher, contributor, hosting platform, or other source must retain its attribution and provenance. Tessera-verified information should be distinguishable from source-provided claims, inferred information, and unresolved or disputed values. A publisher-provided field must not automatically be represented as independently verified fact.
- **Support multilingual descriptions:** Human-readable descriptions and explanatory fields should support multiple languages where practical. Stable identifiers, technical field definitions, and machine-readable values should remain language-independent wherever possible.
- **Preserve metadata history:** Material changes to descriptions, publisher information, licensing claims, technical attributes, or other metadata should be recorded as time-aware changes with their sources and verification status. Earlier observations should not be silently overwritten; the current view may be updated while preserving the historical record.
- **Use open and portable representations:** Metadata should be exportable in documented, machine-readable formats and should avoid unnecessary dependence on Tessera-specific interfaces or proprietary structures. The records should be understandable and reusable by external systems, subject to their documented schemas and semantics.
- **Keep records connected:** Model and version metadata should link to relevant publisher profiles, provenance evidence, integrity manifests, monitoring histories, and preserved files or Historical Registry entries, without conflating these distinct records or implying that files exist when only metadata is held.

This establishes the strategic requirements for standardized, multilingual, historically traceable, and portable model metadata. The specific metadata standard, field vocabulary, schema versioning, identifier system, export formats, validation rules, and detailed treatment of optional or unknown values remain open for later design.

## Public Archive Access and Decentralized Distribution

The Core Archive's preservation mission must be matched by practical public access. Preserving model files without a usable path to retrieve and verify them would leave an important part of that mission incomplete.

- **Automatic public availability after admission:** A model accepted into the Core Model Collection should become publicly available for download as part of that admission decision. It should not require a separate discretionary administrative approval for ordinary access, consistent with the archive's admission and access principles.
- **Unified discovery and download experience:** Tessera should provide a clear and straightforward way for users to discover preserved models and obtain their files, even when the underlying storage and distribution infrastructure is decentralized or distributed across multiple independent providers.
- **No single mandatory distribution point:** Access and downloads should not depend exclusively on a Tessera-operated server or any single storage provider, network, or gateway. The architecture should support retrieval from multiple independent, compatible sources where available.
- **Integrity verification at retrieval:** Users and compatible clients should be able to verify downloaded files against the archive's authoritative integrity information, such as version-linked manifests and cryptographic digests. A successful integrity check confirms byte-level consistency with the referenced record; it does not, by itself, establish publisher authenticity, licensing rights, or safety.
- **Resilient source selection and fallback:** Where a retrieval source is unavailable, slow, or incomplete, the system should be able to identify and use an alternative compatible source when one exists, while preserving verification requirements. The design should not assume that every model is available from every source at all times.
- **Separate preservation from delivery:** The archive's preservation records, storage replicas, and public retrieval mechanisms should remain distinct but interoperable. A temporary download failure must not be treated as proof that the preserved archive record or all replicas have been lost.
- **Keep the user experience simple:** Users should not need to understand the underlying storage networks, node operators, or replication mechanisms to download and verify a model through Tessera's ordinary interfaces.

This establishes the strategic direction of unified public access over decentralized and multi-source distribution, with integrity verification and fallback where possible. Specific retrieval protocols, source-discovery mechanisms, gateway arrangements, caching and performance policies, availability targets, and implementation details remain open for later design.

## Model Version Lifecycle and Derivative Relationships

Tessera should represent a model as a persistent model-level identity with separately identifiable versions and, where applicable, separately identifiable derivative models. Version updates must extend the model's history rather than silently replacing previously preserved artifacts or erasing historical records.

- **Persistent model identity and distinct version records:** Each model should have a stable identity, with a distinct record for each known release or version. A version record should identify its associated files, integrity information, provenance, release information, and relevant metadata. Version identifiers supplied by publishers should be retained as claims with their source; Tessera should not assume that publisher version labels are globally unique or sufficient on their own.
- **New releases do not replace preserved versions:** Discovery of a newer release should create or update the relevant version history and trigger assessment. It must not overwrite the files, integrity records, provenance, or historical metadata of an earlier preserved version. A new release is not automatically admitted to the Core Model Collection merely because it is newer; it remains subject to the applicable eligibility, significance, rights, provenance, and preservation-feasibility assessment.
- **Preserve older versions as historical artifacts:** An older version should not be removed or treated as irrelevant solely because a newer version exists or the publisher no longer recommends it. Where an older version has been preserved, its record and preserved bytes should remain distinct and historically traceable, subject to the archive's established rights and applicable requirements. User-facing information may identify a version as old, superseded, or no longer publisher-supported without implying that its historical record or preserved files have been deleted.
- **Derivative models are independent model entities:** A derivative—including a fine-tune, quantized variant, merge, conversion, or other materially distinct model artifact—should receive its own model identity and record rather than being represented merely as another version of its source model. This applies even when the derivative is a quantized form of an existing model. Tessera may group related models into a navigable family or collection for discovery, while preserving their separate identities, version histories, files, integrity records, provenance, licensing information, and preservation status.
- **Record evidence-backed relationships:** A derivative record should link to the model or models from which it is claimed to derive and describe the known relationship type, such as fine-tuning, quantization, merging, conversion, or another transformation. The relationship should retain its source and verification status. A publisher or uploader assertion alone should not automatically be presented as independently verified lineage; uncertain, inferred, disputed, and confirmed relationships should remain distinguishable.
- **Do not automatically inherit status or rights:** A derivative does not automatically inherit the source model's authenticity status, publisher attribution, license, redistribution permissions, safety assessment, or Core Archive admission. These matters must be assessed for the derivative itself, while considering relevant upstream licenses and obligations. Likewise, preserving an original model does not automatically mean that every derivative is eligible for preservation.
- **Distinguish releases from transformations and repackaging:** Tessera should distinguish a publisher-issued new release from a repackaged copy, format conversion, quantization, fine-tune, merge, or other transformation. Where files are transformed, the record should preserve the relationship between the input artifact(s) and resulting artifact(s), the available source evidence, and the transformation information needed to understand what changed. A transformed artifact should not be silently assigned the identity or release status of its source.
- **Keep lifecycle status separate from file availability:** Any lifecycle labels—such as discovered, under review, preserved, superseded, disputed, or no longer supported—should describe the relevant model or version state without conflating it with whether files are actually preserved, currently retrievable, or publicly downloadable. Status changes must not silently erase historical records or override the archive's non-deletion and access principles.

This establishes the strategic direction for persistent model identities, non-destructive version history, and independently identified derivative models with traceable relationships. A definitive lifecycle state machine, release and artifact identity rules, relationship taxonomy, version comparison methods, metadata schema, and detailed rights or transformation-handling procedures remain open for later design.

## Model Deprecation, Retirement, and Historical Usability

Tessera should distinguish a model's preservation status from its current operational usefulness, publisher support status, and suitability for present-day recommendations. Deprecation or retirement from active use must not, by itself, cause the deletion or erasure of a model or version already preserved in the Core Archive.

- **Separate support, technical compatibility, and practical relevance:** Records and user-facing information should distinguish whether a publisher still supports a model, whether the model remains technically operable in available environments, and whether it remains practically relevant for current use cases. These conditions may change independently and should not be collapsed into a single retired/active label.
- **No archival deletion due to age or obsolescence:** A model or version should not be removed from the Core Model Collection solely because it is old, superseded, unsupported, incompatible with common modern tooling, or no longer widely used. Its historical, scientific, technical, and representative value may remain significant.
- **Preserve operational knowledge where feasible:** Alongside model files and their existing provenance and integrity records, Tessera should preserve available information needed to understand or reproduce the model's operating environment. This may include architecture details, runtime and library dependencies, supported formats, configuration requirements, hardware assumptions, and known compatibility constraints. The scope of preservation remains subject to feasibility and rights.
- **Make status and limitations clear:** Discovery interfaces should communicate relevant support and compatibility information, including known end-of-support status, outdated dependencies, or limitations in current execution environments. Archival preservation must not be presented as a guarantee that a model can run on modern systems or is suitable for production use.
- **Keep modernization artifacts separate:** Where a model is converted, repackaged, quantized, patched, or otherwise adapted to improve compatibility, the resulting artifact should be recorded as a distinct derivative or transformation with its own identity, provenance, integrity information, and applicable rights assessment. Such work must not overwrite or silently alter the preserved original.
- **Separate archival availability from recommendations:** Inclusion in the Core Archive and continued public availability do not imply that Tessera currently recommends a model for ordinary use, production deployment, or any particular task. Recommendation and ranking systems may account for support, compatibility, performance, and suitability without changing the model's preservation status or historical record.
- **Preserve historical context:** A model may remain valuable precisely because it represents an important stage in AI development, even when it is no longer practical for contemporary workloads. Tessera should retain the context needed to understand its place in the model's technical and historical lineage.

This establishes that retirement from active use or recommendation is distinct from archival retirement: a preserved model remains part of the historical archive unless a separately applicable requirement governs its treatment. Specific status labels, compatibility testing practices, environment-capture methods, and presentation rules remain open for later design.

## Model Evaluation and Benchmark History

Tessera should preserve model evaluation and benchmark results as evidence tied to specific test conditions, methodologies, tools, and sources—not as timeless or context-free statements of model quality. Evaluation records should support informed comparison while making uncertainty, limitations, and differences in testing conditions visible.

- **Separate records for individual evaluations:** Each evaluation should have its own record linked to the relevant model and exact version or artifact tested. Where available, record the evaluation date, evaluator, benchmark or task, dataset and dataset version, methodology, scoring method, prompts or test configuration, model settings, runtime environment, hardware, software and tool versions, and the reported results.
- **Preserve evaluation history:** Later evaluations should be added as new records rather than silently replacing earlier results. Where results differ, retain the distinct observations and their conditions; document known explanations or methodological changes without assuming that a difference necessarily represents a real change in model capability.
- **Attribute results to their source:** Clearly distinguish publisher-reported evaluations, Tessera-conducted evaluations, independent third-party evaluations, and community- or user-submitted results. Preserve available supporting evidence and identify whether a result has been independently reproduced or otherwise verified. Source attribution must not be confused with endorsement.
- **Record reproducibility information where feasible:** Preserve the methodology, benchmark and dataset versions, evaluation code or tool versions, configurations, and relevant environment details needed to understand or attempt to reproduce a result, subject to applicable rights, privacy, and technical feasibility. Missing details should be identified rather than guessed.
- **Compare only with appropriate context:** Differences in datasets, benchmark versions, prompts, scoring methods, hardware, runtime settings, or other material conditions may make results non-comparable. Tessera's interfaces and analysis should disclose these differences and avoid presenting unlike tests as directly equivalent.
- **Avoid reducing a model to one score:** Evaluation should be represented across relevant tasks and capability areas where evidence exists. A result on one benchmark must not be treated as a complete measure of a model's overall quality, suitability, or safety. Any aggregate score or ranking should explain its scope, methodology, weighting, and limitations.
- **Preserve conflicting and uncertain results:** When credible evaluations disagree, Tessera should retain the competing results with their sources, dates, methods, and conditions. It should not select the most favorable, newest, or most convenient result as the definitive one without a documented basis. Verification and confidence status should be explicit.
- **Keep evaluation distinct from other evidence domains:** Benchmark performance does not establish model authenticity, publisher identity, file integrity, licensing permission, or safety. Evaluation records should link to provenance, integrity, and other relevant records while preserving the distinct meaning of each.
- **Do not imply endorsement through inclusion:** Preserving or displaying an evaluation does not mean Tessera endorses the evaluator, methodology, result, or model. The record should make clear what was measured, who reported it, and what the evidence does and does not establish.

This establishes the strategic direction for a historically traceable, source-attributed, and context-aware evaluation record. Specific benchmark standards, evaluation protocols, reproducibility thresholds, verification procedures, ranking methodology, and any Tessera-operated testing program remain open for later design.

## Model Security and Safety Records

Tessera should maintain historically traceable, evidence-based records of known security issues and safety-related risks associated with models and their specific versions or artifacts. These records should help users and researchers understand what is known, what remains uncertain, and how findings have changed over time. They must not collapse distinct risk domains or turn a warning into an automatic archival decision.

- **Separate technical security from behavioral safety:** Security records should cover issues such as malicious or tampered model files, compromised or uncertain supply-chain components, vulnerabilities in associated artifacts or dependencies, and other technical threats to file integrity or the model delivery chain. Safety records should cover evidence about model behavior, outputs, limitations, and risks arising from particular capabilities or use contexts. These domains may be linked but should remain distinguishable.
- **Scope findings precisely:** Where evidence permits, each finding should identify the affected model, version, artifact, dependency, configuration, or operating context. Tessera should not generalize a version-specific issue to every version of a model without supporting evidence, nor imply that an untested version is unaffected.
- **Attribute findings and preserve evidence:** Records should identify the reporting or testing source, publication and observation dates, affected scope, available supporting evidence, assessment method, and subsequent investigation or remediation. Publisher statements, independent research, Tessera testing, community reports, and user reports should be distinguishable.
- **Represent verification and uncertainty explicitly:** A report or allegation must not automatically become an established fact. Records should distinguish confirmed findings, credible but unverified reports, preliminary observations, disputed claims, and findings that could not be reproduced or substantiated. Confidence should reflect the available evidence and its limitations.
- **Preserve the history of findings and corrections:** New evidence, remediation, reassessment, and corrections should be appended as time-aware updates. Earlier reports and assessments should not be silently erased; the record should show what was reported at the time, what was later verified or disproved, which versions were affected, and whether a fix or mitigation is known.
- **Keep risk records separate from archive admission and access decisions:** The existence of a security or safety warning should not automatically exclude a model from preservation, remove an already preserved model, or independently revoke public access. Archival eligibility, rights and licensing, privacy, applicable legal obligations, and access decisions remain distinct matters governed by their relevant policies. A warning should inform users without silently changing the model's archival status.
- **Communicate limitations without implying certification:** Tessera should present known findings, unresolved questions, and the scope and date of available assessments. The absence of a recorded issue must not be represented as proof that a model is safe or secure, and preservation or listing must not imply Tessera certification or endorsement.
- **Publish responsibly:** Public records should provide useful, actionable context while avoiding unnecessary disclosure of sensitive exploit details or instructions that could facilitate abuse. The level and timing of technical detail may depend on responsible-disclosure considerations and the risk of enabling exploitation.

This establishes the strategic direction for separate but connected, version-aware security and safety histories. Specific risk taxonomies, severity labels, disclosure timelines, evidence thresholds, testing procedures, remediation workflows, and presentation rules remain open for later design.

## Long-Term Model Execution and Decentralized Compute

Model execution should be treated as a major long-term pillar of Tessera's vision, alongside model preservation, discovery, and decentralized distribution. Tessera should aim over time to help users not only find, preserve, verify, and obtain models, but also run them through accessible and interoperable compute infrastructure.

This is a long-term strategic direction, not authorization to build a compute network or execution platform in the initial product phase.

- **Execution as a first-class long-term capability:** Tessera may evolve to provide a unified path from model discovery to execution, allowing users to select a preserved or otherwise available model and run it through suitable compute providers.
- **Architectural separation from the Core Archive:** The execution marketplace and orchestration capabilities must remain separate from the Core Archive's preservation responsibilities, governance, and records. The archive must not depend on execution revenue or any particular compute marketplace to preserve model files.
- **No compute-provider lock-in:** The architecture should remain interoperable with multiple independent compute providers and decentralized compute networks. Existing networks and marketplaces, potentially including Akash and other compatible systems, should be evaluated for integration rather than assuming Tessera must build its own compute infrastructure.
- **Independent access and provider choice:** Users should not be forced to use a Tessera-operated execution service or a single provider to access preserved models. Where feasible, the system should support provider choice, transparent pricing and capability information, and alternative execution paths.
- **Optional commercial sustainability:** Execution-related services may become a source of revenue to support Tessera's broader sustainability, including the preservation mission. Such services should be optional and must not make Core Archive admission, preservation, or ordinary public model access conditional on purchasing execution services.
- **Trust, security, and privacy are foundational requirements:** Any future execution capability must address provider trust, workload isolation, model and runtime integrity, input/output confidentiality, data handling, service reliability, and truthful communication of what protections are and are not provided. Decentralized execution must not be presented as inherently private, secure, or verifiable merely because providers are independent.
- **Separate compute markets from incentive networks:** Resource marketplaces that sell compute capacity and incentive networks that reward task performance or specialized contributions are different models. Tessera should assess them separately; participation in token-based incentive systems or creation of a Tessera-specific token or subnet is not currently adopted.
- **Phased development and evidence-led scope:** A plausible progression is to preserve operational metadata and reproducibility information first, then evaluate integrations with existing compute marketplaces, and only later consider orchestration, broader provider participation, and Tessera-specific commercial services if user demand and sustainable economics justify them.
- **No premature economic assumptions:** Compute revenue must not be assumed to cover archive costs automatically. Demand, utilization, provider costs, margins, reliability, and ongoing operational obligations would need to be demonstrated before execution is treated as a dependable funding source.

This establishes model execution and decentralized compute as a major long-term direction for Tessera while preserving the independence of the Core Archive and avoiding a premature commitment to build a compute network, token, or complete execution marketplace. Specific execution architecture, provider qualification, pricing, payment mechanisms, privacy guarantees, verification methods, and business model remain open for later design.

## Preservation Durability and Replication Policy

Admission to the Core Model Collection represents a long-term preservation commitment, not merely temporary hosting. Tessera should make reasonable, sustained efforts to retain preserved model files, maintain their integrity, and keep them retrievable over time. This commitment must be communicated honestly: Tessera should not promise absolute or unconditional survival under every possible operational, economic, or physical failure.

- **Independent replication:** Preservation should rely on multiple copies whose failure risks are meaningfully independent, rather than merely increasing the copy count within one operator, facility, infrastructure provider, or other shared failure domain. The exact replication targets and independence criteria remain open for technical design.
- **Detection and recovery:** Tessera's preservation processes should detect when copies are corrupted, lost, or persistently unavailable; verify the integrity of surviving copies against trusted integrity records; and, where feasible, restore missing or damaged copies from verified sources. Recovery actions and their outcomes should be recorded. This extends the established integrity-verification strategy.
- **Risk- and portfolio-aware prioritization:** Replication and recovery attention may account for a model's historical, scientific, and technical significance; disappearance risk; artifact size and preservation cost; availability of independent copies; and the difficulty of reacquiring or reconstructing the artifact. Prioritization must not become an excuse to neglect older, less popular, or less frequently accessed models already admitted to the Core Model Collection.
- **Financial continuity:** Long-term preservation obligations should be considered alongside realistic operating costs and diversified funding. Tessera should maintain a dedicated financial reserve for archive continuity as previously established, while avoiding assumptions that donations, a single sponsor, one operator, or future compute-market revenue will provide a permanent guarantee.
- **Transparent preservation status:** User-facing records should distinguish a model whose preserved files are integrity-verified and retrievable from one whose copies are temporarily unavailable, whose replication has degraded, or whose recovery is in progress. The existence of a Historical Registry entry or model metadata record must not be presented as proof that model files are preserved or retrievable.
- **No absolute availability claim:** Preservation status should describe observed evidence and current conditions, not imply uninterrupted availability or immunity from all failures. A temporary loss of availability does not itself erase the archive's preservation commitment or historical records.

This establishes the strategic principles for durable preservation, independent replication, recovery, risk-aware prioritization, financial continuity, and transparent status reporting. Exact replica counts, geographic and infrastructure distribution, verification cadence, availability targets, recovery objectives, operational responsibilities, and cost thresholds remain open for later technical and economic design.

## Institutional Continuity and Protection of Core Principles

Tessera's long-term continuity should not depend on the continued existence, ownership, or control of its founding organization. The institution may contribute resources, operate services, and participate in governance, but it must not become the sole point of authority or a prerequisite for the protocol and independent preservation network to continue.

- **Institutional/protocol separation:** The protocol, public standards, archival records, and independently operated infrastructure should remain usable beyond the lifetime of any single Tessera organization. Institutional closure must not, by itself, disable independent nodes or erase public records and preserved copies.
- **Continuity and succession:** Tessera should plan for the orderly transfer or distribution of essential operational responsibilities if the founding organization becomes unable or unwilling to perform them. Any successor or replacement operator should inherit only the responsibilities and scoped authority necessary for continuity, not an unrestricted power over the network or preserved archive.
- **Protection against institutional capture:** A change in the organization's ownership, funding, leadership, or legal structure must not automatically confer control over the protocol, independent nodes, archival history, or the preservation principles established by the network.
- **Portable institutional knowledge:** Essential specifications, operational documentation, governance decisions, and continuity information should be documented and maintained in forms that can be transferred and understood by independent participants. Critical knowledge should not remain solely with founders or individual employees.
- **Separation of governance and operations:** Operating infrastructure does not automatically confer authority to change protocol rules or archival principles. Participation in governance does not automatically grant operational control over independent nodes or other participants' resources.
- **Entrenched but amendable core principles:** The foundational principles should be protected against ordinary administrative or governance changes. They should not be absolutely immutable, since future circumstances may reveal a compelling reason for carefully considered change; however, any amendment should require an exceptional, transparent, and substantially stronger process than ordinary decisions, with broad legitimacy and clear documentation. The exact amendment procedure and list of protected principles remain open for governance design.

This establishes institutional independence, continuity planning, protection against capture, portable knowledge, separation of governance and operations, and heightened protection for foundational principles. The legal structure, successor arrangements, governance composition, amendment thresholds, and detailed continuity procedures remain open for later design.

## Decentralized Governance and Community Participation

Tessera should develop governance that enables meaningful participation by independent community members and ecosystem participants without making the founding organization, a single funder, a token-holder group, or a small set of infrastructure operators the exclusive source of authority. Governance should evolve in stages as the protocol and community mature.

- **Open proposal and contribution:** Community members and independent participants should be able to propose protocol improvements, standards, and governance changes through transparent processes. Participation should not require institutional sponsorship or control of infrastructure.
- **Public discussion and review:** Proposals should have an accessible discussion and review process that records supporting arguments, objections, relevant evidence, expected effects, and the eventual disposition. Decisions and their rationales should be traceable over time.
- **Independent technical participation:** Developers, node operators, researchers, and other contributors should be able to review, test, implement, and provide feedback on proposed changes. Independent implementations and interoperability should be encouraged rather than making the Tessera organization the sole technical authority.
- **Gradual expansion of decision-making participation:** Governance may begin with open proposals, consultation, and transparent review, then expand decision-making roles as the ecosystem develops. The eventual governance bodies, representation model, decision rights, and transition milestones are not yet selected.
- **No automatic authority from wealth or infrastructure scale:** Funding contributions, token ownership, computing resources, storage capacity, or the number of nodes operated should not, by themselves, confer automatic or unlimited governance authority. Such contributions may be relevant to particular forms of participation, but they do not independently establish legitimacy to represent the wider community or control the protocol.
- **Keep governance domains distinct:** Protocol governance, institutional management, independent node operations, and Core Archive admission are separate domains. Community participation in protocol governance does not automatically transfer the initial Core Archive selection authority previously assigned to Tessera, nor should any governance role create a general power to delete preserved content or control independent participants' resources.
- **No premature governance mechanism commitment:** A DAO, token-based voting, a representative council, or any specific hybrid model is not adopted at this stage. These mechanisms require comparative assessment of capture risks, participation barriers, accountability, legitimacy, and practical operation before selection.

This establishes an open, staged, and pluralistic direction for community participation while preserving the distinctions between protocol governance, institutional authority, node operation, and Core Archive curation. Governance composition, voting or decision procedures, eligibility, delegation, dispute resolution, and transition milestones remain open for later design.

## Protocol Evolution and Backward Compatibility

Tessera's protocol should evolve while preserving long-term compatibility wherever reasonably possible. Because the network is intended to be operated by independent participants who may upgrade at different times, protocol evolution must not assume synchronized updates or unilateral control by the Tessera organization.

Guiding principles:

- **Compatibility by default:** Prefer additive and compatible changes. Breaking changes should be exceptional and supported by a clear technical or security rationale.
- **Distinguish change categories:** Identify additive changes, compatible changes, and breaking changes explicitly so participants can understand their impact.
- **Separate version identities:** Keep protocol versions distinct from data-format versions and software implementation versions. Updating a Node, CLI, or other implementation must not silently imply a protocol or data-format change.
- **Managed transitions for breaking changes:** Announce breaking changes with their rationale, provide a reasonable transition period where feasible, support parallel operation of old and new versions when practical, and document migration and retirement expectations.
- **Preserve historical readability and verifiability:** Protocol evolution must not silently invalidate access to historical records, alter their meaning, or undermine integrity verification. Format migrations and transformations should be documented, with prior records and relevant history retained.
- **Reduce unnecessary network fragmentation:** Design upgrades to minimize avoidable incompatibility between independent participants. A single organization must not be assumed to have unilateral authority to compel every independent operator to upgrade.

The protocol, data formats, and software implementations are separate evolution layers. Specific versioning schemes, compatibility matrices, upgrade mechanisms, transition periods, and technical migration procedures remain open for later design.

## Protocol Interoperability and Independent Implementations

Tessera should be defined by an open, independently usable protocol rather than by any single software implementation. Independent developers and organizations should be able to build compatible Nodes, Clients, and other implementations without depending on software operated or controlled by the Tessera organization.

Guiding principles:

- **Open protocol specifications:** Publish clear, versioned specifications for protocol rules, participant behavior, data formats, and interfaces. The specifications—not the behavior of one implementation—are the normative reference.
- **Independent implementations:** Permit independent parties to build and operate compatible implementations. The official Tessera software may be recommended for usability, but must not be a protocol-level requirement or receive exclusive privileges merely because it is official.
- **Testable interoperability:** Provide public conformance tests, test vectors, and reference materials where practical. Document known deviations and compatibility limitations rather than assuming all implementations behave identically.
- **Portable specifications:** Make specifications and their revision history preservable, mirrorable, and distributable independently of Tessera-controlled websites or infrastructure.
- **Implementation neutrality:** Avoid requiring a particular programming language, operating system, hosting provider, or development environment unless a specific protocol requirement makes such a constraint unavoidable and explicitly documented.
- **Common rules without implementation monopoly:** Independent implementations may differ in architecture and user experience, but must follow the same published protocol requirements to interoperate.

The specification license, formal schema or interface-definition technologies, conformance tooling, and any optional recognition or certification process remain open for later design. No certification process should become a mechanism for granting the official implementation exclusive protocol status.

## Network Resilience and Fault Tolerance

Tessera should be designed to continue operating across partial failures, independent of the continued availability of any single organization, server, node, operator, or optional service. Network resilience is distinct from preservation durability: preservation durability concerns the continued integrity and availability of archived model files, while network resilience concerns the ability of the wider system and its independent functions to continue operating during failures.

Guiding principles:

- **No single point of failure:** Failure or unavailability of one server, node, organization-operated service, or infrastructure provider must not bring down the entire network.
- **Independent operation:** Nodes and other participants should be able to continue functions that do not depend on unavailable components, without requiring permission or intervention from the Tessera organization.
- **Tolerance of intermittent connectivity:** The design should account for temporary disconnections, latency, asynchronous upgrades, and participants returning after extended periods offline.
- **Recovery without historical loss:** Returning participants should be able to recover state and synchronize missed information without silently erasing records or rewriting network history.
- **Failure isolation:** Independent functions should be separated so that an outage in one capability does not unnecessarily disable others. For example, disruption of a discovery service should not inherently prevent retrieval from a known independent source.
- **Different failure classes:** Design and response should distinguish ordinary technical faults, operator withdrawal, network partitions, malicious behavior, and broad infrastructure outages; these conditions may require different handling.
- **Organization-independent recovery:** Participants should be able to restore operation using published protocols, specifications, and independent resources even if Tessera-operated services or the organization itself become unavailable.

These principles do not imply that every function must remain fully available under every condition. Partial degradation may occur, but the architecture should prevent an isolated failure from unnecessarily becoming a network-wide outage. Consensus, failure detection, synchronization, recovery procedures, and quantitative resilience targets remain open for later technical design.

## Network Security and Threat Model

Tessera's protocol and network architecture should assume that some participants, nodes, operators, or external services may be malicious, compromised, unreliable, or simply mistaken. No participant or implementation should be treated as universally trusted merely because it is part of the network or officially operated.

Guiding principles:

- **Verifiable participant identity:** Protect against node and participant impersonation through appropriate cryptographic proofs. Names and account labels alone are not proof of identity. Support pseudonymous participation where appropriate.
- **Resistance to malicious nodes:** Do not rely on a single node as the sole source of truth. The architecture should account for fabricated or altered data, misleading model-status claims, synchronization disruption, corrupted replicas, and attempts to exploit other participants' trust.
- **Data and communication integrity:** Protect exchanged information against tampering and impersonation, prevent silent alteration of records, and distinguish verifiable data from unverified claims.
- **Abuse and denial-of-service resistance:** Account for request flooding, resource exhaustion, and Sybil attacks. Open participation must not give fabricated identities or nodes unlimited influence over network functions.
- **Least privilege and scoped trust:** Participants and nodes should receive only the permissions needed for their roles. Trust should be bounded by function and evidence; no operator should gain authority over independent replicas, and the official organization should not receive blanket security privileges merely because it founded Tessera.
- **Proportionate incident response:** Security incidents should be documented, disclosed appropriately, and addressed with proportionate measures while preserving relevant history and evidence. Incident response must not become an unrestricted centralized power to disable the network or delete preserved content.

The guiding security posture is: **assume no participant is fully trusted**. This does not mean every participant has identical permissions; trust and authority should be scoped and supported by verifiable evidence.

Specific cryptographic algorithms, Sybil-resistance mechanisms, reputation systems, permission models, monitoring arrangements, and incident-response procedures remain open for later technical and governance design.

## Native Tessera Asset and Network Economy (Exploratory Direction)

Tessera will seriously explore the possibility of establishing a native economic asset or token as part of its long-term decentralized ecosystem. This is an exploratory strategic direction, not a decision to issue a token or a commitment to a particular token design, launch, or timeline.

Potential roles to evaluate independently include:

- **Governance:** Potential participation in selected governance processes, while preserving the previously established limits on governance authority and avoiding an automatic equation between token ownership and unrestricted control.
- **Network utility:** Potential use for payments, incentives, and coordination among independent providers of storage, distribution, compute, and other network services.
- **Ecosystem funding:** Potential contribution to early development and ecosystem growth, subject to a credible model that does not compromise Tessera's preservation mission or create unsustainable obligations.

A native asset may become more useful as the network develops real preservation, distribution, and potentially decentralized model-execution activity. However, token issuance does not itself create durable value, demand, or financial sustainability. The project should establish genuine utility and a viable network before relying on token-based economics.

The network and Core Archive must not depend on token price appreciation, speculative demand, or the success of a token launch to fulfill their core preservation mission. Economic ownership must not automatically confer unrestricted governance or protocol control. Existing principles—including protocol-level non-deletion, institutional independence, and separation between preservation and optional commercial services—remain applicable.

Whether to issue a token, its legal and technical structure, governance role, utility, funding mechanisms, distribution, supply, incentives, and launch timing remain undecided and require separate economic, security, governance, and legal analysis.

## Governance Capture Resistance

Tessera's governance should treat resistance to capture as a foundational design requirement. Decentralization must be assessed not merely by the number of visible participants, nodes, or accounts, but by whether independent parties can prevent any single actor or coordinated group from acquiring disproportionate and effectively unilateral control.

The governance design should account for multiple, potentially overlapping sources of capture:

- **Financial capture:** concentration of tokens, funding, or other economic resources that could translate into disproportionate influence.
- **Operational capture:** concentration of nodes, storage, distribution, compute, or other critical infrastructure under common control.
- **Institutional capture:** the founding organization, a successor, or an external institution becoming the de facto center of decision-making.
- **Coalition capture:** apparently independent participants coordinating or acting under common influence to dominate governance or network functions.
- **Technical capture:** excessive control over protocol specifications, core implementations, release processes, or essential technical knowledge by a small team or organization.

Guiding principles:

- **Separation of influence:** Financial resources, infrastructure operation, technical contribution, and governance participation are distinct forms of influence. None should automatically confer unrestricted authority in the others.
- **Effective independence over nominal plurality:** Multiple wallets, nodes, organizations, or contributors must not automatically be treated as independent actors when common ownership, coordination, or control may exist.
- **Conflict-of-interest transparency:** Material interests, affiliations, and relationships that could affect significant governance decisions should be disclosed to the extent reasonably possible, with uncertainty and limits made explicit.
- **Protection against unilateral control:** No single actor or coordinated group should be able to unilaterally alter foundational protocol principles, take control of essential network functions, or convert temporary influence into unrestricted authority.
- **Preserve domain separation:** Governance safeguards should reinforce the established separation between protocol governance, institutional management, independent operations, technical development, and Core Archive admission. Governance must not acquire a general power to delete preserved content or control independent participants' resources.

Capture resistance is a core requirement for the future governance architecture, not a commitment to a particular voting or economic mechanism. Specific safeguards—including voting limits, influence weighting, delegation constraints, time locks, concentration monitoring, and methods for assessing common control or coordinated behavior—remain open for comparative design once the governance model and any native-asset role are better defined.

## Governance Dispute Resolution

Tessera should establish a multi-stage, decentralized approach to governance dispute resolution. The purpose is to help participants clarify disagreements, assess evidence, and reach or document outcomes without creating a centralized authority with unrestricted power over the network.

The framework should recognize different dispute categories, which may require different procedures:

- **Procedural disputes:** objections concerning proposal handling, voting integrity, compliance with published governance procedures, or procedural fairness.
- **Protocol and technical interpretation disputes:** disagreements about the meaning of protocol specifications, compatibility requirements, or whether an implementation conforms to published rules.
- **Governance legitimacy disputes:** challenges concerning participant eligibility, representation, decision legitimacy, or the authority under which a governance decision was made.
- **Conflict-of-interest and conduct disputes:** allegations of undisclosed material interests, manipulation of participation, abuse of governance processes, or coordinated conduct intended to capture a decision.

A staged resolution path should be explored:

1. **Direct discussion and clarification:** provide affected participants an opportunity to state objections, responses, and supporting evidence in a transparent, documented process.
2. **Independent mediation:** where useful, neutral participants may facilitate a voluntary settlement without imposing an outcome.
3. **Scoped independent review:** unresolved disputes may be reviewed by an independent person or group with a defined mandate, relevant competence, and disclosed conflicts of interest.
4. **Review or appeal:** a defined opportunity to challenge a review outcome should be considered, with safeguards against endless or abusive re-litigation.

The framework should preserve the following limits:

- Any dispute-resolution body must have a clearly bounded scope and must not acquire general authority over the network.
- It must not gain power to delete preserved content, rewrite archival history, compel independent nodes to adopt software, or control resources belonging to independent participants.
- Decisions, reasoning, evidence considered, recusals, and procedural steps should be documented to the extent compatible with privacy and legitimate confidentiality.
- Reviewers should be selected and managed in ways that reduce conflicts of interest, institutional capture, and domination by a single group.
- Dispute resolution must remain distinct from protocol amendment, institutional management, node operation, and Core Archive admission.
- For technical interpretation disputes, published protocol specifications remain the normative reference. A dispute outcome must not silently amend those specifications; any necessary rule change should follow the established protocol-evolution and governance processes.

The initial strategic direction is a pluralistic, multi-stage, transparent, independently reviewable process rather than a permanent centralized court or authority. The binding force and enforceability of outcomes remain unresolved. In particular, Tessera has not yet decided whether outcomes should be advisory, binding within narrowly defined domains, or differently treated according to dispute type. The composition and appointment of reviewers, evidentiary standards, appeal conditions, timelines, and implementation mechanisms also remain open for later design.

## Emergency Response Without Exceptional Centralized Authority

Tessera should not establish a centralized emergency authority or grant any organization, governance body, or designated group exceptional powers over the network during crises. The response to security incidents, attacks, and critical failures should rely on ordinary, predefined protocol rules, the existing authority of independent participants over their own resources, and voluntary coordination—not on emergency powers that can override the network's decentralization principles.

Guiding principles:

- **No exceptional centralized emergency powers:** No entity should receive special authority during an emergency to unilaterally suspend the network, rewrite protocol rules, compel independent nodes to upgrade, control participants' resources, or delete or rewrite preserved content.
- **Local protection within ordinary authority:** Independent node operators may protect, isolate, pause, or restore their own nodes and resources within their normal operational authority. Such actions do not grant control over other participants or the network as a whole.
- **Security development without coercive upgrade authority:** Developers may investigate incidents and publish security fixes or updated implementations through ordinary development and release processes. Independent operators retain the ability to assess and decide whether to adopt them; publication does not itself create authority to compel installation.
- **Predefined technical resilience:** The protocol may include safeguards and failure-handling mechanisms designed in advance to contain attacks, isolate faults, preserve integrity, and support recovery. These are ordinary protocol properties, not discretionary emergency powers granted to an authority during a crisis.
- **Voluntary coordination:** Participants may coordinate, share evidence, recommend mitigations, and cooperate during incidents, while retaining their independent decision-making authority.
- **No emergency exception to foundational principles:** A crisis must not become a justification for bypassing protocol-level non-deletion, institutional independence, separation of governance and operations, or the autonomy of independent participants.

This direction rejects centralized emergency governance powers. It does not reject rapid technical response, local protective action, security updates, or protocol-level resilience mechanisms established through ordinary processes. The specific technical safeguards, incident coordination practices, and recovery procedures remain open for later design, provided they do not create exceptional centralized authority.

## Transparency and Public Accountability

Tessera should make transparency the default for decisions, resources, and institutional activities that materially affect the project and its network, while protecting the privacy and legitimate confidentiality of individuals and independent participants. Transparency should make authority, decisions, funding, and institutional conduct reviewable; it should not become a system for monitoring or exposing people.

Guiding principles:

- **Governance transparency:** Governance proposals, decisions, rationales, relevant evidence, procedural records, and material changes should be publicly accessible, subject to narrowly justified privacy or security limits.
- **Financial transparency:** The Tessera organization should disclose its funding sources, material sponsorships, and use of funds through appropriately detailed public reporting. Financial reporting should make significant dependencies and concentrations of funding visible.
- **Conflict-of-interest transparency:** Material interests, affiliations, and relationships that could influence institutional or governance decisions should be disclosed, along with relevant recusals and how conflicts were handled.
- **Protocol and development transparency:** Protocol proposals, specification changes, public technical discussions, release information, and significant changes to the project's technical direction should be documented in a way that enables independent review.
- **Institutional accountability:** The organization should provide public explanations for significant decisions and activities within its responsibility, and preserve an accessible history of those decisions rather than silently replacing prior positions.
- **Privacy of participants:** Independent node operators and other participants should not be required to reveal their real-world identities, private operational data, infrastructure details, or other sensitive information merely to participate in the network. Disclosure should be limited to what is necessary for a clearly defined and justified purpose.
- **Transparency is not surveillance:** Public accountability should focus on the exercise of authority, decisions, and use of shared or institutional resources—not on collecting or publishing comprehensive personal activity records.

The governing distinction is **transparency of power, decisions, and resources—not unrestricted exposure of people**. The specific reporting formats, publication schedules, disclosure thresholds, confidentiality exceptions, and independent review mechanisms remain open for later design.

## Conflict-of-Interest Recusal

Tessera should require automatic recusal when a person has a confirmed material conflict of interest concerning a specific decision. A person subject to such a conflict must not participate in making, reviewing, voting on, or directly influencing the affected decision.

This restriction is decision-specific. It does not automatically disqualify the person from unrelated governance activities or other responsibilities where the conflict does not materially affect impartiality.

The conflict and the resulting recusal should be documented transparently, while limiting disclosure of personal or commercially sensitive details that are not necessary to explain the decision or demonstrate that the safeguard was applied.

The criteria and process for determining when a conflict is material, how it is established, who assesses disputed cases, and how challenges or appeals are handled remain open for later governance design.

## Confidentiality Exceptions and Protected Information

Tessera should apply a presumption of transparency: information about governance, institutional decisions, the use of resources, and the exercise of authority should be publicly accessible by default. Confidentiality is an exception that requires a specific and proportionate justification, not a general discretion to withhold inconvenient information.

Legitimate grounds for limited confidentiality may include:

- **Personal privacy:** protecting personal data and information whose disclosure is not necessary for public accountability.
- **Unresolved security vulnerabilities:** temporarily withholding exploit-enabling technical details while responsible remediation or coordinated disclosure is underway.
- **Legitimate commercial confidentiality:** protecting genuinely sensitive contractual, financial, or proprietary information where disclosure would cause a substantiated harm and withholding it does not conceal misuse of authority or shared resources.
- **Participant and infrastructure safety:** protecting operational details where publication would create a credible risk to individuals, independent operators, or network infrastructure.
- **Legal confidentiality obligations:** complying with applicable, legitimate legal restrictions, while documenting their impact where legally permissible.

Any confidentiality restriction should be limited to the information and period necessary to address its justification. Where feasible, Tessera should publish a redacted version or a public summary that preserves the substance of the decision, its rationale, the responsible process, and the fact that information was withheld.

Confidentiality should not be used as a blanket justification to conceal governance decisions, material conflicts of interest, institutional misconduct, significant use of funds, or the exercise of authority. The existence and general basis of a restriction should itself be disclosed whenever doing so is lawful and safe.

The specific authority to classify information, review and renew restrictions, determine disclosure periods, handle disputes, and conduct independent oversight remains open for later governance design.

## Review of Confidentiality and Withholding Decisions

Confidentiality decisions should not be permanent or immune from scrutiny. Any decision to withhold information should be subject to review so that the restriction remains justified, proportionate, and no broader or longer-lasting than necessary.

Guiding principles:

- **Periodic reassessment:** Confidentiality restrictions should be reviewed at appropriate intervals, taking account of the reason for withholding and whether the underlying risk or obligation has changed.
- **Challenge and appeal:** Affected participants, and where appropriate other members of the community, should have a defined way to challenge a withholding decision or its continued application.
- **Independent review:** Challenges should be capable of review by a person or process sufficiently independent of the original decision-maker, with safeguards against conflicts of interest.
- **Reassessment after changed circumstances:** When the reason for confidentiality expires or materially weakens, the information should be reconsidered for publication without requiring an unrelated new request.
- **Transparency about the restriction:** Where lawful and safe, Tessera should disclose that information has been withheld, the general basis for doing so, and whether the restriction has been reviewed or challenged.
- **Preserve accountability:** Review must not silently erase the original withholding decision, its rationale, or the history of subsequent changes.

The exact review intervals, responsible reviewers, appeal standing and procedure, treatment of urgent security disclosures, and publication timelines remain open for later governance design.

## Periodic Public Accountability Reporting

Tessera should publish regular public accountability reports, supplemented by event-driven reports when material developments warrant disclosure. Public reporting should make the project's institutional conduct, resources, preservation commitments, and governance activity understandable and independently reviewable.

Reports should cover, as applicable:

- **Financial position and funding:** funding sources, material sponsorships and dependencies, significant expenditure, and the financial resources available for ongoing responsibilities.
- **Project and protocol progress:** material development milestones, protocol changes, implementation status, significant delays, and relevant unresolved risks.
- **Archive preservation and durability:** the state of Core Archive preservation, replication and integrity-checking activities, material availability or durability issues, and relevant sustainability concerns.
- **Governance and accountability:** significant governance decisions, participation and procedural developments, material disputes and their outcomes where disclosure is appropriate, and relevant conflict-of-interest recusals.
- **Security and incident response:** significant incidents, their impact, response, and remediation status, while withholding exploit-enabling details or other information whose disclosure would create a credible security risk.

Reporting should be regular and predictable, with additional event-driven reports for material developments that should not wait for the next scheduled report. The reporting cadence, exact metrics, responsible publishing body, independent assurance, and treatment of confidential or legally restricted information remain open for later design.

## Independent Verification and External Review

Tessera should enable independent review and verification of material public accountability claims. Publishing reports is not sufficient by itself where the underlying claims can reasonably be checked through independent evidence or examination.

Independent review should be considered especially for:

- **Financial accountability:** material financial reports, funding disclosures, sponsorship dependencies, and the use of institutional funds.
- **Archive integrity:** claims about preserved files, cryptographic integrity records, and the results of integrity verification.
- **Replication and durability:** material claims about independent replicas, preservation continuity, availability, and recovery activities.
- **Governance compliance:** adherence to published governance procedures, disclosure requirements, conflict-of-interest rules, and relevant decision-making safeguards.

The reviewer should be sufficiently independent of the people or body responsible for preparing the information under review. Relevant qualifications, scope, methodology, evidence limitations, and conflicts of interest should be disclosed. Review findings and material qualifications should be made public where lawful and safe.

Independent review should not create a new centralized authority over Tessera, its protocol, independent nodes, or preserved content. Reviewers verify and report within a defined mandate; they do not thereby acquire general operational or governance powers.

The specific review institutions, appointment process, frequency, funding, technical methods, assurance standards, and consequences of identified deficiencies remain open for later design.

## Whistleblower Protection and Safe Reporting

Tessera should provide safe reporting channels for people who, in good faith, raise concerns about misconduct, financial irregularities, undisclosed conflicts of interest, abuse of authority, manipulation of records, or other material violations of its rules and responsibilities.

Guiding principles:

- **Safe reporting channels:** Provide accessible ways to report concerns, including confidential reporting and anonymous reporting where reasonably feasible.
- **Protection against retaliation:** Prohibit retaliation, intimidation, discrimination, or adverse treatment against a person for making a good-faith report or participating honestly in its review.
- **Protection of identity and evidence:** Limit access to a reporter's identity and sensitive supporting material to those who need it for a legitimate review, and preserve relevant evidence against tampering or improper destruction.
- **Independent handling of sensitive reports:** Reports concerning senior institutional leaders, governance members, reviewers, or the body ordinarily responsible for handling reports should be referred to a sufficiently independent review path.
- **Fair assessment:** A report is an allegation or source of information, not proof that misconduct occurred. Reports should be assessed impartially, with appropriate opportunities to respond and with conclusions grounded in evidence.
- **Good-faith standard:** Protection should extend to good-faith reports even when the concern is not ultimately substantiated. Knowingly fabricated reports or deliberate misuse of the process may be addressed through fair procedures, without chilling legitimate reporting.

The specific reporting channels, responsible independent recipients, confidentiality controls, investigation procedures, remedies for retaliation, and applicable legal arrangements remain open for later design.

## Accountability, Remedial Measures, and Consequences for Misconduct

Where a material violation or misconduct is substantiated through a fair process, Tessera should apply proportionate remedial or disciplinary measures according to the nature, severity, impact, and context of the conduct.

Potential measures may include:

- **Correction of affected decisions or procedures:** Reconsider, correct, or reverse a decision or process shown to have been materially compromised, where this can be done within the applicable authority and without silently rewriting historical records.
- **Restriction or suspension of specific privileges:** Remove or temporarily suspend permissions that were misused or are necessary to prevent further harm, while keeping the measure limited to the relevant role and scope.
- **Removal from an institutional or governance role:** Remove a person from a position of responsibility where the substantiated misconduct warrants it, using the applicable fair governance or institutional process.
- **Financial remediation:** Seek restitution, recovery of misused funds, or other appropriate financial remedies where feasible and legally justified.
- **Referral to competent authorities:** Refer suspected conduct to relevant legal or regulatory authorities when warranted by the nature of the matter and applicable obligations.

Any measure should be based on substantiated findings, not allegations alone. The person concerned should receive sufficient notice of the allegations and a fair opportunity to respond. Decisions should be reasoned, documented, and open to an appropriate review or appeal process, with privacy and legitimate confidentiality protected.

Consequences should address accountability and prevention of recurrence, not become a means of retaliation, factional punishment, or suppression of dissent. A remedial decision must not create powers to delete preserved content, rewrite archival history, or control independent participants' resources beyond the authority legitimately held by the responsible body.

The applicable standards of proof, decision-makers, sanction levels, appeal mechanisms, enforcement boundaries, and legal procedures remain open for later governance and institutional design.

## Continuity of Accountability Across Leadership Transitions

Tessera's transparency, accountability, conflict-of-interest, confidentiality-review, and whistleblower-protection obligations should attach to institutional and governance roles and processes, not depend on the continued presence or goodwill of particular founders or officeholders.

Guiding principles:

- **Institutional continuity of obligations:** Successors to leadership, governance, and oversight roles inherit the applicable responsibilities and safeguards of those roles.
- **Preservation of records:** Leadership changes must not erase, silently alter, or improperly restrict access to relevant governance decisions, financial records, disclosures, investigations, or accountability findings.
- **Continuity of open matters:** Material investigations, appeals, remediation obligations, and unresolved accountability matters should be transferred through a documented process and should not be automatically terminated by a change of leadership.
- **Former officeholders remain accountable:** Leaving a role does not automatically exempt a former officeholder from review or accountability for conduct during their tenure, subject to fair procedures and applicable legal limits.
- **Protection against selective enforcement:** Successor leadership should not use inherited accountability processes to retaliate against predecessors, opponents, or dissenting participants. Reviews and consequences must remain evidence-based, impartial, and proportionate.
- **Transfer of institutional knowledge:** Relevant records, responsibilities, and pending matters should be handed over securely and transparently enough to preserve continuity, while protecting personal data and legitimate confidentiality.

The specific handover procedures, record custodianship, retention periods, limitation periods, and treatment of legally restricted investigations remain open for later institutional and governance design.

## Good-Faith Errors, Decision Quality, and Organizational Learning

Tessera should distinguish misconduct or negligence from decisions made in good faith that later prove unsuccessful or mistaken.

Guiding principles:

- **No automatic punishment for adverse outcomes:** A decision-maker should not be disciplined solely because a decision produced an unexpected, unsuccessful, or harmful outcome, provided they acted in good faith, within their authority, with reasonable care, and in accordance with applicable procedures and the information reasonably available at the time.
- **Assess conduct in context:** Reviews should consider what was known or reasonably knowable when the decision was made, the uncertainty involved, the decision-maker's role and authority, and whether the process was reasonable—not judge the decision solely with hindsight.
- **Accountability remains for culpable conduct:** Good-faith protection does not excuse deliberate misconduct, concealment of material information, conflicts of interest, reckless disregard of responsibilities, or negligence where a relevant duty of care was materially breached.
- **Correction without blame:** Where a decision is found to be mistaken, Tessera should seek proportionate correction or mitigation within legitimate authority, without automatically treating the mistake as misconduct.
- **Learning and documentation:** Material errors and lessons learned should be documented in a manner that supports institutional learning, improves procedures, and avoids silently rewriting historical records.
- **No immunity from review:** Good-faith treatment does not prevent independent examination of a decision, transparent explanation of its consequences, or proportionate remedial action.

The standards for reasonable care, negligence, material breach, review thresholds, and corrective authority remain open for later governance and institutional design.

## Protection of Dissenting Participants and Opposition Against Retaliation

Tessera should protect participants who lawfully and legitimately disagree with governance decisions, criticize institutional leadership, vote against proposals, raise concerns, or expose good-faith problems. Open disagreement and criticism are legitimate parts of decentralized governance and must not, by themselves, be treated as misconduct or grounds for adverse treatment.

Guiding principles:

- **Protection of participation rights:** A participant must not be excluded from governance participation, denied voting or proposal rights, or otherwise obstructed solely because they opposed a decision, criticized leadership, or voted against a proposal.
- **No unjustified restriction of privileges:** A participant's permissions, responsibilities, or access must not be restricted as punishment for legitimate dissent. Any restriction must have an independent, substantiated, and proportionate justification under applicable rules.
- **No intimidation or reputational retaliation:** Threats, harassment, coercive pressure, deliberate reputational attacks, or discriminatory treatment must not be used to silence or punish legitimate criticism or opposition.
- **No procedural or administrative retaliation:** Governance, disciplinary, administrative, or review procedures must not be selectively initiated, manipulated, or used as a pretext to disadvantage dissenting participants.
- **Distinguish dissent from misconduct:** Disagreement, criticism, opposition, and good-faith reporting are not misconduct in themselves. Actual violations remain subject to the same impartial, evidence-based, and fair procedures that apply to everyone.
- **Protection against indirect retaliation:** Safeguards should account not only for explicit punishment but also for coordinated or indirect actions that materially disadvantage a participant because of their legitimate dissent.
- **Fair handling of complaints:** Allegations that retaliation has occurred should be capable of impartial review, with safeguards against conflicts of interest and misuse of the complaint process.

These protections do not grant immunity for independently substantiated misconduct, threats, harassment, or other genuine violations. Any action on such grounds must be based on the conduct itself and handled through fair, consistent, and proportionate procedures—not used as a proxy for punishing disagreement.

The precise complaint channels, evidentiary standards, interim protections, remedies, and independent review arrangements remain open for later governance design.

## Independence of Investigations and Accountability Reviews

Investigations and accountability reviews concerning alleged misconduct should be sufficiently independent of the person, office, or body whose conduct is under examination. No person or institution should control the investigation or its outcome where they are the subject of the allegation, materially implicated in it, or have a conflict that could compromise impartiality.

Guiding principles:

- **Recusal of implicated decision-makers:** A person who is the subject of an allegation, materially implicated in the matter, or otherwise conflicted must not direct, control, or determine the investigation or review concerning that matter.
- **Independent handling:** Where ordinary institutional processes cannot provide credible independence, the matter should be referred to an appropriately independent reviewer or review process, including qualified external reviewers where warranted.
- **Scope-limited authority:** Investigators and reviewers should have a clearly defined mandate limited to examining the allegations, evidence, procedures, and relevant findings. Their role does not grant general authority over Tessera, its protocol, independent nodes, or preserved content.
- **Protection against interference:** Relevant evidence and records should be protected against destruction, alteration, intimidation, or improper interference. Those under review must not be able to improperly obstruct or control the process.
- **Procedural fairness:** Investigations should be impartial, evidence-based, proportionate, and conducted with appropriate notice and opportunity to respond, while protecting reporters, witnesses, and legitimate confidentiality.
- **Independence and conflicts disclosure:** Reviewers' qualifications, appointment basis, relevant affiliations, funding relationships, and conflicts of interest should be disclosed to the extent necessary to assess their independence.
- **Proportionate external review:** External reviewers may be used when the seriousness, institutional sensitivity, conflict of interest, or lack of internal independence makes this appropriate. External review should not automatically become a permanent centralized authority.
- **Documented findings:** Findings, reasoning, procedural limitations, and any dissenting or unresolved issues should be recorded and disclosed as appropriate, subject to privacy, security, and lawful confidentiality constraints.
- **No immunity through institutional position:** Seniority, founding status, governance membership, or control of institutional resources must not exempt anyone from independent scrutiny.

The specific appointment process, reviewer qualifications, funding safeguards, evidentiary standards, access to records, investigation timelines, appeal routes, and remedies for obstruction remain open for later governance design.

## Protection of Witnesses and Investigation Participants

Tessera should protect witnesses and other people who provide information, evidence, or cooperation in good faith during investigations and accountability reviews. These safeguards complement whistleblower protections and should apply whether or not the person initiated the report.

Guiding principles:

- **Protection against retaliation and intimidation:** No person should face threats, harassment, coercion, discrimination, or adverse treatment because they provide evidence, act as a witness, or otherwise cooperate honestly with a review.
- **Confidentiality and identity protection:** A witness's identity and sensitive information should be disclosed only when necessary for a legitimate investigative or procedural purpose, with appropriate safeguards and notice where feasible.
- **Need-to-know access:** Access to witness identities, statements, and supporting materials should be limited to people who require them for the investigation, review, or a fair response process.
- **Evidence integrity:** Witness protection must not involve destroying, concealing, falsifying, or improperly altering evidence. Relevant material should be preserved and handled in a way that supports reliable assessment.
- **Fair process for all parties:** Protective measures should be balanced with the subject's right to understand and respond to the substance of allegations. Where identity disclosure is restricted, the process should consider alternative ways to test the evidence fairly.
- **Protection against indirect pressure:** Safeguards should account for retaliation through employment, governance access, reputation, funding relationships, administrative procedures, or coordinated conduct.
- **Good-faith cooperation:** Protection should extend to honest cooperation even when the information provided is incomplete, mistaken, or does not ultimately substantiate the allegation.
- **No immunity for deliberate fabrication:** Knowingly fabricated evidence or intentionally misleading testimony may be addressed through fair procedures, without treating ordinary inconsistencies, memory limitations, or good-faith mistakes as misconduct.
- **Appropriate support and remedies:** The process should provide reasonable ways to report intimidation or retaliation and seek protective measures or remedies, with independent handling where the alleged retaliator has influence over the ordinary process.

The specific confidentiality rules, identity-disclosure thresholds, protective measures, support arrangements, evidentiary procedures, and remedies remain open for later governance and institutional design.

## Handling Malicious Reports and Abuse of Accountability Processes

Tessera should protect good-faith reporting and cooperation while maintaining safeguards against deliberate fabrication and intentional abuse of accountability procedures. The fact that a report is unsubstantiated, inaccurate, or made with incomplete information must not, by itself, be treated as evidence of bad faith.

Guiding principles:

- **Protect good-faith reports:** A person who raises a concern honestly and on a reasonable basis should remain protected even when the allegation cannot be substantiated or later proves mistaken.
- **Distinguish error from deliberate abuse:** Incomplete information, reasonable misunderstandings, memory errors, and unsuccessful reports are not equivalent to knowingly fabricated allegations or falsified evidence.
- **Address intentional fabrication:** Deliberately inventing allegations, knowingly submitting falsified evidence, or intentionally manipulating an investigation to cause unjustified harm may be addressed through fair and proportionate procedures.
- **Require evidence of intent:** Any finding of malicious reporting or deliberate abuse must be based on evidence of intentional deception or misuse, not merely on the failure of the original allegation.
- **Prevent retaliatory counter-allegations:** Accusations that a reporter or witness acted maliciously must not become a shortcut for silencing, intimidating, or punishing them. Such allegations should receive impartial review, with appropriate independence where the accused person has influence over the process.
- **Apply consistent standards:** The same requirements of impartiality, notice, opportunity to respond, reasoned findings, and appropriate review should apply to alleged abuse of the accountability process.
- **Proportionate consequences:** Any substantiated response should reflect the seriousness, intent, impact, and context of the deliberate abuse, and should not undermine legitimate reporting or witness protections.
- **Preserve procedural integrity:** The process should preserve relevant records and distinguish the original allegation, the evidence submitted, the investigation's findings, and any separate finding of deliberate abuse.

The specific evidentiary threshold for intent, responsible decision-makers, review and appeal routes, and proportionate remedies remain open for later governance design.

## Interim Protective Measures During Investigations

An investigation or accountability review may require temporary protective measures before final findings are reached, but such measures must be preventive rather than punitive and must remain strictly limited to the legitimate needs of the case.

Guiding principles:

- **Permitted protective purposes:** Interim measures may be considered to protect relevant evidence from tampering or destruction, prevent a credible risk of further harm, protect witnesses and reporters from intimidation, or temporarily restrict access to a specific resource or permission where necessary to safeguard the integrity of the process.
- **Necessity and proportionality:** A measure must address an identified and credible risk, be no broader than necessary, and use the least restrictive effective option reasonably available.
- **No presumption of guilt:** An interim measure is not a finding of misconduct and must not be presented or treated as a disciplinary penalty or proof that the allegation is true.
- **Limited scope and duration:** Measures should be specific to the relevant person, role, resource, or risk; time-limited; and subject to reassessment as circumstances change. They should end when their justification no longer exists.
- **Independent and prompt review:** Interim measures should receive prompt review by a person or process sufficiently independent of the investigator and the person or body concerned, particularly where the measure materially affects participation, responsibilities, or access.
- **Notice and opportunity to respond:** The affected person should receive an explanation of the measure and its basis, and an opportunity to challenge it, unless a narrowly justified temporary delay is necessary to prevent immediate evidence destruction or harm. Any delay should itself be reviewed promptly.
- **Investigation must remain separate from adjudication:** Investigators may recommend or apply only narrowly authorized protective steps; they should not use interim powers to determine guilt or impose final consequences.
- **No authority over independent network participants:** These measures do not grant investigators or institutional bodies general authority over independent nodes, participants' personal infrastructure, protocol operation, or preserved content outside resources and permissions legitimately controlled by the relevant institution.
- **Record and accountability:** The reason, scope, authorization, review, continuation, modification, and termination of each material interim measure should be documented, with appropriate protection for confidential information.

The specific risk threshold, authorized decision-makers, maximum durations, review deadlines, appeal process, and available protective measures remain open for later governance and institutional design.

## Transparency of Investigation Outcomes and Accountability Findings

Material investigations and accountability reviews should produce public-facing outcomes sufficient to demonstrate that concerns were handled fairly and that institutional accountability was exercised. Transparency should be the default for the substance and outcome of significant cases, while protecting personal privacy, reporter and witness safety, legitimate confidentiality, and security or legal interests.

Guiding principles:

- **Public outcome summaries:** For material cases, publish an appropriately detailed summary of the allegations or issues examined, the scope and process of the review, the findings, the reasoning, and any resulting corrective or accountability measures.
- **Clear finding status:** Distinguish allegations that were substantiated, not substantiated, or could not be determined on the available evidence. An unsubstantiated allegation must not be represented as proof that the report was knowingly false.
- **Proportionate disclosure:** Publish enough information to make the process and outcome meaningfully reviewable without automatically disclosing complete investigative files, personal data, confidential testimony, or sensitive evidence.
- **Protection of reporters and witnesses:** Do not expose identities or identifying details where disclosure is unnecessary or creates a risk of retaliation, intimidation, or other harm.
- **Limited and justified redactions:** Security-sensitive, legally restricted, personally identifying, or otherwise legitimately confidential information may be withheld where necessary. Redactions should be limited to the relevant material and supported by a stated general rationale where lawful and safe.
- **Review of withholding:** Material decisions to withhold or redact investigation outcomes should be reviewable by a sufficiently independent process, consistent with the existing confidentiality-review safeguards.
- **Preserve the historical record:** Published summaries and findings should not be silently replaced. Corrections, appeals, changed findings, and subsequent remedial actions should be recorded as later developments linked to the original outcome.
- **No public disclosure as punishment:** Publication should serve accountability and institutional learning, not become an additional penalty, a means of public shaming, or a tool for suppressing dissent.
- **Respect procedural fairness:** Public communication should distinguish established findings from allegations, disputed claims, and unresolved questions, and should avoid implying guilt before a fair process is complete.

The exact publication thresholds, timing, level of detail, redaction standards, and review procedures remain open for later governance design.

## Long-Term Sustainability and Institutional Continuity

Tessera's long-term preservation mission and core network should remain viable beyond the tenure of particular founders, teams, officeholders, funders, or commercial entities. Institutional continuity must be designed so that organizational change or commercial failure does not automatically cause the loss of preserved material or the interruption of independently operated protocol infrastructure.

Guiding principles:

- **Continuity beyond founders and teams:** The archive and its essential operational responsibilities must not depend on the continued participation of any particular founder, employee, or leadership team.
- **Separation of institutional and network continuity:** The continued operation of the core protocol and independently operated infrastructure must not depend on the survival of Tessera's original institution or commercial products.
- **Separation of preservation and commercial sustainability:** The Core Archive's preservation obligations must remain distinct from the economics and performance of optional commercial services, including model execution. Commercial activity may support the mission, but the archive must not become dependent on its success or revenue.
- **Diversified support:** Tessera should avoid critical dependence on a single funder, sponsor, service provider, operator, or source of in-kind support. Funding and operational dependencies should be visible and periodically assessed.
- **Operational continuity and recovery:** Responsibilities, essential knowledge, records, and recovery procedures should be structured so that qualified successor operators or independent organizations can maintain or resume critical functions when an existing operator becomes unavailable.
- **Transferability without centralized control:** Operational responsibilities and institutional assets necessary for continuity should be transferable through documented, legitimate processes without granting successors control over independent nodes, their copies, or the protocol beyond the authority they legitimately hold.
- **No single-point institutional dependency:** The failure, insolvency, withdrawal, or reorganization of the Tessera institution must not, by itself, disable independent network participants or erase independently preserved copies.

These principles establish a strategic direction, not a finalized succession plan, legal structure, reserve target, funding allocation, or operational continuity procedure. Those details should be developed when the institutional, technical, and financial model is sufficiently mature.

## Default Anonymity and Optional Pseudonymous Participation

Tessera should treat anonymity as the default for users and independent network participants. Participation should not require disclosure of a real-world identity, and the system should not require a persistent public identity merely to access ordinary network functionality.

Guiding principles:

- **Anonymity by default:** Users and node operators should be able to participate without providing a real-world name or other directly identifying information, except where a specific and legitimate legal or operational requirement makes limited information necessary.
- **Optional pseudonyms:** Participants may choose to use pseudonymous identities when they want a recognizable or continuing public presence. Pseudonymous participation must remain optional and must not become a prerequisite for ordinary use or network participation.
- **No default identity linkage:** Tessera should not, by default, link a pseudonym to a real-world identity or create a universal identifier that automatically connects a person's activity across distinct services, contexts, or network roles.
- **Minimize linkability:** Persistent identifiers and activity correlation should be avoided unless a clearly defined function requires them. Where continuity is useful, the design should consider scoped identifiers rather than a single network-wide identity.
- **No identity disclosure through transparency:** Public records, network statistics, and accountability reporting should disclose only what is necessary for their stated purpose and should not expose personal identities or enable unnecessary tracking.
- **Separate operational evidence from personal identity:** Where reliability, integrity, or abuse prevention requires evidence about an operation or resource, Tessera should prefer narrowly scoped technical evidence over collecting or publishing the participant's real-world identity.
- **Limited exceptions:** Any departure from anonymity by default must be necessary, proportionate, clearly scoped, and supported by an identified legal or operational basis. It must not create a general identity-registration or surveillance requirement.

The precise identity, authentication, abuse-prevention, and privacy-preserving technical mechanisms remain open for later protocol and service design. This direction does not imply that every network action will be untraceable under all circumstances; it establishes that Tessera should not require or create unnecessary identity disclosure or linkability by default.

## Data Minimization and Privacy-Preserving Operations

Tessera should apply data minimization as a foundational design principle. It should collect and retain only information that is necessary for clearly identified preservation, network, security, governance, or service functions. The fact that information may be useful for possible future analysis is not, by itself, a sufficient reason to collect it.

Guiding principles:

- **Purpose-limited collection:** Each category of collected data should have a defined and legitimate purpose before collection.
- **Preservation and model metadata:** Tessera may collect model and version metadata, provenance, licensing information, file manifests, integrity identifiers, and relevant preservation records needed to identify, verify, distribute, and preserve models.
- **Operational and network data:** Tessera may process proportionate information about node availability, replication, transfer outcomes, integrity checks, and service performance where necessary to operate and assess the network.
- **Security data:** Limited security-relevant information may be collected when necessary to detect or respond to attacks, manipulation, abuse, or resource exhaustion. Such collection must remain purpose-limited and proportionate.
- **Governance and institutional records:** Material decisions, proposals, financial records, and institutional activities may be documented to support governance, transparency, and accountability, while respecting the privacy of individuals.
- **No unnecessary personal data:** Tessera should not routinely collect real names, personal contact details, precise locations, device fingerprints, or unrelated personal information merely because those data are technically available.
- **No behavioral profiling:** Personal data should not be collected to build marketing profiles, behavioral dossiers, or cross-service activity histories.
- **Separation and access limitation:** Operational records should be separated from personal information where practicable, with access limited to what each legitimate function requires.
- **Retention limits:** Operational and security logs should have purpose-based retention limits. They should not become permanent historical records by default. This is distinct from preserving model metadata and archival evidence that have a defined long-term historical or integrity purpose.
- **Aggregated analytics:** Service improvement and network analysis should prefer aggregated, anonymized statistics rather than individual-level histories.
- **External sharing:** Personal or usage data should not be shared with third parties for advertising, commercial profiling, or unrelated purposes.
- **Narrow exceptions:** Any exception should identify its purpose, scope, access conditions, and retention period, and should be necessary and proportionate.

These principles do not require every independent node operator to use identical local logging practices. They establish that Tessera should not mandate unnecessary centralized collection and that any data processing by Tessera-operated services should follow these limits. Specific data schemas, retention periods, and privacy-preserving technical mechanisms remain open for later design.

## No Centralized Individual Usage Tracking by Default

Tessera-operated services should not centrally retain individual users' search, browsing, or download histories by default. Improving recommendations, analytics, or product metrics does not by itself justify creating persistent records of individual behavior.

Guiding principles:

- **No centralized personal usage histories:** Tessera should not create centralized user-level histories of searches, model browsing, or downloads as a default service function.
- **No behavioral dossiers:** Usage data should not be used to construct behavioral profiles linked to a real identity, pseudonym, or persistent cross-service identifier.
- **Aggregated alternatives:** Where useful for service quality, capacity planning, or discovery improvements, Tessera should prefer aggregated statistics that do not identify or enable routine tracking of individual users.
- **Limited security exceptions:** Temporary or narrowly scoped processing may be justified for a specific, credible security or operational need, subject to purpose limitation, restricted access, and retention limits.
- **Independent-node distinction:** This principle governs centralized collection by Tessera and does not claim that every independently operated node will keep no local operational logs. Such local practices should remain subject to applicable privacy principles and the operator's legitimate responsibilities.

The precise aggregation thresholds, technical mechanisms, and exception procedures remain open for later design.

## Open and Permissionless Network Participation

Participation in Tessera's network should be open and free in principle. Individuals, organizations, and communities should be able to operate compatible nodes and contribute resources without prior permission from the Tessera institution or a mandatory entry payment.

Guiding principles:

- **Open entry:** Operating a compatible node or making an ordinary network contribution should not require prior institutional approval.
- **No mandatory entry fee:** Participation should not require an entry payment or financial contribution merely to join the network.
- **Multiple forms of contribution:** Participants may contribute storage, compute, bandwidth, technical work, research, documentation, or community support, according to the capabilities of the relevant network functions.
- **Optional incentives:** Tessera may explore optional rewards or incentives for useful and sustainable contributions, but participation should not depend exclusively on financial rewards.
- **Contribution is not unrestricted authority:** Financial contribution, resource capacity, or storage volume alone should not confer unlimited governance authority or control over the protocol or archive.
- **Task-specific capability requirements:** Some specialized responsibilities, such as holding critical archival replicas or providing high-reliability services, may require evidence of capability or defined operational standards. Such requirements should qualify a participant for a particular responsibility, not create a general permission gate for network participation.
- **Avoid concentration:** Participation and incentive design should account for independence and concentration risk rather than rewarding raw node counts or resource volume without regard to whether contributions are genuinely independent and useful.

The specific incentive mechanisms, eligibility criteria for specialized tasks, and operational standards remain open for later design.

## Application Neutrality and Independent Implementations

Tessera should remain neutral among applications, clients, interfaces, and independent implementations that conform to its published protocol specifications. The official Tessera application and Model Hub may provide a convenient reference experience, but they should not receive protocol-level privileges or become mandatory gateways to the network.

Guiding principles:

- **Protocol-level neutrality:** The protocol should not privilege the official application over an independent implementation solely because of its origin or institutional affiliation.
- **Open implementation:** Developers and organizations should be able to build compatible clients, interfaces, tools, and node implementations using the published specifications, without requiring permission from Tessera.
- **No mandatory official gateway:** Accessing, discovering, verifying, or interacting with the network should not inherently require the official application or a Tessera-controlled service.
- **Conformance as the basis:** Interoperability should be assessed against published protocol specifications and applicable conformance tests, not institutional approval or branding.
- **Equal protocol treatment:** Compatible implementations should receive equivalent protocol-level treatment, subject to the same technical requirements and security constraints.
- **Official products as useful options:** Tessera's own products may offer usability, support, and integrated workflows, but their convenience should not become an exclusive technical dependency.

The conformance process, compatibility tests, versioning policy, and treatment of implementation-specific extensions remain open for later protocol design.

## Core Protocol Scope and Layered Architecture

Tessera should maintain a deliberately minimal core protocol that defines only the rules and capabilities necessary for interoperability, independent operation, and the integrity of its essential network functions. Additional capabilities should be developed in separate layers, applications, or optional services unless they are demonstrably necessary at the protocol level.

Guiding principles:

- **Minimum interoperable core:** The core protocol should define the essential identities of models and versions, content identifiers, provenance-related references, and the integrity-verification rules needed for compatible implementations to identify and verify model artifacts consistently.
- **Essential network coordination:** The core should specify the minimum common rules required for compatible implementations to discover relevant content, locate or access it, and exchange the metadata necessary for those operations.
- **Infrastructure independence:** Core protocol functions should not depend on a particular storage provider, hosting platform, application, institution, or centrally operated service.
- **No mandatory official interface:** The protocol must remain usable through independent compatible implementations; Tessera's official application and Model Hub are convenient products, not required protocol components or exclusive gateways.
- **Extensions remain separable:** Advanced analytics, recommendations, specialized user interfaces, commercial services, and other optional capabilities should normally live outside the core protocol and remain independently evolvable.
- **A high threshold for core inclusion:** A capability should not be added to the core merely because it is useful or desirable. Its inclusion should be justified by a genuine need for interoperability, independent operation, or the integrity of essential protocol functions.
- **Avoid unnecessary protocol complexity:** The core should remain focused and stable, while optional layers can evolve more freely without forcing every compatible implementation to adopt every additional feature.

This establishes a strategic boundary between the core protocol and the broader Tessera ecosystem. It does not finalize a technical specification, protocol schema, module boundaries, or a complete list of mandatory fields and operations; those details remain for later protocol design.

## Institutional Independence and Protocol Continuity

The Tessera protocol should be capable of continuing, being maintained, and evolving even if the institution that originally founded Tessera ceases to operate. The institution is an important contributor and may coordinate development, operate services, and support the ecosystem, but it must not become an indispensable authority or single point of failure for the protocol.

Guiding principles:

- **Continuity beyond the founding institution:** The protocol's specifications, essential records, and means of independent implementation should remain available and usable if the original Tessera institution is dissolved, becomes inactive, or withdraws.
- **Open stewardship:** Protocol development and maintenance should be open to qualified independent contributors and organizations under transparent, published processes. The founding institution should not hold an exclusive right to maintain or evolve the protocol.
- **Independent implementation and adoption:** Third parties should be able to implement, maintain, fork, or continue compatible versions of the protocol using its published specifications, without requiring the founding institution's permission.
- **No institutional veto by default:** The institution should not possess an inherent or permanent veto over protocol development, compatible implementations, or the continued operation of independent network participants.
- **Transferable stewardship:** Where coordination, repositories, domain names, signing infrastructure, registries, or other shared resources are important to continuity, their governance and succession should be designed to avoid permanent dependence on one institution or individual. Appropriate transfer or replacement mechanisms should be possible.
- **Preserve historical continuity:** Changes in stewardship, institutional structure, or protocol direction should not silently erase prior specifications, decisions, compatibility information, or the historical record of the network.
- **Separate institutional products from protocol survival:** The failure or discontinuation of official applications, hosted services, commercial products, or the founding organization must not inherently prevent independent participants from operating the protocol.
- **No automatic transfer of authority:** A successor organization or maintainer should acquire only the responsibilities and powers legitimately transferred to it; succession must not create unrestricted control over independent nodes, preserved copies, or the wider network.

These principles establish institutional independence as a continuity requirement. They do not yet select a legal steward, foundation structure, repository ownership model, trademark arrangement, succession procedure, or final protocol-governance mechanism. Those matters remain open for later design.

## Protocol Evolution and Compatibility Continuity

Tessera's protocol should evolve incrementally, with backward compatibility and continuity as default design priorities. Protocol changes should preserve the ability of existing compatible implementations and network participants to continue operating wherever reasonably possible. Breaking changes should be exceptional, justified by a material technical, security, or architectural need, and introduced through a transparent transition process.

Guiding principles:

- **Compatibility by default:** New protocol versions and capabilities should preserve compatibility with earlier versions whenever reasonably feasible. New functionality should preferably be introduced through additive, optional, or explicitly negotiated extensions.
- **Breaking changes as exceptions:** A breaking change should be considered only when compatibility would materially compromise security, correctness, interoperability, or the long-term integrity of the protocol. Convenience or implementation preference alone is not sufficient justification.
- **Documented rationale:** Material protocol changes should have a public rationale describing the problem, expected benefits, compatibility impact, alternatives considered, and migration implications.
- **Predictable versioning:** Protocol versions and compatibility expectations should be clearly identified. Implementations should be able to determine which protocol versions and capabilities their peers support.
- **Defined transition periods:** Where a breaking change is unavoidable, the transition should include a published migration path and, where technically and safely feasible, a reasonable period of coexistence between old and new versions.
- **No silent invalidation:** Existing model identities, content identifiers, provenance records, integrity evidence, and historical protocol records should not be silently reinterpreted or invalidated by a protocol upgrade.
- **Independent implementation support:** Compatibility rules and changes should be specified in implementation-neutral terms, supported by public test vectors and conformance tests so that independent implementations can adopt them without relying on the official application.
- **Security exceptions remain possible:** Urgent changes may be necessary to address serious vulnerabilities or threats. Even then, the change should be narrowly scoped, documented, and accompanied by clear compatibility and migration guidance to the extent that responsible disclosure and safety permit.
- **Separate version domains:** Protocol versions should remain conceptually distinct from model versions, metadata schemas, file formats, and application releases. Changes in one domain should not automatically imply a change in the others.

These principles establish compatibility and continuity as the default philosophy for protocol evolution. They do not finalize a versioning scheme, support window, deprecation period, extension mechanism, or emergency security-update procedure; those details remain open for later protocol design.

## Zero-Trust Security and Adversarial Network Design

Tessera should be designed on the assumption that no participant, node, service, or implementation is inherently trustworthy merely because it has joined the network or appears to be part of the ecosystem. The network's security and integrity must not depend on the goodwill, honesty, or continued reliability of any individual participant.

Guiding principles:

- **No implicit trust:** Participation, reputation, institutional affiliation, or prior successful behavior must not by itself grant unrestricted trust or authority. Relevant operations and claims should be independently validated according to their risk and purpose.
- **Independent verification:** Implementations should be able to verify content identifiers, integrity evidence, provenance claims, protocol messages, and other security-relevant assertions using published rules and evidence rather than relying solely on a source's assertion.
- **Least privilege and scoped authority:** Permissions should be limited to the minimum capabilities, resources, and duration required for a defined task. Authority in one role or service should not automatically confer authority over unrelated network functions.
- **Evidence-based decisions:** Security-sensitive actions should rely on verifiable evidence and clearly defined validation criteria. Reputation or majority opinion alone should not replace integrity checks or cryptographic verification where those are applicable.
- **Containment and fault isolation:** A compromised, malicious, or malfunctioning participant or service should be containable without unnecessarily compromising unrelated nodes, independent copies, or the network as a whole.
- **No single trusted dependency:** Essential network integrity and continuity should not depend on one institution, operator, service, storage provider, or implementation being honest and continuously available.
- **Resource and abuse resistance:** Open participation should be balanced with proportionate safeguards against spam, Sybil behavior, manipulation, denial of service, and resource exhaustion, without turning ordinary participation into a broad identity or permission requirement.
- **Auditable security behavior:** Security-relevant protocol rules, verification outcomes, and material changes should be sufficiently documented and testable to support independent review and interoperable implementations.
- **Privacy-preserving security:** Security controls should collect and expose only the information necessary for their purpose, consistent with Tessera's anonymity-by-default and data-minimization principles.
- **No claim of absolute security:** Zero-trust design reduces reliance on assumptions and limits the impact of failures; it does not guarantee that attacks, vulnerabilities, collusion, or physical loss can never occur.

Zero trust is an architectural principle, not a commitment to a particular security product, identity system, consensus mechanism, cryptographic suite, or implementation. Threat models, trust boundaries, validation protocols, abuse controls, incident handling, and specific technical mechanisms remain open for subsequent design.

## Collusion Resistance and Control-Concentration Mitigation

Tessera should treat coordinated manipulation and concentration of control as distinct threats to an open, decentralized network. A large number of visible nodes, accounts, organizations, or participants must not be assumed to represent genuine independence when they may share common ownership, funding, infrastructure, administration, or coordinated incentives.

Guiding principles:

- **Substantive independence over nominal plurality:** Assess decentralization by the distribution of effective control and influence, not merely by counting nodes, identities, organizations, or nominal participants.
- **Recognize common-control relationships:** Where relevant and supported by evidence, security and governance processes should account for shared ownership, operators, administrators, funding, infrastructure, dependencies, or coordinated decision-making among apparently separate participants.
- **Resist Sybil manipulation:** Network mechanisms should be designed to limit the ability of one actor to gain disproportionate influence or apparent support by creating or controlling multiple identities, nodes, or entities.
- **Collusion-aware validation:** Critical decisions and security-sensitive signals should not rely naively on raw vote counts, replica counts, reports, or attestations when those inputs may be coordinated or lack independent provenance.
- **Avoid concentrated dependencies:** Core network functions should avoid becoming dependent on a small set of commonly controlled operators, infrastructure providers, repositories, registries, or other critical services.
- **Limit capture across roles:** Control in one domain—such as storage, service operation, funding, software development, or governance—should not automatically confer control over other domains.
- **Evidence-based assessment:** Claims of independence or coordination should be assessed proportionately using relevant evidence. Shared infrastructure or cooperation may be legitimate and should not automatically be treated as malicious collusion.
- **Preserve open participation:** Anti-collusion safeguards should be narrowly tailored to the relevant risk and should not create unnecessary identity disclosure, blanket permission requirements, or exclusion of small and independent participants.
- **Monitor concentration over time:** Tessera should be able to recognize emerging concentration and dependency risks as the network, its operators, and its governance arrangements evolve.

These principles establish resistance to collusion, Sybil manipulation, and control concentration as strategic security and decentralization requirements. They do not select a consensus mechanism, voting formula, identity system, ownership-disclosure regime, concentration metric, or enforcement procedure. Those mechanisms require later design and must remain consistent with anonymity by default, privacy, open participation, and institutional independence.

## Content Integrity, Provenance Authenticity, and Model Behavior Safety

Tessera should treat the integrity of model content, the authenticity and reliability of its provenance, and the safety characteristics of model behavior as three distinct assessment domains. Evidence in one domain must not be treated as proof of claims in another.

Guiding principles:

- **File integrity:** Tessera should verify that model files and related artifacts match their recorded content identifiers and integrity references. Verification should occur at relevant stages, including ingestion, replication, transfer, migration, and periodic preservation checks. A matching digest establishes that the checked bytes match the referenced content; it does not establish who created the content or whether it is trustworthy.
- **Provenance authenticity:** Tessera should preserve and assess evidence about a model's origin, publisher, release history, custody, and distribution path. Relevant evidence may include signed releases, publisher statements, repository history, attestations, and documented custody events. Such evidence should retain its source, scope, and verification status; a provenance claim should not be treated as authenticated merely because it accompanies a file.
- **Model behavior safety:** Tessera should separately record available evaluations, observed behavior, known limitations, and relevant safety risks associated with a model or version. Behavior assessments are contextual and may vary with prompts, tools, deployment configuration, fine-tuning, and evaluation methodology. No single test or label should be represented as a universal guarantee of safe behavior.
- **No cross-domain inference:** File integrity does not prove provenance authenticity; authentic provenance does not prove that a model is safe, benign, lawful, or reliable; and a favorable behavior evaluation does not prove file integrity or publisher authenticity.
- **Version-specific evidence:** Integrity, provenance, and behavior records should be associated with the precise model version or artifact to which they apply. Evidence must not automatically transfer to modified, fine-tuned, merged, quantized, or otherwise derived models.
- **Preserve uncertainty and disagreement:** Tessera should distinguish verified facts, publisher claims, third-party assessments, test observations, disputed assertions, and unknowns. Conflicting or incomplete evidence should remain visible rather than being collapsed into an unjustified trust label.
- **Independent verification and reproducibility:** Where feasible, verification methods, evaluation conditions, test artifacts, and supporting evidence should be documented sufficiently for independent review and reproduction.
- **Trust is contextual, not a single score:** Tessera should avoid collapsing integrity, provenance, and behavior into one universal trust score. Users and compatible implementations should be able to inspect the separate evidence relevant to their own decisions.
- **No implied endorsement:** Archival inclusion, discoverability, or successful integrity verification must not be presented as Tessera endorsement of a model's origin, licensing, claims, or behavior.

These principles establish three separate evidence and assessment domains for content and model trust. They do not finalize specific cryptographic formats, provenance schemas, safety taxonomies, evaluation benchmarks, review thresholds, or user-facing labels; those details remain open for later design.

## Coordinated Security Response and Vulnerability Disclosure

Tessera should establish a coordinated, evidence-based approach to receiving, assessing, addressing, and disclosing security vulnerabilities and incidents across the protocol, independent implementations, network services, and applications. Security response should protect participants and preserve network continuity without creating an unrestricted emergency authority or a permanent centralized security gatekeeper.

Guiding principles:

- **Accessible vulnerability reporting:** Security researchers, users, node operators, developers, and other participants should have a clear way to report suspected vulnerabilities without needing prior institutional permission. Reporting channels and expectations should be publicly documented.
- **Good-faith research:** The project should establish a responsible process for receiving and assessing good-faith security research, including a clear scope and practical guidance for coordinated disclosure. Reporting a vulnerability should not itself be treated as evidence of wrongdoing.
- **Risk-based triage:** Reports should be assessed according to evidence, exploitability, affected components, potential impact, and the degree to which independent nodes, preserved copies, users, or network functions are exposed. Unverified reports should be distinguished from confirmed vulnerabilities.
- **Coordinated remediation:** Where a vulnerability affects multiple implementations or independently operated services, maintainers should coordinate with affected parties where feasible, while recognizing that no single institution can compel every independent operator to adopt a particular update.
- **Proportionate disclosure:** Public advisories should communicate affected components, severity, practical mitigations, and remediation status. A limited delay in publishing exploit-enabling details may be justified when necessary to give affected parties a reasonable opportunity to protect themselves; such delay should be purpose-limited and not used to conceal material facts indefinitely.
- **Transparent records:** Material vulnerability reports, decisions, remediation status, and incident outcomes should be documented to the extent compatible with user safety, privacy, and responsible disclosure. Sensitive details may be temporarily restricted, with the basis and duration of restriction subject to appropriate review.
- **No unilateral emergency sovereignty:** Security response must not create a standing power for one institution, maintainer, operator, or committee to suspend the network broadly, rewrite protocol history, delete independent preserved copies, or override the established limits on authority.
- **Scoped containment and recovery:** Containment should target affected components, credentials, services, or operations as narrowly as practical. Recovery should include verification that the underlying issue is addressed and that relevant integrity and provenance records remain trustworthy.
- **Independent review and learning:** Significant incidents and response decisions should be reviewed after the fact where appropriate. Lessons, root causes, and corrective actions should inform public security guidance and future protocol or implementation improvements.
- **Respect for independent operation:** Advisories and fixes should be expressed in implementation-neutral terms wherever possible. Independent implementations and node operators should be able to assess the issue and make informed decisions without depending exclusively on a Tessera-controlled service.

This direction establishes coordinated vulnerability handling, proportionate disclosure, and transparent incident response as ecosystem-wide principles. It does not select a particular security-response team, disclosure deadline, severity scoring system, bug-bounty program, mandatory update mechanism, or emergency governance structure. Those details remain open for later design and must remain consistent with decentralization, institutional independence, privacy, and the prohibition on unrestricted centralized emergency authority.

## Availability, Resilience, and Resistance to Disruption

Tessera should be designed so that failures, attacks, or withdrawal of individual infrastructure providers do not create a single point of failure capable of disabling the network's essential functions. Resilience should be achieved through independent operation, multiple access and retrieval paths, verifiable replication, and graceful degradation rather than dependence on a central service.

Guiding principles:

- **No single point of failure:** Core network functions should not depend exclusively on the official Model Hub, one organization, one operator, one hosting provider, one storage network, one gateway, or one software implementation.
- **Multiple independent access paths:** Where practical, participants should be able to discover, retrieve, verify, and exchange preserved content through more than one independently operated route. The failure or blocking of one route should not automatically make content unreachable through all others.
- **Independent and verifiable replication:** Preservation copies should be distributed across genuinely independent operators and infrastructure domains. Replication claims must be distinguishable from verified availability, and copies must remain independently checkable against established integrity references.
- **Graceful degradation:** If parts of the network become unavailable, unaffected functions should continue where feasible. Loss of advanced discovery, analytics, a particular interface, or an optional service should not automatically prevent basic retrieval and integrity verification.
- **Recovery and continuity:** Network components should support restoration after outages, provider withdrawal, software failure, or compromise. Recovery must preserve established identities, provenance evidence, and historical records rather than silently replacing or discarding them.
- **Resistance to concentrated disruption:** Resilience planning should consider correlated failures and coordinated disruption, including shared ownership, hosting, upstream providers, network dependencies, and geographic concentration. A large number of nominally separate nodes is not sufficient if they depend on the same underlying infrastructure.
- **No availability guarantees beyond evidence:** Tessera should report preservation and availability status accurately. Replication and decentralization reduce risks but cannot guarantee uninterrupted access or permanent availability under every physical, economic, legal, or adversarial condition.
- **Separation of preservation from interface availability:** The continued existence and integrity of preserved copies should not depend on the continued operation of a particular website, application, gateway, or discovery service.
- **Independent operation and recovery:** Participants should be able to operate compatible access, retrieval, and verification mechanisms without permission from or continuous coordination with the founding organization.

This establishes resilience, multiple independent paths, and graceful degradation as foundational design requirements. It does not select a specific replication protocol, availability threshold, redundancy factor, routing mechanism, recovery-time objective, storage provider, or network topology. Those details remain open for later technical and operational design and must remain consistent with decentralization, verifiable preservation, privacy, and institutional independence.

## Data Portability and User Autonomy

Tessera should support meaningful data portability and user autonomy wherever technically, operationally, and legally feasible. Participants should not become dependent on the official application, Model Hub, founding organization, or a single service provider merely to access, verify, or continue using data and contributions that they are entitled to control.

Guiding principles:

- **Open and documented formats:** User-controlled data, relevant metadata, contribution records, and exportable configuration should use documented formats that can be interpreted by independent tools wherever practical. Proprietary formats should not be introduced where an open, suitable alternative exists without a clear justification.
- **Independent verification:** Exports should include the information and integrity references needed to verify their contents independently, without requiring a Tessera-controlled server or application.
- **Migration between implementations:** Participants should be able to move their workflows and supported data to compatible independent implementations without unnecessary lock-in. The protocol and data formats should not make the official application a mandatory intermediary.
- **Access to contribution history:** Participants should be able to obtain records of their own contributions and relevant evidence associated with them, subject to privacy, security, and the rights of other participants.
- **User control over private material:** Private keys, credentials, and other sensitive user-controlled material should not be exported or transferred implicitly. Any supported export or migration of such material must be explicit, appropriately protected, and designed to avoid weakening its security.
- **Respect for shared and third-party data:** Portability does not grant a participant the right to alter, remove, or claim exclusive control over shared protocol records, independently preserved copies, or data and rights belonging to others. Exports should preserve the distinction between a participant's own data and shared network history.
- **No dependence on the official service:** Essential export, verification, and migration capabilities should remain usable if the official application or organization becomes unavailable, to the extent supported by the published protocol and formats.
- **Honest limits:** Portability may be constrained by technical dependencies, external service terms, intellectual-property rights, privacy obligations, or data that cannot safely or lawfully be transferred. Such limitations should be documented rather than hidden behind a general promise of complete portability.

This establishes portability, open formats, independent verification, and freedom from application lock-in as design principles, subject to practical and legal feasibility. It does not require every category of data to be exportable, authorize the transfer of third-party or shared data, or mandate a particular export format, migration tool, key-transfer method, or compatibility guarantee. Those details remain open for later design.

## Public Transparency and Independent Auditability

Tessera should make its material claims, protocol behavior, preservation practices, and significant institutional decisions independently examinable wherever doing so is compatible with privacy, security, and legitimate confidentiality. Participants should not be required to rely solely on statements made by the founding organization or official application when relevant claims can be supported by public evidence and independent verification.

Guiding principles:

- **Public specifications and change history:** Protocol specifications, compatibility requirements, material changes, and their rationale should be publicly documented and versioned so independent implementers can inspect and compare them.
- **Verifiable preservation claims:** Claims about preserved content, file integrity, provenance evidence, and replication status should be supported by inspectable evidence and clearly distinguish verified facts from reported, estimated, or unverified information.
- **Independent audit and tooling:** The ecosystem should permit independent researchers, implementers, and operators to examine protocol behavior, validate evidence, and build audit tools without requiring special permission from the founding organization.
- **Transparent material decisions:** Significant decisions affecting protocol rules, preservation policy, network participation, or institutional responsibilities should have documented rationales and traceable histories, subject to the previously established governance and privacy principles.
- **Evidence over institutional assertion:** Where a claim can be independently verified, Tessera should provide the relevant evidence or a practical verification method rather than asking participants to trust an institutional statement alone.
- **Clear uncertainty and limitations:** Public reporting should distinguish confirmed facts, measurements, estimates, interpretations, allegations, and unresolved questions. Tessera should not imply that an audit, verification, or security review occurred when it did not.
- **Privacy-preserving transparency:** Transparency must not become a justification for collecting or publishing personal data, linking participants' activity across contexts, exposing private communications, or weakening the default anonymity and data-minimization principles.
- **Scoped confidentiality:** Temporary or limited withholding of information may be justified to protect users, sensitive security details, or legitimate third-party interests. Restrictions should be proportionate, documented where safe, and not used to conceal material institutional failures or unsupported claims.
- **No single auditor as a trust substitute:** Independent audits can provide useful evidence but do not create absolute guarantees. Tessera should avoid treating any single auditor, certification, organization, or tool as an exclusive source of truth.

This establishes public transparency and independent auditability as ecosystem principles. It does not prescribe a particular audit organization, audit frequency, reporting format, public dashboard, disclosure schedule, or technical attestation system. Those details remain open for later design and should be proportionate to the claim being made, the risks involved, and the available evidence.

## Resource Efficiency and Environmental Sustainability

Tessera should pursue efficient use of storage, bandwidth, compute, energy, and other physical resources throughout its preservation and network operations. Environmental sustainability is a meaningful design and operational consideration, but it must not undermine the higher-priority requirements of long-term preservation, decentralization, content integrity, security, and network resilience.

Guiding principles:

- **Efficiency without weakening preservation:** Reduce avoidable duplication, wasteful transfers, unnecessary computation, and inefficient storage practices, while retaining the independent replication and recovery capacity required for trustworthy preservation.
- **Proportionate resource requirements:** Avoid imposing unnecessarily high hardware, bandwidth, energy, or operational requirements on independent participants. Where feasible, support a range of hardware capabilities and contribution scales.
- **Reuse existing resources:** Prefer responsible reuse of available infrastructure and underutilized resources where this is secure, reliable, and operationally appropriate, rather than creating needless new infrastructure.
- **Efficient data movement:** Minimize redundant transfers and support mechanisms that can verify content efficiently, resume interrupted transfers, and avoid repeatedly moving data that is already available and verified.
- **Separate preservation from optional compute:** Resource-intensive model execution and other optional services must not silently consume or compromise the resources, reliability, or funding required by the Core Archive.
- **Evidence-based environmental claims:** Measure and report energy use and environmental impact when reliable data and appropriate methods are available. Distinguish measured results from estimates and avoid unsupported claims of being carbon-neutral, sustainable, or environmentally superior.
- **Consider lifecycle impacts:** Where practical, account for hardware utilization, equipment lifespan, replacement, storage media, cooling, and other lifecycle costs rather than evaluating efficiency solely by a narrow operational metric.
- **No single efficiency metric:** Do not optimize solely for minimum energy, minimum storage, or maximum throughput when doing so would create unacceptable risks to preservation, independence, security, or resilience.
- **Transparent trade-offs:** Material trade-offs between environmental impact, cost, availability, durability, and security should be documented and evaluated against the established mission priorities.

This establishes resource efficiency and environmental sustainability as design and operational principles, subordinate to the essential requirements of preservation, decentralization, integrity, security, and resilience. It does not prescribe a particular energy target, carbon accounting method, hardware standard, replication factor, or storage architecture. Those details remain open for later evidence-based technical and operational design.

## User Choice, Provider Neutrality, and Freedom from Lock-In

Tessera should preserve meaningful freedom of choice for users, node operators, developers, and other participants. No participant should be compelled to use a particular interface, commercial provider, hosting environment, or optional service merely to access the protocol's essential capabilities. This principle extends the existing commitments to open interoperability, independent implementations, data portability, and institutional independence.

Guiding principles:

- **Choice of interface and implementation:** Participants should be free to use the official application or compatible independent interfaces and implementations that meet published protocol requirements. The official application must not receive protocol-level privileges solely because it is official.
- **Provider neutrality:** Where multiple compatible providers are available, Tessera should avoid structurally privileging a provider because of its relationship with the founding organization. Provider selection should be based on transparent, relevant criteria such as compatibility, reliability, security, cost, and user preference.
- **Optional commercial services:** Commercial storage, compute, hosting, support, and other value-added services may be offered, but they should remain optional and should not become hidden prerequisites for essential protocol access or independent participation.
- **No mandatory subscription for core access:** Access to the protocol's essential public capabilities should not require a paid subscription to Tessera or an affiliated provider. This does not imply that every optional service, resource-intensive operation, or third-party service must be free.
- **Transparent costs and dependencies:** Participants should be informed of material fees, usage limits, provider dependencies, and relevant lock-in risks before relying on optional services. Costs should not be obscured or introduced as unexpected conditions for continued access to data that participants can otherwise access independently.
- **Interoperable alternatives:** The architecture should make it practical for participants to change providers or interfaces where technically and legally feasible, without avoidable loss of data, identity, integrity evidence, or contribution history.
- **No artificial barriers:** Tessera should not introduce technical, contractual, or governance restrictions whose primary purpose is to prevent compatible alternatives, force use of official services, or create unnecessary dependence on a particular commercial relationship.
- **Security and compatibility remain requirements:** Freedom of choice does not mean that every provider or implementation must be trusted automatically. Participants may apply security, privacy, reliability, and compatibility requirements, and the network may enforce objectively defined protocol conformance rules.
- **Honest limits:** Some services may have unavoidable costs, geographic restrictions, legal constraints, or technical dependencies. These should be disclosed clearly; provider neutrality does not require identical capabilities or prices from all providers.

This establishes user choice, provider neutrality, optional commercial services, and freedom from artificial lock-in as ecosystem principles. It does not require Tessera to operate every service itself, guarantee that alternatives always exist, or prescribe a pricing model, provider-selection algorithm, or commercial marketplace design. Those details remain open for later product, technical, and economic design.

## Intellectual Property Rights and Licensing Integrity

Tessera should respect intellectual-property rights and accurately represent the licensing and redistribution status of models, datasets, software, documentation, and other materials associated with its ecosystem. Preservation, discovery, access, and redistribution are distinct activities and must not be treated as if permission for one automatically grants permission for the others.

Guiding principles:

- **Respect applicable rights and licenses:** Tessera and its participants should respect applicable copyright, license terms, and other relevant intellectual-property rights. The project should not imply that decentralization or preservation automatically overrides legal obligations.
- **No assumed redistribution permission:** The fact that a model or related material is publicly accessible, discoverable, or eligible for historical documentation does not by itself establish permission to copy, host, or redistribute it.
- **Separate preservation from distribution:** A decision to document a model in the Historical Registry, preserve a copy in the Core Model Collection, make it discoverable, or offer it for download represents a distinct status. None should be interpreted as blanket legal authorization for the others.
- **Version-specific licensing records:** Record licensing information at the most precise practical level, including the relevant model, version, files, and associated materials. Do not assume that a license or permission automatically carries over to a derivative, quantized, merged, fine-tuned, or otherwise modified model.
- **Record sources and uncertainty:** Preserve the source of license statements and rights information, such as publisher declarations, license files, repository metadata, or other available evidence. Distinguish verified documents from publisher claims, third-party assertions, missing information, conflicting terms, and unresolved questions.
- **Do not infer rights from upload or authorship claims:** An uploader's submission, possession of a file, or assertion of ownership is not by itself conclusive evidence that they hold the rights or authority needed to grant redistribution permission.
- **Accurate user-facing status:** Clearly communicate whether licensing information is known, incomplete, conflicting, or unavailable. Do not present a model as unrestricted, open-source, or freely redistributable without adequate grounds.
- **Preserve historical facts without overstating availability:** Where redistribution is not established or permitted, Tessera may document relevant historical metadata and available provenance or integrity identifiers in the Historical Registry, without implying that model files are preserved, accessible, or legally redistributable.
- **Rights-aware access and distribution:** Any decision to provide copies or facilitate redistribution should account for the applicable license, permissions, and relevant legal constraints. Technical ability to retrieve or replicate a file is not equivalent to legal permission to distribute it.
- **No blanket endorsement:** Inclusion, preservation, indexing, or technical verification by Tessera does not constitute endorsement of a model, its publisher, its license claims, or the legal validity of those claims.
- **Documented handling of uncertainty and disputes:** Material uncertainty or conflicting rights information should remain visible in the relevant records. The project should use a documented, proportionate process to assess such issues rather than silently presenting contested claims as settled facts.

This establishes rights-respecting preservation, precise licensing records, and a clear separation between preservation and redistribution as core principles. It does not provide a legal determination for any particular model or jurisdiction, guarantee that every item can be lawfully preserved or distributed, or prescribe a universal licensing policy. Specific legal assessments, jurisdictional requirements, and operational procedures remain subject to qualified review and later design.

## Global Applicability and Jurisdictional Neutrality

Tessera should be designed and governed with a global, internationally accessible orientation and should avoid assuming that the legal framework of any single country applies universally. This principle supports broad participation and consistent protocol design while recognizing that legal obligations may differ according to the relevant entity, activity, location, and jurisdiction.

Guiding principles:

- **Global by default:** Protocol specifications, participation models, and core infrastructure should be designed for international use rather than being inherently tied to one country's institutions, laws, or infrastructure.
- **No assumption of universal legal uniformity:** Tessera must recognize that applicable legal obligations can vary across jurisdictions and may depend on the identity and location of the responsible entity, the location of users or operators, the nature of the activity, and other relevant connecting factors.
- **Distinguish protocol neutrality from legal exemption:** A globally neutral protocol design does not exempt the founding organization, independent operators, contributors, or service providers from legal obligations that apply to them.
- **Avoid unnecessary jurisdictional dependence:** Where feasible, avoid making essential protocol operation dependent on a single jurisdiction, national authority, or country-specific service provider. This must not be interpreted as evading applicable law.
- **Consistent principles, context-aware compliance:** Preserve common project-wide principles for rights, privacy, security, transparency, and participation while allowing implementation and operational practices to account for applicable local requirements.
- **Transparent limitations:** If a legal restriction materially affects access, preservation, distribution, or participation in a particular context, describe the restriction and its scope accurately where legally permissible. Do not present a local restriction as a universal protocol rule.
- **No unsupported legal conclusions:** Tessera should not claim that an activity is lawful everywhere, or that a single legal assessment resolves obligations for all participants and jurisdictions. Material legal questions require qualified, context-specific review.

This establishes global orientation and jurisdictional neutrality as strategic principles, subject to applicable legal obligations. It does not select a governing law, legal domicile, institutional structure, universal compliance procedure, or policy for resolving conflicts between jurisdictions. Those matters remain open for qualified legal review and later institutional design.

## Interoperability and External Ecosystem Integration

Tessera should be designed to interoperate with relevant external projects, archives, repositories, services, and protocols wherever practical. It should participate in a broader global model ecosystem rather than becoming a closed island or seeking to replace every existing system. Interoperability must preserve Tessera's independence, verifiability, and core protocol boundaries.

Guiding principles:

- **Open exchange of information:** Support practical exchange of model metadata, identifiers, provenance references, licensing information, integrity evidence, and other relevant records with external systems where compatible and appropriate.
- **Preference for open standards:** Reuse established, documented formats and protocols when they meet Tessera's requirements. Avoid unnecessary proprietary interfaces or custom formats that create avoidable integration barriers.
- **Complementary ecosystem relationships:** Enable cooperation with independent archives, model repositories, research projects, infrastructure providers, and preservation initiatives without requiring them to become part of Tessera or subordinate to its governance.
- **External discovery sources:** Allow external catalogs and discovery services to contribute references and signals, while retaining independent verification and avoiding exclusive dependence on any single external platform.
- **Independent identity and records:** Integration must not silently transfer authority over Tessera's model identities, version histories, preservation decisions, or integrity references to an external service. Imported claims and metadata should retain their source and verification status.
- **No mandatory ecosystem membership:** External systems should not need to join Tessera or obtain institutional permission merely to exchange compatible public information or interoperate through published interfaces.
- **Explicit trust boundaries:** Data received from external systems must be treated according to its evidence and provenance, not trusted solely because it comes from a recognized partner or widely used platform.
- **Graceful handling of incompatibility:** Where external formats, identifiers, or policies differ, integrations should preserve original source information and clearly document mappings, losses, ambiguities, or unsupported fields rather than implying perfect equivalence.
- **No exclusive dependency:** Essential Tessera functions should not depend on one external archive, repository, protocol, or service. Integrations should remain replaceable where feasible.
- **Rights, privacy, and security remain applicable:** Interoperability does not itself grant permission to copy or redistribute protected material, disclose private information, or bypass security and licensing requirements.

This establishes open interoperability and ecosystem cooperation as strategic principles while preserving Tessera's independent authority over its own protocol records and preservation claims. It does not select specific standards, partner organizations, APIs, federation models, identity bridges, or integration priorities. Those details remain open for later technical and institutional design.

## Long-Term Evolvability and Scalability

Tessera should be capable of evolving with changes in AI models, data formats, infrastructure, research practices, and the scale of global participation without unnecessarily breaking compatibility, discarding historical information, or weakening its foundational principles. Scalability and evolvability should be considered across protocol design, preservation operations, discovery, distribution, and optional execution services, while keeping their responsibilities appropriately separated.

Guiding principles:

- **Extensible model representation:** The ecosystem should be able to represent new model types, modalities, architectures, compositions, and forms of AI artifacts as they emerge, without assuming that today's model categories are exhaustive.
- **Scale across data and participation:** Design should anticipate growth in model sizes, versions, metadata, preservation copies, independent operators, users, and network activity. Growth should not require a single central service or operator to become a bottleneck.
- **Modular evolution:** New capabilities should be introduced through well-scoped modules, extensions, or service layers where practical, rather than expanding or destabilizing the core protocol without necessity.
- **Compatibility and historical continuity:** New versions and extensions should preserve the ability to interpret and verify existing identities, records, provenance evidence, and integrity references. Historical data must not be silently invalidated by routine evolution.
- **Explicit migration paths:** When a format, protocol component, or dependency must change, the transition should be documented and provide proportionate migration or coexistence mechanisms where feasible.
- **Avoid premature technology lock-in:** Strategic design should not assume that current model formats, storage systems, compute architectures, cryptographic choices, or infrastructure providers will remain dominant indefinitely.
- **Preserve verifiability through change:** Evolution must retain or explicitly migrate the evidence needed to verify content integrity, provenance, and historical claims. A migration must not silently rewrite the historical record.
- **Security and resilience at scale:** Increased scale and complexity must not justify weakening security boundaries, independent verification, privacy, decentralization, or resistance to concentrated control.
- **Separate growth domains:** Model preservation, discovery, distribution, and optional model execution may scale differently and should not be forced into one tightly coupled architecture or economic dependency.
- **Evidence-led complexity:** Add complexity only when demonstrated requirements justify it. Scalability mechanisms, abstractions, and extension points should solve real or reasonably anticipated problems rather than impose speculative burdens on early implementations.

This establishes long-term evolvability, modular extensibility, and scalable independent operation as strategic principles. It does not prescribe a specific protocol architecture, sharding or federation design, versioning scheme, migration mechanism, storage topology, performance target, or implementation technology. Those details remain open for later technical design and should be validated against real workloads and compatibility requirements.

## Scientific Independence and Reproducible Evaluation

Tessera should support scientific independence, methodological transparency, and reproducible evaluation of AI models and related systems. Evaluation evidence should be open to independent scrutiny and replication wherever technically, legally, and practically feasible.

The strategic principles are:

- **Independent evaluation:** Researchers, institutions, developers, and other qualified parties should be able to conduct and publish evaluations independently, without requiring Tessera's approval or endorsement.
- **Methodological transparency:** Evaluation records should preserve the methodology, model and version identity, relevant files or configuration, test conditions, datasets or references where shareable, tools, and known limitations needed to interpret and reproduce the results.
- **Reproducibility where feasible:** Tessera should encourage sufficient documentation and artifact preservation to enable independent repetition of evaluations, while acknowledging that exact reproduction may be limited by unavailable data, hardware, nondeterminism, changing dependencies, legal restrictions, or other practical constraints.
- **Plurality of findings:** Independent evaluations may produce different, conflicting, or evolving results. Tessera should preserve their context and provenance rather than suppressing disagreement or forcing premature consensus.
- **Evidence over institutional authority:** The credibility of an evaluation should depend on its evidence, methods, transparency, and independent scrutiny—not solely on the identity, reputation, funding, or institutional affiliation of its author.
- **No exclusive scientific authority:** Tessera is not a final scientific certification authority. Recording, hosting, indexing, or referencing an evaluation does not make Tessera its author, validator, or guarantor of correctness.
- **Contextual interpretation:** Results should not be detached from the model version, evaluation setup, methodology, limitations, and date or conditions under which they were produced. They should not be collapsed into a single universal score that conceals meaningful differences.
- **Funding and conflict independence:** Financial support, sponsorship, institutional relationships, or commercial interests should not grant a party control over evaluation outcomes or the suppression of unfavorable findings. Relevant conflicts should be disclosed where appropriate and lawful.

These principles establish scientific independence and reproducibility as strategic commitments. They do not select a particular benchmark, evaluation framework, scientific review process, certification scheme, scoring methodology, or technical implementation. Such details remain open for later design and should be chosen with attention to domain-specific validity, fairness, limitations, and practical reproducibility.

## Research Access and Public Benefit

Tessera should pursue broad and equitable public benefit from the models and knowledge preserved through its ecosystem. Preservation should enable meaningful discovery, study, research, education, and responsible development—not merely the accumulation of model files.

The strategic principles are:

- **Broad public benefit:** The archive and its associated information should serve a wide range of legitimate users, including independent researchers, students, educators, developers, public-interest organizations, and communities, rather than being oriented exclusively toward large institutions or commercial actors.
- **Distinguish levels of access:** Access to descriptive metadata, historical records, provenance information, integrity evidence, evaluation results, model files, and model execution are distinct capabilities. Access to one does not automatically imply a right or ability to access all others.
- **Respect rights and restrictions:** Downloading, copying, hosting, redistributing, or executing a model must respect applicable licenses, intellectual-property rights, privacy obligations, and other legitimate restrictions. Preservation or public discoverability alone does not create permission to redistribute or use a model.
- **Reduce avoidable barriers:** Tessera should favor open formats, interoperable tools, accessible documentation, and interfaces that do not unnecessarily exclude individuals or organizations with limited resources or technical capacity.
- **Avoid wealth-based exclusion where feasible:** Financial resources or access to powerful computing infrastructure should not become unnecessary prerequisites for discovering, studying, or benefiting from the archive's public information and research value.
- **Be honest about execution costs:** Broad access to preserved information does not imply that every model can be executed freely, locally, or without substantial compute, bandwidth, storage, or other costs. Any execution services and support mechanisms should be treated separately from the preservation mission.
- **Support diverse forms of use:** The ecosystem should accommodate different legitimate research and educational needs without assuming that one interface, workflow, institution, or commercial service is suitable for everyone.
- **Transparent limitations:** Where access is restricted, unavailable, costly, technically impractical, or subject to legal conditions, the relevant limitation and its basis should be communicated clearly where possible. Tessera should not imply universal availability when it cannot provide it.
- **Preserve user autonomy:** Users should be able to choose among compatible tools, providers, and access paths without unnecessary lock-in, subject to objective security, compatibility, rights, and operational requirements.

These principles establish equitable research access and broad public benefit as strategic goals. They do not create an unconditional right to download, redistribute, or execute every model, nor do they prescribe a specific subsidy program, compute-credit system, access tier, pricing model, or service implementation. Such mechanisms remain open for later consideration and must not compromise the independence, sustainability, legality, or decentralization of the Core Archive.

## Education, Open Knowledge, and Capability Building

Tessera should contribute to the growth of broadly accessible knowledge and practical capabilities around AI models, their preservation, evaluation, responsible use, and the open infrastructure that supports them. This is a supporting public-benefit objective, not a prerequisite for the operation of the Core Protocol or Core Archive.

The strategic principles are:

- **Open educational resources:** Encourage accessible documentation, learning materials, tutorials, research guides, and practical examples that help people understand models and the infrastructure around them.
- **Build practical capability:** Support learning by doing, including opportunities to explore model metadata and provenance, verify files, reproduce evaluations, use compatible tools, and contribute to open infrastructure.
- **Welcoming participation:** Reduce unnecessary barriers for newcomers, independent developers, students, educators, researchers, and communities with limited technical or institutional resources.
- **Distributed knowledge:** Encourage contributions from diverse communities and independent educators rather than making Tessera the exclusive source or authority for knowledge about AI models.
- **Pluralism and critical thinking:** Educational material should explain uncertainty, limitations, competing methods, and disagreements. It should not present Tessera's preferences or archived evaluations as unquestionable scientific or technical truth.
- **No mandatory gatekeeping:** Participation in the network, access to its core functions, and the ability to contribute should not depend on completing Tessera-controlled courses, obtaining its certificates, or receiving institutional approval, except where objective task-specific competence or safety requirements are genuinely necessary.
- **Open and reusable materials:** Prefer materials and formats that can be independently accessed, adapted, translated, preserved, and reused, subject to their respective licenses and rights.
- **Community-led capacity:** Enable universities, research groups, open-source communities, educators, and other independent organizations to develop their own learning initiatives and tools without requiring centralized control by Tessera.
- **Separation from core infrastructure:** Educational programs, events, training services, and any associated commercial activities should remain optional supporting initiatives. They must not become dependencies for protocol operation, archive access, governance participation, or basic interoperability.
- **Accuracy and responsible communication:** Learning resources should distinguish established facts from recommendations, emerging practices, and unresolved questions, and should be maintained transparently as the field evolves.

These principles establish education, open knowledge, and capability building as long-term supporting goals. They do not commit Tessera to operating an accredited educational institution, issuing professional qualifications, creating a mandatory certification system, or building a specific training platform. Organizational models, partnerships, funding, curricula, and delivery mechanisms remain open for future consideration.

## Application and Use-Case Neutrality

Tessera's protocol and core infrastructure should remain neutral toward compatible applications and legitimate use cases. The ecosystem should enable diverse applications to build on preserved models and open infrastructure without requiring the protocol to privilege a particular product, sector, business model, or category of user.

The strategic principles are:

- **Neutral core infrastructure:** The protocol should provide general-purpose capabilities and objective interoperability rules rather than encode assumptions that favor one application, industry, workflow, or commercial model.
- **Open application ecosystem:** Independent developers and organizations should be able to build compatible applications and services using published specifications, without requiring institutional permission or preferential access.
- **No application-level endorsement by default:** Compatibility with Tessera, access to its protocol, or use of preserved model information does not constitute Tessera's endorsement of an application, provider, or the outcomes it produces.
- **Legitimate use-case plurality:** The ecosystem should accommodate diverse legitimate purposes, including research, education, development, accessibility, creative work, and commercial applications, subject to applicable rights, laws, and proportionate safeguards.
- **Responsibility follows control:** Applications, operators, model providers, and service providers remain responsible for the activities and decisions within their respective control and applicable obligations. Tessera should not imply that the protocol can centrally supervise or assume responsibility for every downstream use.
- **Proportionate safeguards:** Neutrality does not require ignoring demonstrable security threats, abuse, rights violations, or legal obligations. Any safeguards within Tessera's own systems should be grounded in clear scope, evidence, and proportionate rules rather than broad discretionary control over all downstream activity.
- **Preserve protocol boundaries:** The protocol should not become a universal application policy engine or attempt to centrally govern every use of every model. Application-specific policies and controls should ordinarily remain at the relevant application or service layer.
- **Transparent boundaries and limitations:** Tessera should clearly distinguish what the protocol verifies or provides from what an application, model, operator, or external service claims or performs.
- **Consistency with rights and safety principles:** Application neutrality does not override intellectual-property rights, licensing conditions, privacy, security, or applicable law, and does not convert preservation or interoperability into permission for every possible use.

This establishes application and legitimate use-case neutrality as a strategic principle. It does not prescribe a universal acceptable-use policy, a centralized downstream-use enforcement system, or a specific application governance mechanism. The scope of responsibilities, safeguards, and any obligations applicable to Tessera-operated services remain subject to their actual functions, control, and relevant legal requirements.

## Ecosystem Sustainability and Community Independence

Tessera's long-term resilience depends not only on decentralized protocol architecture, but also on a diverse, capable, and independently sustainable ecosystem. The project should avoid practical dependence on a small number of developers, operators, institutions, funders, infrastructure providers, or communities.

The strategic principles are:

- **Diverse participation:** Encourage meaningful participation by independent developers, researchers, operators, organizations, educators, and communities across different regions and institutional contexts.
- **Avoid critical single-party dependencies:** Identify and reduce dependencies on any one individual, team, company, funder, infrastructure provider, or service where failure or withdrawal could materially impair essential ecosystem functions.
- **Independent implementations and services:** Encourage multiple compatible implementations, tools, providers, and operational services so that users and contributors have credible alternatives.
- **Distributed knowledge and succession:** Important technical and operational knowledge should be documented, transferable, and shared sufficiently to avoid dependence on undocumented expertise or the continued availability of particular individuals.
- **Sustainable contribution:** Support contribution models that can endure over time, recognizing technical work, infrastructure operation, research, documentation, education, and community support—not only financial contributions.
- **Diverse and independent funding:** Encourage a range of funding sources and in-kind support while preventing any funder or sponsor from gaining disproportionate control over protocol direction, archive decisions, or governance.
- **Healthy contributor pathways:** Make it practical for new contributors to learn, participate, review work, and assume responsibilities over time, without creating unnecessary institutional gatekeeping.
- **Operational continuity:** Encourage documentation, succession planning, replaceable service arrangements, and recovery capabilities for important ecosystem functions, consistent with the decentralized nature of the network.
- **Measure real diversity:** Do not treat the number of nominal participants, nodes, organizations, or funding sources as sufficient evidence of independence where ownership, control, infrastructure, or decision-making remain concentrated.
- **Respect autonomy:** Independent participants and organizations should retain the ability to pursue their own priorities and provide compatible alternatives without being required to subordinate themselves to the founding institution.
- **No forced uniformity:** Ecosystem diversity does not require every participant to use the same implementation, funding model, organizational structure, or operational approach, provided compatibility and applicable obligations are respected.

These principles establish ecosystem diversity, sustainability, and community independence as long-term strategic goals. They do not prescribe a specific foundation structure, membership model, contributor compensation system, funding allocation, succession mechanism, or numerical diversity target. Such details remain open and should be developed in proportion to the ecosystem's actual scale and needs.

## Long-Term Data and Knowledge Stewardship

Tessera should preserve not only model files, but also the information, context, and evidence required to understand, interpret, and independently verify them over long periods. Long-term preservation is incomplete if data survives while its meaning, structure, provenance, or conditions of interpretation are lost.

The strategic principles are:

- **Preserve context with content:** Retain relevant metadata, documentation, provenance references, evaluation context, relationships, and explanatory information needed to interpret preserved models and records.
- **Understandability beyond the original system:** Data and records should be documented sufficiently to remain understandable outside Tessera's own applications, services, or infrastructure.
- **Open and documented formats:** Prefer widely documented, interoperable formats where practical, and preserve format specifications or explanatory documentation when continued interpretation may depend on them.
- **Preserve semantics and relationships:** Long-term stewardship must protect not only raw values and files, but also field meanings, identifiers, units, relationships, version distinctions, and the context in which claims were recorded.
- **Document dependencies:** Record relevant schemas, tools, software dependencies, reference materials, and interpretation requirements where they materially affect the ability to understand or verify preserved information.
- **Migration without silent loss:** When formats, schemas, or technologies become obsolete, migration should preserve original evidence where feasible, document transformations, identify known losses or ambiguities, and avoid silently rewriting historical records.
- **Independent interpretation and verification:** Where feasible, researchers and independent implementations should be able to inspect, parse, interpret, and verify preserved records without relying on a proprietary Tessera service.
- **Preserve uncertainty and historical context:** Missing, disputed, estimated, or uncertain information should remain distinguishable from established facts. Later interpretations should not silently replace the historical state of knowledge.
- **Durable documentation:** Important specifications, schemas, policies, and explanatory materials should themselves be preserved in accessible forms and linked to the records or versions they describe.
- **Privacy and rights boundaries:** Long-term stewardship does not justify retaining unnecessary personal data, ignoring deletion or retention obligations applicable to particular data, or disregarding intellectual-property and licensing restrictions. Data minimization and lawful handling remain applicable.
- **Prioritize meaningful preservation:** Preservation effort should focus on information necessary for future understanding, verification, reproducibility, and historical continuity, rather than retaining every incidental artifact indefinitely.

These principles establish long-term data and knowledge stewardship as a strategic commitment. They do not prescribe a particular archival format, schema registry, migration tool, retention schedule, or technical implementation. Those details remain open for future design and should be assessed against durability, interoperability, verifiability, privacy, legal requirements, and practical preservation costs.

## Network and Infrastructure Independence

Tessera should be designed to remain useful and resilient across varied network conditions and infrastructure environments. Its essential functions should not assume uninterrupted access to the public internet, a particular network operator, a specific routing path, or a small set of globally dominant platforms.

The strategic principles are:

- **Multiple connectivity paths:** Where technically and operationally feasible, support access and data exchange through diverse networks, providers, and independent infrastructure rather than relying on a single connectivity path.
- **Tolerance of intermittent connectivity:** Core workflows should account for unreliable, slow, restricted, or intermittent connections, including the ability to defer, resume, retry, and reconcile operations safely.
- **Offline and low-connectivity capability:** Design relevant tools and workflows so that useful local operations—such as inspecting already available metadata or files, verifying local content, and preparing actions for later synchronization—can continue without continuous connectivity where feasible.
- **No mandatory gateway:** No single website, API endpoint, relay, gateway, DNS provider, or infrastructure operator should become the exclusive route to discover, access, verify, or interact with the network.
- **Infrastructure diversity:** Encourage compatible implementations and services to operate across different hosting environments, network operators, regions, and technical stacks, reducing correlated failure and censorship risks.
- **Resilient data exchange:** Transfers should be capable of interruption recovery and integrity verification. Incomplete or conflicting exchanges must not silently corrupt records or replace verified content.
- **Graceful degradation:** Loss of a network path or external service should degrade only the functions that depend on it where possible, rather than causing a system-wide failure.
- **Respect local constraints:** Network independence should account for bandwidth limits, metered connections, regional restrictions, and varied device capabilities without assuming that every participant has high-speed or unrestricted access.
- **No single transport assumption:** The strategic design should remain open to multiple suitable communication and transport technologies as they evolve, without prematurely committing the protocol to one network overlay or connectivity provider.
- **Security and privacy remain essential:** Alternative connectivity paths and offline workflows must preserve authentication, integrity verification, privacy, and protection against replay, tampering, and malicious peers. Reduced connectivity must not imply reduced security standards.
- **Honest limits:** Network diversity and offline capability improve resilience but cannot guarantee universal reachability or operation during every outage, partition, or physical disruption.

These principles establish network and infrastructure independence as a strategic objective. They do not select a specific transport protocol, mesh network, routing architecture, offline synchronization algorithm, relay design, or connectivity provider. Such choices remain open for later technical evaluation against security, interoperability, performance, decentralization, and real-world operating conditions.

## Long-Term Model Identity and Reference Integrity

Tessera should maintain stable model and version identities that do not depend on a publisher's chosen name, a hosting platform, a URL, or the continued availability of an original source. Names, links, accounts, repositories, and hosting arrangements are useful references, but none should be the sole basis for identifying a model or reconstructing its history.

The strategic principles are:

- **Stable, platform-independent identity:** Each model and each distinct version should have a durable identity within Tessera's interoperable identity framework, independent of mutable names, publisher accounts, hosting locations, or URLs.
- **Identity distinct from location:** A model's identity must remain distinct from where its files or metadata are hosted. Changes of platform, repository, domain, publisher, or distribution channel should not by themselves create a new model identity or invalidate the historical identity.
- **Preserve version distinctions:** Distinct releases and materially distinct model artifacts should remain distinguishable. A model's identity should not collapse its versions into one mutable record.
- **Document model relationships:** Preserve evidence-backed relationships among original models, versions, fine-tunes, quantizations, merges, conversions, and other derivatives. Relationships should describe their nature and available evidence rather than imply equivalence, common authorship, inherited licensing, or inherited evaluation results.
- **Historical reference continuity:** Retain prior names, identifiers, URLs, repository locations, publisher references, and other known aliases as time-aware historical references, including when they become obsolete or inaccessible.
- **Verification after source disappearance:** Where evidence is available, identity and integrity records should remain independently inspectable and verifiable even if the original publisher, hosting platform, repository, or source URL disappears.
- **Evidence-backed identity resolution:** Claims that two references identify the same model, or that one artifact is a version or derivative of another, should retain their supporting evidence and confidence or dispute status. Ambiguous or conflicting identity claims must remain explicit rather than being silently merged.
- **Separate identity, provenance, and integrity:** A stable identifier does not by itself prove who created or published a model, establish its licensing, or prove that a particular file is authentic or unchanged. These remain separate claims requiring their own evidence.
- **Portable references:** Identity and reference information should be documented in interoperable forms so independent tools and implementations can resolve and verify records without depending exclusively on a Tessera-operated service.
- **No silent reassignment:** An identity should not be silently reassigned to a different model or artifact. Corrections, supersession, mistaken associations, and disputed mappings should be recorded as explicit, historically traceable changes.

These principles establish durable model identity and reference integrity as strategic requirements. They do not select a particular identifier format, registry technology, cryptographic scheme, canonicalization rule, alias-resolution algorithm, or model-equivalence test. Those details remain open for technical design and should preserve compatibility, independent verification, historical continuity, and the distinction between identity, provenance, and file integrity.

## Archive Discoverability and Access Continuity

Tessera's archive should remain discoverable and accessible through multiple independent, compatible paths. The ability to find and reference preserved models and historical records should not depend exclusively on the continued operation of an official website, centralized index, API, or discovery service.

The strategic principles are:

- **Multiple independent discovery paths:** Support independent indexes, catalogs, clients, and discovery services that can reference Tessera records using published, interoperable specifications.
- **No exclusive discovery gateway:** The official Hub or any single index should not become the mandatory or exclusive route for discovering models, versions, historical records, or preservation evidence.
- **Portable and reproducible indexes:** Where feasible, publish or support exportable index data and documented methods that allow independent operators to build, refresh, and verify their own indexes.
- **Stable references across interfaces:** Independent discovery services should preserve stable model and version identities and link to the relevant provenance, integrity, licensing, and historical records without substituting mutable names or URLs for identity.
- **Distinguish discovery from availability:** A record appearing in an index does not prove that model files are currently available, that a particular copy is verified, or that downloading or redistribution is permitted. These states must remain distinct and accurately represented.
- **Evidence and freshness:** Indexes and discovery results should communicate their source, observation time, update status, and relevant verification state where available. Stale, incomplete, conflicting, or unverified index information must not be presented as authoritative current state.
- **Independent verification:** Users and compatible tools should be able to verify important record references and integrity evidence without trusting the index operator or relying solely on a Tessera-operated service.
- **Resilience to service loss:** The disappearance or failure of an official interface, index operator, domain, or API should not invalidate underlying model identities, historical records, or independently maintained discovery paths.
- **Interoperability without central control:** Discovery interfaces and index formats should enable exchange and federation where useful, without requiring all operators to use one implementation, ranking system, or centrally controlled directory.
- **Neutral and transparent discovery:** Discovery mechanisms should avoid hidden preferential treatment based solely on institutional affiliation, payment, or platform control. Any ranking, filtering, sponsorship, or editorial curation should be distinguishable from objective identity, integrity, and availability information.
- **Privacy-conscious discovery:** Discovery should not require centralized tracking of individual users' searches or browsing activity. Independent operators remain responsible for their own data practices and applicable obligations.
- **Respect rights and access boundaries:** Discoverability does not grant permission to access restricted files, redistribute models, or bypass licensing, privacy, security, or legal requirements.

These principles establish independent discoverability and access continuity as strategic objectives. They do not select a specific indexing protocol, federation architecture, search engine, ranking algorithm, synchronization mechanism, or mandatory directory. Such details remain open for later design and should preserve decentralization, verifiability, privacy, interoperability, and resilience.

## Independent Archive Verification and Trust Minimization

Tessera should enable users, researchers, operators, and independent implementations to verify important archive claims without relying on the honesty or continued availability of any single institution, interface, index, storage provider, or node operator. Trust should be reduced through independently checkable evidence, open verification methods, and clearly bounded claims—not replaced by an assumption that any one verifier is authoritative.

The strategic principles are:

- **Independent verification:** Core verification tasks should be possible through multiple independent tools and implementations using published specifications and evidence.
- **Verify the artifact obtained:** Users should be able to check that a downloaded or retrieved file matches the relevant recorded integrity identifiers and manifests, rather than relying solely on a provider's statement.
- **Evidence-backed records:** Relevant claims about identity, version, provenance, publication, preservation, replication, and integrity should be accompanied by inspectable evidence and clear statements of what that evidence does and does not establish.
- **No single trusted verifier:** No Tessera-operated service, auditor, index, node, storage provider, or institutional authority should be the exclusive source of verification or the sole determinant of truth.
- **Independent reproduction:** Verification procedures, reference data, test vectors, and applicable specifications should be sufficiently open and documented for independent parties to reproduce results.
- **Separate verification domains:** File integrity, model identity, provenance authenticity, licensing claims, preservation status, and model behavior evaluations must remain distinct. Passing one verification process must not be represented as proof of another.
- **Transparent verification scope:** Tools and reports should identify the exact artifact, version, evidence set, procedure, and time or context relevant to a result. They should communicate uncertainty, missing evidence, and known limitations.
- **Preserve conflicting evidence:** Disagreement among verifiers or sources should be recorded and investigated without silently discarding prior evidence or treating a simple majority as proof that an integrity reference should change.
- **Verifiable history:** Where feasible, changes to records, attestations, and verification status should be historically traceable so independent reviewers can distinguish current claims from earlier states.
- **Verification without mandatory platform dependence:** Basic verification should not require an account, paid Tessera service, official application, or continuous connection to a Tessera-controlled endpoint where the necessary evidence and tools can be obtained independently.
- **Security of verification tools:** Verification software and procedures should themselves be open to review, testing, and independent implementation. A tool's compatibility or official status must not be confused with proof that its output is correct.
- **Privacy and proportionality:** Verification should disclose no unnecessary personal information and should not require centralized tracking of who verifies which models or files.
- **Honest limits:** Verification can establish only the claims supported by the available evidence and method. A matching digest does not by itself prove publisher identity, lawful licensing, safe behavior, or the completeness of preservation.

These principles establish independent archive verification and trust minimization as strategic requirements. They do not select a particular cryptographic commitment structure, signature system, transparency log, proof format, consensus mechanism, verifier implementation, or audit framework. Those details remain open for technical design and must preserve independent verifiability, historical integrity, privacy, and the separation of distinct evidence domains.

## Archive Migration, Recovery, and Continuity

Tessera should preserve the ability to migrate, reconstruct, and recover its archive across generations of storage technologies, data formats, software, and operating environments. Long-term preservation must not depend on the indefinite operation of one storage system, implementation, organization, or technical stack. Migration and recovery should maintain the integrity and interpretability of preserved artifacts and their historical evidence.

The strategic principles are:

- **Technology-independent continuity:** The archive should be capable of moving between suitable storage systems, infrastructure providers, and implementations without making any one technology a permanent prerequisite.
- **Preserve originals:** Where feasible and lawful, retain original model artifacts and original evidence alongside migrated, transformed, or normalized representations. A migrated copy must not silently replace the historical original.
- **Document every transformation:** Migration, conversion, re-encoding, deduplication, or reconstruction should record the source, destination, method, tools or relevant versions, time, responsible process, and known limitations or losses.
- **Verify before and after migration:** Integrity evidence should be checked before, during, and after migration where technically feasible. Any mismatch or unexplained change must be surfaced and investigated rather than silently accepted.
- **Preserve identity and relationships:** Migration must not silently change model or version identities, provenance relationships, historical references, licensing records, or the meaning of preserved metadata.
- **Recover from partial loss:** The archive should support recovery from damaged, unavailable, or lost copies using independently maintained replicas and evidence, while clearly recording any reconstruction and its provenance.
- **No false reconstruction claims:** Reconstructed or recovered artifacts must be distinguishable from verified original copies. The available evidence and confidence must be stated; recovery must not imply exact restoration where that cannot be demonstrated.
- **Independent recovery capability:** Recovery procedures, relevant metadata, specifications, and necessary evidence should be documented sufficiently for independent operators to recover or rebuild archive components without exclusive dependence on the founding institution.
- **Multiple recovery paths:** Avoid making recovery dependent on one backup format, provider, geographic region, administrator, key custodian, or proprietary tool. Consider correlated failures and dependencies when assessing recovery resilience.
- **Tested continuity planning:** Recovery and migration approaches should be subject to periodic testing and review proportionate to the archive's scale and criticality. A documented plan alone is not evidence that recovery will succeed.
- **Preserve historical states:** Changes to storage locations, formats, manifests, metadata, and archive organization should be traceable. Historical records and prior evidence should not be erased merely because a newer representation becomes operational.
- **Prioritize by preservation value and risk:** Migration and recovery effort should account for artifact significance, obsolescence risk, integrity uncertainty, resource constraints, and the feasibility of preserving meaning and evidence.
- **Respect rights, privacy, and security:** Migration and recovery do not authorize redistribution or disclosure beyond applicable rights and restrictions. Sensitive material, credentials, and access controls require appropriate protection throughout the process.
- **Honest limits:** No migration or recovery strategy can guarantee survival under every combination of physical destruction, correlated failure, lost keys, legal restriction, or resource exhaustion. Risks and residual gaps should be documented.

These principles establish archive migration, recovery, and continuity as strategic requirements. They do not select a particular storage architecture, backup topology, migration schedule, recovery-time objective, recovery-point objective, archive packaging format, or key-recovery mechanism. Those details remain open for later design and should be proportionate to demonstrated preservation needs, security, cost, and operational capacity.

## Knowledge Governance and Epistemic Integrity

Tessera should preserve not only model artifacts but also the integrity, context, and traceability of knowledge recorded about them. It should distinguish evidence from claims, observations from interpretations, and established findings from uncertainty or disagreement. No single institution, contributor, evaluator, or source should have exclusive authority to define scientific, technical, or historical truth across the network.

The strategic principles are:

- **Explicit epistemic status:** Records should distinguish, where relevant, verified facts, attributed statements, observations, estimates, interpretations, opinions, hypotheses, disputed claims, and unknown or missing information.
- **Traceable attribution:** Claims should retain their source, author or issuing entity where known, relevant time and context, and the evidence on which they rely. Attribution should not imply endorsement by Tessera.
- **Evidence proportionality:** The strength and wording of a claim should be proportionate to the quality, relevance, independence, and limitations of its supporting evidence.
- **Plurality of sources and perspectives:** Relevant independent sources and interpretations should be representable without granting automatic authority to institutional reputation, popularity, funding, or majority agreement.
- **Preserve disagreement:** Material conflicts among sources, evaluators, or interpretations should remain visible and attributable. Tessera should not silently collapse disagreement into a single authoritative narrative.
- **Correction without historical erasure:** Errors and outdated information should be correctable through traceable amendments, superseding records, or status changes while preserving prior states and the history of correction.
- **Time-aware knowledge:** Records should preserve when a claim was made, what period it describes, and when it was verified or reconsidered. A claim that was accurate at one time should not automatically be presented as current.
- **Separate evidence from judgment:** Integrity checks, provenance evidence, licensing statements, scientific evaluations, safety assessments, and editorial or governance decisions should remain distinguishable. One category must not be presented as proof of another.
- **No institutional monopoly on truth:** Tessera may publish its own assessments and curatorial decisions with their reasoning, but these should be identified as such and remain open to independent scrutiny and competing evidence.
- **Transparent uncertainty:** Missing evidence, limited sample sizes, methodological weaknesses, unresolved questions, and confidence limitations should be communicated rather than concealed behind categorical labels or a single score.
- **Open contribution with accountable review:** Participants should be able to submit evidence, corrections, and alternative interpretations under published procedures. Review should assess evidence and relevance, not demand institutional affiliation or agreement with an official position.
- **Protection against manipulation:** The system should be resilient to fabricated citations, coordinated claim amplification, impersonation, selective quotation, and misleading presentation of evidence, without relying on popularity or identity disclosure as a substitute for verification.
- **Context and interpretability:** Knowledge records should retain sufficient context, terminology, methodology, and relationships to remain understandable outside the original interface or institution.
- **Privacy and rights:** Attribution and evidence publication should respect privacy, safety, intellectual property, and applicable legal obligations. Public accountability does not justify unnecessary exposure of personal information.

These principles establish knowledge governance and epistemic integrity as strategic requirements. They do not define a universal truth-ranking system, a single evidence taxonomy, a mandatory peer-review process, a central fact-checking authority, or a numerical confidence scale. Specific schemas, review workflows, dispute handling for factual records, and presentation rules remain open for later design.

## Digital Sovereignty and User Autonomy

Tessera should strengthen the ability of individuals and organizations to exercise meaningful control over their own data, tools, participation, and relationships with the network. Participation should not require surrendering unnecessary autonomy to the founding institution, an official application, a service provider, or any other intermediary. User autonomy must coexist with the integrity of shared records, the rights of other participants, and the responsibilities that arise from operating within a shared network.

The strategic principles are:

- **Control over user-controlled data:** Users should retain meaningful control over personal data, local configurations, private materials, and other resources that remain within their authority, subject to applicable rights and obligations.
- **Clear boundaries for shared records:** Users should be able to distinguish their own data and contributions from shared archive records and independently replicated content. Personal control does not imply unilateral authority to alter or erase records or copies maintained by others.
- **Freedom to choose tools and providers:** Users should be able to select, replace, or leave applications, interfaces, storage providers, compute providers, and other optional services without losing access to the protocol's essential capabilities.
- **No coercive platform dependence:** Essential participation and access should not be conditioned on using a particular official application, account system, proprietary service, or institution-controlled gateway where independent compatible alternatives are feasible.
- **Meaningful exit and portability:** Users should be able to leave optional services and move their user-controlled data, settings, and relevant records in documented, usable formats, subject to privacy, security, intellectual property, and the rights of others.
- **Informed participation:** Material terms, dependencies, risks, costs, and consequences of participation should be communicated clearly. Users should not be led to believe that a service is decentralized, private, permanent, or independently verified beyond what the evidence supports.
- **Voluntary optional services:** Commercial services, hosted conveniences, enhanced interfaces, and other optional features should remain distinguishable from the protocol's essential functions and should not become hidden prerequisites for participation.
- **User choice with security boundaries:** Autonomy should not mean that untrusted inputs, providers, or software are automatically safe. Users should have access to understandable security information and meaningful choices without weakening core verification or integrity requirements.
- **Respect for participant rights:** A user's autonomy does not override the privacy, safety, intellectual property, or legitimate interests of other participants, nor does it remove the responsibilities of operators and service providers within their control.
- **No unilateral control over network history:** A participant may manage or remove their own local copy where appropriate, but cannot claim authority to erase independently maintained shared records or other participants' copies.
- **Avoid identity and account lock-in:** Where identity or account mechanisms are used by optional services, they should not silently become universal identity requirements for the protocol or prevent users from moving between compatible implementations.
- **Accessible and understandable participation:** Interfaces and documentation should help users understand what they control, what is shared, what is optional, and what cannot be withdrawn unilaterally. Complexity should not be used to obscure dependencies or restrict reasonable choices.
- **Honest limits:** Complete control may be constrained by shared-record integrity, other participants' rights, technical dependencies, security requirements, and applicable law. Such constraints should be explicit, proportionate, and not used as a pretext for unnecessary institutional control.

These principles establish digital sovereignty and user autonomy as strategic requirements. They do not select a particular identity system, account architecture, data ownership model, consent framework, export format, or user interface. Those details remain open for later design and must preserve the distinction between user-controlled resources and shared network records.

## Access Equity and Participation Fairness

Tessera should seek to make meaningful participation and access feasible across different economic circumstances, regions, infrastructure conditions, and levels of technical capability. The network should not structurally privilege wealthy institutions or participants with abundant compute, storage, bandwidth, or financial resources. Fairness means reducing unnecessary barriers and preventing disproportionate influence; it does not require identical outcomes or remove legitimate security, compatibility, and operational requirements.

The strategic principles are:

- **No wealth-based prerequisite for basic participation:** Essential protocol access and ordinary forms of participation should not require wealth, payment, expensive hardware, or institutional sponsorship where technically feasible.
- **Proportionate resource requirements:** Participation paths should accommodate a range of devices, bandwidth, storage capacity, and operational capabilities. Resource-intensive specialized roles may have justified requirements, but those requirements should be explicit and limited to the relevant role.
- **No disproportionate influence from resources:** Financial contributions, compute, storage, bandwidth, or infrastructure scale should not automatically confer governance authority, privileged access, or control over shared decisions.
- **Accessible tools and documentation:** Provide understandable documentation and practical tools for individuals, small communities, independent developers, researchers, and institutions, rather than designing exclusively around large professional operators.
- **Global infrastructure realities:** Account for unreliable or expensive connectivity, power constraints, geographic isolation, language differences, and uneven access to modern hardware. Avoid assuming that all participants have continuous high-speed internet or equivalent infrastructure.
- **Multiple contribution paths:** Recognize meaningful contributions beyond capital and infrastructure, including software, research, documentation, evaluation, translation, education, curation, and community support.
- **Transparent costs and requirements:** Make the costs, resource demands, eligibility conditions, and limitations of optional services and specialized roles understandable before participation.
- **Fair access to public knowledge:** Avoid unnecessary paywalls or institutional gatekeeping around public metadata, historical records, published specifications, and other information intended for open access, while respecting licensing, privacy, security, and lawful restrictions.
- **Avoid hidden preferential treatment:** Official status, institutional affiliation, reputation, funding, or commercial relationships should not create undisclosed advantages in essential protocol access or the treatment of evidence.
- **Proportionate safeguards:** Anti-abuse, security, and quality controls should address demonstrated risks without imposing unnecessary identity disclosure, financial barriers, or technical burdens on ordinary participants.
- **No promise of identical outcomes:** Fair participation does not guarantee equal storage availability, compute capacity, visibility, rewards, or research outcomes. Differences should be governed by transparent, relevant criteria rather than wealth or institutional privilege alone.
- **Measure practical barriers:** Where participation data can be gathered without undermining privacy, assess whether tools, costs, requirements, or infrastructure assumptions systematically exclude particular kinds of participants, and improve them where feasible.

These principles establish access equity and participation fairness as strategic requirements. They do not define a subsidy program, grant allocation, fee schedule, universal hardware baseline, reward mechanism, or governance representation model. Such mechanisms remain open for later design and must not undermine decentralization, privacy, security, sustainability, or the integrity of the archive.

## Founder and Founding Organization Independence

Tessera should be capable of continuing its essential protocol, archive, and ecosystem functions without depending on the continued availability, authority, memory, relationships, credentials, or operational involvement of its founders or founding organization. Founders may remain important contributors and stewards, but their knowledge and participation must not become irreplaceable dependencies or confer permanent exclusive control.

The strategic principles are:

- **No irreplaceable individual dependency:** Essential operations, maintenance, security response, and stewardship should not depend on one person's continued availability or undocumented knowledge.
- **Transferable operational knowledge:** Critical procedures, architecture decisions, system dependencies, recovery processes, and maintenance practices should be documented and maintained in forms that qualified independent parties can use.
- **Distributed maintenance capability:** Encourage multiple independent contributors and organizations to understand, maintain, test, and improve essential components, reducing dependence on a single team.
- **Transferable responsibilities:** Critical responsibilities should have documented succession and handover paths. Transitions should not require the personal approval of a founder or an exclusive institutional authority where the protocol can operate independently.
- **No permanent founder privileges:** Founders should not retain implicit or perpetual protocol-level authority, privileged access, veto power, or exclusive control merely because of their historical role.
- **Separation of personal and institutional assets:** Essential code, specifications, records, credentials, infrastructure, and other operational resources should not be tied irreversibly to personal accounts or private relationships. Their stewardship and transfer conditions should be documented.
- **Credential and access continuity:** Critical operational access should be managed so that loss, unavailability, or departure of an individual does not make essential resources unrecoverable. Access arrangements must remain secure, auditable, and appropriately limited.
- **Independent institutional capacity:** The ecosystem should be able to support new organizations, maintainers, and service providers without requiring them to become subsidiaries or agents of the founding organization.
- **Preserve historical contributions without entrenching authority:** Founders' and early contributors' work, attribution, and historical decisions should be preserved accurately, but historical recognition must not become a source of permanent governance privilege.
- **Open and reproducible development:** Specifications, source code where applicable, build and test procedures, and relevant technical decisions should be sufficiently accessible for independent review and continuation, subject to legitimate security and rights constraints.
- **Resilience to founder or organization failure:** Plans should account for departure, incapacity, dissolution, insolvency, loss of funding, internal disputes, or compromise affecting founders or the founding organization.
- **No single point of human failure:** Succession and continuity arrangements should consider collusion, correlated dependencies, and concentration of knowledge or authority, not merely appoint one replacement for one founder.
- **Transparent transition:** Material changes in stewardship, responsibility, or control over shared resources should be documented and communicated, without implying that a transition grants ownership over the decentralized protocol or independently maintained records.

These principles establish founder and founding-organization independence as strategic requirements. They do not define a specific succession body, legal transfer structure, key-custody scheme, maintainer election process, or organizational form. Those details remain open for later design and must be consistent with protocol independence, security, accountability, and the ability of independent parties to continue the network.

## Geographic and Jurisdictional Resilience

Tessera should reduce the risk that its archive, network operations, or essential ecosystem capabilities become dependent on a single country, jurisdiction, geographic region, or concentrated set of infrastructure locations. Geographic diversity should strengthen resilience against natural disasters, regional outages, political instability, legal or regulatory changes, and other location-specific disruptions. This principle complements jurisdictional neutrality and infrastructure independence: it addresses the practical concentration and correlated-failure risks created by where infrastructure and responsibilities are located.

The strategic principles are:

- **Avoid geographic concentration:** Where feasible, distribute independent archive replicas and critical infrastructure across multiple geographic regions so that one regional event cannot readily disable all copies or essential capabilities.
- **Assess correlated risks:** Geographic diversity should be evaluated alongside common ownership, providers, power grids, network routes, data centers, legal dependencies, and other shared failure domains. Different locations do not necessarily represent independent infrastructure.
- **Multiple jurisdictional dependencies:** Avoid making the continued operation of the protocol or preservation of the archive dependent on one jurisdiction's institutions, legal framework, or government decisions.
- **Respect applicable law:** Geographic distribution does not exempt operators, organizations, or service providers from laws applicable to their activities and locations. Responsibilities should be assessed at the relevant operational and legal level.
- **Separate local obligations from global protocol rules:** A jurisdiction-specific restriction should not automatically become a universal protocol rule. Where legal requirements differ, their scope and affected activities should be identified as precisely as possible.
- **Resilient access paths:** Where feasible, maintain alternative routes for discovery, retrieval, verification, and essential network functions when a region, provider, or route becomes unavailable or restricted.
- **Preservation under disruption:** Consider regional disasters, conflict, infrastructure shutdowns, sanctions, regulatory changes, and abrupt provider withdrawal in continuity and recovery planning, without assuming that any single mitigation can eliminate these risks.
- **Transparent location and dependency information:** To the extent compatible with privacy and security, document material geographic and jurisdictional dependencies so that concentration risks can be assessed. Do not expose sensitive operator or replica locations unnecessarily.
- **Avoid forced central relocation:** No single institution or authority should be able to require the entire decentralized archive to relocate to one jurisdiction or infrastructure provider.
- **Balanced distribution:** Geographic distribution should account for preservation value, operational feasibility, cost, security, legal constraints, and the risk of correlated failure—not pursue geographic spread as a metric detached from actual resilience.
- **No political alignment requirement:** Participation and technical compatibility should not depend on affiliation with a particular state, political bloc, or jurisdiction, subject to applicable law and legitimate security requirements.
- **Honest limits:** Geographic distribution reduces some classes of correlated risk but cannot guarantee availability against every combination of global disruption, legal restriction, physical destruction, or resource failure.

These principles establish geographic and jurisdictional resilience as strategic requirements. They do not select specific countries, regions, data-center providers, replica placement rules, legal domiciles, or jurisdictional allocation mechanisms. Those details remain open for later design and must be evaluated against actual threat models, applicable law, privacy, cost, and preservation needs.

## Economic Neutrality and Anti-Monopolization

Tessera should prevent economic scale or market power from becoming an entrenched means of controlling essential network infrastructure, access, distribution, or participation. A decentralized protocol should remain open to independent operators and competing services, and should avoid artificial dependencies that make users, contributors, or other operators captive to a dominant provider. Economic success or large scale alone should not be treated as misconduct; the relevant concern is demonstrable concentration of control and the practical ability to exclude alternatives or impose coercive dependencies.

The strategic principles are:

- **Plurality of independent providers:** Encourage a diverse ecosystem of storage, compute, bandwidth, indexing, hosting, tooling, and other services, with meaningful opportunities for independent operators to participate.
- **Avoid essential single-provider dependencies:** Core protocol functions and archive continuity should not depend exclusively on one commercial provider, marketplace, infrastructure operator, or institution.
- **Interoperability and substitutability:** Published interfaces, portable data, and open compatibility requirements should make it practical to replace providers and services without losing essential access, records, or verification capability.
- **No artificial lock-in:** Avoid technical, contractual, or commercial restrictions designed primarily to prevent users or operators from switching to compatible alternatives.
- **Transparent commercial terms:** Optional services should communicate pricing, limitations, dependencies, service conditions, and material changes clearly. Commercial terms must not be misrepresented as protocol requirements.
- **No privileged control through funding:** Financial sponsorship, investment, purchasing volume, or commercial partnership should not automatically grant control over protocol rules, archive decisions, or shared network resources.
- **Fair and open participation:** Where practical, access to protocol interfaces and opportunities to provide compatible services should be governed by transparent, relevant requirements rather than discretionary favoritism.
- **Distinguish scale from control:** Large providers and successful services may contribute valuable capacity. Their size alone is not evidence of abuse; assessment should focus on concentration, dependency, exclusionary conduct, and the availability of credible alternatives.
- **Resist cross-layer concentration:** Consider whether one actor or coordinated group can control several critical layers at once, such as storage, indexing, distribution, compute, identity, funding, or governance, even if each layer appears competitive in isolation.
- **Preserve independent routes:** Users and operators should have practical alternative ways to discover, retrieve, verify, and use archive resources when a provider becomes unavailable, changes terms, or restricts access.
- **No guaranteed commercial outcomes:** Tessera cannot guarantee that every service will have multiple providers, that alternatives will always be cheaper, or that markets will remain competitive. It should nevertheless avoid protocol choices that unnecessarily suppress competition or independent provision.
- **Evidence-based responses:** Concerns about monopolization or exclusion should be assessed using observable dependencies and conduct, with proportionate responses and transparent reasoning rather than assumptions based solely on market share, wealth, or reputation.

These principles establish economic neutrality and anti-monopolization as strategic requirements. They do not define competition-law conclusions, market-share thresholds, price controls, antitrust enforcement powers, a mandatory marketplace, or a specific economic model. Such matters remain subject to applicable law and later institutional, economic, and technical analysis.

## Independence from Centralized Financial Dependency

Tessera's essential protocol, archive, and preservation commitments should not depend on the continued financial support, discretion, or goodwill of one funder, donor, sponsor, investor, institution, revenue source, or funding platform. Financial resilience should be designed around diversified and replaceable sources of support, transparent dependencies, and continuity planning. Funding may enable the work, but it must not become a mechanism through which any single financial actor acquires control over the protocol, archive, governance, or preservation priorities.

The strategic principles are:

- **No single-source financial dependency:** Essential protocol and Core Archive functions should not rely on one funder, sponsor, donor, investor, commercial partner, grant program, or funding platform as an irreplaceable source of support.
- **Diversified funding:** Where feasible, pursue a balanced mix of independent contributions, public donations, purpose-specific donations, grants, institutional sponsorships, in-kind contributions, and optional commercial services. The appropriate mix may evolve with the project's scale and operating needs.
- **Financial independence of core preservation:** Core Archive commitments should have a continuity plan that does not assume optional commercial services, model execution revenue, token value, or speculative market activity will automatically finance preservation.
- **Reserves and continuity planning:** Consider appropriate financial reserves, staged commitments, and contingency plans to protect essential preservation and protocol functions during funding interruptions. Reserve targets and funding policies remain open until costs and obligations are understood.
- **No financial control rights by default:** Funding, donations, sponsorships, investment, purchasing volume, or the provision of in-kind resources must not automatically confer governance authority, privileged access, veto rights, control over archive admission, or influence over preservation decisions.
- **Transparent funding dependencies:** Material sources of support, restrictions, conditions, conflicts, and concentration risks should be disclosed to an appropriate degree, while respecting legitimate privacy and security constraints.
- **Independence of preservation decisions:** Funding conditions must not silently distort archival selection, integrity findings, historical records, or access and verification rules. Any restricted or sponsored preservation activity should remain distinguishable from the independently governed Core Archive.
- **Replaceable funding relationships:** Tessera should avoid contractual, technical, or operational arrangements that make essential functions impossible to continue when a funder or funding platform withdraws, changes terms, or becomes unavailable.
- **No compulsory financial participation:** Basic protocol participation and access should not require donations, investment, token ownership, or payment to a central Tessera entity, subject to clearly identified costs of optional third-party services.
- **Honest financial limits:** Diversification reduces concentration risk but does not guarantee adequate funding. Tessera should communicate funding gaps, obligations, and continuity risks without presenting long-term preservation as financially guaranteed.

These principles establish independence from centralized financial dependency as a strategic requirement. They do not select a legal fundraising structure, reserve amount, funding allocation formula, donor-benefit policy, token model, or specific revenue mix. Those decisions remain open for later analysis based on actual costs, scale, legal obligations, and operational experience.

## Model Completeness and Reproducibility

Tessera should preserve and document not only model weight files, but also the technical context and associated artifacts needed to understand, inspect, reproduce, and reuse a model over time, where those materials are available and may lawfully and safely be preserved or distributed. A model's practical identity and reproducibility may depend on more than its weights alone. The archive should therefore represent the completeness of the preserved model package accurately and make missing, external, unavailable, or restricted components visible.

The strategic principles are:

- **Preserve relevant model context:** Where available and eligible, consider preserving configurations, tokenizers, vocabulary files, model cards, architecture descriptions, inference and execution code, adapters, quantization artifacts, conversion tools, evaluation materials, and other components materially relevant to understanding or using a model.
- **Record dependencies and compatibility:** Document known software, runtime, library, hardware, format, and version dependencies that materially affect loading, inference, conversion, or evaluation. Preserve relevant version references and compatibility information where feasible.
- **Represent completeness honestly:** Distinguish artifacts actually preserved by Tessera from materials merely described, referenced externally, known to exist, unavailable, or restricted. Never imply that a model is fully reproducible merely because its weight files are preserved.
- **Preserve relationships between artifacts:** Record which configurations, tokenizers, adapters, datasets, code, and evaluation results are associated with which model identity and version, including evidence and uncertainty about those relationships.
- **Retain original artifacts and document transformations:** Where feasible, preserve original artifacts alongside derived, converted, optimized, or quantized forms. Record transformation methods, tools, versions, parameters, and known limitations so that derived artifacts are not confused with publisher originals.
- **Separate reproducibility dimensions:** Distinguish the ability to verify file integrity, reconstruct the model package, load or execute the model, reproduce an evaluation, and reproduce training. These are different capabilities and must not be implied by one another.
- **Preserve evaluation context:** Where evaluation data and methods may be retained, document relevant datasets, prompts, harnesses, software versions, parameters, hardware conditions, and limitations needed to interpret or repeat results, subject to rights, privacy, and safety constraints.
- **Respect rights and restrictions at artifact level:** The availability or license of one component must not be assumed to apply to associated code, datasets, adapters, tokenizer assets, or other materials. Record known rights and restrictions with appropriate granularity and provenance.
- **Make external dependencies visible:** When components cannot be preserved, retain durable references and available metadata, clearly identifying external dependencies and the risk that they may disappear or change.
- **Avoid false promises of exact reproducibility:** Some results may depend on nondeterministic computation, unavailable hardware, proprietary dependencies, inaccessible training data, or undocumented publisher processes. Tessera should describe achievable reproducibility levels and limitations accurately.
- **Keep preservation scope practical and sustainable:** Completeness should be pursued according to significance, feasibility, storage and maintenance costs, rights, security, and long-term value. It must not become a requirement that every candidate include every possible artifact before any preservation or historical documentation can occur.

These principles establish model completeness and reproducibility as strategic requirements. They do not define a mandatory artifact checklist, package format, dependency-manifest standard, reproducibility certification, execution environment, or completeness score. Those details remain open for later technical and operational design.

## Knowledge and Toolchain Independence

Tessera should reduce avoidable dependence on proprietary, closed, discontinued, or institution-controlled tools that could prevent future generations from inspecting, validating, reconstructing, or using preserved models and their associated materials. The archive should favor open, documented, replaceable toolchains where they adequately meet requirements, while accurately recording unavoidable external dependencies and their limitations. Toolchain independence is a long-term resilience objective, not a claim that every component can or must be recreated without external software.

The strategic principles are:

- **Prefer open and documented tools:** Where technically suitable, prefer tools with accessible source code, documented formats and interfaces, reproducible build or release information, and terms that permit independent inspection and continued use.
- **Avoid unnecessary proprietary lock-in:** Do not make essential preservation, integrity verification, metadata interpretation, or basic access depend exclusively on a proprietary application, hosted service, vendor account, or closed interface when a viable independent alternative can meet the requirement.
- **Preserve toolchain context:** Record relevant tool names, versions, source locations, licenses, dependencies, configuration, and known compatibility constraints associated with ingestion, conversion, validation, evaluation, and recovery.
- **Support independent implementations:** Published formats and procedures should enable multiple independent tools to parse, inspect, verify, convert, or otherwise work with preserved artifacts without requiring permission from Tessera or a particular vendor.
- **Distinguish open standards from open implementations:** A documented standard does not guarantee that a usable implementation exists, and open-source software does not automatically ensure format portability. Assess both dimensions where they matter.
- **Maintain alternatives for critical functions:** Where practical, avoid relying on a single tool for essential operations. Encourage independent implementations or documented fallback procedures for critical preservation and verification tasks.
- **Record unavoidable closed dependencies:** If a proprietary tool, service, runtime, hardware feature, or inaccessible component is necessary, identify it explicitly, explain which capabilities depend on it, and document known risks and alternatives.
- **Preserve access to historical formats:** Retain sufficient format documentation, version information, test materials, and conversion context to support future interpretation even if the original software is discontinued.
- **Avoid forced modernization:** Do not transform or discard original artifacts merely because newer tools or formats become available. Preserve originals where feasible and document any derived outputs and transformations.
- **Evaluate security and maintenance realistically:** Openness alone does not establish security, quality, or long-term maintenance. Tool selection and replacement should consider integrity, security, provenance, compatibility, independent review, and sustainable maintenance.
- **Keep the archive independent of Tessera's own tools:** The ability to inspect and verify preserved materials should not require the official Tessera application or a service controlled by the founding organization. Tessera's tools may provide convenience, but independent alternatives should remain possible.
- **State practical limits honestly:** Some hardware, formats, dependencies, or proprietary components may be impossible to replace fully. Tessera should describe these constraints rather than promise complete toolchain independence.

These principles establish knowledge and toolchain independence as strategic requirements. They do not select specific programming languages, libraries, operating systems, package managers, build systems, model runtimes, license families, or mandatory open-source replacements. Those choices remain open for later technical evaluation and must be based on actual preservation needs, security, compatibility, and long-term maintainability.

## Identity and Authentication Independence

Tessera's essential protocol functions and ordinary participation should not depend on an account, identity provider, authentication service, or credential system controlled by one company, institution, government, or platform. The protocol should remain neutral among compatible identity and authentication approaches, while minimizing unnecessary identity collection and preserving the ability to participate without disclosing a real-world identity by default. Identity, authentication, authorization, and model/archive identity are distinct concepts and must not be conflated.

The strategic principles are:

- **No mandatory centralized identity provider:** Essential protocol access and participation should not require an account with, or approval from, one designated identity provider or platform.
- **Default privacy and anonymity:** Participation should not require public disclosure of a real-world identity. Pseudonymous participation may be supported where useful, but a persistent pseudonym should not be mandatory or silently linked across contexts.
- **Separate identity from authentication:** Authentication establishes control of a credential or means of access; it does not by itself establish a person's legal identity, trustworthiness, authority, or entitlement to a particular role.
- **Separate authentication from authorization:** Successfully authenticating must not automatically grant broad permissions. Authorization should be limited to the relevant action, scope, and duration, and based on independently verifiable requirements where appropriate.
- **Separate participant identity from model identity:** Participant accounts or credentials must not become the authority for assigning, changing, or validating model and version identities, archive records, or integrity references.
- **Multiple compatible approaches:** Where identity or authentication is needed for a particular service or role, support interoperable alternatives rather than requiring one proprietary account system, credential format, or authentication vendor.
- **Proportionate assurance:** Specialized or sensitive operations may require stronger evidence or controls than ordinary participation. Requirements should be tied to the risk and scope of the operation, not imposed as universal identity disclosure.
- **Privacy-preserving authorization:** Prefer approaches that reveal only the information necessary to establish a permitted action or qualification, where technically and operationally feasible.
- **Credential portability and recovery:** Avoid unnecessary lock-in to a single provider or device. Where credentials or authorization material are portable or recoverable, document the security implications and ensure that recovery does not create an easy path to impersonation or unauthorized control.
- **No identity-based privileged influence:** A verified real-world identity, institutional affiliation, reputation, account age, or credential provider must not automatically confer governance power, archive authority, or privileged control.
- **Independent verification:** Claims about identity, credentials, and permissions should be verifiable without treating one provider's assertion as universally authoritative. The evidence and limitations of any verification method should remain explicit.
- **Abuse resistance without universal identification:** Sybil resistance, spam prevention, and protection of sensitive operations should be addressed through proportionate controls rather than assuming that collecting legal identities from all participants is necessary or acceptable.
- **Honest limits and legal scope:** Anonymity and decentralized authentication cannot guarantee protection against every form of correlation, coercion, compromise, or legal obligation. Applicable requirements may differ by operator, service, activity, and jurisdiction and should not silently become universal protocol identity rules.

These principles establish identity and authentication independence as strategic requirements. They do not select a decentralized identity standard, credential format, key-management system, authentication protocol, identity registry, proof mechanism, recovery scheme, or universal Sybil-resistance design. Those details remain open for later security and privacy analysis.

## Peer-to-Peer Communication Independence

Tessera should enable independent participants and nodes to discover one another and exchange protocol data, records, and evidence without making one central coordination service, relay, gateway, or network operator a mandatory dependency. Communication paths should be replaceable and adaptable to different network conditions. Intermediaries may improve reachability and performance, but their role must not confer authority over the meaning, authenticity, or validity of the information they transport.

The strategic principles are:

- **No mandatory central communication path:** Essential peer communication should not depend exclusively on a gateway, relay, rendezvous service, directory, or coordination service controlled by one organization.
- **Multiple communication paths:** Support a diversity of direct and indirect communication paths and transport mechanisms where feasible, allowing participants to use alternatives when a path or provider is unavailable or restricted.
- **Intermediary neutrality:** Relays, gateways, proxies, and other intermediaries may forward, cache, or facilitate communication, but must not become trusted authorities merely because traffic passes through them.
- **End-to-end evidence and integrity:** Where applicable, messages, transferred artifacts, and protocol evidence should be independently verifiable at the receiving end. Trust in the transport path must not substitute for verification of content, origin claims, or authorization.
- **Intermittent and constrained connectivity:** Communication design should account for nodes that are offline, intermittently connected, behind restrictive networks, or operating with limited bandwidth. Queuing, delayed delivery, and resumption may be appropriate where supported.
- **Replaceable discovery and coordination:** Participants should have alternative ways to find peers and relevant network information. Discovery or coordination services should not be able to unilaterally define valid network state or exclude otherwise compatible participants.
- **Resilience to path blocking and provider failure:** Avoid unnecessary concentration of connectivity in a small number of providers, routes, autonomous systems, or infrastructure operators. Consider correlated failures and censorship or filtering risks without assuming that any transport can guarantee universal reachability.
- **No requirement for permanent direct connectivity:** The protocol should not assume that every pair of nodes can maintain a direct, simultaneous connection. Intermediated, asynchronous, or store-and-forward communication may be necessary in some environments.
- **Transport and protocol separation:** Core protocol semantics and verification should remain distinct from the underlying network transport. Replacing a transport should not silently change model identity, archive records, provenance, or integrity evidence.
- **Privacy-aware communication:** Communication and peer-discovery mechanisms should minimize unnecessary exposure of participant identities, network locations, activity patterns, and relationship graphs. Any operational metadata collection should be proportionate and clearly scoped.
- **Abuse and resource protection:** Open communication paths should account for spam, Sybil activity, denial of service, resource exhaustion, and malicious peers through proportionate controls that do not create a universal identity or centralized permission requirement.
- **Honest reachability limits:** Multiple paths and transports improve resilience but cannot guarantee that every participant can communicate under all network, legal, physical, or infrastructure conditions.

These principles establish peer-to-peer communication independence as a strategic requirement. They do not select a specific transport protocol, peer-discovery algorithm, relay network, routing design, message format, encryption suite, or topology. Those choices remain open for later interoperability, security, privacy, and operational evaluation.

## Time and Synchronization Independence

Tessera must not assume that all independent nodes share an accurate, continuously available, or centrally synchronized clock. The validity of model identities, archive records, integrity evidence, and protocol events must not depend solely on timestamps supplied by one time authority or by an individual participant's local clock. Time information should be represented with its source, context, precision, and limitations where relevant.

The strategic principles are:

- **No single authoritative clock:** Essential protocol validity and archive continuity must not depend on one central time server, timestamping provider, or operator-controlled clock.
- **Distinguish kinds of time:** Preserve the distinction between when an event is claimed to have occurred, when it was recorded, when it was observed by another participant, and when evidence about it became available.
- **Timestamps are evidence, not proof by themselves:** A timestamp alone must not be treated as conclusive proof that an event occurred at that exact time or in a claimed order. Its source, trust assumptions, precision, and corroborating evidence matter.
- **Clock drift and uncertainty:** Account for inaccurate clocks, drift, time-zone representation errors, delayed updates, and unavailable time sources. Avoid false precision when the available evidence supports only an approximate time or interval.
- **Causal order versus wall-clock order:** Where event ordering matters, distinguish causal or protocol-defined relationships from the apparent order indicated by local wall-clock timestamps. Concurrent or ambiguously ordered events should not be forced into an unsupported total chronology.
- **Preserve historical claims:** Retain original timestamps and their provenance when recording corrections, conversions, or later observations. Do not silently rewrite historical time information; make corrections and interpretations traceable.
- **Asynchronous and delayed participation:** Nodes should be able to reconnect and submit or exchange delayed records without requiring continuous synchronization. Validation should account for the evidence and protocol rules applicable to the event, rather than assuming all participants observed it simultaneously.
- **Independent corroboration:** Where reliable time evidence is important, allow corroboration from multiple independent sources or mechanisms without treating the number of sources alone as proof of accuracy or independence.
- **Time-source transparency:** Record relevant time-source information and known limitations for evidence or operations whose interpretation materially depends on time.
- **Security-sensitive time windows:** Expiration, replay protection, leases, and other time-dependent controls should not rely naively on a single local clock. Their design must account for clock uncertainty, delayed delivery, and adversarial manipulation.
- **No time-based erasure of history:** Expiration of credentials, temporary permissions, or operational records must not silently invalidate or erase historically significant model identities, archive evidence, or prior events. Historical validity and present authorization are distinct.
- **Honest limits:** No decentralized design can guarantee perfectly accurate global time or an indisputable chronology for every event. Tessera should represent uncertainty and conflicting evidence rather than claim certainty that the available mechanisms cannot establish.

These principles establish time and synchronization independence as strategic requirements. They do not select a consensus protocol, trusted timestamping authority, clock synchronization algorithm, logical-clock scheme, event-ordering mechanism, or time format. Those details remain open for later protocol, security, and interoperability design.

## Shared State and Consistency Independence

Tessera is a decentralized network in which independent nodes may temporarily observe different subsets or versions of shared information because of latency, intermittent connectivity, concurrent activity, partial failures, or malicious behavior. The protocol must not assume that every node always holds an identical, globally synchronized view of network state. It should distinguish temporary divergence from genuine conflict, invalid data, and deliberate manipulation, while preserving evidence and enabling independently verifiable convergence where appropriate.

The strategic principles are:

- **No assumption of instantaneous global consistency:** Nodes may have incomplete or temporarily different views of shared state. Such differences alone do not establish compromise, misconduct, or invalidity.
- **Distinguish divergence from conflict:** Delayed, missing, reordered, or not-yet-observed information should be distinguished from mutually incompatible claims or records, and both should be distinguished from evidence of tampering.
- **Preserve conflicting evidence:** Conflicting records and claims should not be silently overwritten or discarded merely to produce an appearance of uniformity. Their origins, relationships, verification status, and resolution history should remain traceable.
- **Validation by data type and purpose:** Rules for validating model identities, archive records, provenance claims, integrity evidence, operational state, and authorization should reflect the properties and risks of each category. A single generic rule or vote must not determine the validity of all data.
- **Evidence over popularity:** The number of nodes, copies, reports, or endorsements supporting a state does not by itself prove that state correct, authentic, or independent. Validation should consider evidence quality, provenance, and correlated control.
- **Independent verification:** Compatible nodes and external tools should be able to verify relevant records and transitions against published protocol rules and evidence, without trusting one node or service as the exclusive source of truth.
- **Convergence without historical erasure:** Nodes should be able to reconcile their views and converge where protocol rules and evidence permit, while retaining significant prior states, conflicts, corrections, and the reasons for resolution.
- **Explicit uncertainty and unresolved conflicts:** Where available evidence or protocol rules do not justify a definitive resolution, the network should preserve and communicate the unresolved status rather than manufacture certainty.
- **Resilience to partial failure and adversarial state:** A compromised, unavailable, or inconsistent node should not automatically invalidate unrelated network functions or force all participants to adopt its view. Conflicting or suspicious inputs should be contained and evaluated within their scope.
- **Separate current state from historical record:** A record's current status, present authorization, and historical existence are distinct. Changes in current state must not silently rewrite the history of model identities, archive events, or previously recorded evidence.
- **No unilateral central reconciliation authority:** No institution, gateway, index, operator, or governance body should acquire an unrestricted power to declare the entire network's shared history valid or invalid solely by virtue of its position.
- **Honest consistency guarantees:** Tessera should state the consistency and convergence properties actually provided by each protocol function. It must not imply immediate global agreement, universal availability, or automatic resolution of every conflict.

These principles establish shared-state and consistency independence as strategic requirements. They do not select a consensus algorithm, replication model, conflict-free data structure, state machine, finality rule, conflict-resolution procedure, or consistency guarantee. Those choices remain open for later protocol, security, and operational design.

## Computation and Verification Independence

Tessera's long-term scope includes model execution and computational services, but the validity of a computational result must not depend solely on trust in the provider or node that performed the work. Execution, evidence about execution, verification of results, and reproducibility are distinct capabilities. The architecture should allow independent verification to the extent technically and economically feasible, while clearly representing cases where verification is partial, costly, probabilistic, or unavailable.

The strategic principles are:

- **Separate execution from verification:** The party that performs a computation should not automatically be the sole authority that determines whether its result is correct. Independent verification should be possible where the nature of the task permits it.
- **Record execution context:** Relevant claims about a result should identify the model and version, files or components used, execution environment, material configuration, inputs, and other context needed to interpret or assess the result, subject to privacy, security, and rights constraints.
- **Evidence, not provider assertions:** A provider's statement that a task ran successfully is a claim, not conclusive proof. Results should be accompanied by evidence appropriate to the task and by a clear account of what that evidence does and does not establish.
- **Multiple verification paths:** Where feasible, support verification by independent operators, implementations, tools, or re-execution, without requiring one designated provider or verifier.
- **Distinguish verification from reproducibility:** A result may be verifiable without being exactly reproducible, and a reproducible result is not automatically correct or safe. These properties must not be conflated.
- **Represent verification limits:** Some computations may be too expensive to repeat, depend on nondeterministic hardware or software, use external services, or involve private inputs. Tessera should disclose material limitations rather than imply universal or absolute verification.
- **Preserve methodological context:** Evaluation and research results should retain relevant methodology, settings, datasets or input descriptions, measurement conditions, and known limitations so independent parties can assess their meaning.
- **Do not collapse distinct integrity domains:** File integrity, model identity, provenance authenticity, execution correctness, evaluation validity, and behavioral safety remain separate questions. Evidence for one does not automatically establish another.
- **Account for nondeterminism and environmental variation:** Differences caused by hardware, numerical precision, software versions, concurrency, randomness, or external dependencies should be documented and interpreted rather than automatically treated as fraud or proof of invalidity.
- **Protect sensitive inputs and outputs:** Independent verification must respect privacy, confidentiality, intellectual property, and applicable legal constraints. Verification should not require indiscriminate public disclosure of private data or protected material.
- **Avoid verifier monopolies:** No execution marketplace, hardware operator, evaluation provider, institution, or verification service should become the exclusive authority for computational truth merely because it is integrated with Tessera.
- **Keep the Core Archive independent:** The preservation mission and the integrity of archived model records must not depend on the availability, revenue, or success of optional execution services.

These principles establish computation and verification independence as strategic requirements. They do not select a compute marketplace, execution runtime, trusted execution environment, proof system, verification protocol, benchmark, or economic model. Those details remain open for later research and design.

## Quality Standards and Conformance Independence

Tessera's protocol ecosystem should have clear, public, and independently usable ways to determine whether implementations conform to published protocol requirements. Conformance must be based on objective technical criteria and reproducible evidence, not institutional permission, affiliation, commercial status, or use of the official application. At the same time, protocol conformance must remain distinct from overall product quality, usability, security assurance, or endorsement.

The strategic principles are:

- **Public and accessible standards:** Protocol requirements, relevant specifications, and conformance criteria should be openly published and understandable enough to support independent implementation and review.
- **Independent conformance testing:** Developers and organizations should be able to build and run conformance tests without obtaining permission from the founding organization or relying on its private infrastructure.
- **Objective, reproducible criteria:** Conformance decisions should be grounded in documented requirements and repeatable tests or other verifiable evidence. Ambiguities and limitations in the criteria should be disclosed.
- **No institutional certification monopoly:** The founding organization, official application, or any single certification body must not hold exclusive authority to determine whether an implementation conforms to the protocol.
- **Conformance is not endorsement:** Passing protocol conformance tests does not imply that Tessera endorses an implementation, guarantees its security, approves its operator, or considers its user experience or overall quality satisfactory.
- **Separate quality dimensions:** Protocol conformance, implementation quality, security posture, operational reliability, accessibility, and user experience should be assessed as distinct dimensions rather than collapsed into one status.
- **Transparent test evolution:** Material changes to conformance requirements and test suites should be documented, versioned, and accompanied by reasons and transition guidance. Historical results should remain interpretable in the context of the criteria used at the time.
- **Multiple independent implementations:** The ecosystem should enable different implementations and test tools to validate the same published requirements, reducing dependence on one codebase or test authority.
- **Fair treatment of extensions and differences:** Optional extensions, experimental features, and implementation-specific behavior should be distinguished from mandatory protocol requirements so that innovation does not create misleading claims of core conformance.
- **No artificial access barriers:** Conformance processes should not require unnecessary fees, proprietary tools, exclusive partnerships, or use of official services. Any genuinely necessary specialized testing requirements should be proportionate and transparent.
- **Honest scope of claims:** Conformance evidence should state which protocol version, requirements, test coverage, and known limitations it addresses. Passing a finite test suite must not be represented as proof that an implementation is flawless or secure against every threat.
- **Compatibility with independent evolution:** Conformance criteria should support protocol evolution and independent implementations without giving one institution unilateral power to block compatible alternatives.

These principles establish quality standards and conformance independence as strategic requirements. They do not select a certification organization, test framework, mandatory test suite, compliance label, accreditation process, or enforcement mechanism. Those details remain open for later protocol and ecosystem design.

## Release and Change Management Independence

Tessera must be able to evolve without making the founding organization, official application, a single release channel, or one update service the mandatory authority for distributing changes. Protocol specifications, implementations, applications, and supporting services have distinct release lifecycles and must remain independently maintainable while preserving compatibility and verifiability.

The strategic principles are:

- **Separate release domains:** Protocol versions, data formats, client applications, node implementations, tools, and optional services should have distinguishable release identities and lifecycles. A release in one domain must not silently redefine another.
- **Independent release capability:** Independent maintainers and organizations should be able to publish compatible releases of their own implementations without permission from the founding organization or dependence on its infrastructure.
- **Verifiable release provenance:** Releases should provide evidence about their source, publisher or maintainer claims, version, build context where available, and integrity. Such claims must remain distinguishable from independently verified facts.
- **No automatic trust in official releases:** An update must not be considered safe or authentic solely because it is distributed by Tessera's founding organization or official application. Users and operators should be able to verify relevant evidence independently.
- **Transparent change records:** Material changes should have documented descriptions, rationale, affected components, compatibility implications, and known risks. Changes should not silently alter protocol behavior or historical interpretation.
- **Independent update channels:** Implementations should not require one central update server or release channel. Alternative distribution and verification paths should remain possible.
- **No forced central updates:** The founding organization or a service provider must not have a universal mechanism to force updates onto independently operated nodes. Operators retain control over their deployments, while security advisories and compatibility information should make risks of outdated versions understandable.
- **Compatibility and migration clarity:** Releases should identify supported protocol and data-format versions, transitions, deprecations, and any breaking changes. Migration guidance should preserve the ability to interpret and verify historical records.
- **Reproducible and inspectable builds where feasible:** Build instructions, source references, dependency information, and reproducibility evidence should be published where practical. Limits caused by toolchains, hardware, or external dependencies should be disclosed.
- **Rollback and recovery considerations:** Release processes should consider failed or compromised updates, safe recovery, and preservation of existing data and evidence. Rollback must not silently erase valid historical events or conceal that a release was deployed.
- **Security response without release monopoly:** Coordinated security fixes and advisories should be possible across independent implementations, without implying that one organization can compel every operator to install a particular release.
- **Historical release preservation:** Relevant release artifacts, metadata, signatures, change records, and compatibility information should remain discoverable and verifiable over time where rights and practical constraints permit.
- **Honest release status:** Experimental, preview, stable, deprecated, withdrawn, and compromised statuses should be clearly distinguished and supported by traceable evidence. A status label alone is not proof of safety or correctness.

These principles establish release and change management independence as strategic requirements. They do not select a versioning scheme, package manager, build system, signing algorithm, update protocol, release authority, or mandatory rollout policy. Those details remain open for later technical and governance design.

## Software Component Identity and Supply Chain Independence

Tessera's software, protocol implementations, tools, and supporting infrastructure depend on components maintained by independent projects and publishers. Their names, package coordinates, repositories, or distribution channels may change, disappear, be transferred, or be compromised. Tessera should therefore preserve verifiable identity, provenance, integrity, and dependency context for software components over time, without treating any package registry, repository host, publisher account, or maintainer as an unquestionable trust anchor.

The strategic principles are:

- **Stable component and release identity:** Software components and their distinct releases should be identifiable independently of mutable package names, repository URLs, publisher accounts, or hosting platforms. Renames, transfers, forks, and successor projects should be recorded as relationships, not treated as silent identity reassignment.
- **Identity is distinct from publisher and location:** A package name, namespace, repository, publisher, maintainer, and actual software component are different concepts. Records should preserve these distinctions and the evidence supporting claimed relationships among them.
- **Dependency and composition provenance:** Record the known sources, versions, dependency relationships, build inputs, and relevant component relationships that make up Tessera's software. Include transitive dependencies and embedded or vendored components to the extent they can be reliably identified.
- **Integrity evidence over time:** Preserve available hashes, signatures, attestations, release metadata, and other integrity evidence with their scope, source, and verification status. A signature or attestation is evidence under stated trust assumptions, not automatic proof that software is benign or that a publisher identity is genuine.
- **No implicit trust in popularity or infrastructure:** A well-known repository host, package registry, publisher, maintainer, or widely used package must not be treated as sufficient evidence of authenticity, integrity, security, or continued control.
- **Independent supply-chain verification:** Enable developers, operators, and external reviewers to inspect and verify component identities, dependency records, release artifacts, and relevant provenance evidence using independent tools and sources, without requiring an exclusive Tessera service.
- **Compromise and ownership-change resilience:** Preserve historical publisher and maintainer relationships and record transfers, account compromises, repository changes, withdrawals, and conflicting claims when supported by evidence. New ownership or a familiar name must not retroactively validate earlier or later artifacts.
- **Dependency visibility and uncertainty:** Make known direct, transitive, embedded, generated, and externally obtained dependencies visible where feasible. Clearly identify incomplete inventories, unavailable source, opaque binaries, and unverified relationships rather than implying complete coverage.
- **Replaceability and ecosystem diversity:** Avoid unnecessary dependence on a single component, maintainer, supplier, package registry, build service, or toolchain. Where practical, preserve the ability to replace critical dependencies or use independently maintained alternatives without compromising protocol compatibility or archive integrity.
- **Build and release context:** Retain relevant build instructions, toolchain and dependency versions, source references, and available reproducibility evidence so that later reviewers can assess how a released component was produced. Reproducible builds, where achievable, strengthen evidence but do not alone establish that source code or behavior is safe.
- **Separate supply-chain questions:** Component identity, source provenance, artifact integrity, build reproducibility, vulnerability status, and runtime behavior are distinct properties. Evidence for one must not be presented as proof of the others.
- **Proportionate treatment of risk:** A vulnerability report, compromised distribution channel, or uncertain publisher relationship should be assessed according to evidence, affected versions, dependency reach, and operational impact. Uncertainty should be recorded without automatically treating every dependent component or independent operator as compromised.
- **Historical continuity:** Preserve relevant component identifiers, dependency relationships, release evidence, and verification outcomes across project disappearance, repository migration, package withdrawal, and changes in tooling. Corrections and new evidence should update the record transparently without erasing prior observations.

These principles establish software component identity and supply-chain independence as strategic requirements. They do not select a component identifier standard, software bill of materials format, package manager, registry, signature or attestation scheme, vulnerability database, build system, reproducible-build framework, or mandatory dependency policy. Those details remain open for later technical, security, and operational design.

## Cryptographic Agility and Transition Independence

Tessera's long-term integrity, identity, provenance, authentication, and verification capabilities must remain maintainable as cryptographic assumptions evolve. The protocol and archival records should not be permanently tied to a single hash function, signature scheme, key-establishment method, cryptographic library, or implementation. Planning should give particular attention to post-quantum cryptography (PQC), while avoiding premature selection of algorithms or assumptions that every cryptographic use is affected in the same way.

The strategic principles are:

- **Cryptographic agility by design:** Protocol specifications and data records should be able to identify the cryptographic algorithms, parameters, versions, and relevant contexts used, and support controlled transition to replacement mechanisms without silently changing the meaning of historical evidence.
- **Post-quantum readiness as a long-term priority:** Tessera should monitor and plan for the transition to standardized and independently scrutinized post-quantum mechanisms, especially where long-lived confidentiality, signatures, identity credentials, or integrity evidence may face future quantum-related risks.
- **Risk-based migration:** Assess cryptographic uses separately. Confidentiality and key establishment, digital signatures and authentication, hash-based identifiers and integrity commitments, and other cryptographic functions have different threat models and transition requirements. Do not assume a single PQC replacement applies to all of them.
- **Preserve historical verifiability:** Retain the original algorithm identifiers, parameters, public keys or verification material where appropriate, signatures, hashes, timestamps, and contextual evidence needed to interpret historical records. A transition must not erase or silently rewrite the fact that older evidence was created under earlier assumptions.
- **Layered transition evidence:** Where appropriate, support overlapping or hybrid transition periods and multiple independent forms of evidence, so that migration does not require an abrupt and unverifiable break. The security rationale and limitations of any transition approach must be documented.
- **Algorithm and implementation separation:** Avoid making protocol identity or record interpretation depend on one cryptographic library, vendor, hardware platform, or implementation. Independent implementations should be able to interpret and verify published cryptographic requirements.
- **Transparent cryptographic deprecation:** Weak, broken, or obsolete algorithms should be clearly identified with the scope, evidence, affected functions, and transition guidance. Deprecation should distinguish historical verification from permission to create new records using the deprecated mechanism.
- **Protect long-lived data and secrets:** Consider the possibility that information encrypted today may be collected and decrypted later. Prioritize confidentiality-sensitive data according to its expected lifetime and exposure, and avoid implying that post-quantum signatures alone solve key-establishment or data-confidentiality risks.
- **Migration without identity loss:** Changing a hash or signature mechanism must not silently create a new model identity, detach provenance, or invalidate the historical relationship between records and preserved artifacts. New evidence should be linked to prior evidence with a traceable migration history.
- **Independent review and evidence:** Cryptographic transitions should be informed by public standards, independent cryptanalysis, implementation maturity, interoperability, and documented threat assessments—not vendor claims or institutional preference alone.
- **No premature algorithm lock-in:** Tessera should not select a particular PQC algorithm, parameter set, hybrid construction, cryptographic suite, or migration date at the strategic level before technical review of current standards, implementation maturity, performance, interoperability, and relevant threat models.
- **Honest security limits:** Cryptographic agility and PQC readiness reduce long-term lock-in and transition risk; they do not guarantee perpetual security, eliminate implementation vulnerabilities, or make previously exposed secrets confidential again.

These principles establish cryptographic agility and post-quantum transition readiness as strategic requirements. They do not select specific algorithms, libraries, key formats, signature or hash suites, hybrid constructions, protocol negotiation rules, migration schedules, or cryptographic governance authorities. Those details remain open for later technical and security design, informed by evolving standards and independent review.

## Key Management and Cryptographic Trust Independence

Tessera's cryptographic security must not depend on one institution, operator, service, or recovery authority controlling the keys on which participants, nodes, applications, or archived evidence rely. Key ownership, custody, use, authorization, rotation, revocation, backup, and recovery are distinct concerns and should be designed according to the function, sensitivity, and threat model of each key. The architecture should preserve participant autonomy while enabling verifiable and resilient operation.

The strategic principles are:

- **No universal key authority:** No single organization, service provider, node operator, or governance body should have unrestricted authority to create, access, replace, revoke, or recover every key used across Tessera.
- **Separate key roles and trust domains:** Keys used for participant identity, node operation, signing, encryption, data protection, protocol administration, software releases, and archival verification should have distinct purposes and appropriately separated authority. A key's authority must not silently extend beyond its defined role.
- **Participant control and privacy:** Participants should retain control over keys protecting their private data and identities. Operating Tessera infrastructure must not grant operators or the founding organization automatic access to participant-held secrets or encrypted content.
- **Multiple custody and recovery models:** Support the possibility of different key-custody, backup, delegation, and recovery approaches suited to different use cases and threat models. No single recovery model should be imposed universally or become a hidden central trust requirement.
- **Explicit authorization boundaries:** Key possession, key custody, identity claims, and authorization to perform an action are separate concepts. Possessing or managing a key must not automatically confer unrelated governance, ownership, or administrative powers.
- **Lifecycle governance:** Key creation, activation, use, rotation, expiration, revocation, compromise response, backup, and recovery should be governed by documented, purpose-specific rules. Changes to key status should be traceable and should not silently rewrite historical signatures or records.
- **Compromise containment:** A compromised key should be containable within its intended scope. The architecture should avoid allowing one key compromise to grant broad control over unrelated participants, nodes, archive records, or protocol functions.
- **Independent verification:** Public keys, key transitions, signatures, and relevant trust claims should be independently verifiable using published rules and available evidence, without requiring one exclusive key directory or verification service.
- **Recovery without universal backdoors:** Recovery mechanisms should not create a hidden master key or universal access path. Recovery authority, where used, should be explicit, limited, proportionate, and consistent with the relevant participant's control and threat model.
- **Backups and archival continuity:** Key backups and recovery material should be treated as security-sensitive assets with protection independent of the data or archive they enable access to. Loss of a key must not be confused with deletion or invalidation of the historical record it protected.
- **Revocation and offline realities:** Key revocation and status changes should be disseminated and verifiable across independently operated nodes, while acknowledging that disconnected participants may learn of changes later. The protocol should represent the timing and evidence of status changes without pretending that every offline node has immediate awareness.
- **Cryptographic agility:** Key-management mechanisms should accommodate future algorithm transitions, including post-quantum and appropriately reviewed hybrid approaches, without silently changing key identity, historical evidence, or authorization history.
- **No premature mechanism selection:** The strategic direction does not mandate a particular hardware security module, secure enclave, hardware wallet, threshold-signature scheme, multi-party computation system, key hierarchy, identity credential, backup format, or recovery protocol.

These principles establish key-management and cryptographic-trust independence as strategic requirements. Specific key hierarchies, custody models, rotation and revocation procedures, recovery thresholds, hardware requirements, and cryptographic mechanisms remain open for later technical, security, and usability design.

## Randomness and Entropy Independence

Tessera's security-sensitive operations may depend on unpredictable values for key generation, nonces, challenges, tokens, and other cryptographic purposes. Their security must not rely on weak, predictable, manipulated, or unjustifiably trusted randomness sources. Randomness quality is a property of the complete generation and consumption process, including the operating environment and cryptographic implementation, not merely a source label or the number of sources combined.

The strategic principles are:

- **No single external randomness authority:** Security-critical operations must not depend on one centralized randomness service, provider, node, or institution as their sole source of unpredictability.
- **Cryptographically appropriate randomness:** Keys, nonces, challenges, and other security-sensitive values must be generated using mechanisms appropriate to their cryptographic purpose and the security properties required.
- **Entropy quality and availability:** Account for entropy availability, initialization, depletion or failure conditions, platform limitations, and the risks of generating security-sensitive values before the system has adequate entropy.
- **Distinguish randomness concepts:** Do not conflate physical or hardware entropy sources, operating-system entropy facilities, cryptographically secure pseudorandom number generators, and deterministic test randomness. Each has a different role and trust model.
- **No assumption that combining sources guarantees safety:** Multiple sources do not automatically provide stronger security. Their independence, failure modes, conditioning, and combination method matter; combining sources must not introduce new vulnerabilities or create false confidence.
- **Failure must not silently weaken security:** If a required randomness facility is unavailable, degraded, or suspected of compromise, security-critical operations should fail safely or use a separately reviewed fallback. They must not silently switch to predictable values or weaker generation.
- **Platform and implementation diversity:** Avoid unnecessary dependence on one hardware vendor, operating system, entropy service, or cryptographic library. Use well-reviewed platform facilities and support independent implementations where feasible.
- **Evidence and operational visibility:** Where relevant to security review, document the randomness mechanism, platform assumptions, and known limitations without exposing secret state or sensitive entropy material.
- **Testing without production confusion:** Deterministic or seeded randomness may be used in controlled tests and reproducibility workflows, but must be clearly isolated from production security operations and must never be mistaken for secure entropy.
- **Protect generated secret material:** Securely handle generated keys and other secrets throughout their lifecycle, including memory, storage, backup, transfer, and disposal, according to their purpose and threat model.
- **Cryptographic evolution:** Randomness and entropy mechanisms must remain compatible with future cryptographic transitions, including post-quantum mechanisms, whose security may have distinct randomness requirements.
- **Honest limits:** No design can guarantee perfect unpredictability in every environment. Tessera should state relevant assumptions and limitations and avoid claiming that source diversity alone proves randomness quality.

These principles establish randomness and entropy independence as strategic requirements. They do not select a specific entropy source, hardware random-number generator, operating-system API, cryptographic pseudorandom number generator, conditioning function, source-combination method, or health-test standard. Those details remain open for later technical and security design.

## Cryptographic Implementation Independence

The security of Tessera's cryptographic functions depends not only on the mathematical strength of selected algorithms, but also on the correctness, integrity, maintenance, and operational behavior of their implementations. A sound algorithm can be undermined by implementation defects, compromised dependencies, unsafe configuration, side-channel leakage, or a mismatch between reviewed source code and deployed binaries. Tessera should therefore avoid treating any library, implementation, vendor, or prior security review as an unquestionable or permanent trust anchor.

The strategic principles are:

- **Algorithm strength is not implementation assurance:** Selection of a standardized or well-regarded algorithm does not establish that a particular implementation is correct, secure, or appropriately configured.
- **Independent implementation and review:** Security-critical cryptographic implementations should be open to independent inspection, testing, and review. Where practical and justified, critical functions should not depend exclusively on one implementation or maintenance team.
- **No automatic trust in libraries or vendors:** A library's reputation, adoption, certification, or prior audit is relevant evidence but is not conclusive proof of its current security or suitability for every use.
- **Side-channel awareness:** Design and review should consider timing, cache behavior, memory access patterns, power consumption, electromagnetic leakage, fault injection, and other side channels where relevant to the platform and threat model.
- **Source-to-binary integrity:** Distinguish source code review from assurance about the actual binaries and dependencies deployed. Preserve relevant build provenance, version information, integrity evidence, and reproducibility information where feasible.
- **Configuration and API safety:** Correct cryptographic primitives can still be misused through unsafe APIs, invalid parameters, insecure defaults, incorrect protocol composition, or poor key and nonce handling. These risks should be treated as part of implementation assurance.
- **Dependency transparency:** Record cryptographic libraries, native bindings, hardware interfaces, and relevant transitive dependencies, including versions and known limitations. Changes in maintainership, ownership, or distribution should be traceable.
- **Independent testing and assurance:** Support diverse testing methods, including conformance tests, known-answer tests, fuzzing, code review, formal methods where proportionate, and independent security assessments. No single test or audit should be represented as exhaustive proof.
- **Compromise and vulnerability response:** Track implementation vulnerabilities and security advisories with affected versions, evidence, severity context, and remediation status. A compromised implementation should be replaceable without silently changing historical identities or evidence.
- **Careful diversity:** Multiple implementations can reduce single-implementation dependence, but diversity alone does not guarantee security and may increase complexity or create inconsistent behavior. Use it where the security benefit justifies the operational and interoperability costs.
- **No weakening through fallback:** If a preferred cryptographic implementation is unavailable or fails validation, the system must not silently fall back to an obsolete, weaker, or unreviewed implementation.
- **Post-quantum implementation maturity:** PQC readiness must include implementation quality, side-channel considerations, parameter and API correctness, performance, and independent review—not merely selection of a post-quantum algorithm.
- **Honest assurance claims:** Clearly state the scope, version, environment, and limitations of reviews, certifications, and test results. Passing tests or receiving an audit does not establish permanent security or eliminate unknown vulnerabilities.

These principles establish cryptographic implementation independence as a strategic requirement. They do not select a cryptographic library, programming language, hardware module, certification scheme, testing framework, side-channel countermeasure, formal verification method, or mandatory multi-implementation architecture. Those details remain open for later technical and security design.

## Long-Term Cryptographic Evidence Preservation

Tessera's archive and protocol records may need to remain independently verifiable for decades, while cryptographic algorithms, implementations, keys, certificates, trust infrastructures, and verification tools may weaken, become unavailable, or be superseded. Preserving files and historical records is therefore not sufficient by itself: Tessera should also preserve the cryptographic evidence and context needed to interpret and assess them over time.

The strategic principles are:

- **Preserve original evidence:** Retain original signatures, hashes, public verification material, algorithm identifiers and parameters, certificates or other trust references, timestamps, and relevant validation context where appropriate and legally permissible. Preserve the evidence as it existed; do not silently replace historical evidence with newer material.
- **Preserve creation and validation context:** Record available information about when and how evidence was created, the applicable algorithms and parameters, relevant key or certificate status information, validation results, and the sources used to establish trust. Distinguish claimed times from independently supported time evidence.
- **Renew evidence before it becomes unverifiable:** Where long-term preservation requires it, support adding fresh integrity commitments, signatures, timestamps, attestations, or other verification evidence before relevant algorithms, keys, or trust services become unreliable or unavailable. Renewal should be planned according to the evidence type and threat model.
- **Link new evidence to historical evidence:** New evidence should explicitly reference and protect the relationship to the original records and artifacts. Renewal must add a traceable layer; it must not erase, overwrite, or silently reinterpret the original evidence.
- **Distinguish renewal from retroactive proof:** A new signature or timestamp can attest to a later preservation or validation event, but it does not by itself prove that the original claim was true, that the original signer was legitimate, or that the artifact existed at an earlier claimed time.
- **Record renewal operations transparently:** Preserve the date or time context, responsible actor or system where known, methods, inputs, outputs, and supporting evidence for each renewal or revalidation operation. Uncertainty about historical timing or trust must remain explicit.
- **Support historical verification:** Maintain enough documentation and verification material to interpret older evidence even after its original libraries, services, certificates, or algorithms are deprecated. Historical verification must be distinguished from accepting the same mechanism for creating new evidence.
- **Prioritize by long-term significance and risk:** Give particular attention to evidence protecting model identities, preserved artifacts, provenance histories, archival custody, and other records whose loss of verifiability would undermine the archive's historical value. Renewal priorities should reflect the expected lifetime and changing risk of each evidence type.
- **Cryptographic transition readiness:** Consider post-quantum and other future cryptographic mechanisms when renewing long-lived evidence, but use only mechanisms whose standards, security properties, implementation maturity, and interoperability have been appropriately assessed. Preserve the transition history and the limitations of each generation of evidence.
- **Independent verification and portability:** New and historical evidence should be interpretable and verifiable by independent implementations without requiring one permanent Tessera-operated service, vendor, certificate authority, or proprietary tool.
- **Preserve uncertainty and failure:** If evidence cannot be renewed, a key is lost, a trust service disappears, or an algorithm is later found weak, retain the historical record and clearly describe the resulting verification limitations. Do not imply that missing or invalid evidence has been repaired merely because a new record was created.
- **No false permanence claims:** Renewal can extend the period during which evidence is assessable, but cannot guarantee perpetual validity or eliminate the possibility of undetected compromise before renewal.

These principles establish long-term cryptographic evidence preservation and renewal as strategic requirements. They do not select a timestamp authority, certificate infrastructure, archival signature format, evidence-renewal protocol, trusted-time mechanism, renewal schedule, or post-quantum algorithm. Those details remain open for later technical, security, and archival design.

## Temporal Evidence and Ordering Independence

Tessera must be able to preserve and assess claims about when events occurred and how records relate over time without treating any single clock, timestamp authority, node, or institution as an unquestionable source of truth. In a decentralized environment, clocks may drift, records may arrive late, participants may disagree about event times, and evidence may be created or published after the event it describes. Temporal information should therefore be represented with its source, meaning, uncertainty, and supporting evidence.

The strategic principles are:

- **Timestamps are evidence, not absolute proof:** A timestamp alone must not be treated as conclusive proof that an event occurred at the stated time. Its source, method, precision, trust assumptions, and limitations should be retained.
- **Distinguish temporal meanings:** Preserve the distinction between the time an event allegedly occurred, the time it was recorded, the time it was observed or discovered, the time evidence was created, and the time it was independently validated. Do not silently substitute one for another.
- **No single authoritative clock:** Avoid making the protocol's historical interpretation depend on one centralized clock, timestamp service, node, or institution. Support multiple time sources and independently assessable evidence where appropriate.
- **Causal order is not wall-clock order:** Distinguish causal relationships and demonstrable ordering constraints from approximate calendar-time comparisons. If one event depends on another, preserve that relationship even when their reported timestamps conflict or are uncertain.
- **Preserve late and out-of-order records:** Records received after other events, or whose reported times appear out of sequence, should not be discarded or silently rewritten. Retain their original claims and evidence, and represent uncertainty or correction explicitly.
- **Preserve conflicting temporal claims:** When sources report different times or event sequences, retain the competing claims with their sources and evidence. Do not resolve conflicts merely by choosing the earliest, latest, majority, or institutionally preferred timestamp.
- **Prevent unilateral historical rewriting:** No single participant or service should be able to silently rewrite shared temporal history. Corrections and new evidence should be appended or linked transparently while preserving prior observations and their provenance.
- **Account for clock drift and manipulation:** Systems should recognize clock skew, incorrect configuration, compromised clocks, replay, delayed publication, and other causes of temporal error. Precision must not be claimed beyond what the evidence supports.
- **Use temporal evidence proportionately:** The strength of temporal claims should match the quality and independence of their evidence. A local system clock, publisher statement, signed timestamp, and independently corroborated record are different kinds of evidence and must not be presented as equivalent.
- **Preserve temporal context over the long term:** Retain relevant time-zone, clock, source, precision, and format context needed to interpret historical timestamps as technologies and time services change.
- **No false global ordering guarantees:** Tessera should not imply that every event across all independent nodes can be assigned one perfectly accurate, universally agreed chronological order. Where exact ordering cannot be established, the record should say so.

These principles establish temporal evidence and ordering independence as strategic requirements. They do not select a timestamp authority, clock synchronization protocol, logical-clock mechanism, consensus protocol, time format, precision target, or event-ordering algorithm. Those details remain open for later protocol, archival, and security design.

## Authorization and Capability Independence

Tessera must distinguish the identity of a participant or component from the authentication of a claimed identity and from authorization to perform a particular action. Being known, authenticated, trusted for one purpose, or in possession of a key must not automatically confer broader authority. Authorization should be explicit, limited, evidence-based, and independently assessable wherever practical.

The strategic principles are:

- **Separate identity, authentication, and authorization:** Establishing who or what is making a request, verifying control of a credential, and deciding whether the requested action is permitted are distinct questions. Success in one must not automatically settle the others.
- **Least authority:** Grant only the minimum permissions needed for a defined function. Avoid broad administrative or universal capabilities where narrower permissions can achieve the purpose.
- **Purpose, scope, and duration limits:** Permissions should be bounded by the relevant resource, action, context, and time period. Temporary or delegated authority should not silently become permanent.
- **Explicit delegation:** Delegated capabilities must identify their permitted actions and limits. Delegation must not implicitly grant the ability to further delegate, expand scope, or override restrictions unless that authority is explicitly granted.
- **No authority from reputation or resources alone:** Reputation, popularity, contribution volume, financial support, hardware capacity, node count, or institutional affiliation must not independently confer security-sensitive, administrative, or governance permissions.
- **Key possession is not universal authority:** Holding or controlling a key does not automatically grant ownership of data, control over a model identity, governance power, or permission to perform unrelated actions. This reinforces the separation of key custody and authorization.
- **Independent and contextual verification:** Nodes and implementations should be able to evaluate authorization against published rules and relevant evidence without requiring one centralized authorization service for all operations. Verification should account for the action, resource, context, and applicable permission state.
- **Revocation and limitation:** Permissions should be capable of being narrowed, suspended, or revoked when their basis expires, changes, or is compromised. The system should represent the evidence and timing of such changes and acknowledge that disconnected nodes may learn of them later.
- **Historical accountability:** Preserve relevant authorization grants, delegations, changes, and revocations as traceable records. Later changes must not silently rewrite which authority was asserted or available at an earlier point in time.
- **Containment of compromised authority:** A compromised credential or delegated capability should be limited to its defined scope. The architecture should avoid allowing one compromised role or capability to cascade into unrelated resources or system-wide control.
- **No hidden universal privileges:** Avoid undocumented master permissions, permanent superuser roles, or exceptional capabilities that bypass ordinary authorization boundaries. Any necessary privileged function must have an explicit purpose, narrow scope, and reviewable basis.
- **Consistent enforcement across implementations:** Authorization semantics should be sufficiently clear and testable that independent compatible implementations do not grant materially different permissions for the same valid request and evidence.
- **Privacy-preserving authorization:** Where feasible, authorization should reveal only the information necessary to establish permission. It should not require public disclosure of a participant's real-world identity or create unnecessary cross-context activity linkability.
- **Honest limits in decentralized environments:** Revocation, policy updates, and permission changes may not reach every disconnected participant immediately. Tessera should represent this limitation rather than imply instantaneous global enforcement.

These principles establish authorization and capability independence as strategic requirements. They do not select a role-based or attribute-based access-control model, capability-token format, delegation protocol, policy language, permission registry, identity system, or enforcement architecture. Those details remain open for later protocol, security, and usability design.

## Policy and Rule Governance Independence

Tessera's decentralization depends not only on distributing infrastructure and authority, but also on ensuring that the rules governing protocol participation, compatibility, and shared operations are transparent, bounded, and not permanently controlled by one institution. The protocol must distinguish rules necessary for interoperable network behavior from application policies, service-specific choices, and operational guidance.

The strategic principles are:

- **Separate protocol rules from application policies:** Core protocol rules should govern only what is necessary for interoperable identification, verification, exchange, and operation. Application behavior, user experience, and optional service policies should remain in their appropriate independent layers unless a protocol-level requirement is demonstrably necessary.
- **Open and inspectable rules:** Rules that materially affect protocol compatibility, shared records, network participation, or security-relevant behavior should be publicly documented in a form that independent implementers can inspect and evaluate.
- **No permanent institutional monopoly:** The founding organization or any single institution must not retain an exclusive, permanent authority to define, interpret, amend, or enforce all protocol rules. Independent contributors and compatible implementations must be able to participate in the evolution and interpretation of published specifications.
- **Explicit rule status:** Clearly distinguish mandatory protocol requirements, optional extensions, recommendations, implementation guidance, and application-level policies. An advisory recommendation must not be presented as a protocol obligation, and an application policy must not be imposed as a universal network rule without an explicit protocol basis.
- **Transparent and reasoned changes:** Material rule changes should include public rationale, scope, compatibility implications, security considerations, affected versions, and an appropriate transition path. Changes should not be introduced through undocumented or silent policy updates.
- **No retroactive rewriting:** Rule changes must not silently alter the historical meaning of prior records, identities, evidence, or actions. Where interpretation changes, preserve the earlier rule version and explain how the new interpretation relates to it.
- **Independent implementation and interpretation:** Published rules should be sufficiently precise and testable to support independent implementations, conformance testing, and reasoned review. No official application or institution should be the sole means of determining what the protocol permits.
- **Bounded interpretation:** Interpretations should be grounded in published text, evidence, and documented rationale. No participant should gain unlimited discretionary authority to invent new obligations or exceptions through informal interpretation.
- **Layered policy autonomy:** Applications, node operators, and service providers may define additional policies within their own domains, provided they do not misrepresent those policies as universal protocol rules or undermine the protocol's required interoperability and security properties.
- **Security and rights constraints remain explicit:** Openness and decentralization do not remove the need to address security, privacy, intellectual property, and applicable legal obligations. Such constraints should be addressed transparently and proportionately, without using them as an unlimited justification for centralized rule-making.
- **Disagreement and pluralism:** Where reasonable interpretations or implementation approaches differ, the disagreement and its evidence should be documented. Avoid treating institutional preference or implementation popularity alone as proof that one interpretation is authoritative.
- **No hidden policy enforcement:** Avoid undisclosed rule changes, undocumented privileged exceptions, or enforcement mechanisms that materially affect independent participants without a published basis and reviewable evidence.
- **Continuity through institutional change:** Protocol rules and their history should remain accessible and interpretable if the founding organization dissolves, changes mission, or ceases participation. The protocol must not become dependent on continued institutional operation for its rules to remain available.

These principles establish policy and rule governance independence as a strategic requirement. They do not select a governance constitution, voting system, standards body, formal policy language, dispute-resolution mechanism, amendment threshold, or final division of institutional and community responsibilities. Those details remain open for later governance and protocol design.

## Technical Dispute Resolution Independence

Tessera's open specifications and independently operated implementations will inevitably encounter disagreements about protocol interpretation, conformance, observed facts, verification results, and the behavior of particular implementations. Such disagreements should be handled through transparent, evidence-based, and independently reviewable processes without making the founding organization or any single implementation the universal and permanent authority.

The strategic principles are:

- **Distinguish dispute types:** Identify whether a disagreement concerns the meaning of a specification, the accuracy or completeness of evidence, the historical facts being asserted, implementation behavior, or a conformance result. These categories may overlap but should not be conflated.
- **Evidence-led examination:** Make relevant specifications, test cases, inputs, outputs, version information, methods, and supporting evidence available for independent examination, subject to legitimate privacy, security, and legal constraints.
- **No single final technical authority:** The founding organization, official application, prominent implementation, or individual maintainer must not automatically become the binding authority for every technical dispute.
- **Independent review and replication:** Support examination by multiple independent reviewers and implementations where practical. Reviewers should disclose relevant conflicts of interest, dependencies, and limitations.
- **Preserve legitimate disagreement:** When evidence does not support a conclusive resolution, retain the competing interpretations or results, their sources, reasoning, and confidence or limitations. Do not manufacture consensus or erase minority findings.
- **No unilateral mutation of shared records:** A technical opinion or dispute outcome from one party must not by itself authorize rewriting shared model identities, provenance records, integrity evidence, or historical events.
- **Transparent corrections and resolutions:** When new evidence supports a correction or a dispute is resolved, record the basis, evidence, scope, and time context while preserving the prior state and the history of the disagreement.
- **Separate technical conclusions from authority:** A finding that an implementation is non-conforming or that a record contains an error does not automatically grant the reviewer administrative, governance, ownership, or enforcement powers beyond their explicitly authorized role.
- **Reproducible conformance disputes:** Where feasible, disagreements about compatibility or implementation behavior should be accompanied by reproducible test cases, documented environments, and clearly stated expected behavior. A test result must not be generalized beyond the versions and conditions actually examined.
- **Proportionate treatment of uncertainty:** Distinguish confirmed defects from suspected issues, ambiguous specification language, environmental differences, and unsupported allegations. Avoid treating disagreement itself as evidence of misconduct.
- **Interoperability during disagreement:** Where safe and technically feasible, preserve the ability of independent implementations to continue operating while a dispute is examined. Any temporary compatibility limitation should have a clear, evidence-based scope and should not become an indefinite arbitrary exclusion.
- **Historical continuity:** Preserve relevant versions of specifications, test suites, implementation releases, and dispute records so that later reviewers can understand why a conclusion was reached and what evidence was available at the time.
- **Privacy and security safeguards:** Independent examination should disclose no more participant or operational information than necessary. Sensitive vulnerability details may require carefully scoped handling, consistent with the project's coordinated security response principles.
- **No false promise of universal resolution:** Some disputes may remain unresolved because evidence is unavailable, interpretations are genuinely ambiguous, or independent systems cannot be made identical. Tessera should represent those limits honestly rather than inventing a central authority to force a single answer.

These principles establish technical dispute resolution independence as a strategic requirement. They do not select a binding arbitration body, voting process, appeal hierarchy, standards organization, conformance authority, dispute portal, or mandatory resolution deadline. Those details remain open for later governance and protocol design.

## Evidence Manipulation and Fraud Resistance

Tessera must not assume that evidence is truthful merely because it is signed, attributable to a known source, repeated by multiple accounts, or presented through apparently independent channels. Evidence itself may be fabricated, selectively quoted, altered, taken out of context, or coordinated to create a misleading appearance of independent corroboration. The integrity of the archive's historical and operational records therefore depends on examining both the origin of evidence and the truth, relevance, and context of the claims it supports.

The strategic principles are:

- **A signature does not prove a claim:** A digital signature can help establish that particular data was signed using a particular key, subject to the relevant key and verification assumptions. It does not establish that the signed statement is true, complete, unbiased, or supported by reliable observations.
- **Distinguish source authenticity from content accuracy:** Record separately whether the source or signer can be authenticated and whether the information or claim has been independently substantiated. Neither conclusion should be inferred automatically from the other.
- **Account for manipulated and misleading evidence:** Consider fabrication, alteration, selective omission, misleading excerpts, misleading translations, false attribution, contextual distortion, replay, and presentation of outdated information as current.
- **Preserve original context:** Retain relevant original evidence, source references, surrounding context, capture or observation details, and available integrity information. Corrections, rebuttals, and later interpretations should be linked to the original record rather than silently replacing it.
- **Assess actual source independence:** Examine whether apparently separate sources rely on a common origin, shared ownership, coordinated publication, copied reporting, common infrastructure, or another dependency that weakens their independence. Different names, accounts, domains, or platforms do not by themselves establish independent corroboration.
- **Trace claims to supporting evidence:** Material claims used in archival, identity, provenance, licensing, security, or governance decisions should be linked to the evidence and sources that support them, together with relevant temporal and contextual information.
- **Preserve uncertainty and contradiction:** Clearly represent missing, incomplete, disputed, suspicious, or contradictory evidence. Do not convert unresolved claims into established facts or hide material limitations.
- **Avoid false corroboration by repetition:** Multiple reports that derive from the same original source or coordinated information campaign must not be counted or described as independent confirmation merely because they are repeated across channels.
- **Distinguish observation, allegation, inference, and conclusion:** Records should make clear whether information is directly observed, asserted by a source, inferred from available evidence, independently corroborated, or formally concluded under a defined process.
- **Preserve corrections without erasure:** When evidence is challenged, disproved, or superseded, retain the original claim and its history while adding the correction, counter-evidence, and reasoned assessment. Retention of a claim for historical purposes must not imply that Tessera endorses it.
- **Use proportionate scrutiny:** The depth of examination should reflect the significance and potential impact of the claim, the reliability and independence of available evidence, and the consequences of an erroneous decision. Suspicion alone must not be treated as proof of fraud or misconduct.
- **No single source of truth:** No publisher, institution, platform, reviewer, implementation, or group of apparently coordinated sources should become an unquestionable authority solely through reputation, prominence, or repetition.
- **Protect legitimate privacy and security:** Evidence examination and disclosure should respect applicable privacy, security, intellectual-property, and legal constraints. Restrictions should be proportionate and should not be used to conceal material uncertainty or manufacture confidence.

These principles establish evidence manipulation and fraud resistance as strategic requirements for the integrity of Tessera's records and decisions. They do not select a universal evidence-scoring system, fraud-detection algorithm, source-independence metric, automated accusation mechanism, investigation authority, or mandatory evidentiary threshold. Such mechanisms remain open for later research, governance, and technical design.

## Evidence Disclosure and Confidentiality Independence

Tessera should enable meaningful independent examination of evidence without assuming that every underlying record can or should be made public in full. Evidence may contain personal information, confidential operational details, security-sensitive material, legally protected information, or intellectual property. The ability to verify a claim, the ability to inspect its supporting evidence, and the right to publish that evidence are distinct questions and should be handled separately.

The strategic principles are:

- **Separate evidence existence, access, and publication:** Distinguish whether evidence exists and is retained, who may inspect it, what can be independently verified, and what may be disclosed publicly. Public unavailability must not be misrepresented as proof that evidence does not exist or that a claim has been verified.
- **Minimize disclosure:** Reveal only the information necessary for a particular verification or review purpose. Avoid exposing unrelated personal, confidential, or operational information merely because it appears in the same evidence record.
- **Support privacy-preserving verification:** Where technically and contextually appropriate, support selective disclosure, redaction, commitments, proofs, or other privacy-preserving methods that allow relevant properties to be checked without publishing all underlying information. Such methods must not be presented as stronger than their actual assumptions permit.
- **Preserve independently assessable evidence:** Confidentiality restrictions should not make every meaningful verification dependent on trusting a single Tessera-operated service or institution. Seek methods that allow appropriately authorized independent reviewers to examine evidence under clear conditions.
- **Document access restrictions:** Record the reason, scope, authority or basis, affected evidence, and relevant duration or review conditions for material restrictions. Distinguish legal requirements, privacy protection, security precautions, contractual limits, and discretionary confidentiality.
- **Prevent secrecy from manufacturing confidence:** Restricted evidence must not be described as publicly verified when the public cannot assess the basis for that conclusion. Where disclosure is limited, communicate the nature of the limitation and what independent review, if any, has occurred.
- **Do not conceal material disagreement:** Confidentiality must not be used to silently suppress relevant contradictions, uncertainty, corrections, or limitations that materially affect the interpretation of a claim. Disclose what can be disclosed without violating legitimate protections.
- **Proportionate and reviewable restrictions:** Restrictions should be no broader or longer than reasonably necessary for their stated purpose, and should be subject to appropriate review when circumstances change. Avoid indefinite or unexplained withholding.
- **Respect rights and legal constraints:** Evidence access and disclosure must account for privacy, security, intellectual-property rights, contractual obligations, and applicable law. Public-interest or auditability goals do not automatically override those constraints.
- **No universal disclosure authority:** No single institution or service should have unrestricted discretion to decide what all independent participants may inspect or publish. Access decisions should be grounded in transparent rules and the authority applicable to the relevant evidence.
- **Preserve the distinction between retention and endorsement:** Retaining restricted, disputed, or unverified evidence for historical or audit purposes does not mean Tessera endorses its contents or authorizes its redistribution.

These principles establish evidence disclosure and confidentiality independence as strategic requirements. They do not select a particular zero-knowledge proof system, selective-disclosure credential format, redaction standard, access-control architecture, confidentiality classification scheme, review body, or retention schedule. Those details remain open for later technical, legal, privacy, and governance design.

## Metadata and Record Integrity Independence

Tessera's long-term preservation value depends not only on preserving model files, but also on preserving the metadata, relationships, provenance records, licensing information, historical decisions, and other context needed to identify, interpret, discover, and verify those files. These records must be protected against silent alteration, loss, corruption, and loss of context. Their integrity must be independently assessable and must not depend exclusively on one database, service, or institution.

The strategic principles are:

- **Protect records against silent change:** Material metadata and historical records should not be silently overwritten, replaced, or deleted. Changes should be traceable and attributable to their available source, actor, method, and temporal context.
- **Preserve record history:** Retain relevant prior states and change history so that later reviewers can reconstruct what was recorded, when it changed, and on what basis. A current value must not erase the historical fact that a different value was previously recorded or asserted.
- **Stable entity references:** Link records to stable identities for the models, versions, publishers, files, components, and other entities they describe. Names, URLs, repository locations, and platform identifiers may change and must not be treated as the sole identity of an entity.
- **Distinguish correction from subsequent change:** Represent correction of an earlier error separately from a genuine change in the underlying entity or its status. Preserve the earlier record and explain whether a new value corrects, supersedes, disputes, or merely follows the prior value.
- **Independent integrity verification:** Support verification of metadata and record integrity using published, inspectable methods and independently operated tools. Verification should not require exclusive trust in a Tessera-operated database, API, or institution.
- **Preserve incompleteness and conflict:** Missing fields, broken references, inconsistent values, disputed assertions, and unavailable evidence should remain visible as limitations. Do not silently fill gaps or resolve conflicts without a documented basis.
- **Maintain relationships through migration:** Preserve links among models, versions, derivatives, files, components, provenance evidence, licensing records, and historical decisions through export, replication, format conversion, and archival migration. Any relationship that cannot be preserved must be identified rather than silently dropped.
- **Integrity is not truth:** A valid integrity check establishes that a record matches a particular recorded state or commitment; it does not prove that the metadata was accurate, complete, authorized, or truthful when entered. Record authenticity, integrity, provenance, and factual accuracy must remain distinct.
- **Portable and interpretable records:** Metadata and historical records should use documented, exportable representations wherever practical, so that independent tools can inspect and preserve them beyond the lifetime of a particular Tessera application or service.
- **Bounded correction authority:** No single actor should be able to rewrite shared historical records unilaterally. Corrections and amendments should be represented with their evidence, authority or basis, scope, and history, while preserving the original state.
- **Privacy and rights-aware preservation:** Record integrity mechanisms must respect applicable privacy, security, intellectual-property, and legal constraints. Preservation of a record does not automatically authorize public disclosure or redistribution of its contents.
- **No false completeness claims:** Tessera should distinguish complete records from partial records, inferred metadata, externally referenced information, and records whose context or verification evidence is missing.

These principles establish metadata and record integrity independence as strategic requirements. They do not select a database, append-only log, Merkle-tree design, metadata schema, serialization format, signature system, correction workflow, or specific storage architecture. Those details remain open for later protocol, archival, privacy, and security design.

## Evidence Source Disappearance and Continuity

Tessera's ability to interpret and assess historical evidence must not depend on the continued operation of the original website, repository, publisher account, institution, or hosting platform from which that evidence was obtained. Sources may become unavailable, be deleted, change ownership, restrict access, or disappear entirely. The archive should preserve the context needed to understand what was observed and what can still be verified, while distinguishing retained evidence from claims that remain dependent on an unavailable source.

The strategic principles are:

- **No permanent dependence on the live source:** The continued availability of an original source should not be a permanent prerequisite for interpreting retained historical records or assessing evidence that Tessera was lawfully and appropriately able to preserve.
- **Preserve source references and acquisition context:** Retain available source identifiers, URLs or other references, publisher or account context, observation and capture times, acquisition methods, and relevant integrity information. A reference alone must not be presented as a preserved copy of the source.
- **Preserve what may legitimately be retained:** Where legally, contractually, and technically permissible, retain relevant evidence and contextual material needed for long-term verification. Do not assume that public visibility or prior access grants a right to copy, archive, or redistribute the full source artifact.
- **Distinguish temporary unavailability from disappearance:** Record whether a source is temporarily inaccessible, access-restricted, relocated, deleted, or credibly established to have ceased to exist. Avoid treating a failed request or broken link as proof of permanent disappearance.
- **Retain historical evidence with appropriate qualification:** Preserve available historical records, snapshots, statements, and integrity evidence with their provenance and limitations. Their preservation does not establish that every statement they contain was true or complete.
- **Seek independent copies and alternative references:** Where appropriate, support discovery of independently held copies, publisher-controlled successor locations, archival references, or other sources that may help recover context. Record the relationship and differences between alternatives rather than silently substituting one for another.
- **Document the impact of source loss:** Make clear which claims remain independently verifiable, which depend on unavailable material, which are supported by retained evidence, and which can no longer be adequately assessed. Source disappearance must not silently increase or decrease a claim's confidence.
- **Preserve source identity and history:** Track known changes in source ownership, control, location, publisher identity, and availability over time. A successor website, account, repository, or organization must not automatically be treated as identical to the original source without supporting evidence.
- **No silent source substitution:** If an alternative source is used after the original becomes unavailable, record its identity, relationship to the original, differences in content, and the basis for relying on it. Preserve the original reference and historical status.
- **Respect provenance and rights boundaries:** Distinguish evidence obtained directly from the original source from copies, quotations, third-party reports, and later reconstructions. Preserve licensing and access restrictions where known, and do not imply that source disappearance transfers ownership or redistribution rights to Tessera.
- **Support independent interpretation over time:** Retained records should include enough documented context and open, interpretable metadata to be assessed without requiring the original platform's proprietary interface or continued operation.
- **Represent irrecoverable gaps honestly:** Where neither the original source nor adequate independent evidence remains available, preserve the gap as an explicit limitation. Do not reconstruct missing content as fact or imply a level of certainty unsupported by the surviving evidence.

These principles establish evidence source disappearance and continuity as strategic requirements. They do not select a universal web-archiving system, snapshot format, retention schedule, source-monitoring service, mirror network, legal preservation basis, or automatic source-recovery mechanism. Those details remain open for later archival, technical, privacy, and legal design.

## Chain of Custody and Evidence Lineage Independence

Tessera should preserve an assessable history of how evidence is acquired, handled, copied, transferred, transformed, verified, and retained. A piece of evidence may be authentic and intact at the point of acquisition yet become unreliable or difficult to interpret if later handling is undocumented. Evidence lineage should therefore make material transitions and transformations traceable without assuming that every participant must disclose a real-world identity or that a complete custody record proves the truth of the underlying content.

The strategic principles are:

- **Record material custody transitions:** Preserve relevant records of evidence acquisition, receipt, transfer, replication, storage, access where material, transformation, migration, and verification. The record should identify the transition and its available context rather than imply uninterrupted observation where none existed.
- **Link each operation to its inputs and outputs:** Where evidence is copied, converted, redacted, extracted, normalized, or otherwise processed, link the resulting artifact to the preceding evidence and describe the operation sufficiently to distinguish the derivative from the original.
- **Record accountable process context:** Capture the responsible participant, system, or process to the extent appropriate and available, together with the operation, relevant tool or version information, temporal context, and supporting records. Do not make public disclosure of a participant's real-world identity a universal prerequisite.
- **Distinguish originals, copies, derivatives, and transformed artifacts:** Clearly label whether a retained item is asserted to be an original, a bit-for-bit copy, an extracted portion, a redacted version, a converted representation, or a reconstruction. Do not present a derivative as the untouched original.
- **Verify before and after handling:** Where technically appropriate, record integrity checks before and after transfer, replication, migration, or transformation. Such checks support continuity of recorded bytes or documented transformations but do not independently establish the truth, completeness, or lawful status of the content.
- **Preserve gaps and breaks:** Record missing custody intervals, unknown handlers, unavailable logs, failed checks, unexplained changes, and other discontinuities. Do not imply an unbroken chain when the available evidence does not support that conclusion.
- **Distinguish custody continuity from content authenticity:** A well-documented chain of custody can show how an item was handled after a particular point; it does not by itself prove that the item was genuine when first obtained, that its source was truthful, or that its contents are accurate.
- **Preserve independent evidence of handling:** Where feasible, support corroboration of important transitions through independently verifiable records or parties. Multiple records derived from the same system or operator must not be misrepresented as independent confirmation.
- **Protect privacy and sensitive operational details:** Custody records should disclose only what is necessary for the relevant verification and accountability purpose. Public auditability should not require exposing sensitive locations, personal identities, credentials, or security procedures.
- **No single custodian as unquestionable authority:** No single institution, storage provider, node operator, or intermediary should be the exclusive source of truth about the complete history of evidence handling. Independent verification and portable records should be supported where practical.
- **Preserve lineage across long-term migration:** When evidence is moved between storage systems, formats, operators, or generations of technology, retain links to prior representations and document the migration process, verification results, and any loss or change of information.
- **Represent custody claims with appropriate status:** Distinguish directly recorded events, participant assertions, independently corroborated transitions, inferred handling, and unknown intervals. The strength of a custody claim must reflect the evidence actually available.
- **Correct without rewriting history:** Add corrections and later-discovered handling information as traceable updates. Preserve earlier records and explain the basis for any correction rather than silently rewriting the custody history.

These principles establish chain of custody and evidence lineage independence as strategic requirements. They do not select a universal chain-of-custody schema, event-log format, identity mechanism, timestamp authority, cryptographic commitment structure, custody-transfer protocol, or mandatory level of evidence for every artifact. Those details remain open for later archival, protocol, privacy, security, and governance design.

## Evidence Processing Tool Integrity

Tessera's evidence and verification processes depend on software tools that parse, extract, transform, inspect, hash, sign, validate, and otherwise process artifacts. Even when source evidence and custody records are preserved, a defective, compromised, misconfigured, or malicious tool can produce misleading outputs. Tool integrity must therefore be treated as a distinct part of evidence reliability, without assuming that any tool, implementation, or result is infallible.

The strategic principles are:

- **Record tools and versions:** Identify the tools and relevant versions used for material evidence acquisition, parsing, extraction, transformation, integrity checking, signature verification, and other consequential processing.
- **Preserve execution context:** Record relevant configuration, parameters, dependencies, runtime or environment details, and other conditions that could materially affect the result. The record should be proportionate to the operation and should not expose secrets or unnecessary personal information.
- **Keep inputs and outputs linked:** Associate processing results with the exact input artifacts and their identities or integrity references. Preserve original inputs and distinguish them from extracted, normalized, transformed, or generated outputs.
- **Treat tool output as a claim, not ground truth:** A tool's report is evidence that a particular implementation produced a particular result under recorded conditions. It is not, by itself, proof that the result is correct or that the underlying claim is true.
- **Enable independent re-execution:** Where feasible and proportionate to the importance of the operation, support repeating checks with independently developed or independently built tools. Independence must be assessed in substance; different interfaces or product names do not establish independent implementations when they share critical code, dependencies, operators, or infrastructure.
- **Avoid single-tool authority:** No official Tessera tool, vendor, library, or centralized verification service should become the exclusive authority for interpreting or validating evidence. Critical operations should be amenable to independent inspection and alternative implementations where practical.
- **Preserve reproducibility limits:** Record whether an operation can be reproduced, partially reproduced, or no longer reproduced, and explain relevant missing dependencies, unavailable versions, nondeterminism, or environmental constraints. Do not claim reproducibility merely because a tool and version are named.
- **Account for compromise and defects:** Treat tools and their dependencies as potentially vulnerable, compromised, misconfigured, or malicious. Preserve relevant security advisories, incident records, known limitations, and the basis for trusting or questioning affected outputs.
- **Reassess prior results when warranted:** When credible evidence emerges that a tool, version, dependency, build, or distribution channel was defective or compromised, support identifying affected operations and reassessing or repeating prior checks where feasible. Preserve earlier results and the reason for their reassessment rather than silently replacing history.
- **Distinguish implementation identity from publisher reputation:** Assess the actual tool artifact, version, build provenance, dependencies, and available integrity evidence. Popularity, institutional affiliation, a familiar name, or a valid publisher signature alone must not be treated as proof that a tool is safe or correct.
- **Preserve toolchain lineage:** Record material relationships among source code, build processes, binaries, packages, dependencies, and the tool instance used, where such information is available. Distinguish verified links from publisher assertions and incomplete records.
- **Use proportionate assurance:** The depth of independent checking should reflect the consequence, sensitivity, and risk of the operation. Lightweight routine processing need not incur the same assurance burden as a decision that materially affects archival acceptance, integrity status, provenance, or public claims.
- **Report disagreement and uncertainty:** If independent tools produce different results, preserve the outputs, tool contexts, and unresolved differences. Do not resolve disagreement through majority vote or institutional preference alone; investigate the technical cause and state what remains uncertain.
- **Protect sensitive evidence and environments:** Independent verification and reproducibility should not require public disclosure of confidential evidence, secrets, credentials, private data, or sensitive operational details. Support controlled or privacy-preserving review where appropriate, while being honest about what outsiders cannot independently verify.
- **Keep tool integrity distinct from evidence integrity:** A trusted or reproducible tool does not prove the authenticity or truth of its input. Conversely, intact evidence does not prove that the tool used to process it behaved correctly. Tool integrity, artifact integrity, provenance, and factual accuracy remain separate assessments.

These principles establish evidence processing tool integrity as a strategic requirement. They do not select a specific software bill of materials format, build-attestation standard, reproducible-build system, sandbox, execution environment, code-signing scheme, verification framework, toolchain, or mandatory number of independent implementations. Those details remain open for later protocol, security, archival, and operational design.

## Long-Term Evidence Interpretation and Reassessment

Tessera must preserve not only evidence and its integrity, but also the ability to interpret and reassess that evidence as scientific knowledge, technical methods, cryptographic assumptions, standards, and historical understanding evolve. A conclusion that was reasonable under the evidence and methods available at one time may later require qualification, correction, or replacement. Reassessment must add to the historical record rather than silently rewrite it.

The strategic principles are:

- **Preserve original evidence and prior assessments:** Retain the underlying evidence, the assessments made from it, and the available supporting context. A later interpretation must not overwrite the original evidence or erase the fact that an earlier assessment was made.
- **Allow reassessment over time:** Support new examination of historical evidence using improved tools, updated standards, additional sources, and later-developed knowledge, subject to applicable rights, privacy, and practical constraints.
- **Separate historical knowledge from later knowledge:** Record what was known, reasonably available, or considered at the time of an earlier assessment, and distinguish it from information discovered later. Do not judge historical decisions as though later knowledge had necessarily been available then.
- **Version interpretations and conclusions:** Treat material assessments and interpretations as time- and context-bound records. Link each revision to its author or responsible process, evidence, method, assumptions, and rationale to the extent available and appropriate.
- **Distinguish changed interpretation from changed evidence:** Make clear whether a conclusion changed because the evidence itself changed, new evidence became available, a method improved, an assumption failed, or the same evidence was interpreted differently.
- **Preserve disagreement and uncertainty:** Retain materially different interpretations and unresolved questions where supported. Do not force artificial consensus or reduce competing assessments to a single unqualified historical conclusion.
- **Revisit conclusions when assumptions weaken:** Support identifying historical conclusions affected by obsolete standards, compromised tools, broken cryptographic assumptions, newly discovered vulnerabilities, or revised scientific understanding. Record the scope and basis of any reassessment.
- **No retroactive rewriting:** A new assessment may supersede or qualify an earlier one for current use, but it must not silently change what the archive recorded or represented at an earlier time. Preserve the sequence and rationale of assessments.
- **Independent reassessment:** Enable qualified independent parties to inspect available evidence and conduct their own assessment without requiring authorization from the original assessor or the institution that recorded the earlier conclusion.
- **Preserve methods and limitations:** Retain the methodology, tools, versions, parameters, assumptions, known limitations, and relevant context for each material assessment where available. A conclusion without its method and limitations must not be presented as fully reproducible.
- **Distinguish reassessment from endorsement:** Updating an assessment does not imply that Tessera endorses the underlying model, publisher, license, claim, or use. The scope of each conclusion must remain explicit.
- **Communicate current status and historical status:** Present the latest supported assessment alongside relevant earlier assessments and their dates, so users can understand both the current view and how it developed.
- **Prioritize material reassessment:** Reassessment effort should be proportionate to the importance of the affected evidence, the consequences of relying on it, and the credibility of new information. The absence of reassessment must not be misrepresented as confirmation that an old conclusion remains valid.
- **Preserve the limits of historical verification:** Some evidence may become impossible to verify fully as algorithms, tools, sources, or contextual knowledge disappear. Record what can still be checked, what relies on historical attestations, and what is no longer independently verifiable.

These principles establish long-term evidence interpretation and reassessment as strategic requirements. They do not select a universal reassessment schedule, review authority, confidence scale, adjudication process, evidence ontology, or specific technical mechanism for versioning assessments. Those details remain open for later archival, research, governance, and protocol design.

## Institutional Memory and Expertise Continuity

Tessera's long-term continuity depends not only on preserving models, files, evidence, and formal records, but also on retaining the knowledge required to understand, maintain, interpret, and evolve them. Critical knowledge can disappear when founders, maintainers, researchers, operators, or institutions leave, dissolve, or lose access to historical context. The project should therefore treat institutional memory and expertise continuity as preservation responsibilities, while distinguishing contemporaneous records from later recollections or reconstructions.

The strategic principles are:

- **Document consequential decisions and their rationale:** Preserve the reasons for material archival, technical, protocol, security, governance, and operational decisions, including relevant alternatives considered, assumptions, constraints, and known risks at the time.
- **Make critical knowledge transferable:** Reduce dependence on undocumented individual expertise by maintaining accessible, structured documentation for essential systems, processes, formats, and responsibilities.
- **Preserve operational knowledge:** Document the knowledge needed to operate, maintain, recover, migrate, verify, and independently reproduce important functions, including known failure modes and recovery limitations.
- **Record problems and lessons learned:** Preserve significant incidents, historical defects, failed approaches, workarounds, limitations, and lessons learned, with enough context to avoid repeating preventable mistakes.
- **Support intergenerational knowledge transfer:** Enable knowledge to pass between successive generations of developers, researchers, archivists, operators, and participating communities without requiring continuity of the original team or institution.
- **Avoid founder and expert dependency:** No essential capability or historical interpretation should depend exclusively on a founder, employee, maintainer, researcher, or individual expert. Where specialized knowledge cannot immediately be distributed, its dependency and continuity risks should be made explicit.
- **Preserve multiple perspectives:** Retain relevant disagreements, minority interpretations, and independent accounts where they materially explain historical decisions or technical events. Institutional memory must not become a single authoritative narrative that suppresses uncertainty or dissent.
- **Distinguish contemporaneous documentation from later reconstruction:** Identify whether a record was created at the time of an event or decision, or reconstructed later from recollections, surviving artifacts, and secondary evidence. Preserve the basis and limitations of retrospective accounts.
- **Maintain provenance and temporal context:** Where available, record who or what produced a knowledge artifact, when it was created or revised, what sources support it, and which historical context it describes. Do not treat later documentation as though it were necessarily contemporaneous.
- **Keep knowledge reviewable and evolvable:** Permit documentation to be corrected, expanded, translated, and superseded while retaining meaningful history, sources, and reasons for material changes.
- **Enable independent understanding:** Essential knowledge should be documented in accessible, portable forms that do not require exclusive access to a particular person, proprietary tool, private account, or institution to interpret.
- **Preserve tacit-knowledge risks honestly:** Some expertise cannot be fully captured in documents. Identify important areas where practical experience, specialist judgment, or unavailable context remains necessary, and support reducing those dependencies through training, demonstrations, recorded procedures, and multiple knowledgeable contributors where appropriate.
- **Separate knowledge preservation from authority:** Possession of historical expertise or authorship of documentation must not by itself confer permanent control over the protocol, archive, governance, or interpretation of disputed evidence.
- **Respect confidentiality and privacy:** Knowledge transfer and documentation should avoid unnecessary exposure of personal information, credentials, confidential material, or security-sensitive operational details. Restrictions should be scoped and explained rather than used to conceal ordinary institutional history.
- **Preserve the context of institutional change:** Record material transfers of responsibilities, changes in maintainership, organizational transitions, and discontinuities that affect the interpretation or continuity of project knowledge.

These principles establish institutional memory and expertise continuity as strategic requirements. They do not mandate a particular documentation platform, knowledge-management system, training program, staffing model, succession procedure, archival format, or governance body. Those details remain open for later organizational, operational, and technical design.

## Long-Term Format and Standards Obsolescence Independence

The long-term usefulness of preserved data depends not only on retaining its bytes, but also on retaining the ability to interpret and process those bytes. File formats, serialization conventions, metadata schemas, protocols, codecs, libraries, and technical standards may become unsupported, undocumented, inaccessible, or difficult to implement independently. Tessera should anticipate such obsolescence without treating conversion to a newer format as a substitute for preserving the original.

The strategic principles are:

- **Avoid exclusive dependence on a format or standard:** Do not make long-term access to essential archival data depend on a single proprietary format, vendor, library, runtime, or standards implementation where reasonable alternatives exist.
- **Prefer open and independently implementable formats:** Favor formats and standards that are publicly documented, sufficiently specified, and legally and technically accessible for independent implementation. Openness alone does not guarantee long-term readability or correctness.
- **Preserve specifications and interpretive context:** Retain or reference the documentation, schemas, version information, encoding rules, and other context needed to understand historical formats and records. A format name or specification URL alone may not be sufficient if the underlying material can disappear.
- **Preserve original representations:** Keep original files and records unchanged where feasible and lawful. A converted representation is an additional archival artifact, not an automatic replacement for the original.
- **Document every material conversion:** Record the source and target formats, conversion purpose, tool and version, relevant settings, known limitations, and resulting artifact identity. Distinguish lossless conversion from lossy, partial, approximate, or interpretive transformation.
- **Verify conversions proportionately:** Where practical, compare source and output, validate structural and semantic properties, and record what could and could not be checked. A successful conversion process does not prove that all meaning or functionality was preserved.
- **Preserve metadata and relationships:** Ensure that format transitions do not silently discard identifiers, provenance, licensing information, relationships, uncertainty, annotations, or other context. Record fields and relationships that cannot be represented in the target format.
- **Support independent readers and implementations:** For important formats, encourage the availability of multiple independently maintainable ways to inspect or decode the data. Apparent implementation diversity must not be mistaken for independence when implementations share critical dependencies.
- **Monitor obsolescence risks:** Track signs that important formats, standards, codecs, libraries, or implementation environments are becoming unsupported or difficult to obtain, interpret, build, or verify. Prioritize attention according to archival importance and realistic risk rather than converting everything on a fixed schedule without cause.
- **Retain legacy interpretability:** Preserve sufficient technical documentation and, where appropriate, reference implementations or other lawful materials to help future users interpret historical artifacts after mainstream support has ended.
- **Distinguish readability from full reproducibility:** Being able to parse or display a file does not necessarily mean its original behavior, rendering, numerical results, or execution environment can be reproduced. State these capabilities and limitations separately.
- **Avoid silent normalization or semantic change:** Do not silently rewrite historical data to fit newer conventions. Any normalization, schema migration, transcoding, or semantic mapping must be documented and traceable to the original representation.
- **Make obsolescence and uncertainty visible:** Identify artifacts that are unreadable, only partially readable, dependent on unavailable tools, or interpretable only through uncertain reconstruction. Do not imply successful preservation merely because the bytes remain stored.
- **Respect rights and security constraints:** Preservation of specifications, software, codecs, and reference materials must respect applicable licenses, intellectual-property rights, privacy, and security requirements. Public documentation or technical accessibility does not automatically grant redistribution rights.

These principles establish long-term format and standards obsolescence independence as a strategic requirement. They do not select particular formats, standards bodies, codecs, schema languages, conversion tools, emulation systems, reference implementations, or migration schedules. Those details remain open for later archival, protocol, legal, and technical design.

## Long-Term Model Runtime and Execution Environment Independence

Preserving model weights and associated artifacts does not necessarily preserve the ability to execute a model. Model execution may depend on particular hardware architectures, accelerator generations, drivers, operating systems, compilers, runtimes, kernels, libraries, interfaces, and proprietary components. These dependencies may become unavailable or incompatible over time. Tessera should preserve the information needed to understand and, where feasible, reconstruct or replace execution environments, while keeping execution distinct from the Core Archive's preservation obligations.

The strategic principles are:

- **Document execution requirements:** For each preserved model version, record known runtime requirements and relevant dependencies, including supported hardware architectures, accelerator capabilities, drivers, operating systems, runtimes, libraries, kernels, compiler toolchains, and required interfaces, to the extent known.
- **Preserve execution context:** Retain relevant configuration, environment variables, launch parameters, precision modes, memory and device constraints, and other settings that materially affect execution or output. Distinguish verified requirements from publisher claims, inferred requirements, and incomplete information.
- **Avoid single-runtime and provider dependence:** Do not make the ability to execute preserved models depend exclusively on one runtime, hardware vendor, cloud provider, accelerator platform, or proprietary service where reasonable alternatives can exist.
- **Support replaceable execution paths:** Encourage documented interfaces and alternative implementations so that models can be executed through different compatible runtimes or infrastructure providers when technically feasible. Do not assume that nominal interface compatibility guarantees equivalent behavior.
- **Preserve historical environment information:** Retain sufficient documentation and lawful references to reconstruct or understand important historical execution environments, including dependency versions and known compatibility constraints. Do not imply that every historical environment can be preserved or recreated indefinitely.
- **Distinguish original from transformed execution artifacts:** Identify whether execution uses the original model artifacts or a converted, quantized, compiled, optimized, patched, or otherwise transformed representation. Link each transformed artifact to its source and document the transformation and its limitations.
- **Record hardware and software variability:** Document material differences arising from CPU or accelerator architecture, device generation, drivers, kernels, runtime versions, compiler behavior, numerical precision, and nondeterministic operations where known.
- **Separate executability from behavioral equivalence:** Successful execution does not establish that outputs, numerical behavior, performance, or safety characteristics match a historical environment. Claims of equivalence require their own evidence, scope, and methodology.
- **Preserve execution reproducibility limits:** Distinguish exact reproduction, approximate reproduction, functional compatibility, and mere ability to load or run a model. Record unavailable components, nondeterminism, proprietary dependencies, and other barriers that prevent stronger claims.
- **Identify closed and irreplaceable dependencies:** Make known proprietary, unavailable, abandoned, or difficult-to-replace components visible. Do not imply that a documented dependency is independently obtainable, redistributable, or legally reusable.
- **Enable independent testing:** Where practical, allow independent parties to test execution across alternative environments and record the hardware, software, configuration, and results. Preserve disagreements and avoid treating one provider's successful run as universal proof.
- **Reassess as environments evolve:** Support reassessing compatibility when runtimes, drivers, hardware, libraries, or security assumptions change. Preserve earlier compatibility records and explain later revisions rather than silently replacing historical results.
- **Keep execution separate from preservation:** The Core Archive's preservation and verification obligations must not depend on the commercial success, availability, or revenue of execution services. Execution infrastructure may be an optional ecosystem capability, not a prerequisite for retaining model artifacts and their archival context.
- **Represent non-executable models honestly:** A model may remain historically and archivally valuable even when it can no longer be executed with available infrastructure. Tessera should preserve that distinction and report known execution limitations without treating them as a reason for silent deletion or loss of archival status.
- **Respect security, licensing, and resource boundaries:** Execution environment preservation and reconstruction must account for software licenses, model licenses, hardware access, security risks, privacy, and resource constraints. Preserving execution instructions does not itself grant rights to obtain, run, modify, or redistribute restricted components.

These principles establish long-term model runtime and execution environment independence as strategic requirements while maintaining a clear separation between model preservation and model execution. They do not select a specific runtime, container format, virtual machine, emulator, hardware abstraction layer, accelerator vendor, cloud provider, benchmark, or execution service architecture. Those details remain open for later technical, security, legal, and economic design.

## Long-Term Model Output Reproducibility

Tessera must distinguish the ability to execute a model from the ability to reproduce the outputs or scientific and technical results previously obtained from it. Identical model files may produce different results under different hardware, libraries, numerical precision, generation settings, random sources, operation ordering, runtime versions, kernels, or external data and services.

Strategic principles:

1. Preserve generation, inference, evaluation, and other execution settings that materially affect results.
2. Record random seeds and relevant sources or mechanisms of randomness where available, while documenting when exact control is unavailable.
3. Record relevant hardware, software, library, runtime, kernel, precision, and configuration details associated with each result.
4. Distinguish exact reproduction from approximate reproduction and functional or behavioral reproduction; state which meaning is claimed.
5. Document known sources of variation and uncertainty rather than hiding them behind a general reproducibility claim.
6. Bind each recorded result to the exact model identity and release, execution environment, inputs, settings, and test conditions relevant to interpreting it.
7. Preserve historical outputs and evaluation results even when later reproduction is impossible or only partial.
8. Support independent reproduction attempts and comparison of results from different environments and implementations.
9. Do not infer general behavioral equivalence from matching outputs in a single test or limited set of experiments.
10. Distinguish reproducibility of a result from the scientific or factual validity of that result.

These principles do not mandate a particular benchmark, determinism guarantee, random-number generator, experiment-tracking format, or numerical tolerance. Reproducibility claims must remain bounded by the evidence and conditions actually preserved.

## External Data & Dependency Preservation

Tessera's preservation and reproducibility efforts must account for external datasets, reference files, APIs, databases, and services that materially influence model execution, evaluation, or research results. Preserving a model and its runtime is insufficient when the inputs and external dependencies required to understand or reproduce an experiment have changed or disappeared.

Strategic principles:

1. Document external data sources, dataset versions, acquisition dates, and relevant provenance.
2. Associate each experiment or result with the actual inputs used, or with precise references and identifiers sufficient to distinguish them, rather than relying only on a dataset name.
3. Preserve copies of relevant inputs when legally, ethically, and technically permissible, with privacy and access restrictions respected.
4. Explicitly document inputs that cannot be preserved, the reasons for that limitation, and its impact on interpretation and reproducibility.
5. Record dependencies on external APIs, databases, and services, including known versions, configurations, access conditions, and observable behavior where available.
6. Distinguish original data from cleaned, filtered, transformed, annotated, or otherwise derived datasets.
7. Preserve the preprocessing, filtering, transformation, and preparation steps that materially affect results, including relevant tools and versions.
8. Preserve integrity identifiers and references for datasets and inputs, without treating integrity evidence as proof that their contents are accurate, representative, lawful, or unbiased.
9. Never silently replace a historical dataset or external dependency with a newer or supposedly equivalent version; document substitutions and their limitations.
10. Respect data licenses, intellectual property, privacy, confidentiality, and other applicable restrictions when preserving, accessing, or redistributing external inputs.

These principles do not require Tessera to copy every external dataset or service response, and do not establish a universal right to preserve or redistribute third-party data. Where preservation is restricted or impossible, the archive should make the resulting evidentiary and reproducibility limitations explicit.

## Experimental Context & Methodology Preservation

Tessera's long-term research record must preserve not only models, data, execution environments, and outputs, but also the experimental context and methodology needed to understand what was tested, why it was tested, and what conclusions the evidence can support.

Strategic principles:

1. Preserve the objectives, research questions, and relevant context of experiments and evaluations.
2. Document methodologies, protocols, procedures, and material execution steps.
3. Record hypotheses, assumptions, limitations, and criteria used to define success, failure, or inconclusive outcomes.
4. Document sample selection, sampling methods, exclusions, and relevant dataset characteristics where available.
5. Preserve material methodology changes made during an experiment, including when and why they occurred.
6. Distinguish hypotheses and analyses specified in advance from exploratory analyses or interpretations developed after observing results.
7. Preserve negative, null, inconclusive, and contradictory findings alongside positive results where available.
8. Link conclusions and claims to the evidence, analyses, and methodological choices that support them.
9. Retain historical versions of methodologies and protocols when they are revised; do not silently overwrite prior procedures.
10. Do not treat completeness of documentation as proof that a methodology is valid, unbiased, or sufficient to support a conclusion.

These principles do not prescribe a universal research protocol, reporting template, or quality score. The record should make methodological gaps and limits visible rather than implying that undocumented details are known.

## Scientific Integrity & Research Misconduct Resistance

Tessera's research archive must preserve the scientific record in a way that supports scrutiny of data selection, analysis, interpretation, correction, and possible misconduct. Complete documentation of a methodology does not by itself establish that the research was conducted or reported with integrity.

Strategic principles:

1. Preserve available original data, intermediate results, analysis outputs, and research records rather than retaining only selected or published results, subject to applicable rights, privacy, and access restrictions.
2. Document exclusions, cleaning, transformations, analytical choices, and material changes, including their stated reasons where available.
3. Make potential selection effects, missing records, unexplained exclusions, and evidentiary limitations visible without presenting suspicion as established misconduct.
4. Distinguish inadvertent error, methodological weakness, disputed interpretation, and deliberate manipulation; do not infer intent solely from discrepancies or conflicting results.
5. Link scientific claims and conclusions to the data, evidence, analyses, and methodological context supporting them.
6. Support independent reanalysis and the preservation of results that challenge or contradict previously reported findings.
7. Preserve corrections, expressions of concern, retractions, disputes, and responses as part of the historical record, with their sources and chronology.
8. Do not grant Tessera, an institution, researcher, publisher, or other single party exclusive authority to determine scientific truth or conclusively adjudicate research integrity.
9. Respect and protect good-faith reporting, critical examination, and the presentation of evidence that challenges established conclusions, while applying appropriate privacy, confidentiality, and due-process safeguards.
10. Do not present archival inclusion, technical verification, or preservation by Tessera as scientific endorsement or as a definitive finding about research integrity.

These principles do not establish a universal misconduct taxonomy, investigative procedure, adjudication body, or automated integrity score. Tessera should preserve the record and make the evidence and its limitations inspectable without claiming authority beyond what the evidence supports.

## Scientific Dissent & Minority Research Preservation

Tessera's preservation scope should not be limited to research that conforms to prevailing scientific consensus. Historically important or potentially valuable work may be overlooked, marginalized, or become inaccessible because it challenges dominant interpretations or represents a minority research position. Preservation should support the historical record without confusing inclusion with endorsement.

Strategic principles:

1. Do not make agreement with prevailing scientific consensus the sole criterion for preserving research.
2. Permit preservation consideration for dissenting findings, hypotheses, critiques, and minority research positions when they meet the applicable preservation criteria.
3. Distinguish opinions, hypotheses, evidence-supported claims, and findings rather than presenting them as epistemically equivalent.
4. Record the available evidence, methodological limitations, uncertainty, and substantive criticisms associated with preserved work.
5. Preserve the historical development of scientific consensus, including earlier hypotheses, disagreements, revisions, and changes in interpretation.
6. Do not use popularity, institutional prestige, or publisher status alone as measures of scientific value or preservation significance.
7. Support independent scrutiny of less widely accepted research without requiring endorsement by the original institution or publisher.
8. Preserve substantive criticism, responses, and competing interpretations with their provenance and chronology.
9. Make clear that preservation, discoverability, or technical verification does not constitute scientific endorsement or validation.
10. Respect applicable law, research ethics, intellectual property, privacy, and the rights of authors and affected parties when preserving or providing access to research.

These principles do not require Tessera to treat all claims as equally credible, guarantee preservation of every dissenting work, or establish a separate approval path based solely on contrarian status. Preservation decisions should remain evidence-informed and consistent with the archive's published criteria.

## Long-Term Scientific & Historical Significance Assessment

Tessera's preservation decisions should consider the scientific, technical, and historical significance of models independently from popularity, download counts, commercial success, or short-term attention. The archive should represent meaningful stages in the development of AI models and their surrounding research and engineering practices, including work whose significance becomes clear only in retrospect.

Strategic principles:

1. Assess scientific, technical, and historical significance independently from popularity, downloads, market share, or commercial success.
2. Consider contributions to the development of architectures, algorithms, training methods, evaluation practices, tools, and broader research directions.
3. Document claimed direct and indirect influence, distinguishing verifiable evidence from inference, attribution, and disputed interpretation.
4. Consider transitional models, unsuccessful experiments, and abandoned approaches when they provide meaningful historical or technical insight.
5. Recognize that a model's long-term significance may not be knowable at the time it first appears.
6. Allow historical and significance assessments to be revisited as new evidence and understanding emerge, while preserving earlier assessments and their context.
7. Preserve the rationale for material preservation decisions, including decisions not to include a candidate in the Core Model Collection, subject to appropriate review and disclosure limits.
8. Avoid reducing significance to a single universal numerical score or ranking.
9. Consider diversity across research fields, technical approaches, communities, geographic regions, and development contexts so that the archive does not merely reproduce existing concentrations of visibility and resources.
10. Keep historical significance distinct from model quality, safety, provenance authenticity, file integrity, licensing status, and permission to redistribute.

These principles do not establish a fixed significance formula, mandatory weighting system, or guarantee that every historically relevant model can be preserved. They guide a plural, evidence-informed archive whose judgments can be explained and reconsidered over time.

## Historical Coverage & Evolutionary Representation

Tessera's archive should represent the evolution of AI model technologies and the contexts in which they developed, rather than preserving only individually prominent or currently successful models. Understanding the field requires visibility into transitions, abandoned approaches, relationships among generations, and gaps in the surviving historical record.

Strategic principles:

1. Represent significant stages in the evolution of model technologies, not only current leaders or widely used models.
2. Document historical and technical relationships among model generations, architectures, research communities, and development lineages, distinguishing evidenced influence from similarity or conjecture.
3. Preserve models that represent meaningful technical or historical transitions even when they are no longer actively used.
4. Record discontinued, unsuccessful, or abandoned approaches when they provide material explanatory or historical value.
5. Consider contributions from smaller institutions, independent communities, and geographically underrepresented regions.
6. Identify gaps and biases in historical coverage; do not present the preserved collection as a complete or neutral representation of the entire field.
7. Distinguish documented historical influence from technical resemblance, retrospective interpretation, and unverified attribution.
8. Reassess coverage as the field evolves and additional historical evidence or previously unavailable sources emerge, while retaining prior assessments.
9. Preserve relevant context surrounding each model's emergence, including technical, research, institutional, and economic constraints where evidence is available.
10. Do not allow current trends or present-day popularity to silently erase, devalue, or rewrite earlier stages of the historical record.

These principles do not require exhaustive preservation of every model or establish a fixed taxonomy of technological eras. They guide a transparent, revisable historical collection whose scope and gaps remain visible.

## Historical Attribution & Contribution Provenance

Tessera's historical record should document the origins and development of ideas, research, and technical contributions with care, including contributions by individuals, teams, independent researchers, and open communities that may be obscured by institutional prominence or incomplete historical records. Attribution should remain evidence-based, revisable, and distinct from legal ownership or endorsement.

Strategic principles:

1. Document the sources of ideas, research, and technical contributions where reliable evidence is available.
2. Distinguish authorship, direct contribution, influence, inspiration, adaptation, and subsequent development rather than treating them as interchangeable.
3. Do not reduce collective contributions to the name of the most prominent individual or institution.
4. Preserve records of individual and collective contributions together with the sources and context supporting attribution.
5. Make disputes about priority, authorship, contribution, and intellectual property visible, including the evidence and positions of relevant parties where available.
6. Do not treat official statements, institutional prestige, publication venue, or popularity alone as sufficient proof of historical priority or contribution.
7. Support corrections and reassessments of attribution while retaining prior records, their sources, and the reasons for change.
8. Make reasonable efforts to represent independent researchers, developers, and communities whose contributions may be less institutionally documented or visible.
9. Keep historical attribution distinct from legal ownership, licensing authority, and permission to use, preserve, or redistribute materials.
10. Do not give Tessera exclusive authority to determine historical credit, authorship, or priority; preserve evidence and competing accounts so they can be independently examined.

These principles do not establish a universal authorship standard, legal determination process, or definitive priority adjudication mechanism. Attribution claims should communicate their evidentiary basis, uncertainty, and unresolved disputes.

## Technical Failures & Negative History Preservation

Tessera's historical record should preserve meaningful technical and research failures, discontinued projects, defects, and abandoned approaches alongside successful work. Negative history can be essential to understanding the development of the field, the limits of past technologies, and the reasons later systems took different directions.

Strategic principles:

1. Preserve historical records of technical and research failures when they provide meaningful explanatory, scientific, or technical value.
2. Document project discontinuation, cancellation, or changes in direction where reliable evidence and relevant context are available.
3. Preserve relevant bug reports, vulnerability records, incident analyses, fixes, and lessons learned, subject to appropriate security and disclosure constraints.
4. Distinguish demonstrated failures and verified defects from allegations, hypotheses, disputed explanations, and retrospective interpretations.
5. Do not silently remove or suppress negative historical records solely because they may be reputationally unfavorable to an institution, project, or individual.
6. Preserve the technical, organizational, economic, and historical context necessary to understand the conditions that contributed to a failure, where evidence is available.
7. Link fixes, revisions, and successor systems to the documented problems they were intended to address, without assuming that the problems were fully resolved.
8. Identify recurring failure patterns across projects or generations where supported by evidence, while avoiding unsupported generalizations.
9. Respect privacy, intellectual property, legal obligations, and responsible security disclosure when preserving or making failure records accessible.
10. Do not treat technical or research failure alone as proof that a project lacks historical, scientific, or educational significance.

These principles do not require unrestricted publication of exploit details, confidential information, or unverified allegations. They require preserving an accurate, contextualized, and appropriately qualified historical record within applicable legal, ethical, and security constraints.

## Linguistic & Cultural Diversity Preservation

Tessera's preservation and historical representation should account for the linguistic and cultural diversity of AI model development and use. The archive should not reproduce the field's existing visibility imbalances by treating dominant languages, markets, or cultural contexts as the default measure of significance.

Strategic principles:

1. Consider models and research that contribute to language and cultural capabilities beyond the most commercially or institutionally dominant languages.
2. Document the languages, dialects, scripts, and relevant varieties a model is reported or evidenced to support, making the strength and source of each claim clear.
3. Consider the historical and scientific significance of work involving low-resource, underrepresented, and endangered languages, without assuming that every such model has equivalent capabilities or evidence.
4. Preserve relevant linguistic and cultural context for datasets, evaluations, and model claims rather than relying only on broad language labels.
5. Document the provenance, licensing, consent conditions where applicable, and known rights or community concerns associated with linguistic data.
6. Do not infer reliable performance across dialects, registers, or cultural contexts from performance in a broader language category.
7. Support independent multilingual evaluation and make methodological limitations, coverage gaps, and uncertainty visible.
8. Do not use commercial popularity, market size, or data availability as the sole measure of a language's or model's preservation significance.
9. Recognize and document contributions from local researchers, developers, language communities, and cultural knowledge holders where evidence and appropriate permissions allow.
10. Respect privacy, intellectual property, community rights, cultural sensitivities, and applicable legal and ethical constraints when preserving or providing access to linguistic and cultural materials.

These principles do not establish a universal language taxonomy, a mandatory ranking of languages, or unrestricted rights to preserve or redistribute community data. They guide a more representative archive while keeping claims, permissions, and evidentiary limitations explicit.

## Local Knowledge & Community Context Preservation

Tessera's archive should preserve relevant local, historical, and community context associated with models, datasets, and knowledge claims. Data detached from the communities, places, languages, and circumstances in which it originated can become difficult to interpret and may be misrepresented when reduced to generic labels or decontextualized text.

Strategic principles:

1. Preserve relevant local, historical, social, and cultural context associated with knowledge and data where it is available and appropriate to retain.
2. Document the origins of local knowledge, including contributing communities and contexts where possible, while respecting privacy, safety, and the wishes and rights of knowledge holders.
3. Distinguish documented knowledge, established local practices, oral histories, reported traditions, individual interpretations, and contested accounts rather than presenting them as interchangeable.
4. Account for differences in meaning and practice among regions and communities, including differences that exist within the same language.
5. Do not treat a model's representation or reproduction of local knowledge as proof that the knowledge is accurate, complete, representative, or endorsed by the relevant community.
6. Preserve multiple interpretations, disagreements, and changes in local understanding without silently imposing a single authoritative narrative.
7. Respect the rights, consent conditions, cultural protocols, and access expectations of communities and holders of traditional or locally significant knowledge.
8. Support appropriate community participation in contextual correction and explanation without granting any single party an unrestricted monopoly over historical or factual interpretation.
9. Document context lost, altered, generalized, or obscured during data collection, translation, preprocessing, or transformation.
10. Distinguish preservation and documentation of local knowledge from permission for Tessera or others to reuse, publish, or commercially exploit it.

These principles do not establish that all local or traditional knowledge may be archived or made public. Preservation and access must remain sensitive to applicable rights, consent, privacy, community protocols, and the limits of available evidence.

## Knowledge Diversity & Archive Representation Bias

Tessera should examine whether its archive meaningfully represents the diversity of knowledge and AI development, or whether its discovery channels, selection practices, and preservation decisions reproduce existing concentrations of institutional visibility, funding, language, geography, and commercial influence. Representation should be assessed transparently without reducing preservation to quotas or treating all candidates as equivalent.

Strategic principles:

1. Monitor disparities in the representation of scientific and technical fields, languages, geographic regions, institutions, communities, and development contexts across the archive.
2. Do not treat the current volume of representation as evidence of a field's scientific, technical, or historical importance.
3. Document potential sources of bias in discovery channels, available evidence, eligibility assessments, selection criteria, and preservation decisions.
4. Consider smaller, emerging, specialized, and underfunded research areas that may receive limited commercial attention or institutional visibility.
5. Avoid allowing the publication capacity, marketing reach, or resources of prominent institutions to dominate the archive's composition.
6. Distinguish an actual shortage of preserved models from a shortage of discoverable candidates, accessible evidence, or reliable historical records in a particular field or community.
7. Reassess representation periodically as the ecosystem and available evidence change, while retaining prior assessments, decisions, and their rationale.
8. Do not impose fixed numerical quotas or superficial parity targets at the expense of evidence quality, preservation significance, rights, or feasibility.
9. Make known representation gaps, limitations, and potential biases visible to users and researchers, and avoid presenting the archive as exhaustive or inherently neutral.
10. Protect preservation decisions from undue commercial, political, institutional, or funding pressure, and document material influences or conflicts where appropriate.

These principles do not establish a universal diversity score, mandatory quotas, or a fixed taxonomy of knowledge domains and communities. They guide an evidence-informed, transparent, and revisable approach to archive representation while preserving the distinction between representation goals and individual preservation eligibility.

## Dataset Contamination & Evaluation Leakage History

Tessera's research and evaluation record should preserve the history and evidentiary context of dataset contamination, benchmark leakage, and unintended overlap among training, fine-tuning, validation, and test data. Such issues can materially affect reported model capabilities and the interpretation of historical comparisons. Their discovery should update the record without silently erasing earlier results or overstating what the evidence establishes.

Strategic principles:

1. Document identified overlap or contamination among training, fine-tuning, validation, and evaluation datasets where reliable evidence is available.
2. Preserve the history of detected dataset contamination, benchmark exposure, and evaluation leakage, including subsequent corrections or mitigations.
3. Record evidence of possible test-set exposure during pretraining, fine-tuning, retrieval, or other development stages, distinguishing the relevant mechanisms where known.
4. Distinguish confirmed contamination from suspected overlap, indirect evidence, plausible risk, and unresolved questions.
5. Link evaluation results to the specific dataset versions, benchmark materials, and available data provenance actually used.
6. Preserve historical evaluation results and their original context even when later evidence reveals limitations or contamination.
7. Document the known or estimated implications of discovered contamination for prior scores, comparisons, and conclusions, while making uncertainty explicit.
8. Support reassessment using independent, revised, or appropriately controlled datasets where feasible, without implying that a new evaluation automatically invalidates every earlier result.
9. Consider contamination and leakage risks in both public and private benchmarks, including risks arising from publication, repeated use, data reuse, and model-development workflows.
10. Do not treat evidence of contamination or leakage as proof of deliberate manipulation, misconduct, or intent without separate supporting evidence.

These principles do not prescribe a universal contamination-detection method, benchmark policy, acceptable-overlap threshold, or correction formula. They require preservation of the evidence, methodology, uncertainty, and historical impact so that evaluations can be independently interpreted and reassessed over time.

## Data Quality, Representativeness & Bias Verification

Tessera's research record should distinguish the integrity of stored data files from the quality, accuracy, provenance, and representativeness of the data they contain. A dataset may be preserved without alteration yet still be incomplete, misleading, systematically biased, or unsuitable for the claims made from it. The archive should retain the context needed to assess these limitations without presenting preservation as validation.

Strategic principles:

1. Distinguish file integrity from the accuracy, quality, validity, and representativeness of dataset content.
2. Document dataset sources and, where available, collection, sampling, filtering, cleaning, labeling, transformation, and preprocessing methods.
3. Record the intended population, phenomenon, domain, or context a dataset is meant to represent, and assess whether available evidence supports that scope.
4. Document known or plausible sources of bias, including selection, coverage, measurement, labeling, sampling, and classification bias.
5. Do not treat dataset size, apparent diversity, or broad coverage claims alone as proof of representative quality.
6. Consider underrepresented populations, communities, languages, regions, and contexts when assessing dataset coverage and limitations, subject to rights, privacy, and lawful access.
7. Preserve information about missing data, exclusions, sampling limitations, and collection constraints that may materially affect interpretation.
8. Support independent examination of dataset quality, provenance, and preparation methods, without making any single reviewer or institution the exclusive authority.
9. Link model evaluations and research conclusions to relevant dataset limitations and known quality concerns.
10. Do not reduce dataset quality, representativeness, or fairness to a single universal numerical score.

These principles do not establish a universal data-quality taxonomy, fairness definition, sampling standard, or acceptance threshold. They require the archive to preserve available evidence and make limitations, uncertainty, and the scope of supported claims explicit; preservation or integrity verification must not be presented as validation of dataset content.

## Data Contributors' Rights & Recognition

Tessera should preserve the human and community contribution history behind datasets, while keeping attribution, consent, legal rights, and permission to use or redistribute data distinct. Dataset creation may involve original content creators, data collectors, curators, annotators, translators, reviewers, and communities whose contributions are not adequately represented by a publisher or dataset name alone.

Strategic principles:

1. Document dataset sources and identifiable individual, organizational, and community contributions where reliable evidence is available and recording them is appropriate.
2. Distinguish content creation from collection, aggregation, curation, annotation, translation, validation, licensing, and publication; do not collapse these roles into a single attribution.
3. Respect applicable copyright, database rights, privacy, consent conditions, contractual terms, community protocols, and other relevant rights or restrictions.
4. Do not treat public online availability, technical accessibility, or inclusion in another dataset as automatic permission to collect, preserve, process, train on, or commercially use the material.
5. Preserve known licenses, permissions, restrictions, notices, and their source and version context at the relevant dataset and component level where feasible.
6. Record material disputes, objections, corrections, and uncertainty concerning dataset origins, contributor attribution, consent, or permitted uses without silently erasing prior records.
7. Make reasonable efforts to recognize individual and community contributions that may be obscured by institutional or platform-level attribution, while avoiding unsupported identity claims or unnecessary disclosure of personal information.
8. Distinguish recognition of a contribution from ownership, authorship, licensing authority, consent, or legal permission to use the contributed material.
9. Present known rights, restrictions, missing information, and unresolved conflicts clearly to users and downstream researchers; do not imply that archival inclusion grants reuse rights.
10. Do not allow Tessera's preservation role or a contributor record to create rights that the contributor, publisher, or Tessera does not otherwise possess.

These principles do not establish a universal consent model, legal ownership determination, or blanket permission to preserve or redistribute datasets. They guide careful documentation and respect for contributors and rights holders, with access and use remaining subject to the applicable evidence, permissions, restrictions, and law.

## Training Data Provenance & Model Lineage

Tessera should preserve evidence-backed relationships between models and the datasets, data sources, and processing stages reported or shown to have contributed to their development. Training-data provenance is often incomplete, confidential, disputed, or unavailable; records must communicate what is known and how it is known without implying comprehensive visibility or inferring training use from superficial similarity alone.

Strategic principles:

1. Document datasets and data sources that are confirmed, officially disclosed, or otherwise supported by reliable evidence as having been used in a model's training or development.
2. Distinguish confirmed use, publisher disclosure, third-party reporting, evidence-based inference, plausible possibility, disputed claims, and unknown sources.
3. Link training-data records to the relevant model identity and version, and to training, continued-pretraining, fine-tuning, or other development stages where evidence permits.
4. Preserve available information about dataset aggregation, filtering, deduplication, labeling, transformation, and other material processing before use in training.
5. Maintain navigable relationships among models, dataset versions, dataset components, and their documented source origins, while retaining the evidence and uncertainty behind each relationship.
6. Record when training sources or their underlying materials cannot be reconstructed because they are unavailable, confidential, access-restricted, or subject to legal or contractual limits.
7. Do not treat similarity between model outputs and dataset content, memorization signals, or benchmark overlap alone as conclusive proof that a particular dataset was used for training.
8. Support corrections and reassessments of training-data provenance while preserving prior claims, their sources, chronology, and reasons for revision.
9. Respect the rights, privacy, licenses, consent conditions, and access restrictions applicable to datasets and their contributors when recording or exposing provenance information.
10. Do not claim that Tessera has identified all training data for a model unless the available evidence genuinely supports that level of completeness; make unknowns and coverage limitations explicit.

These principles do not establish a universal training-data disclosure requirement, provenance format, or method for proving dataset use. They guide a qualified, evidence-linked record of model and dataset lineage, building on the archive's existing model-completeness, external-dependency, dataset-quality, and contributor-rights principles without conflating them.

## Model Behavior Drift & Service Evolution

Tessera should preserve evidence of how model behavior and model-backed services change over time, including cases where a stable product name, model alias, or API endpoint conceals changes to the underlying model, weights, configuration, runtime, infrastructure, or service policies. Historical records should distinguish observed behavior from explanations of its cause and should not imply access to implementation details that were not disclosed or independently established.

Strategic principles:

1. Record material, evidence-supported changes in model behavior over time, linking observations to the model or service identity, version or alias, observation period, and test context where available.
2. Distinguish changes to model weights or architecture from changes to inference settings, system prompts, runtime, hardware, infrastructure, routing, retrieval components, and surrounding service policies.
3. Preserve disclosed or independently established identifiers for hosted model versions and deployments where available, and make clear when a provider exposes only a mutable alias or opaque service name.
4. Retain the historical mapping of model names, product labels, API identifiers, and aliases, including renames, substitutions, deprecations, and cases where the underlying implementation is unknown.
5. Support longitudinal comparisons using documented tests, inputs, settings, and evaluation conditions where feasible; disclose changes in methodology and avoid treating unlike observations as directly comparable.
6. Preserve evidence of behavioral regressions, improvements, capability changes, and other material differences, while distinguishing measured observations from interpretation and causal attribution.
7. Separate observed changes in model behavior from differences caused by runtime versions, infrastructure, system configuration, retrieval sources, or other components of the surrounding service.
8. Retain historical observations and evaluation results when a hosted service changes, an alias is redirected, or an earlier deployment becomes inaccessible; do not silently replace the historical record with the current service state.
9. Make verification limits explicit when Tessera cannot inspect model weights, deployment identifiers, provider-side configurations, or other internal implementation details.
10. Do not infer that a stable name, endpoint, or version label guarantees stable weights, behavior, or output; equally, do not claim an underlying model change solely from output variation without sufficient evidence.

These principles do not establish a universal behavioral-drift benchmark, testing cadence, change threshold, or method for identifying undisclosed provider-side substitutions. They complement model output reproducibility, runtime independence, and evaluation history by preserving a qualified longitudinal record of observed behavior and service evolution.

## Model Capability Claims & Independent Verification

Tessera should preserve and contextualize claims about model capabilities, including claims made by publishers, developers, service providers, and independent evaluators. Such claims can influence research, purchasing, deployment, and public understanding, but they are not equivalent to demonstrated capability. Tessera should make the distinction visible without becoming an exclusive certification authority.

Strategic principles:

1. Preserve material capability claims with their original source, wording or faithful description, publication context, and date, linking each claim to the relevant model, version, artifact, or hosted service where identifiable.
2. Distinguish publisher or provider claims, independently tested capabilities, independently replicated findings, community reports, and capabilities that remain unverified or disputed.
3. Link each test or supporting observation to the exact model or service identity and version, and to the relevant prompts, tools, settings, datasets, environment, and conditions where available.
4. Support independent scrutiny of claims about reasoning, coding, mathematics, multilingual performance, tool use, and other capabilities, without presuming that any fixed list exhausts the dimensions of model capability.
5. Do not treat a single benchmark, demonstration, curated example, or self-reported result as sufficient proof of broad or general capability. Preserve the scope and limitations of what was actually tested.
6. Distinguish theoretical or advertised capability from observed task performance, reliability across repeated or varied conditions, and suitability in a particular real-world context.
7. Preserve failed, mixed, inconclusive, and contradictory results alongside positive findings, with their methods and conditions; do not silently discard unfavorable evidence or convert uncertainty into a definitive verdict.
8. Make clear when a claim cannot be independently assessed because the model, weights, service configuration, test data, or other necessary evidence is inaccessible.
9. Avoid presenting a capability claim as verified merely because it is repeated by multiple sources that rely on the same original announcement, demonstration, or dataset.
10. Tessera may organize evidence and report the state of verification, but must not claim exclusive authority to certify a model's capabilities or imply that archive inclusion, a listing, or a verification label guarantees performance in every context.

This section focuses on the evidentiary status and communication of capability claims. It complements the existing Model Evaluation and Benchmark History and Scientific Independence and Reproducible Evaluation principles; it does not duplicate their evaluation-record requirements or establish a universal capability taxonomy, certification program, benchmark, scoring system, or verification threshold.

## Model Efficiency & Resource Consumption Transparency

Tessera should support evidence-based understanding of the resources required to train, fine-tune, evaluate, and run models. Capability and benchmark results alone do not describe the practical accessibility or operational cost of a model. Resource measurements must be tied to their conditions and presented without implying that unlike environments are directly comparable.

Strategic principles:

1. Preserve reliable measurements or well-qualified estimates of memory use, compute requirements, energy consumption, and other material resource demands when available.
2. Link each measurement to the exact model identity, version or artifact, task, workload, hardware, software, runtime, precision, configuration, and operating conditions where known.
3. Distinguish minimum stated requirements, observed peak or typical consumption, and the resources actually allocated during a particular test or deployment.
4. Record latency, throughput, and other relevant performance measures with workload characteristics, batch size, concurrency, context length, and measurement methodology where available.
5. Distinguish training, fine-tuning, evaluation, and inference costs; do not assume that efficiency in one stage predicts efficiency in another.
6. Compare models only under sufficiently described and relevant conditions. Disclose hardware, software, workload, and methodological differences that materially affect results.
7. Preserve the trade-offs among capability, output quality, reliability, latency, throughput, memory, compute, and energy rather than reducing efficiency to a single score.
8. Make measurement uncertainty, missing information, estimation methods, and known limitations explicit; do not present estimates as direct measurements.
9. Support understanding of deployment accessibility across different hardware and resource constraints, without implying that a model is practically runnable on a device merely because its files can be downloaded.
10. Do not treat lower resource consumption or lower operating cost alone as proof of superior model quality, safety, or overall value.

This section applies resource transparency to individual models and their workloads. It complements the broader Resource Efficiency and Environmental Sustainability principles, which address Tessera's infrastructure and operational footprint, and does not prescribe a benchmark, energy-accounting method, hardware baseline, efficiency score, or universal comparison standard.

## Model Portability & Deployment Independence

Tessera should preserve and promote the ability to move model artifacts and their associated technical context between independently operated environments, runtimes, and providers where technically and legally feasible. Portability is a practical capability with limits, not a guarantee that every model can run everywhere or behave identically across deployments. It should reduce avoidable provider and platform lock-in while preserving model identity, integrity, provenance, and user choice.

Strategic principles:

1. Preserve original model artifacts and distinguish them from provider-specific packages, converted copies, optimized builds, and deployment-specific derivatives. Do not make a platform-bound representation the only preserved form where the original can lawfully and practically be retained.
2. Document environment-specific assumptions and dependencies that materially affect portability, including runtime requirements, libraries, drivers, hardware features, proprietary components, service APIs, and external accounts where known.
3. Support movement between runtimes, hardware environments, and service providers where feasible, while making clear which portability claims are tested, documented by a publisher, inferred, or unverified.
4. Record required conversions, adaptations, configuration changes, and replacement components when moving a model. Link each transformed artifact to its source identity and preserve the transformation history and relevant tool versions.
5. Distinguish portability of model files from portability of configuration, tokenizer and auxiliary components, execution workflows, service integrations, and observed behavior. A successful file transfer does not establish that the complete deployment or its behavior has been reproduced.
6. Preserve relevant metadata, provenance, integrity evidence, licensing information, and verification history across supported transfers and conversions; do not silently discard context when changing platforms.
7. Avoid making model identity, access to preserved artifacts, or the ability to use independent tools depend on a single account, API, runtime vendor, compute provider, or Tessera-operated service.
8. Where full portability is prevented by technical, contractual, licensing, or legal constraints, document the specific limitation and its practical consequences rather than implying that portability exists.
9. Do not assume that execution across different environments will produce identical outputs or performance. Record material differences in hardware, runtime, precision, configuration, and surrounding services where comparisons are made.
10. Keep first-party deployment and execution integrations optional; users and independent operators should be able to use compatible external tools and environments without being forced into Tessera's own execution services.

This principle complements Knowledge and Toolchain Independence, Long-Term Format and Standards Obsolescence Independence, Long-Term Model Runtime and Execution Environment Independence, Model Completeness and Reproducibility, and Model Accessibility and Practical Usability. It focuses specifically on the ability to move and redeploy models and their relevant context across environments, rather than repeating general compatibility or usability requirements. It does not mandate a model format, runtime, container system, conversion tool, portability certification, or guarantee of universal or lossless portability.

## Model Accessibility & Practical Usability

Tessera should help users understand not only whether model artifacts are preserved and retrievable, but also what is practically required to use them. File availability, technical compatibility, operational usability, and suitability for a particular user or task are distinct conditions and should be represented separately. The goal is to reduce avoidable barriers without promising that every model can run on every device or that Tessera must provide all execution infrastructure itself.

Strategic principles:

1. Document available setup and usage information for each model, including download, installation, configuration, and execution prerequisites where known.
2. Distinguish the availability of model files from the ability to retrieve them, load them in a compatible runtime, execute them with available resources, and use them effectively for a particular task.
3. Preserve or reference the tools, libraries, dependencies, commands, configuration examples, and documentation needed to make practical use of a model, including relevant versions and known limitations.
4. Describe material technical prerequisites and operational complexity where supported by evidence, without reducing usability to an unsupported universal rating or assuming every user has the same skills.
5. Consider users with limited hardware, memory, bandwidth, storage, or connectivity, and make relevant constraints and feasible alternatives discoverable where known.
6. Document compatibility across relevant hardware, operating systems, runtimes, and model formats when reliable information is available; distinguish tested compatibility from publisher claims or unverified expectations.
7. Record practical obstacles that may prevent use despite public file availability, including unavailable dependencies, obsolete tooling, undocumented setup steps, access restrictions, or incompatible hardware.
8. Distinguish the usability of an original model from that of quantized, converted, packaged, or otherwise modified derivatives; link to each derivative's own identity, provenance, compatibility information, and limitations.
9. Make clear that ease of setup or operation does not establish model quality, safety, trustworthiness, licensing permission, or suitability for a given use.
10. Do not require Tessera's official Hub, CLI, runtime, or other first-party tools as a condition for using preserved models. Support independent tools and workflows wherever compatible with the archive's open-access and integrity principles.

### Inclusive Model Access & User Capability

Practical usability must extend beyond technical operability. A model may be downloadable and technically runnable while remaining inaccessible in practice to people who lack command-line experience, advanced systems knowledge, or specialist skills. Tessera should reduce avoidable expertise barriers while preserving user understanding, meaningful choice, security, and independent verifiability.

Additional strategic principles:

11. Consider non-technical users alongside developers, researchers, and infrastructure operators; do not treat specialist technical expertise as the default user capability.
12. Support graduated paths of access where appropriate, from approachable interfaces and guided workflows to advanced controls, APIs, and command-line tools.
13. Do not make CLI knowledge a prerequisite for core functions that can reasonably be provided through an accessible interface; retain CLI as an important complementary path rather than the sole path.
14. Provide clear, understandable guidance about prerequisites, setup, errors, limitations, and the consequences of relevant operations, with explanations suited to different levels of expertise.
15. Do not conceal complexity in ways that encourage users to trust opaque operations they cannot understand, inspect, or independently verify. Simplification should not remove material security, provenance, permission, or resource information.
16. Consider accessibility needs, assistive technologies, language diversity, and differing levels of digital literacy when documenting and designing access paths.
17. Allow users to move from first-party interfaces to independent and advanced tools without unnecessary lock-in or loss of access to their models and relevant metadata.
18. Do not assume that every user needs the same level of detail, automation, control, or technical exposure; provide appropriate choices without obscuring important consequences.
19. Clearly distinguish operations performed locally from those that require or involve external services, remote execution, third-party accounts, or transmission of user data.
20. Do not weaken integrity checks, security protections, permission boundaries, or user autonomy merely to make access appear simpler.

This inclusive-access extension complements the practical usability principles above. Together, they address both the technical path to using a model and whether people with different skills, devices, languages, and accessibility needs can realistically follow that path. They do not mandate a particular interface, accessibility standard, onboarding design, language set, or implementation technology.

This section complements public archive access and decentralized distribution, model runtime preservation, resource transparency, and the long-term execution direction. It focuses on the practical path from obtaining a model to being able to use it, without committing Tessera to operate a universal runtime, provide support for every environment, or guarantee that every preserved model remains practically usable indefinitely. Specific usability metrics, support levels, compatibility matrices, onboarding flows, and execution integrations remain open for later design.

## Model Release Authenticity & Publisher Verification

Tessera should preserve evidence that helps users independently assess whether a model artifact corresponds to a particular release and whether its claimed publisher or source is authentic. File integrity, release identity, publisher attribution, authorization to publish, licensing status, and model behavior are distinct claims; evidence for one must not be presented as proof of the others.

Strategic principles:

1. Preserve available release evidence linking model artifacts to a named release, version, publisher, and publication context, including source references and observation dates.
2. Distinguish a file's cryptographic integrity from the authenticity of its publisher attribution and from the claim that the publisher authorized that particular release.
3. Preserve publisher signatures, signed release metadata, attestations, checksums, and other relevant publication evidence where available, together with the context needed to interpret and verify them independently.
4. Support verification through independent tools and sources rather than requiring trust in the download platform, publisher website, or Tessera interface alone.
5. Record relevant changes in publisher identity and signing credentials, including key rotation, expiration, revocation, compromise disclosures, and uncertainty about historical authorization where evidence exists.
6. Do not treat a valid signature or matching checksum as proof that a model is safe, unbiased, correctly licensed, high quality, or trustworthy in behavior.
7. Preserve historical release evidence when a publisher changes ownership, loses access to an account or signing key, removes a release, or becomes unavailable; distinguish contemporaneous evidence from later reconstruction.
8. Make missing, conflicting, expired, revoked, or unverifiable publication evidence visible, and avoid silently upgrading an uncertain attribution into a verified one.
9. Distinguish publisher-released artifacts from derivatives, mirrors, repackaged files, and artifacts whose release relationship cannot be established; link each to its own identity and provenance.
10. Tessera may collect, preserve, and present evidence about release authenticity, but must not claim exclusive authority to determine publisher identity or make its own listing or endorsement a substitute for independent verification.

This principle complements file integrity verification, model identity, software supply-chain provenance, cryptographic evidence preservation, and independent archive verification. It focuses on the evidentiary relationship between a publisher's claimed release and the artifact obtained by a user. It does not prescribe a signature format, key-management system, publisher registry, certification authority, or universal verification threshold.
