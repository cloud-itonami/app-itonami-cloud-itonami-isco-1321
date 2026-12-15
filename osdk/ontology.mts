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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1321 under ADR-2608130100 and ADR-0093.",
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

export const objProductionRun = defineObject({
  apiName: "ProductionRun",
  displayName: "Production Run",
  pluralDisplayName: "Production Runs",
  description: "A planned manufacturing run on the shop floor, scoped to a product and a time window.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    productCode: str(),
    plannedQuantity: int(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    robotId: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopFloorRobot = defineObject({
  apiName: "ShopFloorRobot",
  displayName: "Shop-Floor Robot",
  pluralDisplayName: "Shop-Floor Robots",
  description: "An autonomous shop-floor robot capable of material handling, assembly assist, and quality scanning.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    batteryLevel: dbl(),
    lastCalibration: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingPhase = defineObject({
  apiName: "ManufacturingPhase",
  displayName: "Manufacturing Phase",
  pluralDisplayName: "Manufacturing Phases",
  description: "A discrete phase within a production run, such as material staging, assembly, or quality inspection.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    estimatedDurationMinutes: int(),
    isSafetyCritical: bool(),
    runId: str(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityCheckRecord = defineObject({
  apiName: "QualityCheckRecord",
  displayName: "Quality Check Record",
  pluralDisplayName: "Quality Check Records",
  description: "A record of a quality inspection event performed on output from a production run.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    inspectorType: str(),
    defectCount: int(),
    passRate: dbl(),
    checkedAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorGovernorDirective = defineObject({
  apiName: "FloorGovernorDirective",
  displayName: "Floor Governor Directive",
  pluralDisplayName: "Floor Governor Directives",
  description: "A directive issued by the Manufacturing Floor Governor to gate, approve, or block a proposed action.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    actionLevel: str(),
    disposition: str(),
    issuedAt: ts(),
    requiresHumanSignOff: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A verified human operator identity authorized to interact with the manufacturing floor system.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    iscoCode: str(),
    lastActive: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunContainsPhase = defineLink({
  apiName: "runContainsPhase",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingPhase,
    metadata: {
      apiName: "parentRun",
      displayName: "parentRun",
      pluralDisplayName: "parentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRobotAssignedToRun = defineLink({
  apiName: "robotAssignedToRun",
  one: {
    object: objShopFloorRobot,
    metadata: {
      apiName: "assignedRuns",
      displayName: "assignedRuns",
      pluralDisplayName: "assignedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkRunHasQualityCheck = defineLink({
  apiName: "runHasQualityCheck",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "qualityChecks",
      displayName: "qualityChecks",
      pluralDisplayName: "qualityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityCheckRecord,
    metadata: {
      apiName: "parentRun",
      displayName: "parentRun",
      pluralDisplayName: "parentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkGovernorIssuedDirective = defineLink({
  apiName: "governorIssuedDirective",
  one: {
    object: objFloorGovernorDirective,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingPhase,
    metadata: {
      apiName: "directive",
      displayName: "directive",
      pluralDisplayName: "directive",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const linkOperatorAuthorizedForRun = defineLink({
  apiName: "operatorAuthorizedForRun",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "authorizedRuns",
      displayName: "authorizedRuns",
      pluralDisplayName: "authorizedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionInitiateProductionRun = defineCreateObjectAction({
  objectType: objProductionRun,
  apiName: "initiate-production-run",
  displayName: "Initiate Production Run",
  description: "Create and schedule a new production run with planned quantity and time window.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    productCode: reqStr(),
    plannedQuantity: reqInt(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotToPhase = defineCreateObjectAction({
  objectType: objShopFloorRobot,
  apiName: "assign-robot-to-phase",
  displayName: "Assign Robot to Phase",
  description: "Dispatch a shop-floor robot to execute a specific manufacturing phase within a run.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    batteryLevel: reqDbl(),
    lastCalibration: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityCheck = defineCreateObjectAction({
  objectType: objQualityCheckRecord,
  apiName: "record-quality-check",
  displayName: "Record Quality Check",
  description: "Log the results of a quality inspection including defect count and pass rate.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    inspectorType: reqStr(),
    defectCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objFloorGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Emit a gating directive from the Manufacturing Floor Governor to approve, block, or defer an action.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    actionLevel: reqStr(),
    disposition: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "verify-operator-identity",
  displayName: "Verify Operator Identity",
  description: "Confirm and activate a human operator identity for floor system access.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    displayName: reqStr(),
    iscoCode: reqStr(),
    lastActive: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
