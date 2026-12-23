# Tessera — Product Direction & Preservation Economics

**Status:** Strategy note  
**Last updated:** 2026-12-21  
**Decision state:** Accepted direction, proposals, and open questions are explicitly separated below.

This document records the current strategic direction discussed by the project owner. It is not an implementation specification and does not authorize changes to contracts, tokenomics, or runtime architecture.

## 1. Accepted strategic direction

### 1.1 Long-term identity: decentralized model infrastructure

Tessera's long-term target is **B — open, decentralized infrastructure** that applications, agents, organizations, and individuals can use without depending on a single Tessera-operated website or service.

The Model Hub is an important product interface, but should not become a mandatory central point of control for the underlying network.

### 1.2 Near-term product goal: a usable Model Hub

The current product goal is **A — make model publishing, discovery, downloading, and integrity verification straightforward for end users**.

The first product should make decentralized infrastructure feel simple. Users should not need to understand blockchain, IPFS, storage deals, or peer-to-peer networking to use it.

This near-term goal is a stepping stone toward the infrastructure vision, not a competing direction.

### 1.3 Core mission: model preservation and decentralization

The primary reason for Tessera to exist is to preserve open models and reduce their dependence on centralized hosting platforms.

The project should aim to make a model's removal from one platform insufficient to erase all independently held copies or make the model impossible to retrieve.

Tessera must not promise that deletion, censorship, or unavailability is technically impossible. Networks, gateways, providers, clients, and jurisdictions can fail or restrict access. The defensible objective is **censorship resilience through independent copies, multiple retrieval paths, verifiable integrity, and no single point of control**.

### 1.4 Product priorities

1. **Model preservation** — preserve model artifacts, versions, provenance, and integrity information.
2. **Decentralization** — avoid dependence on a single storage provider, indexer, gateway, or operator.
3. **Open discovery** — make preserved artifacts discoverable through multiple independently operated indexes.
4. **Easy distribution** — provide simple upload, download, and verification workflows.

Open discovery and easy distribution remain important product qualities, but preservation and decentralization define the project's differentiation.

## 2. Accepted direction: hybrid archive

Tessera should pursue a **hybrid archival model**:

- **Tessera-curated core archive:** Tessera selects and prioritizes a baseline collection of valuable models and takes responsibility for arranging their preservation.
- **Independent community archives:** third parties may operate their own archives and contribute copies or metadata without requiring Tessera to be the sole curator or storage operator.
- **Progressive decentralization:** the system should be designed so community-operated archive nodes can become increasingly important over time.

The hybrid model is accepted as a strategic direction. The exact admission policy, governance, incentives, and technical protocol are still open.

### 2.1 Preservation is not the same as redistribution

The project must distinguish:
- **Preservation of metadata:** retaining identifiers, provenance, version history, hashes, source references, and status.
- **Archival storage:** retaining a copy of the actual artifact.
- **Public redistribution:** making that copy available for others to download.

These are separate decisions. A record may be worth preserving even when public redistribution is not permitted or appropriate. Licensing, copyright, privacy, safety, and applicable legal obligations require explicit handling. A model being removed from an upstream platform does not by itself establish why it was removed or grant Tessera redistribution rights.

## 3. Preservation architecture principles (proposals)

The following are architectural proposals, not finalized implementation decisions:

- Do not treat any single storage network as the sole source of truth.
- Keep artifact identity, version metadata, provenance, and integrity records independent of the storage location.
- Support multiple storage and retrieval paths where practical (potentially Filecoin, Arweave, IPFS, BitTorrent, and conventional mirrors).
- Distinguish durable storage from live retrievability. A CID, storage proof, or torrent metadata record alone does not prove that a user can retrieve a complete artifact right now.
- Track preservation health: known copies, independent operators, storage contract expiry/renewal, last integrity check, and current retrieval status.
- Avoid counting multiple providers as independent redundancy when they share the same operator or underlying infrastructure.
- Prioritize preservation guarantees for low-demand artifacts as well as popular artifacts; popularity-driven seeding alone is insufficient for long-tail preservation.

### 2.2 Accepted decision: Tessera-funded core preservation

Tessera will take ongoing financial responsibility for preserving a **curated, selected core collection of models**, including when those models have little or no download demand. The exact selection criteria, collection size, service-level promise, budget, and renewal mechanism remain open and must be defined separately.

This responsibility applies to the selected core collection only. It does not mean Tessera will fund preservation of every artifact in the Hub. Other artifacts may be preserved through user or institutional sponsorship, grants, community-operated storage providers, or other mechanisms.

This is an accepted strategic decision; it does not approve a token, a specific funding mechanism, or an implementation design.

## 4. Preservation economics: options under consideration

No funding model or token design has been approved. The following models can be combined.

### Option A — Tessera-funded core archive

Tessera pays to preserve a curated baseline collection, using project funds, revenue, grants, or sponsorships.

**Advantages:** simple to explain; enables a coherent launch collection; Tessera can prioritize important and low-demand artifacts.

**Risks:** ongoing financial liability; storage and renewal costs grow with artifact count, size, versions, and redundancy; creates dependence on Tessera's treasury and operational continuity.

### Option B — User- or institution-funded preservation

A user, lab, company, university, or other sponsor pays to preserve a particular artifact or collection for a stated period and replication level.

**Advantages:** costs are attached to the party requesting preservation; easier to price and measure; can support large datasets without making Tessera pay for everything.

**Risks:** important artifacts with no sponsor may be neglected; pricing, renewals, and long-term commitments need careful design.

### Option C — Community-operated storage providers

Independent operators offer storage and/or retrieval capacity. They are paid by customers, sponsors, or a protocol-level funding pool according to defined service terms and verifiable performance.

**Advantages:** expands capacity beyond Tessera; supports decentralization; operators can compete on price, reliability, and geography.

**Risks:** proof of storage is not identical to fast retrieval; provider independence and data availability need monitoring; incentives can be gamed unless measurements and payment rules are robust.

### Option D — Grants, institutional sponsorship, and public-good funding

Research institutions, foundations, public-interest programs, companies, or individuals sponsor preservation of collections.

**Advantages:** well suited to culturally, scientifically, or historically valuable artifacts whose social value may exceed direct commercial demand.

**Risks:** funding is episodic and competitive; grant priorities may influence what gets preserved; not a reliable sole source for recurring storage renewals.

### Option E — Token-coordinated preservation economy

A native token could potentially coordinate payments, provider rewards, collateral, or community funding.

**Potential uses:** payment for storage/retrieval; rewards for independently verified preservation; collateral or penalties for defined service failures; pooled funding for public-good archives.

**Risks:** token volatility can make storage costs unpredictable; incentives can reward low-quality or duplicate storage; Sybil attacks and fake availability are possible; token issuance can create regulatory, governance, and speculative complexity. A token does not create sustainable demand or revenue by itself.

**Status:** token use is an open research topic, not an approved requirement. Do not assume that a token is necessary for the first product or that token governance is required for decentralization.

### Option F — Hybrid, tiered preservation (recommended proposal)

Combine the models according to artifact importance and demand:

- **Core preservation tier:** Tessera-funded or sponsored baseline for a curated set of high-value artifacts, including low-demand artifacts.
- **Sponsored preservation tier:** users and institutions fund specific artifacts or collections with explicit duration and replication terms.
- **Community tier:** independent operators contribute storage and retrieval, with incentives tied to measurable service.
- **On-demand distribution tier:** popular artifacts benefit from user caches, mirrors, and BitTorrent seeding, but popularity is treated as an availability bonus rather than a preservation guarantee.

This is the current recommended direction for further investigation, not an accepted economic decision.

## 5. Datasets: strategic fit and feasibility

Datasets are a natural adjacent artifact class for Tessera because they are inputs to training, fine-tuning, evaluation, and research. Preserving model weights without preserving important training/evaluation data can leave part of the open-AI research record vulnerable to disappearance.

Hugging Face already treats models and datasets as first-class repository types, with dataset cards, metadata, version history, and dataset viewing. Its documentation describes a large dataset ecosystem and tools for inspecting and consuming datasets. This demonstrates clear user demand and familiar workflows, but also means Tessera should not add datasets merely to imitate an existing catalog.

**Proposal:** design Tessera's artifact model so datasets can become a first-class artifact type, but do not automatically commit the first release to mirroring every dataset.

Dataset preservation has distinct requirements:
- potentially very large files and many-file collections;
- dataset snapshots, splits, subsets, and configuration metadata;
- schema, format, provenance, source, and version tracking;
- privacy and personal-data risks;
- licensing and redistribution rights that may differ by component or source;
- preprocessing or conversion costs (for example, generating Parquet previews or indexes);
- deduplication and chunk-level transfer/storage efficiency.

A sensible staged approach to investigate:
1. Register and index dataset metadata and provenance.
2. Preserve dataset cards, manifests, schemas, split/configuration information, and cryptographic hashes.
3. Archive complete dataset snapshots only where rights, cost, and preservation priority justify it.
4. Add previews, filtering, streaming, and derived formats as separate capabilities, not prerequisites for basic preservation.

A dataset's metadata being public does not automatically mean its underlying files may be redistributed. Unknown or unclear licensing should be represented explicitly rather than silently treated as permissive.

## 6. Open questions

1. What qualifies a model or dataset for the Tessera-curated core archive?
2. Which artifact classes and formats are in the first release?
3. What minimum preservation promise can Tessera afford to make (duration, independent copies, retrieval target)?
4. Who pays for renewal when storage deals expire?
5. How should community operators prove storage, retrieval availability, and independence?
6. Should providers receive direct payments, token rewards, or both?
7. If a token is considered, what concrete failure does it solve that ordinary payments, sponsorship, or grants cannot?
8. How should Tessera handle takedown requests, disputed rights, sensitive datasets, and artifacts that may not be redistributed?
9. Should datasets be included in the initial user-facing Hub, or introduced after the model preservation workflow is reliable?

## 7. External references for further research

- Hugging Face Hub overview: https://huggingface.co/docs/hub/main/index
- Hugging Face dataset viewer: https://huggingface.co/docs/dataset-viewer/en/index
- Hugging Face dataset cards: https://huggingface.co/docs/hub/datasets-cards
- Hugging Face Xet storage and deduplication: https://huggingface.co/docs/hub/xet/index
- Hugging Face Xet deduplication: https://huggingface.co/docs/hub/xet/deduplication
- Filecoin storage model: https://github.com/filecoin-project/filecoin-docs/blob/main/getting-started/what-is-filecoin/storage-model.md
- Filecoin storage economics: https://lotus.filecoin.io/storage-providers/get-started/economics/
- Arweave endowment overview: https://www.arweave.com/blog/endowment-with-arweave

---

**Decision hygiene:** Only statements explicitly marked as accepted direction above should be treated as agreed. Proposals and open questions must remain visibly unresolved until the project owner approves them.


## 8. Accepted direction: Core Archive selection philosophy

The Core Archive will follow a **Balanced Preservation** approach. It should preserve a broad and representative record of open-AI development, rather than selecting only the most popular models or only models that have already been removed from upstream platforms.

When preservation candidates compete for limited Core Archive capacity, **ecosystem diversity is the preferred deciding consideration**. The collection should intentionally represent differences across, where relevant:

- domains and use cases;
- languages, including lower-resource languages;
- modalities (text, image, audio, video, multimodal, and others);
- model architectures and technical approaches;
- model sizes and resource requirements;
- research, community, and organizational origins.

Balanced Preservation also considers historical and scientific significance, technical distinctiveness, research/community value, and risk of disappearance. Popularity and current demand may inform decisions, but should not dominate the collection.

This is an accepted strategic philosophy. The following remain open and are not yet approved:
- detailed eligibility and exclusion rules;
- scoring dimensions and weights;
- diversity targets, quotas, or minimum representation rules;
- nomination, review, and appeal processes;
- periodic re-evaluation and collection expansion policy;
- how dataset preservation will fit into the same or a separate selection framework.
