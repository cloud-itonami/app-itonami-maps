import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMapsBulkIngestDumper = defineObject({
  apiName: "MapsBulkIngestDumper",
  displayName: "Maps Bulk-Ingest Dumper",
  pluralDisplayName: "Maps Bulk-Ingest Dumpers",
  description: "A Python-based dumper/consumer pipeline that extracts spatial data from upstream sources and feeds it into the Itonami Maps tile-server subsystem.",
  primaryKeyPropertyApiName: "dumperId",
  titlePropertyApiName: "dumperId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dumperId: str(),
    dumperName: str(),
    namespace: str(),
    deploymentName: str(),
    serviceFqdn: str(),
    imageRef: str(),
    manifestPath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMapsCredentialContract = defineObject({
  apiName: "MapsCredentialContract",
  displayName: "Maps Credential Contract",
  pluralDisplayName: "Maps Credential Contracts",
  description: "A governed contract defining which secrets a subsystem may consume, enforcing redaction and prohibiting keychain storage.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    secretName: str(),
    namespace: str(),
    credentialSource: str(),
    requiredKeys: str(),
    keychainProhibited: bool(),
    redactionEnforced: bool(),
    dumperId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMapsTileServerDeployment = defineObject({
  apiName: "MapsTileServerDeployment",
  displayName: "Maps Tile Server Deployment",
  pluralDisplayName: "Maps Tile Server Deployments",
  description: "A Cloudflare Worker deployment serving map tiles from the maps-tile-server subsystem, migrated to ClojureScript per ADR-2606290000.",
  primaryKeyPropertyApiName: "deploymentId",
  titlePropertyApiName: "deploymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deploymentId: str(),
    workerName: str(),
    fqdn: str(),
    runtimeTarget: str(),
    kotobaIngressPending: bool(),
    tileFormat: str(),
    cacheTtlSeconds: int(),
    artifactId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMapsPlaceDataset = defineObject({
  apiName: "MapsPlaceDataset",
  displayName: "Maps Place Dataset",
  pluralDisplayName: "Maps Place Datasets",
  description: "A geographic place dataset used by the Itonami Maps application, such as places-50m.json or world-110m.json, with digest pinning for offline integrity.",
  primaryKeyPropertyApiName: "datasetId",
  titlePropertyApiName: "datasetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datasetId: str(),
    datasetName: str(),
    filePath: str(),
    resolution: str(),
    featureCount: int(),
    digestSha256: str(),
    offlineBundled: bool(),
    deploymentId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMapsBasemapArtifact = defineObject({
  apiName: "MapsBasemapArtifact",
  displayName: "Maps Basemap Artifact",
  pluralDisplayName: "Maps Basemap Artifacts",
  description: "A prepared basemap artifact produced by the prepare-basemap.mts build script, used as the background layer in the Tauri maps application.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactName: str(),
    sourceProjection: str(),
    zoomLevelMin: int(),
    zoomLevelMax: int(),
    tileSizePx: int(),
    preparedByScript: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMapsTauriAppBuild = defineObject({
  apiName: "MapsTauriAppBuild",
  displayName: "Maps Tauri App Build",
  pluralDisplayName: "Maps Tauri App Builds",
  description: "A build record for the Tauri v3 desktop and mobile application, tracking platform targets, icon generation, and Rust/Tauri configuration.",
  primaryKeyPropertyApiName: "buildId",
  titlePropertyApiName: "buildId",
  implementsInterfaces: interfaceMapping,
  properties: {
    buildId: str(),
    buildVersion: str(),
    targetPlatform: str(),
    rustToolchainVersion: str(),
    tauriVersion: str(),
    iconSetComplete: bool(),
    androidMinSdk: int(),
    datasetId: str(),
    artifactId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDumperConsumesCredential = defineLink({
  apiName: "dumperConsumesCredential",
  one: {
    object: objMapsBulkIngestDumper,
    metadata: {
      apiName: "credentialContracts",
      displayName: "credentialContracts",
      pluralDisplayName: "credentialContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsCredentialContract,
    metadata: {
      apiName: "dumpers",
      displayName: "dumpers",
      pluralDisplayName: "dumpers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dumperId",
});

export const linkTileServerServesDataset = defineLink({
  apiName: "tileServerServesDataset",
  one: {
    object: objMapsTileServerDeployment,
    metadata: {
      apiName: "servedDatasets",
      displayName: "servedDatasets",
      pluralDisplayName: "servedDatasets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsPlaceDataset,
    metadata: {
      apiName: "tileServers",
      displayName: "tileServers",
      pluralDisplayName: "tileServers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "deploymentId",
});

export const linkBasemapFeedsTileServer = defineLink({
  apiName: "basemapFeedsTileServer",
  one: {
    object: objMapsBasemapArtifact,
    metadata: {
      apiName: "tileServerDeployments",
      displayName: "tileServerDeployments",
      pluralDisplayName: "tileServerDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsTileServerDeployment,
    metadata: {
      apiName: "basemapArtifacts",
      displayName: "basemapArtifacts",
      pluralDisplayName: "basemapArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkDatasetBundledInBuild = defineLink({
  apiName: "datasetBundledInBuild",
  one: {
    object: objMapsPlaceDataset,
    metadata: {
      apiName: "appBuilds",
      displayName: "appBuilds",
      pluralDisplayName: "appBuilds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsTauriAppBuild,
    metadata: {
      apiName: "datasets",
      displayName: "datasets",
      pluralDisplayName: "datasets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "datasetId",
});

export const linkBuildIncludesBasemap = defineLink({
  apiName: "buildIncludesBasemap",
  one: {
    object: objMapsBasemapArtifact,
    metadata: {
      apiName: "appBuilds",
      displayName: "appBuilds",
      pluralDisplayName: "appBuilds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsTauriAppBuild,
    metadata: {
      apiName: "basemapArtifacts",
      displayName: "basemapArtifacts",
      pluralDisplayName: "basemapArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMapsOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMapsOntologyGovernedRecords",
      displayName: "itonamiMapsOntologyGovernedRecords",
      pluralDisplayName: "itonamiMapsOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsBulkIngestDumper,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiMapsOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMapsOntologyDomainItems",
      displayName: "itonamiMapsOntologyDomainItems",
      pluralDisplayName: "itonamiMapsOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMapsBulkIngestDumper,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyDumperDryRun = defineCreateObjectAction({
  objectType: objMapsBulkIngestDumper,
  apiName: "verify-dumper-dry-run",
  displayName: "Verify Dumper Dry Run",
  description: "Marks a bulk-ingest dumper as dry-run verified after successful validation, updating the dryRunVerified flag and recording the validation digest.",
  status: "active",
  parameterConfiguration: {
    dumperId: reqStr(),
    dumperName: reqStr(),
    namespace: reqStr(),
    deploymentName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateCredentialContract = defineCreateObjectAction({
  objectType: objMapsCredentialContract,
  apiName: "rotate-credential-contract",
  displayName: "Rotate Credential Contract",
  description: "Records a credential rotation event, updating the lastRotatedAt timestamp and resetting the rotation interval counter.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    secretName: reqStr(),
    namespace: reqStr(),
    credentialSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateTileServerDeployment = defineCreateObjectAction({
  objectType: objMapsTileServerDeployment,
  apiName: "activate-tile-server-deployment",
  displayName: "Activate Tile Server Deployment",
  description: "Marks a tile-server deployment as active, recording the deployment timestamp and enabling tile serving.",
  status: "active",
  parameterConfiguration: {
    deploymentId: reqStr(),
    workerName: reqStr(),
    fqdn: reqStr(),
    runtimeTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncPlaceDataset = defineCreateObjectAction({
  objectType: objMapsPlaceDataset,
  apiName: "sync-place-dataset",
  displayName: "Sync Place Dataset",
  description: "Records a dataset synchronization event, updating the lastSyncedAt timestamp and verifying the digest against the pinned value.",
  status: "active",
  parameterConfiguration: {
    datasetId: reqStr(),
    datasetName: reqStr(),
    filePath: reqStr(),
    resolution: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrepareBasemapArtifact = defineCreateObjectAction({
  objectType: objMapsBasemapArtifact,
  apiName: "prepare-basemap-artifact",
  displayName: "Prepare Basemap Artifact",
  description: "Marks a basemap artifact as prepared and ready for offline bundling, computing and storing the SHA-256 digest.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    artifactName: reqStr(),
    sourceProjection: reqStr(),
    zoomLevelMin: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeTauriAppBuild = defineCreateObjectAction({
  objectType: objMapsTauriAppBuild,
  apiName: "finalize-tauri-app-build",
  displayName: "Finalize Tauri App Build",
  description: "Marks a Tauri app build as finalized, verifying icon completeness and recording the build completion timestamp.",
  status: "active",
  parameterConfiguration: {
    buildId: reqStr(),
    buildVersion: reqStr(),
    targetPlatform: reqStr(),
    rustToolchainVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
