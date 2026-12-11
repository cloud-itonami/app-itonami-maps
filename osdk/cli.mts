import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ACTIVE_DUMPERS,
  type ActiveDumper,
  type CredentialSource,
  type DeployCommand,
  type ExecutionMode,
} from "./constants.mts";
import {
  $Actions,
  $Objects,
  MAPS_IMAGE_REF,
  MAPS_NAMESPACE,
  MAPS_SECRET_NAME,
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  computeActionDigest,
  createMapsOsdkRuntime,
  runGovernedAction,
  type ActionApiName,
  type GovernedExecutionResult,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

type ParsedArgs = {
  command: string;
  flags: Map<string, string | boolean>;
};

export function parseCliArgs(argv: readonly string[]): ParsedArgs {
  const [command = "help", ...rest] = argv;
  const flags = new Map<string, string | boolean>();
  for (let i = 0; i < rest.length; i += 1) {
    const token = rest[i];
    if (!token.startsWith("--")) continue;
    const eqIndex = token.indexOf("=");
    if (eqIndex !== -1) {
      flags.set(token.slice(2, eqIndex), token.slice(eqIndex + 1));
      continue;
    }
    const key = token.slice(2);
    const next = rest[i + 1];
    if (next !== undefined && !next.startsWith("--")) {
      flags.set(key, next);
      i += 1;
    } else {
      flags.set(key, true);
    }
  }
  return { command, flags };
}

function getStringFlag(flags: Map<string, string | boolean>, key: string, fallback: string): string {
  const value = flags.get(key);
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

function getModeFlag(flags: Map<string, string | boolean>): ExecutionMode {
  const raw = getStringFlag(flags, "mode", "VALIDATE_ONLY");
  if (raw !== "VALIDATE_ONLY" && raw !== "VALIDATE_AND_EXECUTE") {
    throw new Error(`Invalid --mode "${raw}". Expected VALIDATE_ONLY or VALIDATE_AND_EXECUTE.`);
  }
  return raw;
}

async function executeWithGovernance(
  actionApiName: ActionApiName,
  baseParams: Record<string, unknown>,
  requestedMode: ExecutionMode,
  storagePath?: string,
): Promise<{
  validation: GovernedExecutionResult;
  execution?: GovernedExecutionResult;
}> {
  const runtime = createMapsOsdkRuntime({ storagePath });
  const digest = computeActionDigest(actionApiName, baseParams);
  const validation = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...baseParams,
      dryRunVerified: false,
      validationDigest: digest,
      status: "validated",
    },
    "VALIDATE_ONLY",
  );
  if (requestedMode === "VALIDATE_ONLY" || validation.validationResult !== "VALID") {
    return { validation };
  }
  const execution = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...baseParams,
      dryRunVerified: true,
      validationDigest: validation.validationDigest,
      status: "planned",
    },
    "VALIDATE_AND_EXECUTE",
  );
  return { validation, execution };
}

export async function runOsdkCli(argv: readonly string[]): Promise<Record<string, unknown>> {
  const { command, flags } = parseCliArgs(argv);
  const now = new Date().toISOString();
  const storagePath =
    typeof flags.get("store") === "string" ? (flags.get("store") as string) : undefined;

  if (command === "help" || command === "--help" || command === "-h") {
    return {
      ontologyRid: ONTOLOGY_RID,
      ontologyApiName: ONTOLOGY_API_NAME,
      usage: [
        "pnpm run osdk -- info",
        "pnpm run osdk -- plan-deploy --cmd <build|secrets|apply|trigger|status|logs|teardown> [--dumper <name|all>] [--mode VALIDATE_ONLY|VALIDATE_AND_EXECUTE]",
        "pnpm run osdk -- plan-secrets [--credential-source credential-card-env|injected-keystore] [--mode ...]",
        "pnpm run osdk -- plan-apply --dumper <name> [--mode ...]",
        "pnpm run osdk -- verify-static [--mode ...]",
      ],
    };
  }

  if (command === "info") {
    const manifest = JSON.parse(await readFile(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
      sdkSha256: string;
      fileCount: number;
    };
    const runtime = createMapsOsdkRuntime({ storagePath });
    const pinsPage = await runtime.client($Objects.MapsDataSourcePin).fetchPage({ $pageSize: 20 });
    return {
      ontologyRid: ONTOLOGY_RID,
      ontologyApiName: ONTOLOGY_API_NAME,
      sdkSha256: manifest.sdkSha256,
      sdkFileCount: manifest.fileCount,
      objectTypes: Object.keys($Objects).sort(),
      actionTypes: Object.keys($Actions).sort(),
      pinnedDataSources: pinsPage.data.map((pin) => ({
        pinId: pin.pinId,
        operationName: pin.operationName,
        cid: pin.cid,
        artifactSha256: pin.artifactSha256,
      })),
    };
  }

  const mode = getModeFlag(flags);

  if (
    command === "plan-deploy" ||
    command === "plan-build" ||
    command === "plan-trigger" ||
    command === "plan-teardown"
  ) {
    const deployCmd = (
      command === "plan-build"
        ? "build"
        : command === "plan-trigger"
          ? "trigger"
          : command === "plan-teardown"
            ? "teardown"
            : getStringFlag(flags, "cmd", "status")
    ) as DeployCommand;
    const actionApiName: ActionApiName =
      command === "plan-build"
        ? "plan-build-push"
        : command === "plan-trigger"
          ? "plan-trigger-dumper"
          : command === "plan-teardown"
            ? "plan-teardown"
            : "plan-deploy";
    const targetDumper = getStringFlag(
      flags,
      "dumper",
      deployCmd === "trigger" || deployCmd === "status" || deployCmd === "apply" ? "all" : "none",
    );
    const credentialSource = getStringFlag(
      flags,
      "credential-source",
      deployCmd === "secrets" || deployCmd === "build" ? "credential-card-env" : "none",
    ) as CredentialSource;

    const result = await executeWithGovernance(
      actionApiName,
      {
        operationId: `op-${deployCmd}-${Date.now()}`,
        contractId: `contract-${MAPS_SECRET_NAME}`,
        command: deployCmd,
        targetDumper,
        namespace: MAPS_NAMESPACE,
        imageRef: MAPS_IMAGE_REF,
        egressDefaultOff: true,
        credentialSource,
        planSummary: `${deployCmd} (${targetDumper}) in ${MAPS_NAMESPACE} [dry-run governed by OSDK]`,
        recordedAt: now,
      },
      mode,
      storagePath,
    );
    return { command, actionApiName, mode, ...result };
  }

  if (command === "plan-secrets") {
    const credentialSource = getStringFlag(
      flags,
      "credential-source",
      "credential-card-env",
    ) as CredentialSource;
    const result = await executeWithGovernance(
      "plan-secrets-sync",
      {
        contractId: `contract-${MAPS_SECRET_NAME}`,
        secretName: MAPS_SECRET_NAME,
        namespace: MAPS_NAMESPACE,
        credentialSource,
        requiredKeys: "DATABASE_URL,B2_ACCESS_KEY_ID,B2_SECRET_ACCESS_KEY",
        keychainProhibited: true,
        redactionEnforced: true,
        egressDefaultOff: true,
        verifiedAt: now,
      },
      mode,
      storagePath,
    );
    return { command, actionApiName: "plan-secrets-sync", mode, ...result };
  }

  if (command === "plan-apply") {
    const dumperName = getStringFlag(flags, "dumper", ACTIVE_DUMPERS[0]) as ActiveDumper;
    const result = await executeWithGovernance(
      "plan-apply-rollout",
      {
        dumperId: `dumper-${dumperName}`,
        dumperName,
        namespace: MAPS_NAMESPACE,
        deploymentName: `bulk-ingest-${dumperName}`,
        serviceFqdn: `bulk-ingest-${dumperName}.${MAPS_NAMESPACE}.svc.cluster.local`,
        imageRef: MAPS_IMAGE_REF,
        manifestPath:
          dumperName === "wikidata" || dumperName === "osm-planet"
            ? "bulk-ingest/k8s/deployment.yaml"
            : `bulk-ingest/k8s/deployment-${dumperName}.yaml`,
        egressDefaultOff: true,
        credentialSource: "none",
        recordedAt: now,
      },
      mode,
      storagePath,
    );
    return { command, actionApiName: "plan-apply-rollout", mode, ...result };
  }

  if (command === "verify-static") {
    const releaseBytes = await readFile(join(repoRoot, "app", "dist", "release.json"));
    const release = JSON.parse(releaseBytes.toString("utf8")) as {
      id: string;
      version: string;
      tauri: string;
      runtimePins: { files: Record<string, string> };
      files: Record<string, string>;
    };
    const tauriConf = JSON.parse(
      await readFile(join(repoRoot, "app", "src-tauri", "tauri.conf.json"), "utf8"),
    ) as { app: { security: { csp: string } } };

    const result = await executeWithGovernance(
      "record-static-build-verification",
      {
        releaseId: `${release.id}@${release.version}`,
        appId: release.id,
        version: release.version,
        tauriVersion: release.tauri,
        pinnedFileCount: Object.keys(release.files).length,
        runtimePinSha256: release.runtimePins.files["kotoba-client-runtime.js"] ?? "",
        releaseManifestSha256: createHash("sha256").update(releaseBytes).digest("hex"),
        cspDerived: tauriConf.app.security.csp,
        egressDefaultOff: true,
        credentialSource: "none",
        verifiedAt: now,
      },
      mode,
      storagePath,
    );
    return { command, actionApiName: "record-static-build-verification", mode, ...result };
  }

  throw new Error(`Unknown osdk command "${command}". Run with "help" for usage.`);
}

const isMain =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  runOsdkCli(process.argv.slice(2))
    .then((output) => {
      console.log(JSON.stringify(output, null, 2));
    })
    .catch((error: unknown) => {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(JSON.stringify({ ok: false, error: msg }, null, 2));
      process.exitCode = 1;
    });
}
