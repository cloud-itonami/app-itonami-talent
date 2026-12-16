<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-talent — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-talent-v1`
- **Display Name**: Talent Cohort Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `talentCohortRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `talentCohortRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `TalentProfile` (PK: `entityId`) — Self-sovereign ISCO-08 workforce classification record owned by the registering individual; identifying fields remain Signal-E2E ciphertext.
- `TalentCohort` (PK: `entityId`) — K-anonymous aggregate grouping of TalentProfiles by ISCO code; public reads expose only aggregate counts and no individual records.
- `SocialPost` (PK: `entityId`) — Dry-run social behavior artifact governed by a state machine; supports AT Protocol compatibility identifiers.
- `LexiconContract` (PK: `entityId`) — Canonical lexicon contract binding schema.edn and kotoba/schema.edn to the OSDK ontology; validates structural conformance.
- `ActorManifest` (PK: `entityId`) — Self-sovereign actor boundary definition derived from manifest.edn, identity.edn, and dependencies.edn; owns the DID and Radicle identity.
