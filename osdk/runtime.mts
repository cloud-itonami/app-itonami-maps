import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createClient, type Client } from "@osdk/client";
import {
  ACTIVE_DUMPERS,
  CREDENTIAL_SOURCES,
  DEPLOY_COMMANDS,
  OPERATION_STATUSES,
  type ExecutionMode,
} from "./constants.mts";
import {
  $Actions,
  $Objects,
  $ontologyRid,
  planApplyRollout,
  planBuildPush,
  planDeploy,
  planSecretsSync,
  planTeardown,
  planTriggerDumper,
  recordStaticBuildVerification,
} from "./generated/dist/index.js";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const DEFAULT_DESCRIPTOR_PATH = join(repoRoot, "app", "src", "descriptor.json");
export const ONTOLOGY_API_NAME = "app-itonami-maps";
export const ONTOLOGY_RID = $ontologyRid;

export const MAPS_IMAGE_REF = "ghcr.io/etzhayyim/maps-bulk-ingest:1.2.0";
export const MAPS_NAMESPACE = "maps-bulk-ingest";
export const MAPS_SECRET_NAME = "maps-bulk-ingest-credentials";

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;
const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ValidationCriterion = {
  configuredFailureMessage?: string;
  result: "VALID" | "INVALID";
};

export type FoundryValidationResult = {
  result: "VALID" | "INVALID";
  submissionCriteria: ValidationCriterion[];
  parameters: Record<
    string,
    {
      result: "VALID" | "INVALID";
      evaluatedConstraints: Array<{ type: string; failureMessage?: string }>;
      required: boolean;
    }
  >;
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export type StoreSnapshot = {
  objects: Record<string, Record<string, StoredObject>>;
};

export type ActionBinding = {
  kind: "upsert";
  objectType:
    | "MapsBulkIngestDumper"
    | "MapsCredentialContract"
    | "MapsDeployOperation"
    | "MapsStaticReleaseArtifact";
  primaryKey: string;
};

export const ACTION_BINDINGS = {
  "plan-deploy": {
    kind: "upsert",
    objectType: "MapsDeployOperation",
    primaryKey: "operationId",
  },
  "plan-secrets-sync": {
    kind: "upsert",
    objectType: "MapsCredentialContract",
    primaryKey: "contractId",
  },
  "plan-build-push": {
    kind: "upsert",
    objectType: "MapsDeployOperation",
    primaryKey: "operationId",
  },
  "plan-apply-rollout": {
    kind: "upsert",
    objectType: "MapsBulkIngestDumper",
    primaryKey: "dumperId",
  },
  "plan-trigger-dumper": {
    kind: "upsert",
    objectType: "MapsDeployOperation",
    primaryKey: "operationId",
  },
  "plan-teardown": {
    kind: "upsert",
    objectType: "MapsDeployOperation",
    primaryKey: "operationId",
  },
  "record-static-build-verification": {
    kind: "upsert",
    objectType: "MapsStaticReleaseArtifact",
    primaryKey: "releaseId",
  },
} as const satisfies Record<string, ActionBinding>;

export type ActionApiName = keyof typeof ACTION_BINDINGS;

export function assertSafeEndpoint(endpointUrl: string): URL {
  const parsed = new URL(endpointUrl);
  const host = parsed.hostname.toLowerCase();
  if (FORBIDDEN_HOST_RE.test(host)) {
    throw new Error(`OSDK_FORBIDDEN_HOST: ${host}`);
  }
  if (host !== "127.0.0.1" && host !== "localhost" && host !== "::1" && host !== "[::1]") {
    throw new Error(`OSDK_NON_LOOPBACK_REFUSED: ${endpointUrl}`);
  }
  if (parsed.port === "8788") {
    throw new Error("OSDK_RESERVED_PORT_8788_REFUSED: never bind or mutate Yataverse OSDK port 8788");
  }
  return parsed;
}

export function assertNoForbiddenHost(value: string, fieldName: string): void {
  if (FORBIDDEN_HOST_RE.test(value)) {
    throw new Error(`FORBIDDEN_GFTD_HOST in ${fieldName}: ${value}`);
  }
}

function canonicalizeValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => canonicalizeValue(item));
  }
  if (value !== null && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const child = (value as Record<string, unknown>)[key];
      if (child !== undefined) {
        sorted[key] = canonicalizeValue(child);
      }
    }
    return sorted;
  }
  return value;
}

export function computeActionDigest(actionApiName: string, parameters: Record<string, unknown>): string {
  const normalized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(parameters)) {
    // Exclude executionMode, dryRunVerified, validationDigest, and status so a VALIDATE_ONLY dry-run
    // binds directly to the subsequent VALIDATE_AND_EXECUTE submission for the same operational payload.
    if (
      key === "executionMode" ||
      key === "dryRunVerified" ||
      key === "validationDigest" ||
      key === "status"
    ) {
      continue;
    }
    if (value !== undefined) {
      normalized[key] = value;
    }
  }
  const canonical = JSON.stringify({
    actionApiName,
    parameters: canonicalizeValue(normalized),
  });
  return createHash("sha256").update(canonical).digest("hex");
}

function validateDomainParameters(
  actionApiName: string,
  params: Record<string, unknown>,
  mode: ExecutionMode,
): string[] {
  const failures: string[] = [];
  const str = (key: string) => (typeof params[key] === "string" ? (params[key] as string) : "");
  const num = (key: string) => (typeof params[key] === "number" ? (params[key] as number) : Number.NaN);

  const executionMode = str("executionMode");
  if (executionMode !== "VALIDATE_ONLY" && executionMode !== "VALIDATE_AND_EXECUTE") {
    failures.push(`executionMode must be VALIDATE_ONLY or VALIDATE_AND_EXECUTE (got "${executionMode}")`);
  }
  if (executionMode !== mode) {
    failures.push(`executionMode parameter "${executionMode}" must match Foundry apply mode "${mode}"`);
  }

  // ADR-2608130100 Green-Cross Security: fail-closed when egressDefaultOff is not strictly true.
  if (params.egressDefaultOff !== true) {
    failures.push("GREEN_CROSS_VIOLATION: egressDefaultOff must be true (ADR-2608130100)");
  }

  // ADR-0093 Credential Cards: fail-closed on prohibited macOS Keychain or unknown credential sources.
  const credentialSource = str("credentialSource");
  if (!CREDENTIAL_SOURCES.includes(credentialSource as (typeof CREDENTIAL_SOURCES)[number])) {
    failures.push(
      `CREDENTIAL_CARD_VIOLATION: credentialSource "${credentialSource}" is not allowed (ADR-0093)`,
    );
  }

  const status = str("status");
  if (!OPERATION_STATUSES.includes(status as (typeof OPERATION_STATUSES)[number])) {
    failures.push(`invalid status "${status}"`);
  }

  if (mode === "VALIDATE_AND_EXECUTE") {
    if (params.dryRunVerified !== true) {
      failures.push("DRY_RUN_REQUIRED: dryRunVerified must be true for VALIDATE_AND_EXECUTE");
    }
    const validationDigest = str("validationDigest");
    if (!SHA256_HEX_RE.test(validationDigest)) {
      failures.push("VALIDATION_DIGEST_INVALID: validationDigest must be 64 lowercase hex chars");
    }
  }

  // Guard every string parameter against forbidden *.gftd.* hosts and plaintext secret leakage.
  for (const [key, val] of Object.entries(params)) {
    if (typeof val !== "string") continue;
    if (FORBIDDEN_HOST_RE.test(val)) {
      failures.push(`FORBIDDEN_GFTD_HOST in parameter "${key}"`);
    }
    for (const pattern of SECRET_LEAK_PATTERNS) {
      if (pattern.re.test(val)) {
        failures.push(`SECRET_LEAK_BLOCKED(${pattern.name}) in parameter "${key}" (ADR-0093)`);
      }
    }
  }

  if (
    actionApiName === "plan-deploy" ||
    actionApiName === "plan-build-push" ||
    actionApiName === "plan-trigger-dumper" ||
    actionApiName === "plan-teardown"
  ) {
    if (!str("operationId").trim()) failures.push("operationId is required");
    if (!str("contractId").trim()) failures.push("contractId is required");
    const cmd = str("command");
    if (!DEPLOY_COMMANDS.includes(cmd as (typeof DEPLOY_COMMANDS)[number])) {
      failures.push(`unsupported deploy command "${cmd}"`);
    }
    if (actionApiName === "plan-build-push" && cmd !== "build") {
      failures.push(`plan-build-push requires command="build" (got "${cmd}")`);
    }
    if (actionApiName === "plan-trigger-dumper" && cmd !== "trigger") {
      failures.push(`plan-trigger-dumper requires command="trigger" (got "${cmd}")`);
    }
    if (actionApiName === "plan-teardown" && cmd !== "teardown") {
      failures.push(`plan-teardown requires command="teardown" (got "${cmd}")`);
    }
    const targetDumper = str("targetDumper");
    if (
      targetDumper !== "all" &&
      targetDumper !== "none" &&
      !ACTIVE_DUMPERS.includes(targetDumper as (typeof ACTIVE_DUMPERS)[number])
    ) {
      failures.push(`unsupported targetDumper "${targetDumper}"`);
    }
    if (str("namespace") !== MAPS_NAMESPACE) {
      failures.push(`namespace must be "${MAPS_NAMESPACE}"`);
    }
    if (!str("imageRef").startsWith("ghcr.io/etzhayyim/maps-bulk-ingest:")) {
      failures.push("imageRef must target ghcr.io/etzhayyim/maps-bulk-ingest:<tag>");
    }
    if (!str("planSummary").trim()) failures.push("planSummary is required");
  } else if (actionApiName === "plan-secrets-sync") {
    if (!str("contractId").trim()) failures.push("contractId is required");
    if (str("secretName") !== MAPS_SECRET_NAME) {
      failures.push(`secretName must be "${MAPS_SECRET_NAME}"`);
    }
    if (str("namespace") !== MAPS_NAMESPACE) {
      failures.push(`namespace must be "${MAPS_NAMESPACE}"`);
    }
    if (params.keychainProhibited !== true) {
      failures.push("ADR_0093_VIOLATION: keychainProhibited must be true");
    }
    if (params.redactionEnforced !== true) {
      failures.push("ADR_0093_VIOLATION: redactionEnforced must be true");
    }
    if (credentialSource === "none") {
      failures.push("plan-secrets-sync requires credential-card-env or injected-keystore");
    }
    const keys = str("requiredKeys")
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    for (const reqKey of ["DATABASE_URL", "B2_ACCESS_KEY_ID", "B2_SECRET_ACCESS_KEY"]) {
      if (!keys.includes(reqKey)) {
        failures.push(`requiredKeys missing "${reqKey}"`);
      }
    }
  } else if (actionApiName === "plan-apply-rollout") {
    if (!str("dumperId").trim()) failures.push("dumperId is required");
    const dumperName = str("dumperName");
    if (!ACTIVE_DUMPERS.includes(dumperName as (typeof ACTIVE_DUMPERS)[number])) {
      failures.push(`unsupported dumperName "${dumperName}"`);
    }
    if (str("namespace") !== MAPS_NAMESPACE) {
      failures.push(`namespace must be "${MAPS_NAMESPACE}"`);
    }
    if (str("deploymentName") !== `bulk-ingest-${dumperName}`) {
      failures.push(`deploymentName must be "bulk-ingest-${dumperName}"`);
    }
    if (str("serviceFqdn") !== `bulk-ingest-${dumperName}.${MAPS_NAMESPACE}.svc.cluster.local`) {
      failures.push(
        `serviceFqdn must be "bulk-ingest-${dumperName}.${MAPS_NAMESPACE}.svc.cluster.local"`,
      );
    }
    if (!str("imageRef").startsWith("ghcr.io/etzhayyim/maps-bulk-ingest:")) {
      failures.push("imageRef must target ghcr.io/etzhayyim/maps-bulk-ingest:<tag>");
    }
    if (!str("manifestPath").startsWith("bulk-ingest/k8s/")) {
      failures.push("manifestPath must reside under bulk-ingest/k8s/");
    }
  } else if (actionApiName === "record-static-build-verification") {
    if (!str("releaseId").trim()) failures.push("releaseId is required");
    if (str("appId") !== "network.itonami.maps") {
      failures.push(`appId must be "network.itonami.maps"`);
    }
    if (!str("version").trim()) failures.push("version is required");
    if (!Number.isInteger(num("pinnedFileCount")) || num("pinnedFileCount") < 1) {
      failures.push("pinnedFileCount must be an integer >= 1");
    }
    if (!SHA256_HEX_RE.test(str("runtimePinSha256"))) {
      failures.push("runtimePinSha256 must be 64 lowercase hex chars");
    }
    if (!SHA256_HEX_RE.test(str("releaseManifestSha256"))) {
      failures.push("releaseManifestSha256 must be 64 lowercase hex chars");
    }
    if (!str("cspDerived").includes("connect-src ipc: http://ipc.localhost https://yataverse.com")) {
      failures.push("cspDerived must carry the descriptor-derived Yataverse connect-src");
    }
  }

  return failures;
}

type OntologyMetadataShape = {
  ontology: {
    apiName: string;
    rid: string;
    displayName: string;
    description?: string;
  };
  objectTypes: Record<
    string,
    {
      objectType: {
        apiName: string;
        primaryKey: string;
        titleProperty: string;
        rid: string;
        properties: Record<string, { dataType: { type: string }; displayName?: string }>;
      };
      linkTypes: Array<{
        apiName: string;
        objectTypeApiName: string;
        cardinality: "ONE" | "MANY";
      }>;
    }
  >;
  actionTypes: Record<
    string,
    {
      apiName: string;
      rid: string;
      parameters: Record<string, { required: boolean; dataType: { type: string } }>;
    }
  >;
};

type DescriptorOperation = {
  capability: string;
  service: string;
  operation: string;
  consent: string;
  endpoint: { origin: string; method: string; path: string };
  artifact: { revision: string; sha256: string; "max-bytes": number };
};

function loadPinnedDataSources(descriptorPath: string): Record<string, StoredObject> {
  const result: Record<string, StoredObject> = {};
  if (!existsSync(descriptorPath)) return result;
  const raw = JSON.parse(readFileSync(descriptorPath, "utf8")) as {
    operations?: DescriptorOperation[];
  };
  const ops = raw.operations ?? [];
  for (const op of ops) {
    const cid = op.endpoint.path.replace(/^\/ipfs\//, "");
    const pinId = `pin-${op.operation}`;
    result[pinId] = {
      __apiName: "MapsDataSourcePin",
      __primaryKey: pinId,
      __title: op.operation,
      pinId,
      releaseId: "network.itonami.maps@0.2.0",
      operationName: op.operation,
      capability: op.capability,
      service: op.service,
      endpointOrigin: op.endpoint.origin,
      endpointPath: op.endpoint.path,
      cid,
      artifactSha256: op.artifact.sha256,
      upstreamSha256: op.artifact.sha256,
      maxBytes: op.artifact["max-bytes"],
      consentMode: op.consent,
      egressDefaultOff: true,
      status: "verified",
      recordedAt: "2026-12-11T00:00:00.000Z",
    };
  }
  return result;
}

export interface MapsOsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly requests: Array<{ method: string; path: string; body?: unknown }>;
  readonly getSnapshot: () => StoreSnapshot;
  readonly hasValidationTicket: (digest: string) => boolean;
}

export function createMapsOsdkRuntime(options?: {
  metadataPath?: string;
  descriptorPath?: string;
  storagePath?: string;
  endpointUrl?: string;
  token?: string;
}): MapsOsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18923";
  assertSafeEndpoint(endpointUrl);

  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const descriptorPath = options?.descriptorPath ?? DEFAULT_DESCRIPTOR_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataShape;

  const objects: Record<string, Record<string, StoredObject>> = {
    MapsBulkIngestDumper: {},
    MapsCredentialContract: {},
    MapsDeployOperation: {},
    MapsStaticReleaseArtifact: {},
    MapsDataSourcePin: loadPinnedDataSources(descriptorPath),
  };

  if (options?.storagePath && existsSync(options.storagePath)) {
    const saved = JSON.parse(readFileSync(options.storagePath, "utf8")) as StoreSnapshot;
    for (const [typeName, entries] of Object.entries(saved.objects ?? {})) {
      objects[typeName] = { ...(objects[typeName] ?? {}), ...entries };
    }
  }

  const persist = () => {
    if (!options?.storagePath) return;
    mkdirSync(dirname(options.storagePath), { recursive: true });
    const tmpPath = `${options.storagePath}.${process.pid}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storagePath);
  };

  const validationTickets = new Map<string, { actionApiName: string; validatedAt: string }>();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const actionMetaByApiName = new Map<string, OntologyMetadataShape["actionTypes"][string]>();
  for (const [key, value] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, value);
    actionMetaByApiName.set(value.apiName, value);
  }

  const jsonResponse = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { "content-type": "application/json" },
    });

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/);
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]);
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 100;
      let targetType = "";
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        targetType = objectSet.objectType;
        rows = Object.values(objects[targetType] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          targetType = inner.objectType;
          rows = Object.values(objects[targetType] ?? {});
        }
        const where = objectSet.where as { type?: string; field?: string; value?: unknown } | undefined;
        if (where?.type === "eq" && typeof where.field === "string") {
          rows = rows.filter((row) => row[where.field!] === where.value);
        }
      } else if (objectSet?.type === "searchAround") {
        const link = String(objectSet.link ?? "");
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        if (inner?.type === "static" && Array.isArray(inner.objects)) {
          for (const item of inner.objects) {
            if (typeof item === "string") filterIds.add(item);
          }
        }
        if (link === "deployOperations") {
          rows = Object.values(objects.MapsDeployOperation ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.contractId ?? "")),
          );
        } else if (link === "dataSourcePins") {
          rows = Object.values(objects.MapsDataSourcePin ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.releaseId ?? "")),
          );
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) => kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding: ActionBinding | undefined = resolvedApiName
        ? ACTION_BINDINGS[resolvedApiName]
        : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const domainFailures = validateDomainParameters(resolvedApiName, parameters, mode);
      const digest = computeActionDigest(resolvedApiName, parameters);

      if (domainFailures.length > 0) {
        return jsonResponse({
          validation: {
            result: "INVALID",
            submissionCriteria: domainFailures.map((msg) => ({
              configuredFailureMessage: msg,
              result: "INVALID",
            })),
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }

      if (mode === "VALIDATE_ONLY") {
        validationTickets.set(digest, {
          actionApiName: resolvedApiName,
          validatedAt: new Date().toISOString(),
        });
        return jsonResponse({
          validation: {
            result: "VALID",
            submissionCriteria: [],
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }

      // VALIDATE_AND_EXECUTE: fail-closed unless an unconsumed VALIDATE_ONLY ticket exists for this exact digest.
      const ticket = validationTickets.get(digest);
      if (!ticket || ticket.actionApiName !== resolvedApiName) {
        return jsonResponse({
          validation: {
            result: "INVALID",
            submissionCriteria: [
              {
                configuredFailureMessage:
                  "VALIDATION_REQUIRED_BEFORE_EXECUTE: VALIDATE_ONLY dry-run must pass for the exact payload before VALIDATE_AND_EXECUTE",
                result: "INVALID",
              },
            ],
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }
      if (String(parameters.validationDigest ?? "") !== digest) {
        return jsonResponse({
          validation: {
            result: "INVALID",
            submissionCriteria: [
              {
                configuredFailureMessage:
                  "VALIDATION_DIGEST_MISMATCH: validationDigest does not match the VALIDATE_ONLY payload digest",
                result: "INVALID",
              },
            ],
            parameters: {},
          } satisfies FoundryValidationResult,
        });
      }
      validationTickets.delete(digest);

      const objMeta = metadata.objectTypes[binding.objectType].objectType;
      const titleProp = objMeta.titleProperty;
      const pk = String(parameters[binding.primaryKey]);
      const record: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = record;
      persist();

      return jsonResponse({
        validation: { result: "VALID", submissionCriteria: [], parameters: {} },
        edits: {
          type: "edits",
          edits: [{ type: "addObject", primaryKey: pk, objectType: binding.objectType }],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse({ errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
  };

  const client = createClient(
    endpointUrl,
    $ontologyRid,
    async () => options?.token ?? "itonami-maps-local-osdk-token",
    undefined,
    fetchImpl,
  );

  return {
    client,
    ontologyRid: $ontologyRid,
    endpointUrl,
    requests,
    getSnapshot: () => structuredClone({ objects }),
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export type GovernedExecutionResult = {
  executionMode: ExecutionMode;
  actionApiName: ActionApiName;
  validationDigest: string;
  validationResult: "VALID" | "INVALID";
  executed: boolean;
  receiptId: string;
  failureMessages: string[];
};

const ACTION_DEF_BY_API_NAME = {
  "plan-deploy": planDeploy,
  "plan-secrets-sync": planSecretsSync,
  "plan-build-push": planBuildPush,
  "plan-apply-rollout": planApplyRollout,
  "plan-trigger-dumper": planTriggerDumper,
  "plan-teardown": planTeardown,
  "record-static-build-verification": recordStaticBuildVerification,
} as const;

export async function runGovernedAction(
  runtime: MapsOsdkRuntime,
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
): Promise<GovernedExecutionResult> {
  const actionDef = ACTION_DEF_BY_API_NAME[actionApiName];
  const digest = computeActionDigest(actionApiName, parameters);
  const receiptId = `rcpt-${actionApiName}-${digest.slice(0, 12)}`;

  const payload: Record<string, unknown> = {
    ...parameters,
    executionMode: mode,
    validationDigest:
      typeof parameters.validationDigest === "string" && parameters.validationDigest.length > 0
        ? parameters.validationDigest
        : digest,
  };

  const applyAction = runtime.client(actionDef as never) as unknown as {
    applyAction: (
      params: Record<string, unknown>,
      opts: { $validateOnly?: boolean; $returnEdits?: boolean },
    ) => Promise<
      | FoundryValidationResult
      | {
          validation?: FoundryValidationResult;
          type?: string;
        }
    >;
  };

  if (mode === "VALIDATE_ONLY") {
    const response = await applyAction.applyAction(payload, { $validateOnly: true });
    const validation: FoundryValidationResult =
      response && "result" in response
        ? response
        : response && "validation" in response && response.validation
          ? response.validation
          : {
              result: "INVALID",
              submissionCriteria: [
                {
                  result: "INVALID",
                  configuredFailureMessage: "MISSING_VALIDATION_RESPONSE",
                },
              ],
              parameters: {},
            };
    const failureMessages = (validation.submissionCriteria ?? [])
      .filter((c) => c.result === "INVALID")
      .map((c) => c.configuredFailureMessage ?? "validation failed");
    return {
      executionMode: "VALIDATE_ONLY",
      actionApiName,
      validationDigest: digest,
      validationResult: validation.result,
      executed: false,
      receiptId,
      failureMessages,
    };
  }

  // VALIDATE_AND_EXECUTE
  try {
    const response = await applyAction.applyAction(payload, { $returnEdits: true });
    const validation: FoundryValidationResult | undefined =
      response && "result" in response
        ? response
        : response && "validation" in response
          ? response.validation
          : undefined;
    if (validation && validation.result === "INVALID") {
      const failureMessages = (validation.submissionCriteria ?? [])
        .filter((c) => c.result === "INVALID")
        .map((c) => c.configuredFailureMessage ?? "validation failed");
      return {
        executionMode: "VALIDATE_AND_EXECUTE",
        actionApiName,
        validationDigest: digest,
        validationResult: "INVALID",
        executed: false,
        receiptId,
        failureMessages,
      };
    }
    return {
      executionMode: "VALIDATE_AND_EXECUTE",
      actionApiName,
      validationDigest: digest,
      validationResult: "VALID",
      executed: true,
      receiptId,
      failureMessages: [],
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return {
      executionMode: "VALIDATE_AND_EXECUTE",
      actionApiName,
      validationDigest: digest,
      validationResult: "INVALID",
      executed: false,
      receiptId,
      failureMessages: [msg],
    };
  }
}

export { $Actions, $Objects, $ontologyRid };
