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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-emi under ADR-2608130100 and ADR-0093.",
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

export const objEmoneyIssuance = defineObject({
  apiName: "EmoneyIssuance",
  displayName: "E-Money Issuance Record",
  pluralDisplayName: "E-Money Issuance Records",
  description: "A single e-money issuance event tracked through the EMI-LLM actor pipeline, representing the creation of digital monetary units backed by fiat reserves.",
  primaryKeyPropertyApiName: "issuanceId",
  titlePropertyApiName: "issuanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    issuanceId: str(),
    amount: dbl(),
    currencyCode: str(),
    issuanceTimestamp: ts(),
    reserveRatio: dbl(),
    governorApproved: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWalletCustody = defineObject({
  apiName: "WalletCustody",
  displayName: "Wallet Custody Account",
  pluralDisplayName: "Wallet Custody Accounts",
  description: "A custody record for an e-money wallet, tracking balance, safeguarding status, and lifecycle state within the EMI actor graph.",
  primaryKeyPropertyApiName: "walletId",
  titlePropertyApiName: "walletId",
  implementsInterfaces: interfaceMapping,
  properties: {
    walletId: str(),
    balance: dbl(),
    safeguardingStatus: str(),
    openedAt: ts(),
    isActive: bool(),
    custodianEntity: str(),
    issuanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryCompliance = defineObject({
  apiName: "RegulatoryCompliance",
  displayName: "Regulatory Compliance Checkpoint",
  pluralDisplayName: "Regulatory Compliance Checkpoints",
  description: "A compliance checkpoint record produced by the EMIGovernor during the supervised superstep loop, validating jurisdictional requirements.",
  primaryKeyPropertyApiName: "complianceId",
  titlePropertyApiName: "complianceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceId: str(),
    jurisdiction: str(),
    checklistVersion: str(),
    passedAt: ts(),
    isCompliant: bool(),
    riskScore: dbl(),
    issuanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorPhase = defineObject({
  apiName: "ActorPhase",
  displayName: "Actor Phase Transition",
  pluralDisplayName: "Actor Phase Transitions",
  description: "A state transition record in the langgraph StateGraph lifecycle, tracking the EMI-LLM actor through supervised supersteps.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    enteredAt: ts(),
    completedAt: ts(),
    interruptCount: int(),
    checkpointId: str(),
    complianceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only entry in the audit ledger, recording every governed action taken by the EMI actor or its governor.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    recordedAt: ts(),
    actorId: str(),
    governorVerdict: str(),
    immutable: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRegistry = defineObject({
  apiName: "OperatorRegistry",
  displayName: "Licensed Operator Registry",
  pluralDisplayName: "Licensed Operator Registrys",
  description: "A registry entry for a qualified, licensed operator authorized to fork, deploy, and run the EMI business blueprint.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    licenseNumber: str(),
    registeredAt: ts(),
    deploymentRegion: str(),
    isAuthorized: bool(),
    blueprintVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssuanceToWallet = defineLink({
  apiName: "issuanceToWallet",
  one: {
    object: objEmoneyIssuance,
    metadata: {
      apiName: "issuanceRecords",
      displayName: "issuanceRecords",
      pluralDisplayName: "issuanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWalletCustody,
    metadata: {
      apiName: "walletAccount",
      displayName: "walletAccount",
      pluralDisplayName: "walletAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issuanceId",
});

export const linkIssuanceToCompliance = defineLink({
  apiName: "issuanceToCompliance",
  one: {
    object: objEmoneyIssuance,
    metadata: {
      apiName: "issuanceRecordsViaIssuanceToCompliance",
      displayName: "issuanceRecordsViaIssuanceToCompliance",
      pluralDisplayName: "issuanceRecordsViaIssuanceToCompliance",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryCompliance,
    metadata: {
      apiName: "complianceCheckpoint",
      displayName: "complianceCheckpoint",
      pluralDisplayName: "complianceCheckpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issuanceId",
});

export const linkPhaseToAudit = defineLink({
  apiName: "phaseToAudit",
  one: {
    object: objActorPhase,
    metadata: {
      apiName: "phaseTransitions",
      displayName: "phaseTransitions",
      pluralDisplayName: "phaseTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkOperatorToIssuance = defineLink({
  apiName: "operatorToIssuance",
  one: {
    object: objOperatorRegistry,
    metadata: {
      apiName: "operatorRecords",
      displayName: "operatorRecords",
      pluralDisplayName: "operatorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmoneyIssuance,
    metadata: {
      apiName: "issuanceEvent",
      displayName: "issuanceEvent",
      pluralDisplayName: "issuanceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkComplianceToPhase = defineLink({
  apiName: "complianceToPhase",
  one: {
    object: objRegulatoryCompliance,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorPhase,
    metadata: {
      apiName: "phaseTransition",
      displayName: "phaseTransition",
      pluralDisplayName: "phaseTransition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "complianceId",
});

export const actionIssueEMoney = defineCreateObjectAction({
  objectType: objEmoneyIssuance,
  apiName: "issue-e-money",
  displayName: "Issue E-Money",
  description: "Initiate a new e-money issuance event through the EMI-LLM actor pipeline, subject to EMIGovernor approval and reserve ratio validation.",
  status: "active",
  parameterConfiguration: {
    issuanceId: reqStr(),
    amount: reqDbl(),
    currencyCode: reqStr(),
    issuanceTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenWalletCustody = defineCreateObjectAction({
  objectType: objWalletCustody,
  apiName: "open-wallet-custody",
  displayName: "Open Wallet Custody",
  description: "Create a new e-money wallet custody account with safeguarding classification and assign it to a licensed custodian entity.",
  status: "active",
  parameterConfiguration: {
    walletId: reqStr(),
    balance: reqDbl(),
    safeguardingStatus: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceCheck = defineCreateObjectAction({
  objectType: objRegulatoryCompliance,
  apiName: "run-compliance-check",
  displayName: "Run Compliance Check",
  description: "Execute a jurisdictional compliance checkpoint using the LLM advisor to draft and validate the evidence checklist.",
  status: "active",
  parameterConfiguration: {
    complianceId: reqStr(),
    jurisdiction: reqStr(),
    checklistVersion: reqStr(),
    passedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceActorPhase = defineCreateObjectAction({
  objectType: objActorPhase,
  apiName: "advance-actor-phase",
  displayName: "Advance Actor Phase",
  description: "Transition the langgraph StateGraph actor to the next supervised superstep, creating an in-memory checkpoint for recovery.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Record an immutable append-only entry in the audit ledger capturing the governed action, actor identity, and governor verdict.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    recordedAt: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperator = defineCreateObjectAction({
  objectType: objOperatorRegistry,
  apiName: "register-operator",
  displayName: "Register Operator",
  description: "Register a qualified, licensed operator in the registry to authorize them to fork, deploy, and run the EMI business blueprint.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    licenseNumber: reqStr(),
    registeredAt: reqTs(),
    deploymentRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
