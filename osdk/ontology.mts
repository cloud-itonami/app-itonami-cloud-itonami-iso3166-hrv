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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-hrv under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An already-incorporated business entity seeking to enter the Croatian public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    registrationNumber: str(),
    incorporationDate: ts(),
    euMemberState: str(),
    isForeignInvestment: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementProcedure = defineObject({
  apiName: "ProcurementProcedure",
  displayName: "Public Procurement Procedure",
  pluralDisplayName: "Public Procurement Procedures",
  description: "A Croatian public-procurement tender or procedure that an operator may bid on.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    cpvCode: str(),
    issuingAuthority: str(),
    publicationDate: ts(),
    deadlineDate: ts(),
    estimatedValueEur: dbl(),
    procedureType: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A regulatory obligation the operator must satisfy to participate in a procurement procedure or maintain market-entry status.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    legalBasis: str(),
    obligationCategory: str(),
    isFulfilled: bool(),
    dueDate: ts(),
    severity: str(),
    entityId: str(),
    changeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignInvestmentApproval = defineObject({
  apiName: "ForeignInvestmentApproval",
  displayName: "Foreign Investment Approval",
  pluralDisplayName: "Foreign Investment Approvals",
  description: "An approval record under Zakon o provjeri stranih ulaganja (NN 136/2025) implementing EU Regulation 2019/452.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    status: str(),
    submissionDate: ts(),
    decisionDate: ts(),
    securityScreeningRequired: bool(),
    reviewingMinistry: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the operator's market-entry journey, tracked through the governor workflow.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    governorOverride: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A monitored regulatory change affecting Croatian market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    changeDescription: str(),
    effectiveDate: ts(),
    affectedObligations: int(),
    sourcePublication: str(),
    isMonitored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorProcurementParticipation = defineLink({
  apiName: "operatorProcurementParticipation",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementParticipations",
      displayName: "procurementParticipations",
      pluralDisplayName: "procurementParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementProcedure,
    metadata: {
      apiName: "participatingOperator",
      displayName: "participatingOperator",
      pluralDisplayName: "participatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorComplianceObligations = defineLink({
  apiName: "operatorComplianceObligations",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "complianceObligations",
      displayName: "complianceObligations",
      pluralDisplayName: "complianceObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "boundOperator",
      displayName: "boundOperator",
      pluralDisplayName: "boundOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorForeignInvestmentApproval = defineLink({
  apiName: "operatorForeignInvestmentApproval",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "foreignInvestmentApprovals",
      displayName: "foreignInvestmentApprovals",
      pluralDisplayName: "foreignInvestmentApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignInvestmentApproval,
    metadata: {
      apiName: "applicantOperator",
      displayName: "applicantOperator",
      pluralDisplayName: "applicantOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorMarketEntryPhases = defineLink({
  apiName: "operatorMarketEntryPhases",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "marketEntryPhases",
      displayName: "marketEntryPhases",
      pluralDisplayName: "marketEntryPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phaseOperator",
      displayName: "phaseOperator",
      pluralDisplayName: "phaseOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryChangeAffectsObligation = defineLink({
  apiName: "regulatoryChangeAffectsObligation",
  one: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "affectedObligationsViaRegulatoryChangeAffectsObligation",
      displayName: "affectedObligationsViaRegulatoryChangeAffectsObligation",
      pluralDisplayName: "affectedObligationsViaRegulatoryChangeAffectsObligation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceChange",
      displayName: "sourceChange",
      pluralDisplayName: "sourceChange",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "changeId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Register a new market-entry operator entity with Croatian OIB and EU member-state details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    registrationNumber: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitForeignInvestmentApproval = defineCreateObjectAction({
  objectType: objForeignInvestmentApproval,
  apiName: "submit-foreign-investment-approval",
  displayName: "Submit Foreign Investment Approval",
  description: "Submit a foreign investment approval application under NN 136/2025 for an operator entity.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    status: reqStr(),
    submissionDate: reqTs(),
    decisionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transition a market-entry phase to the next status, subject to compliance governor approval.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfill Compliance Obligation",
  description: "Mark a compliance obligation as fulfilled and record the evidence.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    legalBasis: reqStr(),
    obligationCategory: reqStr(),
    isFulfilled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMonitorRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "monitor-regulatory-change",
  displayName: "Monitor Regulatory Change",
  description: "Register and activate monitoring for a new regulatory change affecting compliance obligations.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    changeDescription: reqStr(),
    effectiveDate: reqTs(),
    affectedObligations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
