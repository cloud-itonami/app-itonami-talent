import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TalentCohort } from './TalentCohort.js';
import type { SocialPost } from './SocialPost.js';
import type { LexiconContract } from './LexiconContract.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TalentProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptedIdentifyingFields'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'iscoCode'
    | 'iscoTitle'
    | 'profileActive'
    | 'registrationTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorProfile: $SingleLinkAccessor<SocialPost>;
    readonly cohortMembers: TalentCohort.ObjectSet;
    readonly governingContract: $SingleLinkAccessor<LexiconContract>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncryptedIdentifyingFields'
     */
    readonly encryptedIdentifyingFields: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoTitle'
     */
    readonly iscoTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfileActive'
     */
    readonly profileActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationTimestamp'
     */
    readonly registrationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TalentProfile, TalentProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TalentProfile.Props = keyof TalentProfile.Props,
  > = $Osdk.Instance<TalentProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TalentProfile.Props = keyof TalentProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TalentProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TalentProfile';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TalentProfile.ObjectSet;
    props: TalentProfile.Props;
    linksType: TalentProfile.Links;
    strictProps: TalentProfile.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TalentProfile';
    description: 'Self-sovereign ISCO-08 workforce classification record owned by the individual registrant.';
    displayName: 'Talent Profile';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authorProfile: $ObjectMetadata.Link<SocialPost, false>;
      cohortMembers: $ObjectMetadata.Link<TalentCohort, true>;
      governingContract: $ObjectMetadata.Link<LexiconContract, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncryptedIdentifyingFields'
       */
      encryptedIdentifyingFields: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoTitle'
       */
      iscoTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileActive'
       */
      profileActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationTimestamp'
       */
      registrationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TalentProfile';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TalentProfile = {
  type: 'object',
  apiName: 'TalentProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TalentProfile',
  },
} satisfies TalentProfile & { internalDoNotUseMetadata: { rid: string } } as TalentProfile;
