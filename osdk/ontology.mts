import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";
import {
  ACTIVE_DUMPERS,
  CREDENTIAL_SOURCES,
  DEPLOY_COMMANDS,
  EXECUTION_MODES,
  OPERATION_STATUSES,
} from "./constants.mts";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

// ── ObjectTypes (5) ──────────────────────────────────────────────────────────

export const mapsBulkIngestDumper = defineObject({
  apiName: "MapsBulkIngestDumper",
  displayName: "Maps Bulk-Ingest Dumper",
  pluralDisplayName: "Maps Bulk-Ingest Dumpers",
  primaryKeyPropertyApiName: "dumperId",
  titlePropertyApiName: "dumperName",
  properties: {
    dumperId: str(),
    dumperName: str(),
    namespace: str(),
    deploymentName: str(),
    serviceFqdn: str(),
    imageRef: str(),
    manifestPath: str(),
    executionMode: str(),
    egressDefaultOff: bool(),
    credentialSource: str(),
    dryRunVerified: bool(),
    validationDigest: str(),
    status: str(),
    recordedAt: ts(),
  },
});

export const mapsCredentialContract = defineObject({
  apiName: "MapsCredentialContract",
  displayName: "Maps Credential Contract",
  pluralDisplayName: "Maps Credential Contracts",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "secretName",
  properties: {
    contractId: str(),
    secretName: str(),
    namespace: str(),
    credentialSource: str(),
    requiredKeys: str(),
    keychainProhibited: bool(),
    redactionEnforced: bool(),
    egressDefaultOff: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const mapsDeployOperation = defineObject({
  apiName: "MapsDeployOperation",
  displayName: "Maps Deploy Operation",
  pluralDisplayName: "Maps Deploy Operations",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "command",
  properties: {
    operationId: str(),
    contractId: str(),
    command: str(),
    targetDumper: str(),
    namespace: str(),
    imageRef: str(),
    executionMode: str(),
    egressDefaultOff: bool(),
    credentialSource: str(),
    dryRunVerified: bool(),
    validationDigest: str(),
    status: str(),
    planSummary: str(),
    recordedAt: ts(),
  },
});

export const mapsStaticReleaseArtifact = defineObject({
  apiName: "MapsStaticReleaseArtifact",
  displayName: "Maps Static Release Artifact",
  pluralDisplayName: "Maps Static Release Artifacts",
  primaryKeyPropertyApiName: "releaseId",
  titlePropertyApiName: "appId",
  properties: {
    releaseId: str(),
    appId: str(),
    version: str(),
    tauriVersion: str(),
    pinnedFileCount: int(),
    runtimePinSha256: str(),
    releaseManifestSha256: str(),
    cspDerived: str(),
    executionMode: str(),
    egressDefaultOff: bool(),
    credentialSource: str(),
    dryRunVerified: bool(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const mapsDataSourcePin = defineObject({
  apiName: "MapsDataSourcePin",
  displayName: "Maps Data Source Pin",
  pluralDisplayName: "Maps Data Source Pins",
  primaryKeyPropertyApiName: "pinId",
  titlePropertyApiName: "operationName",
  properties: {
    pinId: str(),
    releaseId: str(),
    operationName: str(),
    capability: str(),
    service: str(),
    endpointOrigin: str(),
    endpointPath: str(),
    cid: str(),
    artifactSha256: str(),
    upstreamSha256: str(),
    maxBytes: int(),
    consentMode: str(),
    egressDefaultOff: bool(),
    status: str(),
    recordedAt: ts(),
  },
});

// ── LinkTypes (2) ────────────────────────────────────────────────────────────

export const credentialDeployOperations = defineLink({
  apiName: "credential-deploy-operations",
  one: { object: mapsCredentialContract, metadata: { apiName: "deployOperations" } },
  toMany: { object: mapsDeployOperation, metadata: { apiName: "credentialContract" } },
  manyForeignKeyProperty: "contractId",
});

export const releaseDataSourcePins = defineLink({
  apiName: "release-data-source-pins",
  one: { object: mapsStaticReleaseArtifact, metadata: { apiName: "dataSourcePins" } },
  toMany: { object: mapsDataSourcePin, metadata: { apiName: "staticRelease" } },
  manyForeignKeyProperty: "releaseId",
});

// ── ActionTypes (7) ──────────────────────────────────────────────────────────

const deployOperationParams = {
  operationId: { customParameterType: "string" as const, required: true },
  contractId: { customParameterType: "string" as const, required: true },
  command: {
    customParameterType: "string" as const,
    required: true,
    allowedValues: oneOf(DEPLOY_COMMANDS),
  },
  targetDumper: { customParameterType: "string" as const, required: true },
  namespace: { customParameterType: "string" as const, required: true },
  imageRef: { customParameterType: "string" as const, required: true },
  executionMode: {
    customParameterType: "string" as const,
    required: true,
    allowedValues: oneOf(EXECUTION_MODES),
  },
  egressDefaultOff: { customParameterType: "boolean" as const, required: true },
  credentialSource: {
    customParameterType: "string" as const,
    required: true,
    allowedValues: oneOf(CREDENTIAL_SOURCES),
  },
  dryRunVerified: { customParameterType: "boolean" as const, required: true },
  validationDigest: { customParameterType: "string" as const, required: true },
  status: {
    customParameterType: "string" as const,
    required: true,
    allowedValues: oneOf(OPERATION_STATUSES),
  },
  planSummary: { customParameterType: "string" as const, required: true },
  recordedAt: { customParameterType: "timestamp" as const, required: true },
};

export const planDeploy = defineCreateObjectAction({
  objectType: mapsDeployOperation,
  apiName: "plan-deploy",
  displayName: "Plan Deploy",
  description:
    "Plan or record a Maps bulk-ingest deployment operation under VALIDATE_ONLY -> VALIDATE_AND_EXECUTE fail-closed governance.",
  primaryKeyOption: "userInput",
  parameterConfiguration: deployOperationParams,
});

export const planSecretsSync = defineCreateObjectAction({
  objectType: mapsCredentialContract,
  apiName: "plan-secrets-sync",
  displayName: "Plan Secrets Sync",
  description:
    "Validate and plan an ADR-0093 Credential-Card secret sync for maps-bulk-ingest without macOS Keychain access or secret leakage.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    contractId: { customParameterType: "string", required: true },
    secretName: { customParameterType: "string", required: true },
    namespace: { customParameterType: "string", required: true },
    credentialSource: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(CREDENTIAL_SOURCES),
    },
    requiredKeys: { customParameterType: "string", required: true },
    keychainProhibited: { customParameterType: "boolean", required: true },
    redactionEnforced: { customParameterType: "boolean", required: true },
    egressDefaultOff: { customParameterType: "boolean", required: true },
    dryRunVerified: { customParameterType: "boolean", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    verifiedAt: { customParameterType: "timestamp", required: true },
  },
});

export const planBuildPush = defineCreateObjectAction({
  objectType: mapsDeployOperation,
  apiName: "plan-build-push",
  displayName: "Plan Build & Push",
  description:
    "Plan or record a multi-pod maps-bulk-ingest OCI image build/push under ADR-2608130100 Green-Cross Security.",
  primaryKeyOption: "userInput",
  parameterConfiguration: deployOperationParams,
});

export const planApplyRollout = defineCreateObjectAction({
  objectType: mapsBulkIngestDumper,
  apiName: "plan-apply-rollout",
  displayName: "Plan Apply Rollout",
  description:
    "Plan or record Kubernetes deployment apply and rollout verification for a Maps bulk-ingest dumper.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    dumperId: { customParameterType: "string", required: true },
    dumperName: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(ACTIVE_DUMPERS),
    },
    namespace: { customParameterType: "string", required: true },
    deploymentName: { customParameterType: "string", required: true },
    serviceFqdn: { customParameterType: "string", required: true },
    imageRef: { customParameterType: "string", required: true },
    manifestPath: { customParameterType: "string", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    egressDefaultOff: { customParameterType: "boolean", required: true },
    credentialSource: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(CREDENTIAL_SOURCES),
    },
    dryRunVerified: { customParameterType: "boolean", required: true },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    recordedAt: { customParameterType: "timestamp", required: true },
  },
});

export const planTriggerDumper = defineCreateObjectAction({
  objectType: mapsDeployOperation,
  apiName: "plan-trigger-dumper",
  displayName: "Plan Trigger Dumper",
  description:
    "Plan or record a dumper /trigger POST operation for one or all active Maps bulk-ingest dumpers.",
  primaryKeyOption: "userInput",
  parameterConfiguration: deployOperationParams,
});

export const planTeardown = defineCreateObjectAction({
  objectType: mapsDeployOperation,
  apiName: "plan-teardown",
  displayName: "Plan Teardown",
  description:
    "Plan or record PVC-preserving teardown of maps-bulk-ingest deployments and services.",
  primaryKeyOption: "userInput",
  parameterConfiguration: deployOperationParams,
});

export const recordStaticBuildVerification = defineCreateObjectAction({
  objectType: mapsStaticReleaseArtifact,
  apiName: "record-static-build-verification",
  displayName: "Record Static Build Verification",
  description:
    "Record verification of the @itonami/maps static dist/ release manifest, vendor runtime pins, and descriptor-derived CSP.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    releaseId: { customParameterType: "string", required: true },
    appId: { customParameterType: "string", required: true },
    version: { customParameterType: "string", required: true },
    tauriVersion: { customParameterType: "string", required: true },
    pinnedFileCount: { customParameterType: "integer", required: true },
    runtimePinSha256: { customParameterType: "string", required: true },
    releaseManifestSha256: { customParameterType: "string", required: true },
    cspDerived: { customParameterType: "string", required: true },
    executionMode: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(EXECUTION_MODES),
    },
    egressDefaultOff: { customParameterType: "boolean", required: true },
    credentialSource: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(CREDENTIAL_SOURCES),
    },
    dryRunVerified: { customParameterType: "boolean", required: true },
    validationDigest: { customParameterType: "string", required: true },
    status: {
      customParameterType: "string",
      required: true,
      allowedValues: oneOf(OPERATION_STATUSES),
    },
    verifiedAt: { customParameterType: "timestamp", required: true },
  },
});
