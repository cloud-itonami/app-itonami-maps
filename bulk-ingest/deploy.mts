import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ACTIVE_DUMPERS,
  DEPLOY_COMMANDS,
  type ActiveDumper,
  type CredentialSource,
  type DeployCommand,
  type ExecutionMode,
} from "../osdk/constants.mts";
import {
  MAPS_IMAGE_REF,
  MAPS_NAMESPACE,
  MAPS_SECRET_NAME,
  computeActionDigest,
  createMapsOsdkRuntime,
  runGovernedAction,
  type ActionApiName,
  type GovernedExecutionResult,
} from "../osdk/runtime.mts";

export const SCRIPT_DIR = import.meta.dirname;
export const IMAGE = MAPS_IMAGE_REF;
export const NAMESPACE = MAPS_NAMESPACE;
export const SECRET_NAME = MAPS_SECRET_NAME;
export const ALL_DUMPERS: readonly ActiveDumper[] = ACTIVE_DUMPERS;

export const REQUIRED_SECRET_ENV_MAP = {
  DATABASE_URL: "MAPS_DATABASE_URL",
  B2_ACCESS_KEY_ID: "MAPS_B2_ACCESS_KEY_ID",
  B2_SECRET_ACCESS_KEY: "MAPS_B2_SECRET_ACCESS_KEY",
} as const;

export type SecretLogicalKey = keyof typeof REQUIRED_SECRET_ENV_MAP;

export type CredentialCardReader = (logicalKey: string) => string | undefined;

export type CommandStep = {
  readonly bin: "docker" | "kubectl";
  readonly args: readonly string[];
  readonly stdinRedacted?: string;
  readonly description: string;
};

export type CommandRunner = (step: CommandStep, stdinSecret?: string) => {
  readonly status: number;
  readonly stdout: string;
  readonly stderr: string;
};

export type DeployPlan = {
  readonly ok: boolean;
  readonly command: DeployCommand;
  readonly mode: ExecutionMode;
  readonly dryRun: boolean;
  readonly executed: boolean;
  readonly namespace: string;
  readonly image: string;
  readonly targetDumpers: readonly string[];
  readonly credentialSource: CredentialSource;
  readonly egressDefaultOff: true;
  readonly steps: readonly CommandStep[];
  readonly osdkValidation: GovernedExecutionResult;
  readonly osdkExecution?: GovernedExecutionResult;
  readonly usage?: readonly string[];
  readonly error?: string;
};

export type DeployOptions = {
  readonly env?: Record<string, string | undefined>;
  readonly keystoreReader?: CredentialCardReader;
  readonly commandRunner?: CommandRunner;
  readonly k8sDir?: string;
  readonly nowIso?: string;
  readonly pid?: number;
};

export class DeployError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "DeployError";
    this.code = code;
  }
}

export const USAGE_LINES: readonly string[] = [
  "Build, push, and deploy maps-bulk-ingest workers (1 image, N pods) via ADR-0093 Credential Cards & OSDK governance.",
  "",
  `Image:     ${IMAGE}`,
  `Namespace: ${NAMESPACE}`,
  `Dumpers:   ${ALL_DUMPERS.join(", ")}`,
  "",
  "Usage (defaults to VALIDATE_ONLY dry-run JSON plan; pass --execute only with validated preconditions):",
  "  pnpm run deploy -- build [--dry-run] [--execute]           # remote buildx build + push (1 image, N commands)",
  "  pnpm run deploy -- secrets [--dry-run] [--execute]         # create maps-bulk-ingest-credentials Secret (ADR-0093)",
  "  pnpm run deploy -- apply [--dry-run] [--execute]           # kubectl apply all deployments + rollout status",
  "  pnpm run deploy -- trigger [dumper|all] [--execute]        # POST /trigger to one dumper (or all)",
  "  pnpm run deploy -- status [--execute]                      # GET /status from all dumpers",
  "  pnpm run deploy -- logs [dumper] [--execute]               # kubectl logs -f deploy/bulk-ingest-<dumper>",
  "  pnpm run deploy -- teardown [--dry-run] [--execute]        # kubectl delete deploy/service (keep PVC)",
  "  pnpm run deploy -- help                                    # show this usage summary",
  "",
  "ADR-0093 Credential-Card environment variables (macOS Keychain is prohibited):",
  "  MAPS_DATABASE_URL, MAPS_B2_ACCESS_KEY_ID, MAPS_B2_SECRET_ACCESS_KEY (for secrets)",
  "  GHCR_USERNAME, GHCR_TOKEN (for build --execute)",
];

function isValidDumper(name: string): name is ActiveDumper {
  return (ALL_DUMPERS as readonly string[]).includes(name);
}

function isDeployCommand(name: string): name is DeployCommand {
  return (DEPLOY_COMMANDS as readonly string[]).includes(name);
}

export function resolveSecretCredentials(options: {
  env: Record<string, string | undefined>;
  keystoreReader?: CredentialCardReader;
}): {
  credentialSource: CredentialSource;
  secrets: Record<SecretLogicalKey, string>;
} {
  const credentialSource: CredentialSource = options.keystoreReader
    ? "injected-keystore"
    : "credential-card-env";

  const missing: string[] = [];
  const resolved = {} as Record<SecretLogicalKey, string>;

  for (const [logicalKey, envName] of Object.entries(REQUIRED_SECRET_ENV_MAP) as Array<
    [SecretLogicalKey, string]
  >) {
    const raw = options.keystoreReader ? options.keystoreReader(logicalKey) : options.env[envName];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      missing.push(options.keystoreReader ? logicalKey : envName);
    } else {
      resolved[logicalKey] = value;
    }
  }

  if (missing.length > 0) {
    throw new DeployError(
      "CREDENTIAL_CARD_MISSING",
      `ADR-0093 fail-closed: missing required credential(s): ${missing.join(", ")} (macOS Keychain access is prohibited)`,
    );
  }

  return { credentialSource, secrets: resolved };
}

function listDeploymentManifests(k8sDir: string): string[] {
  const entries = readdirSync(k8sDir)
    .filter((name) => name.startsWith("deployment") && name.endsWith(".yaml"))
    .sort();
  return entries.map((name) => join(k8sDir, name));
}

function defaultCommandRunner(step: CommandStep, stdinSecret?: string): {
  readonly status: number;
  readonly stdout: string;
  readonly stderr: string;
} {
  const res = spawnSync(step.bin, [...step.args], {
    input: stdinSecret,
    encoding: "utf8",
    stdio: ["pipe", "pipe", "pipe"],
  });
  return {
    status: res.status ?? 1,
    stdout: res.stdout ?? "",
    stderr: res.stderr ?? "",
  };
}

export function parseDeployArgv(argv: readonly string[]): {
  command: DeployCommand;
  targetArg?: string;
  execute: boolean;
  dryRun: boolean;
  credentialSourceFlag?: string;
} {
  const positional: string[] = [];
  let execute = false;
  let dryRun = true;
  let credentialSourceFlag: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--execute") {
      execute = true;
      dryRun = false;
    } else if (token === "--dry-run" || token === "--validate-only") {
      dryRun = true;
      execute = false;
    } else if (token === "--json") {
      // JSON output is always emitted in structured mode; accept flag cleanly.
    } else if (token === "--credential-source" && i + 1 < argv.length) {
      credentialSourceFlag = argv[i + 1];
      i += 1;
    } else if (token.startsWith("--credential-source=")) {
      credentialSourceFlag = token.slice("--credential-source=".length);
    } else if (token === "--help" || token === "-h") {
      positional.unshift("help");
    } else if (token.startsWith("--")) {
      throw new DeployError("UNKNOWN_FLAG", `Unknown flag "${token}"`);
    } else {
      positional.push(token);
    }
  }

  const rawCommand = positional[0] ?? "help";
  if (!isDeployCommand(rawCommand)) {
    throw new DeployError(
      "UNKNOWN_COMMAND",
      `Unsupported deploy command "${rawCommand}". Expected one of: ${DEPLOY_COMMANDS.join(", ")}`,
    );
  }

  if (credentialSourceFlag && credentialSourceFlag.toLowerCase().includes("keychain")) {
    throw new DeployError(
      "KEYCHAIN_PROHIBITED",
      `ADR-0093 fail-closed: credential source "${credentialSourceFlag}" is prohibited; use credential-card-env or injected-keystore`,
    );
  }

  return {
    command: rawCommand,
    targetArg: positional[1],
    execute,
    dryRun,
    credentialSourceFlag,
  };
}

export async function runDeploy(
  argv: readonly string[],
  options: DeployOptions = {},
): Promise<DeployPlan> {
  const env = options.env ?? process.env;
  const k8sDir = options.k8sDir ?? join(SCRIPT_DIR, "k8s");
  const nowIso = options.nowIso ?? new Date().toISOString();
  const pid = options.pid ?? process.pid;

  const parsed = parseDeployArgv(argv);
  const mode: ExecutionMode = parsed.execute ? "VALIDATE_AND_EXECUTE" : "VALIDATE_ONLY";
  const runtime = createMapsOsdkRuntime();

  let targetDumpers: string[] = [];
  let steps: CommandStep[] = [];
  let credentialSource: CredentialSource = "none";
  let actionApiName: ActionApiName = "plan-deploy";
  let actionParams: Record<string, unknown>;
  let stdinSecretForStep0: string | undefined;

  if (parsed.command === "help") {
    actionApiName = "plan-deploy";
    actionParams = {
      operationId: `op-help-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "help",
      targetDumper: "none",
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource: "none",
      planSummary: "Display deploy.mts CLI usage and ADR-0093 contract",
      recordedAt: nowIso,
    };
  } else if (parsed.command === "build") {
    const cacheRef = env.BUILDKIT_CACHE_REF || "ghcr.io/etzhayyim/build-cache:maps-bulk-ingest";
    const builder = env.BUILDKIT_BUILDER || "etzhayyim-vke";
    const ghcrUser =
      (options.keystoreReader ? options.keystoreReader("GHCR_USERNAME") : env.GHCR_USERNAME)?.trim() ||
      "";
    const ghcrToken =
      (options.keystoreReader ? options.keystoreReader("GHCR_TOKEN") : env.GHCR_TOKEN)?.trim() || "";

    credentialSource = options.keystoreReader ? "injected-keystore" : "credential-card-env";

    if (parsed.execute && (!ghcrUser || !ghcrToken)) {
      throw new DeployError(
        "GHCR_CREDENTIALS_MISSING",
        "ADR-0093 fail-closed: GHCR_USERNAME and GHCR_TOKEN must be provided via Credential-Card env or keystore for build --execute",
      );
    }

    stdinSecretForStep0 = ghcrToken || undefined;
    steps = [
      {
        bin: "docker",
        args: ["login", "ghcr.io", "-u", ghcrUser || "<GHCR_USERNAME>", "--password-stdin"],
        stdinRedacted: "<REDACTED:GHCR_TOKEN>",
        description: "Authenticate Docker client to ghcr.io via stdin (token redacted)",
      },
      {
        bin: "docker",
        args: [
          "buildx",
          "build",
          "--builder",
          builder,
          "--platform=linux/amd64",
          "--cache-from",
          `type=registry,ref=${cacheRef}`,
          "--cache-to",
          `type=registry,ref=${cacheRef},mode=max`,
          "--push",
          "-t",
          IMAGE,
          SCRIPT_DIR,
        ],
        description: `Build and push ${IMAGE} for linux/amd64`,
      },
    ];
    actionApiName = "plan-build-push";
    actionParams = {
      operationId: `op-build-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "build",
      targetDumper: "all",
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource,
      planSummary: `buildx push ${IMAGE} via builder=${builder} cache=${cacheRef}`,
      recordedAt: nowIso,
    };
  } else if (parsed.command === "secrets") {
    const resolved = resolveSecretCredentials({ env, keystoreReader: options.keystoreReader });
    credentialSource = resolved.credentialSource;

    // Never place raw secret values in plan steps or serialized JSON.
    steps = [
      {
        bin: "kubectl",
        args: ["create", "namespace", NAMESPACE, "--dry-run=client", "-o", "yaml"],
        description: `Ensure namespace ${NAMESPACE} exists (manifest redacted)`,
      },
      {
        bin: "kubectl",
        args: [
          "-n",
          NAMESPACE,
          "create",
          "secret",
          "generic",
          SECRET_NAME,
          "--from-literal=DATABASE_URL=<REDACTED:MAPS_DATABASE_URL>",
          "--from-literal=B2_ACCESS_KEY_ID=<REDACTED:MAPS_B2_ACCESS_KEY_ID>",
          "--from-literal=B2_SECRET_ACCESS_KEY=<REDACTED:MAPS_B2_SECRET_ACCESS_KEY>",
          "--dry-run=client",
          "-o",
          "yaml",
        ],
        description: `Sync Kubernetes secret ${SECRET_NAME} in ${NAMESPACE} via ADR-0093 Credential Cards`,
      },
    ];

    actionApiName = "plan-secrets-sync";
    actionParams = {
      contractId: `contract-${SECRET_NAME}`,
      secretName: SECRET_NAME,
      namespace: NAMESPACE,
      credentialSource,
      requiredKeys: "DATABASE_URL,B2_ACCESS_KEY_ID,B2_SECRET_ACCESS_KEY",
      keychainProhibited: true,
      redactionEnforced: true,
      egressDefaultOff: true,
      verifiedAt: nowIso,
    };
  } else if (parsed.command === "apply") {
    targetDumpers = [...ALL_DUMPERS];
    const manifests = listDeploymentManifests(k8sDir);
    steps = [
      ...manifests.map((manifestPath) => ({
        bin: "kubectl" as const,
        args: ["apply", "-f", manifestPath],
        description: `Apply manifest ${manifestPath}`,
      })),
      ...ALL_DUMPERS.map((dumper) => ({
        bin: "kubectl" as const,
        args: ["-n", NAMESPACE, "rollout", "status", `deploy/bulk-ingest-${dumper}`, "--timeout=90s"],
        description: `Verify rollout status for deploy/bulk-ingest-${dumper}`,
      })),
    ];
    actionApiName = "plan-deploy";
    actionParams = {
      operationId: `op-apply-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "apply",
      targetDumper: "all",
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource: "none",
      planSummary: `Apply ${manifests.length} deployment manifests and verify ${ALL_DUMPERS.length} dumper rollouts`,
      recordedAt: nowIso,
    };
  } else if (parsed.command === "trigger") {
    const src = parsed.targetArg ?? "all";
    if (src === "all") {
      targetDumpers = [...ALL_DUMPERS];
    } else if (isValidDumper(src)) {
      targetDumpers = [src];
    } else {
      throw new DeployError(
        "UNKNOWN_DUMPER",
        `Unsupported dumper "${src}". Expected "all" or one of: ${ALL_DUMPERS.join(", ")}`,
      );
    }

    steps = targetDumpers.map((dumper) => {
      const svc = `bulk-ingest-${dumper}.${NAMESPACE}.svc.cluster.local`;
      return {
        bin: "kubectl" as const,
        args: [
          "-n",
          NAMESPACE,
          "run",
          `trigger-${dumper}-${pid}`,
          "--rm",
          "-i",
          "--restart=Never",
          "--image=curlimages/curl:8.7.1",
          "--",
          "curl",
          "-fsS",
          "-X",
          "POST",
          `http://${svc}:8080/trigger`,
          "-H",
          "Content-Type: application/json",
          "-d",
          "{}",
        ],
        description: `POST http://${svc}:8080/trigger`,
      };
    });

    actionApiName = "plan-trigger-dumper";
    actionParams = {
      operationId: `op-trigger-${src}-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "trigger",
      targetDumper: src,
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource: "none",
      planSummary: `Trigger ${targetDumpers.length} dumper(s): ${targetDumpers.join(", ")}`,
      recordedAt: nowIso,
    };
  } else if (parsed.command === "status") {
    targetDumpers = [...ALL_DUMPERS];
    steps = ALL_DUMPERS.map((dumper) => {
      const svc = `bulk-ingest-${dumper}.${NAMESPACE}.svc.cluster.local`;
      return {
        bin: "kubectl" as const,
        args: [
          "-n",
          NAMESPACE,
          "run",
          `status-${dumper}-${pid}`,
          "--rm",
          "-i",
          "--restart=Never",
          "--image=curlimages/curl:8.7.1",
          "--",
          "curl",
          "-fsS",
          `http://${svc}:8080/status`,
        ],
        description: `GET http://${svc}:8080/status`,
      };
    });

    actionApiName = "plan-deploy";
    actionParams = {
      operationId: `op-status-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "status",
      targetDumper: "all",
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource: "none",
      planSummary: `Query /status across ${ALL_DUMPERS.length} dumpers in ${NAMESPACE}`,
      recordedAt: nowIso,
    };
  } else if (parsed.command === "logs") {
    const src = parsed.targetArg ?? "wikidata";
    if (!isValidDumper(src)) {
      throw new DeployError(
        "UNKNOWN_DUMPER",
        `Unsupported dumper "${src}" for logs. Expected one of: ${ALL_DUMPERS.join(", ")}`,
      );
    }
    targetDumpers = [src];
    steps = [
      {
        bin: "kubectl",
        args: ["-n", NAMESPACE, "logs", "-f", `deploy/bulk-ingest-${src}`],
        description: `Stream logs from deploy/bulk-ingest-${src}`,
      },
    ];
    actionApiName = "plan-deploy";
    actionParams = {
      operationId: `op-logs-${src}-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "logs",
      targetDumper: src,
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource: "none",
      planSummary: `Stream logs from deploy/bulk-ingest-${src} in ${NAMESPACE}`,
      recordedAt: nowIso,
    };
  } else {
    // teardown
    targetDumpers = [...ALL_DUMPERS];
    steps = [
      {
        bin: "kubectl",
        args: ["-n", NAMESPACE, "delete", "deploy", "--all"],
        description: `Delete all deployments in ${NAMESPACE} (keep PVC)`,
      },
      {
        bin: "kubectl",
        args: ["-n", NAMESPACE, "delete", "service", "--all"],
        description: `Delete all services in ${NAMESPACE} (keep PVC)`,
      },
    ];
    actionApiName = "plan-teardown";
    actionParams = {
      operationId: `op-teardown-${pid}`,
      contractId: `contract-${SECRET_NAME}`,
      command: "teardown",
      targetDumper: "all",
      namespace: NAMESPACE,
      imageRef: IMAGE,
      egressDefaultOff: true,
      credentialSource: "none",
      planSummary: `Teardown deployments and services in ${NAMESPACE} while preserving PVCs`,
      recordedAt: nowIso,
    };
  }

  // Always run OSDK VALIDATE_ONLY first (fail-closed).
  const digest = computeActionDigest(actionApiName, actionParams);
  const osdkValidation = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...actionParams,
      dryRunVerified: false,
      validationDigest: digest,
      status: "validated",
    },
    "VALIDATE_ONLY",
  );

  if (osdkValidation.validationResult !== "VALID") {
    throw new DeployError(
      "OSDK_VALIDATION_FAILED",
      `OSDK VALIDATE_ONLY rejected ${actionApiName}: ${osdkValidation.failureMessages.join("; ")}`,
    );
  }

  if (!parsed.execute || parsed.command === "help") {
    return {
      ok: true,
      command: parsed.command,
      mode: "VALIDATE_ONLY",
      dryRun: true,
      executed: false,
      namespace: NAMESPACE,
      image: IMAGE,
      targetDumpers,
      credentialSource,
      egressDefaultOff: true,
      steps,
      osdkValidation,
      ...(parsed.command === "help" ? { usage: USAGE_LINES } : {}),
    };
  }

  // Explicit --execute path: first obtain OSDK VALIDATE_AND_EXECUTE receipt.
  const osdkExecution = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...actionParams,
      dryRunVerified: true,
      validationDigest: osdkValidation.validationDigest,
      status: "executed",
    },
    "VALIDATE_AND_EXECUTE",
  );

  if (!osdkExecution.executed || osdkExecution.validationResult !== "VALID") {
    throw new DeployError(
      "OSDK_EXECUTE_REFUSED",
      `OSDK VALIDATE_AND_EXECUTE refused ${actionApiName}: ${osdkExecution.failureMessages.join("; ")}`,
    );
  }

  const runner = options.commandRunner ?? defaultCommandRunner;
  for (let i = 0; i < steps.length; i += 1) {
    const step = steps[i];
    const stdinSecret = i === 0 ? stdinSecretForStep0 : undefined;
    const result = runner(step, stdinSecret);
    if (result.status !== 0) {
      throw new DeployError(
        "COMMAND_EXECUTION_FAILED",
        `Step ${i + 1} (${step.bin}) failed with exit code ${result.status}`,
      );
    }
  }

  return {
    ok: true,
    command: parsed.command,
    mode,
    dryRun: false,
    executed: true,
    namespace: NAMESPACE,
    image: IMAGE,
    targetDumpers,
    credentialSource,
    egressDefaultOff: true,
    steps,
    osdkValidation,
    osdkExecution,
  };
}

const isMain =
  process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  runDeploy(process.argv.slice(2))
    .then((plan) => {
      console.log(JSON.stringify(plan, null, 2));
    })
    .catch((error: unknown) => {
      const code = error instanceof DeployError ? error.code : "DEPLOY_ERROR";
      const message = error instanceof Error ? error.message : String(error);
      console.error(JSON.stringify({ ok: false, code, error: message }, null, 2));
      process.exitCode = 1;
    });
}
