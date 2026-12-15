import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveHydraulicPressureWork {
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
    escalationLevel: {
      displayName: 'EscalationLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceDecision: {
      displayName: 'GovernanceDecision';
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
    governanceTimestamp: {
      displayName: 'GovernanceTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    invariantCheckResult: {
      displayName: 'InvariantCheckResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Gate and approve hydraulic pressure repair work after invariant checks pass and human-approval interrupt resolves.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceDecision: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly humanApprovalRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly invariantCheckResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Gate and approve hydraulic pressure repair work after invariant checks pass and human-approval interrupt resolves.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveHydraulicPressureWork.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveHydraulicPressureWork.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Gate and approve hydraulic pressure repair work after invariant checks pass and human-approval interrupt resolves.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [escalationLevel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceDecision
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [governanceTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} humanApprovalRequired
 * @param {ActionParam.PrimitiveType<"string">} invariantCheckResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveHydraulicPressureWork extends ActionDefinition<approveHydraulicPressureWork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveHydraulicPressureWork';
    description: 'Gate and approve hydraulic pressure repair work after invariant checks pass and human-approval interrupt resolves.';
    displayName: 'Approve Hydraulic Pressure Work';
    modifiedEntities: {
      MachineryRepairGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveHydraulicPressureWork.ParamsDefinition;
    rid: 'ri.action.approve-hydraulic-pressure-work';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-hydraulic-pressure-work';

    signatures: approveHydraulicPressureWork.Signatures;
  };
  apiName: 'approveHydraulicPressureWork';
  type: 'action';
  unsanitizedApiName: 'approve-hydraulic-pressure-work';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveHydraulicPressureWork: approveHydraulicPressureWork = {
  apiName: 'approveHydraulicPressureWork',
  type: 'action',
  unsanitizedApiName: 'approve-hydraulic-pressure-work',
  osdkMetadata: $osdkMetadata,
};
