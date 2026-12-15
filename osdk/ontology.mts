import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-talent under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTalentProfile = defineObject({
  apiName: "TalentProfile",
  displayName: "Talent Profile",
  pluralDisplayName: "Talent Profiles",
  description: "Self-sovereign ISCO-08 workforce classification record owned by the individual registrant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    iscoTitle: str(),
    encryptedIdentifyingFields: str(),
    registrationTimestamp: ts(),
    profileActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTalentCohort = defineObject({
  apiName: "TalentCohort",
  displayName: "Talent Cohort",
  pluralDisplayName: "Talent Cohorts",
  description: "K-anonymous aggregate grouping of talent profiles sharing a common ISCO classification or demographic attribute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cohortLabel: str(),
    aggregateCount: int(),
    iscoGroupCode: str(),
    lastAggregationTimestamp: ts(),
    publiclyReadable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "Dry-run social behavior artifact managed via a state machine for registry-adjacent communication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    stateMachineState: str(),
    dryRun: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Wire-format manifest defining the actor boundary, identity, and dependency contracts for the talent repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    repositorySlug: str(),
    manifestVersion: str(),
    dependenciesHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconContract = defineObject({
  apiName: "LexiconContract",
  displayName: "Lexicon Contract",
  pluralDisplayName: "Lexicon Contracts",
  description: "Canonical lexicon contract definition governing profile and cohort Datom schemas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconNamespace: str(),
    lexiconName: str(),
    contractVersion: str(),
    schemaValidated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileBelongsToCohort = defineLink({
  apiName: "profileBelongsToCohort",
  one: {
    object: objTalentProfile,
    metadata: {
      apiName: "cohortMembers",
      displayName: "cohortMembers",
      pluralDisplayName: "cohortMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentCohort,
    metadata: {
      apiName: "cohort",
      displayName: "cohort",
      pluralDisplayName: "cohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostAuthoredByProfile = defineLink({
  apiName: "socialPostAuthoredByProfile",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "authoredPosts",
      displayName: "authoredPosts",
      pluralDisplayName: "authoredPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentProfile,
    metadata: {
      apiName: "authorProfile",
      displayName: "authorProfile",
      pluralDisplayName: "authorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLexiconContractGovernsCohort = defineLink({
  apiName: "lexiconContractGovernsCohort",
  one: {
    object: objLexiconContract,
    metadata: {
      apiName: "governedCohorts",
      displayName: "governedCohorts",
      pluralDisplayName: "governedCohorts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentCohort,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestDeclaresLexicon = defineLink({
  apiName: "actorManifestDeclaresLexicon",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "declaredLexicons",
      displayName: "declaredLexicons",
      pluralDisplayName: "declaredLexicons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconContract,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLexiconContractGovernsProfile = defineLink({
  apiName: "lexiconContractGovernsProfile",
  one: {
    object: objLexiconContract,
    metadata: {
      apiName: "governedProfiles",
      displayName: "governedProfiles",
      pluralDisplayName: "governedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentProfile,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTalentProfile = defineCreateObjectAction({
  objectType: objTalentProfile,
  apiName: "register-talent-profile",
  displayName: "Register Talent Profile",
  description: "Creates a new self-sovereign ISCO-08 profile record with identifying fields encrypted via Signal-E2E.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    iscoTitle: reqStr(),
    encryptedIdentifyingFields: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionForgetSelf = defineCreateObjectAction({
  objectType: objTalentProfile,
  apiName: "forget-self",
  displayName: "Forget Self",
  description: "Performs a hard GDPR Article 17 deletion of the registrant's profile, removing all identifying data and ciphertext.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    iscoTitle: reqStr(),
    encryptedIdentifyingFields: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeCohortAggregate = defineCreateObjectAction({
  objectType: objTalentCohort,
  apiName: "recompute-cohort-aggregate",
  displayName: "Recompute Cohort Aggregate",
  description: "Recalculates the k-anonymous aggregate count and updates the last aggregation timestamp for a cohort.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cohortLabel: reqStr(),
    aggregateCount: reqInt(),
    iscoGroupCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advances a social post through its state machine (e.g., from draft to dry-run-dispatched).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    stateMachineState: reqStr(),
    dryRun: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateLexiconContract = defineCreateObjectAction({
  objectType: objLexiconContract,
  apiName: "validate-lexicon-contract",
  displayName: "Validate Lexicon Contract",
  description: "Runs schema validation against the canonical Datom schema and marks the contract as validated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lexiconNamespace: reqStr(),
    lexiconName: reqStr(),
    contractVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
