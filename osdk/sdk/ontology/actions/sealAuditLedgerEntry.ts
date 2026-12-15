import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approverIdentity: {
      displayName: 'ApproverIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditChainIndex: {
      displayName: 'AuditChainIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionHash: {
      displayName: 'DecisionHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerTimestamp: {
      displayName: 'LedgerTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Mark a governance audit ledger entry as immutable and append to the audit chain.
   */
  export interface Params {
    readonly approverIdentity: ActionParam.PrimitiveType<'string'>;

    readonly auditChainIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionHash: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a governance audit ledger entry as immutable and append to the audit chain.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a governance audit ledger entry as immutable and append to the audit chain.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approverIdentity
 * @param {ActionParam.PrimitiveType<"integer">} [auditChainIndex]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionHash
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} ledgerTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealAuditLedgerEntry extends ActionDefinition<sealAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealAuditLedgerEntry';
    description: 'Mark a governance audit ledger entry as immutable and append to the audit chain.';
    displayName: 'Seal Audit Ledger Entry';
    modifiedEntities: {
      GovernanceAuditLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: sealAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.seal-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-audit-ledger-entry';

    signatures: sealAuditLedgerEntry.Signatures;
  };
  apiName: 'sealAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'seal-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealAuditLedgerEntry: sealAuditLedgerEntry = {
  apiName: 'sealAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'seal-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
