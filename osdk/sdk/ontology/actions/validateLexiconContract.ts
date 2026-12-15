import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateLexiconContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractVersion: {
      displayName: 'ContractVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    lexiconName: {
      displayName: 'LexiconName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lexiconNamespace: {
      displayName: 'LexiconNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaValidated: {
      displayName: 'SchemaValidated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Runs schema validation against the canonical Datom schema and marks the contract as validated.
   */
  export interface Params {
    readonly contractVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lexiconName: ActionParam.PrimitiveType<'string'>;

    readonly lexiconNamespace: ActionParam.PrimitiveType<'string'>;

    readonly schemaValidated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs schema validation against the canonical Datom schema and marks the contract as validated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateLexiconContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateLexiconContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs schema validation against the canonical Datom schema and marks the contract as validated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} lexiconName
 * @param {ActionParam.PrimitiveType<"string">} lexiconNamespace
 * @param {ActionParam.PrimitiveType<"boolean">} [schemaValidated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateLexiconContract extends ActionDefinition<validateLexiconContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateLexiconContract';
    description: 'Runs schema validation against the canonical Datom schema and marks the contract as validated.';
    displayName: 'Validate Lexicon Contract';
    modifiedEntities: {
      LexiconContract: {
        created: true;
        modified: false;
      };
    };
    parameters: validateLexiconContract.ParamsDefinition;
    rid: 'ri.action.validate-lexicon-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-lexicon-contract';

    signatures: validateLexiconContract.Signatures;
  };
  apiName: 'validateLexiconContract';
  type: 'action';
  unsanitizedApiName: 'validate-lexicon-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateLexiconContract: validateLexiconContract = {
  apiName: 'validateLexiconContract',
  type: 'action',
  unsanitizedApiName: 'validate-lexicon-contract',
  osdkMetadata: $osdkMetadata,
};
