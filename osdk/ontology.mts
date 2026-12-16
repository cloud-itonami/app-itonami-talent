import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTalentProfile = defineObject({
  apiName: "TalentProfile",
  displayName: "Talent Profile",
  pluralDisplayName: "Talent Profiles",
  description: "Self-sovereign ISCO-08 workforce classification record owned by the registering individual; identifying fields remain Signal-E2E ciphertext.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    iscoTitle: str(),
    registrationTimestamp: ts(),
    profileActive: bool(),
    ciphertextDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTalentCohort = defineObject({
  apiName: "TalentCohort",
  displayName: "Talent Cohort",
  pluralDisplayName: "Talent Cohorts",
  description: "K-anonymous aggregate grouping of TalentProfiles by ISCO code; public reads expose only aggregate counts and no individual records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    memberCount: int(),
    aggregateScore: dbl(),
    lastRecomputed: ts(),
    cohortActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "Dry-run social behavior artifact governed by a state machine; supports AT Protocol compatibility identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postState: str(),
    contentDigest: str(),
    atProtocolUri: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconContract = defineObject({
  apiName: "LexiconContract",
  displayName: "Lexicon Contract",
  pluralDisplayName: "Lexicon Contracts",
  description: "Canonical lexicon contract binding schema.edn and kotoba/schema.edn to the OSDK ontology; validates structural conformance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractNamespace: str(),
    contractVersion: str(),
    lastValidated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Self-sovereign actor boundary definition derived from manifest.edn, identity.edn, and dependencies.edn; owns the DID and Radicle identity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    radicleNodeId: str(),
    manifestActive: bool(),
    registeredAt: ts(),
    dependencyCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileBelongsToCohort = defineLink({
  apiName: "profileBelongsToCohort",
  one: {
    object: objTalentProfile,
    metadata: {
      apiName: "cohortMembership",
      displayName: "cohortMembership",
      pluralDisplayName: "cohortMembership",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentCohort,
    metadata: {
      apiName: "cohortMembers",
      displayName: "cohortMembers",
      pluralDisplayName: "cohortMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCohortGovernsSocialPost = defineLink({
  apiName: "cohortGovernsSocialPost",
  one: {
    object: objTalentCohort,
    metadata: {
      apiName: "governedPosts",
      displayName: "governedPosts",
      pluralDisplayName: "governedPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "governingCohort",
      displayName: "governingCohort",
      pluralDisplayName: "governingCohort",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLexiconContractValidatesProfile = defineLink({
  apiName: "lexiconContractValidatesProfile",
  one: {
    object: objLexiconContract,
    metadata: {
      apiName: "validatedProfiles",
      displayName: "validatedProfiles",
      pluralDisplayName: "validatedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentProfile,
    metadata: {
      apiName: "validatingContract",
      displayName: "validatingContract",
      pluralDisplayName: "validatingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestOwnsCohort = defineLink({
  apiName: "actorManifestOwnsCohort",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "ownedCohorts",
      displayName: "ownedCohorts",
      pluralDisplayName: "ownedCohorts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentCohort,
    metadata: {
      apiName: "owningManifest",
      displayName: "owningManifest",
      pluralDisplayName: "owningManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestGovernsLexicon = defineLink({
  apiName: "actorManifestGovernsLexicon",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "governedLexicons",
      displayName: "governedLexicons",
      pluralDisplayName: "governedLexicons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconContract,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "talentCohortRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "talentCohortRegistryGovernedRecords",
      displayName: "talentCohortRegistryGovernedRecords",
      pluralDisplayName: "talentCohortRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "talentCohortRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "talentCohortRegistryDomainItems",
      displayName: "talentCohortRegistryDomainItems",
      pluralDisplayName: "talentCohortRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTalentProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterTalentProfile = defineCreateObjectAction({
  objectType: objTalentProfile,
  apiName: "register-talent-profile",
  displayName: "Register Talent Profile",
  description: "Registers a new self-sovereign ISCO-08 workforce profile; identifying fields are encrypted via Signal-E2E before persistence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    iscoTitle: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Performs a hard GDPR Article 17 deletion of the profile owner's record, removing all identifying data and ciphertext digests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    iscoTitle: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Recalculates k-anonymous aggregate metrics for a cohort, enforcing minimum member count thresholds before exposure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    memberCount: reqInt(),
    aggregateScore: reqDbl(),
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
  description: "Advances a social post through its state machine (draft → published → archived) with egress posture validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postState: reqStr(),
    contentDigest: reqStr(),
    atProtocolUri: reqStr(),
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
  description: "Runs structural validation of the lexicon contract against schema.edn and kotoba/schema.edn, producing a validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractNamespace: reqStr(),
    contractVersion: reqStr(),
    lastValidated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
