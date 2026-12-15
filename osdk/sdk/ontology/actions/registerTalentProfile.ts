import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTalentProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    encryptedIdentifyingFields: {
      displayName: 'EncryptedIdentifyingFields';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iscoTitle: {
      displayName: 'IscoTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileActive: {
      displayName: 'ProfileActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new self-sovereign ISCO-08 profile record with identifying fields encrypted via Signal-E2E.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedIdentifyingFields: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly iscoTitle: ActionParam.PrimitiveType<'string'>;

    readonly profileActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new self-sovereign ISCO-08 profile record with identifying fields encrypted via Signal-E2E.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTalentProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTalentProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new self-sovereign ISCO-08 profile record with identifying fields encrypted via Signal-E2E.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptedIdentifyingFields
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} iscoTitle
 * @param {ActionParam.PrimitiveType<"boolean">} [profileActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTalentProfile extends ActionDefinition<registerTalentProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTalentProfile';
    description: 'Creates a new self-sovereign ISCO-08 profile record with identifying fields encrypted via Signal-E2E.';
    displayName: 'Register Talent Profile';
    modifiedEntities: {
      TalentProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTalentProfile.ParamsDefinition;
    rid: 'ri.action.register-talent-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-talent-profile';

    signatures: registerTalentProfile.Signatures;
  };
  apiName: 'registerTalentProfile';
  type: 'action';
  unsanitizedApiName: 'register-talent-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTalentProfile: registerTalentProfile = {
  apiName: 'registerTalentProfile',
  type: 'action',
  unsanitizedApiName: 'register-talent-profile',
  osdkMetadata: $osdkMetadata,
};
