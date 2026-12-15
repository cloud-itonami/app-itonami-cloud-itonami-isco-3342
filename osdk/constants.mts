export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3342" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-334-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalsecretaryisco3342" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3342" as const;
export const ONTOLOGY_DISPLAY_NAME = "Legal Secretary Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent legal secretarial practice managing case-file intake, docketing, and document coordination under a governor-gated actor pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/legal-secretary-isco-3342-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseFile": "entityId",
  "DocumentRecord": "entityId",
  "DocketEntry": "entityId",
  "GovernorPolicy": "entityId",
  "ActorRun": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-case-file": {
    "objectType": "CaseFile",
    "primaryKey": "entityId"
  },
  "file-document-record": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "escalate-case-file": {
    "objectType": "CaseFile",
    "primaryKey": "entityId"
  },
  "commit-actor-run": {
    "objectType": "ActorRun",
    "primaryKey": "entityId"
  },
  "hold-actor-run": {
    "objectType": "ActorRun",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
