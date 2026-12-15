import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRepairOperation {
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
    executionStatus: {
      displayName: 'ExecutionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionTimestamp: {
      displayName: 'ExecutionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postRepairTestDeviation: {
      displayName: 'PostRepairTestDeviation';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    roboticsDispatched: {
      displayName: 'RoboticsDispatched';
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
   * Dispatch the approved repair operation to the physical machinery via the actor node.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionStatus: ActionParam.PrimitiveType<'string'>;

    readonly executionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly postRepairTestDeviation: ActionParam.PrimitiveType<'double'>;

    readonly roboticsDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch the approved repair operation to the physical machinery via the actor node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRepairOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRepairOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch the approved repair operation to the physical machinery via the actor node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [executionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"double">} postRepairTestDeviation
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsDispatched]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRepairOperation extends ActionDefinition<executeRepairOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRepairOperation';
    description: 'Dispatch the approved repair operation to the physical machinery via the actor node.';
    displayName: 'Execute Repair Operation';
    modifiedEntities: {
      RepairActor: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRepairOperation.ParamsDefinition;
    rid: 'ri.action.execute-repair-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-repair-operation';

    signatures: executeRepairOperation.Signatures;
  };
  apiName: 'executeRepairOperation';
  type: 'action';
  unsanitizedApiName: 'execute-repair-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRepairOperation: executeRepairOperation = {
  apiName: 'executeRepairOperation',
  type: 'action',
  unsanitizedApiName: 'execute-repair-operation',
  osdkMetadata: $osdkMetadata,
};
