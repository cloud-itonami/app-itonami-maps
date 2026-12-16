export const REPO_FULL_NAME = "cloud-itonami/app-itonami-maps" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-maps-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimapsontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMaps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Maps Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami Maps spatial-intelligence platform covering bulk-ingest dumpers, credential contracts, tile-server deployments, place datasets, and basemap artifacts across the Tauri desktop/" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiMapsOntologyToRepositoryAnchor",
    "fromObject": "MapsBulkIngestDumper",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiMapsOntologyToCanonicalParent",
    "fromObject": "MapsBulkIngestDumper",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 16 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-maps-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MapsBulkIngestDumper": "dumperId",
  "MapsCredentialContract": "contractId",
  "MapsTileServerDeployment": "deploymentId",
  "MapsPlaceDataset": "datasetId",
  "MapsBasemapArtifact": "artifactId",
  "MapsTauriAppBuild": "buildId"
} as const;
export const ACTION_BINDINGS = {
  "verify-dumper-dry-run": {
    "objectType": "MapsBulkIngestDumper",
    "primaryKey": "dumperId"
  },
  "rotate-credential-contract": {
    "objectType": "MapsCredentialContract",
    "primaryKey": "contractId"
  },
  "activate-tile-server-deployment": {
    "objectType": "MapsTileServerDeployment",
    "primaryKey": "deploymentId"
  },
  "sync-place-dataset": {
    "objectType": "MapsPlaceDataset",
    "primaryKey": "datasetId"
  },
  "prepare-basemap-artifact": {
    "objectType": "MapsBasemapArtifact",
    "primaryKey": "artifactId"
  },
  "finalize-tauri-app-build": {
    "objectType": "MapsTauriAppBuild",
    "primaryKey": "buildId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
