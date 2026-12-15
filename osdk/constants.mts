export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-hrv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166hrv" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Hrv" as const;
export const ONTOLOGY_DISPLAY_NAME = "Croatia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating public-procurement registration, foreign-investment approval, and EU single-market compliance for operators entering the Croatian market under ISO 3166 HRV." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-hrv-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementProcedure": "procedureId",
  "ComplianceObligation": "obligationId",
  "ForeignInvestmentApproval": "approvalId",
  "MarketEntryPhase": "phaseId",
  "RegulatoryChange": "changeId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "submit-foreign-investment-approval": {
    "objectType": "ForeignInvestmentApproval",
    "primaryKey": "approvalId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "monitor-regulatory-change": {
    "objectType": "RegulatoryChange",
    "primaryKey": "changeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
