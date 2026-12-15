export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-emi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-emi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.emiissuancegovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiEmi" as const;
export const ONTOLOGY_DISPLAY_NAME = "EMI Issuance & Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for electronic money institution operations covering e-money issuance, wallet custody, regulatory compliance, and LLM-supervised actor lifecycle management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/emi-issuance-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EmoneyIssuance": "issuanceId",
  "WalletCustody": "walletId",
  "RegulatoryCompliance": "complianceId",
  "ActorPhase": "phaseId",
  "AuditLedgerEntry": "entryId",
  "OperatorRegistry": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "issue-e-money": {
    "objectType": "EmoneyIssuance",
    "primaryKey": "issuanceId"
  },
  "open-wallet-custody": {
    "objectType": "WalletCustody",
    "primaryKey": "walletId"
  },
  "run-compliance-check": {
    "objectType": "RegulatoryCompliance",
    "primaryKey": "complianceId"
  },
  "advance-actor-phase": {
    "objectType": "ActorPhase",
    "primaryKey": "phaseId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "register-operator": {
    "objectType": "OperatorRegistry",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
