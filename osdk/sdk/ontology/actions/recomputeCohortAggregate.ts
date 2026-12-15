import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeCohortAggregate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregateCount: {
      displayName: 'AggregateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cohortLabel: {
      displayName: 'CohortLabel';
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
    iscoGroupCode: {
      displayName: 'IscoGroupCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAggregationTimestamp: {
      displayName: 'LastAggregationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    publiclyReadable: {
      displayName: 'PubliclyReadable';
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
   * Recalculates the k-anonymous aggregate count and updates the last aggregation timestamp for a cohort.
   */
  export interface Params {
    readonly aggregateCount: ActionParam.PrimitiveType<'integer'>;

    readonly cohortLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoGroupCode: ActionParam.PrimitiveType<'string'>;

    readonly lastAggregationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly publiclyReadable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the k-anonymous aggregate count and updates the last aggregation timestamp for a cohort.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeCohortAggregate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeCohortAggregate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the k-anonymous aggregate count and updates the last aggregation timestamp for a cohort.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} aggregateCount
 * @param {ActionParam.PrimitiveType<"string">} cohortLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoGroupCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAggregationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [publiclyReadable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeCohortAggregate extends ActionDefinition<recomputeCohortAggregate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeCohortAggregate';
    description: 'Recalculates the k-anonymous aggregate count and updates the last aggregation timestamp for a cohort.';
    displayName: 'Recompute Cohort Aggregate';
    modifiedEntities: {
      TalentCohort: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeCohortAggregate.ParamsDefinition;
    rid: 'ri.action.recompute-cohort-aggregate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-cohort-aggregate';

    signatures: recomputeCohortAggregate.Signatures;
  };
  apiName: 'recomputeCohortAggregate';
  type: 'action';
  unsanitizedApiName: 'recompute-cohort-aggregate';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeCohortAggregate: recomputeCohortAggregate = {
  apiName: 'recomputeCohortAggregate',
  type: 'action',
  unsanitizedApiName: 'recompute-cohort-aggregate',
  osdkMetadata: $osdkMetadata,
};
