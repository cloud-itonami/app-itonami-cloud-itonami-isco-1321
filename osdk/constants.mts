export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-132-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manufacturingfloormanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manufacturing Floor Management" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 1321 (Manufacturing Managers): plan production runs, assign a shop-floor robot to material-handling and assembly-assist tasks, and quality-check output under an independent Manufa" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/manufacturing-floor-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionRun": "runId",
  "ShopFloorRobot": "robotId",
  "ManufacturingPhase": "phaseId",
  "QualityCheckRecord": "checkId",
  "FloorGovernorDirective": "directiveId",
  "OperatorIdentity": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-production-run": {
    "objectType": "ProductionRun",
    "primaryKey": "runId"
  },
  "assign-robot-to-phase": {
    "objectType": "ShopFloorRobot",
    "primaryKey": "robotId"
  },
  "record-quality-check": {
    "objectType": "QualityCheckRecord",
    "primaryKey": "checkId"
  },
  "issue-governor-directive": {
    "objectType": "FloorGovernorDirective",
    "primaryKey": "directiveId"
  },
  "verify-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
