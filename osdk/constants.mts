export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const CREDENTIAL_SOURCES = ["credential-card-env", "injected-keystore", "none"] as const;
export type CredentialSource = (typeof CREDENTIAL_SOURCES)[number];

export const DEPLOY_COMMANDS = [
  "build",
  "secrets",
  "apply",
  "trigger",
  "status",
  "logs",
  "teardown",
  "help",
] as const;
export type DeployCommand = (typeof DEPLOY_COMMANDS)[number];

export const ACTIVE_DUMPERS = [
  "wikidata",
  "wikipedia",
  "osm-planet",
  "geonames",
  "gtfs-jp",
  "gtfs-rt",
  "openflights",
  "ferry-routes",
] as const;
export type ActiveDumper = (typeof ACTIVE_DUMPERS)[number];

export const OPERATION_STATUSES = [
  "planned",
  "validated",
  "executed",
  "blocked",
  "verified",
] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];
