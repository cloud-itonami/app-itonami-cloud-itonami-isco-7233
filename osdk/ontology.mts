import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRepairEquipment = defineObject({
  apiName: "RepairEquipment",
  displayName: "Repair Equipment",
  pluralDisplayName: "Repair Equipments",
  description: "A registered piece of agricultural or industrial machinery eligible for repair under ISCO-08 7233.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineType: str(),
    registeredApprovedParts: str(),
    testDeviationCeiling: dbl(),
    lastServiceDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairAdvisor = defineObject({
  apiName: "RepairAdvisor",
  displayName: "Repair Advisor",
  pluralDisplayName: "Repair Advisors",
  description: "The langgraph advisor node that proposes diagnostic findings and replacement actions for machinery repair.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    diagnosticFinding: str(),
    proposedReplacementPart: str(),
    proposedTestDeviation: dbl(),
    confidenceScore: dbl(),
    advisoryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineryRepairGovernor = defineObject({
  apiName: "MachineryRepairGovernor",
  displayName: "Machinery Repair Governor",
  pluralDisplayName: "Machinery Repair Governors",
  description: "The langgraph governor node that gates repair actions against hard invariants: approved-part membership and test-deviation ceiling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governanceDecision: str(),
    invariantCheckResult: str(),
    humanApprovalRequired: bool(),
    governanceTimestamp: ts(),
    escalationLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairActor = defineObject({
  apiName: "RepairActor",
  displayName: "Repair Actor",
  pluralDisplayName: "Repair Actors",
  description: "The langgraph actor node that executes or queues the approved repair operation on the physical machinery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    executionStatus: str(),
    postRepairTestDeviation: dbl(),
    roboticsDispatched: bool(),
    executionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovedPartRegistry = defineObject({
  apiName: "ApprovedPartRegistry",
  displayName: "Approved Part Registry",
  pluralDisplayName: "Approved Part Registrys",
  description: "The canonical registry of authorized replacement parts for each equipment class, enforcing no-counterfeit policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partIdentifier: str(),
    partCategory: str(),
    isAuthorized: bool(),
    registrationDate: ts(),
    supplyChainSource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceAuditLedger = defineObject({
  apiName: "GovernanceAuditLedger",
  displayName: "Governance Audit Ledger",
  pluralDisplayName: "Governance Audit Ledgers",
  description: "Immutable audit trail of all governance decisions, invariant checks, and human-approval interrupts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionHash: str(),
    approverIdentity: str(),
    ledgerTimestamp: ts(),
    isImmutable: bool(),
    auditChainIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEquipmentHasAdvisor = defineLink({
  apiName: "equipmentHasAdvisor",
  one: {
    object: objRepairEquipment,
    metadata: {
      apiName: "advisoryRecords",
      displayName: "advisoryRecords",
      pluralDisplayName: "advisoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairAdvisor,
    metadata: {
      apiName: "equipmentRecord",
      displayName: "equipmentRecord",
      pluralDisplayName: "equipmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorGatedByGovernor = defineLink({
  apiName: "advisorGatedByGovernor",
  one: {
    object: objRepairAdvisor,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineryRepairGovernor,
    metadata: {
      apiName: "advisorRecord",
      displayName: "advisorRecord",
      pluralDisplayName: "advisorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDispatchesActor = defineLink({
  apiName: "governorDispatchesActor",
  one: {
    object: objMachineryRepairGovernor,
    metadata: {
      apiName: "actorRecords",
      displayName: "actorRecords",
      pluralDisplayName: "actorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairActor,
    metadata: {
      apiName: "governorRecord",
      displayName: "governorRecord",
      pluralDisplayName: "governorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentUsesApprovedPart = defineLink({
  apiName: "equipmentUsesApprovedPart",
  one: {
    object: objRepairEquipment,
    metadata: {
      apiName: "approvedPartRecords",
      displayName: "approvedPartRecords",
      pluralDisplayName: "approvedPartRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovedPartRegistry,
    metadata: {
      apiName: "equipmentRecord",
      displayName: "equipmentRecord",
      pluralDisplayName: "equipmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceLoggedToLedger = defineLink({
  apiName: "governanceLoggedToLedger",
  one: {
    object: objMachineryRepairGovernor,
    metadata: {
      apiName: "ledgerRecords",
      displayName: "ledgerRecords",
      pluralDisplayName: "ledgerRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceAuditLedger,
    metadata: {
      apiName: "governorRecord",
      displayName: "governorRecord",
      pluralDisplayName: "governorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveLiftOperation = defineCreateObjectAction({
  objectType: objMachineryRepairGovernor,
  apiName: "approve-lift-operation",
  displayName: "Approve Lift Operation",
  description: "Gate and approve a lift-assist robot operation after verifying approved-part membership and test-deviation ceiling invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governanceDecision: reqStr(),
    invariantCheckResult: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHydraulicPressureWork = defineCreateObjectAction({
  objectType: objMachineryRepairGovernor,
  apiName: "approve-hydraulic-pressure-work",
  displayName: "Approve Hydraulic Pressure Work",
  description: "Gate and approve hydraulic pressure repair work after invariant checks pass and human-approval interrupt resolves.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governanceDecision: reqStr(),
    invariantCheckResult: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterApprovedPart = defineCreateObjectAction({
  objectType: objApprovedPartRegistry,
  apiName: "register-approved-part",
  displayName: "Register Approved Part",
  description: "Add a new part identifier to the approved-parts registry for a given equipment class.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partIdentifier: reqStr(),
    partCategory: reqStr(),
    isAuthorized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRepairOperation = defineCreateObjectAction({
  objectType: objRepairActor,
  apiName: "execute-repair-operation",
  displayName: "Execute Repair Operation",
  description: "Dispatch the approved repair operation to the physical machinery via the actor node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    executionStatus: reqStr(),
    postRepairTestDeviation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objGovernanceAuditLedger,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Mark a governance audit ledger entry as immutable and append to the audit chain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionHash: reqStr(),
    approverIdentity: reqStr(),
    ledgerTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
