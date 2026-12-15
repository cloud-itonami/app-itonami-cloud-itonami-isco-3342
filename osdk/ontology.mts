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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3342 under ADR-2608130100 and ADR-0093.",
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

export const objCaseFile = defineObject({
  apiName: "CaseFile",
  displayName: "Case File",
  pluralDisplayName: "Case Files",
  description: "A legal matter record managed by the secretarial practice, containing intake metadata, docketing status, and document references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterNumber: str(),
    docketStatus: str(),
    intakeDate: ts(),
    attorneyProvenance: str(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentRecord = defineObject({
  apiName: "DocumentRecord",
  displayName: "Document Record",
  pluralDisplayName: "Document Records",
  description: "A filed document or exhibit associated with a case file, tracked through the intake and filing pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    filingDate: ts(),
    pageCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocketEntry = defineObject({
  apiName: "DocketEntry",
  displayName: "Docket Entry",
  pluralDisplayName: "Docket Entrys",
  description: "A timestamped entry in the court or practice docket, recording filings, deadlines, and procedural events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventDescription: str(),
    deadlineDate: ts(),
    isDeadlineMissed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule enforced by the LegalSecretaryGovernor to gate actor decisions, including hard invariants and escalation thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyType: str(),
    isHardInvariant: bool(),
    evaluationWeight: dbl(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorRun = defineObject({
  apiName: "ActorRun",
  displayName: "Actor Run",
  pluralDisplayName: "Actor Runs",
  description: "A single execution of the LegalSecretaryActor state graph, tracking the pipeline stage and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentStage: str(),
    startedAt: ts(),
    completedAt: ts(),
    outcomeStatus: str(),
    retryCount: int(),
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
  description: "An immutable, append-only record of a governance decision or state transition for compliance and traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseFileContainsDocument = defineLink({
  apiName: "caseFileContainsDocument",
  one: {
    object: objCaseFile,
    metadata: {
      apiName: "documentRecords",
      displayName: "documentRecords",
      pluralDisplayName: "documentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentRecord,
    metadata: {
      apiName: "caseFile",
      displayName: "caseFile",
      pluralDisplayName: "caseFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseFileHasDocketEntries = defineLink({
  apiName: "caseFileHasDocketEntries",
  one: {
    object: objCaseFile,
    metadata: {
      apiName: "docketEntries",
      displayName: "docketEntries",
      pluralDisplayName: "docketEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocketEntry,
    metadata: {
      apiName: "caseFile",
      displayName: "caseFile",
      pluralDisplayName: "caseFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRunEvaluatedByPolicy = defineLink({
  apiName: "actorRunEvaluatedByPolicy",
  one: {
    object: objActorRun,
    metadata: {
      apiName: "appliedPolicies",
      displayName: "appliedPolicies",
      pluralDisplayName: "appliedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "actorRuns",
      displayName: "actorRuns",
      pluralDisplayName: "actorRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorRunProducedAuditEntry = defineLink({
  apiName: "actorRunProducedAuditEntry",
  one: {
    object: objActorRun,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "actorRuns",
      displayName: "actorRuns",
      pluralDisplayName: "actorRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentRecordLinkedToDocketEntry = defineLink({
  apiName: "documentRecordLinkedToDocketEntry",
  one: {
    object: objDocumentRecord,
    metadata: {
      apiName: "docketEntries",
      displayName: "docketEntries",
      pluralDisplayName: "docketEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocketEntry,
    metadata: {
      apiName: "documentRecords",
      displayName: "documentRecords",
      pluralDisplayName: "documentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeCaseFile = defineCreateObjectAction({
  objectType: objCaseFile,
  apiName: "intake-case-file",
  displayName: "Intake Case File",
  description: "Create a new case file record from incoming matter information, triggering the actor pipeline intake stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterNumber: reqStr(),
    docketStatus: reqStr(),
    intakeDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDocumentRecord = defineCreateObjectAction({
  objectType: objDocumentRecord,
  apiName: "file-document-record",
  displayName: "File Document Record",
  description: "Register a new document against a case file and initiate integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    filingDate: reqTs(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCaseFile = defineCreateObjectAction({
  objectType: objCaseFile,
  apiName: "escalate-case-file",
  displayName: "Escalate Case File",
  description: "Flag a case file for human-in-the-loop review when the governor detects a hard invariant violation or escalation threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterNumber: reqStr(),
    docketStatus: reqStr(),
    intakeDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "commit-actor-run",
  displayName: "Commit Actor Run",
  description: "Finalize an actor run that passed all governor gates, writing the outcome to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentStage: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldActorRun = defineCreateObjectAction({
  objectType: objActorRun,
  apiName: "hold-actor-run",
  displayName: "Hold Actor Run",
  description: "Place an actor run in hold state when a hard invariant is violated, preventing further pipeline progression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentStage: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Mark an audit ledger entry as immutable to prevent post-hoc modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
