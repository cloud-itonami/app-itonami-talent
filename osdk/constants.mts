export const REPO_FULL_NAME = "cloud-itonami/app-itonami-talent" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-talent-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.talentcohortregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTalent" as const;
export const ONTOLOGY_DISPLAY_NAME = "Talent Cohort Registry" as const;
export const ONTOLOGY_SUMMARY = "Self-sovereign inverse of a recruiter database where individuals register ISCO-08 profiles, identifying fields remain Signal-E2E ciphertext, public reads expose only k-anonymous cohort aggregates, and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/talent-cohort-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TalentProfile": "entityId",
  "TalentCohort": "entityId",
  "SocialPost": "entityId",
  "ActorManifest": "entityId",
  "LexiconContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-talent-profile": {
    "objectType": "TalentProfile",
    "primaryKey": "entityId"
  },
  "forget-self": {
    "objectType": "TalentProfile",
    "primaryKey": "entityId"
  },
  "recompute-cohort-aggregate": {
    "objectType": "TalentCohort",
    "primaryKey": "entityId"
  },
  "transition-social-post-state": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "validate-lexicon-contract": {
    "objectType": "LexiconContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
