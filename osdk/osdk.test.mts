import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  $Actions,
  $Objects,
  MAPS_IMAGE_REF,
  MAPS_NAMESPACE,
  MAPS_SECRET_NAME,
  ONTOLOGY_RID,
  assertNoForbiddenHost,
  assertSafeEndpoint,
  computeActionDigest,
  createMapsOsdkRuntime,
  runGovernedAction,
} from "./runtime.mts";
import { runOsdkCli } from "./cli.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

async function walkFiles(dir: string, skipDirs: ReadonlySet<string>): Promise<string[]> {
  const results: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (skipDirs.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkFiles(full, skipDirs)));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

test("generated OSDK exports all 5 ObjectTypes and 7 ActionTypes with deterministic SHA-256", async () => {
  assert.deepEqual(Object.keys($Objects).sort(), [
    "MapsBulkIngestDumper",
    "MapsCredentialContract",
    "MapsDataSourcePin",
    "MapsDeployOperation",
    "MapsStaticReleaseArtifact",
  ]);
  assert.deepEqual(Object.keys($Actions).sort(), [
    "planApplyRollout",
    "planBuildPush",
    "planDeploy",
    "planSecretsSync",
    "planTeardown",
    "planTriggerDumper",
    "recordStaticBuildVerification",
  ]);
  assert.equal(ONTOLOGY_RID, "ri.ontology.itonami.ontology.app-itonami-maps");

  const manifest = JSON.parse(await readFile(join(osdkDir, "sdk-manifest.json"), "utf8")) as {
    ontologyRid: string;
    sdkSha256: string;
    fileCount: number;
    files: Array<{ path: string; sha256: string }>;
  };
  assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
  assert.match(manifest.sdkSha256, /^[0-9a-f]{64}$/);
  assert.equal(manifest.files.length, manifest.fileCount);

  const hash = createHash("sha256");
  for (const entry of manifest.files) {
    const bytes = await readFile(join(osdkDir, "generated", entry.path));
    const fileSha = createHash("sha256").update(bytes).digest("hex");
    assert.equal(fileSha, entry.sha256, `SDK file digest mismatch for ${entry.path}`);
    hash.update(`${entry.path}\0${bytes.length}\0`).update(bytes);
  }
  assert.equal(hash.digest("hex"), manifest.sdkSha256);
});

test("endpoint and scope guards fail closed on port 8788, non-loopback, and *.gftd.*", () => {
  assert.doesNotThrow(() => assertSafeEndpoint("http://127.0.0.1:18923"));
  assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /OSDK_RESERVED_PORT_8788_REFUSED/);
  assert.throws(() => assertSafeEndpoint("https://maps.etzhayyim.com"), /OSDK_NON_LOOPBACK_REFUSED/);
  assert.throws(() => assertSafeEndpoint("https://api.gftd.co.jp"), /OSDK_FORBIDDEN_HOST/);
  assert.throws(() => assertNoForbiddenHost("ops.gftd.ai", "host"), /FORBIDDEN_GFTD_HOST/);
});

test("VALIDATE_AND_EXECUTE fails closed without prior VALIDATE_ONLY and consumes single-use tickets", async () => {
  const runtime = createMapsOsdkRuntime();
  const baseParams = {
    operationId: "op-build-test-1",
    contractId: `contract-${MAPS_SECRET_NAME}`,
    command: "build",
    targetDumper: "all",
    namespace: MAPS_NAMESPACE,
    imageRef: MAPS_IMAGE_REF,
    egressDefaultOff: true,
    credentialSource: "credential-card-env",
    planSummary: "dry-run test build",
    recordedAt: "2026-12-11T14:30:00.000Z",
  };
  const digest = computeActionDigest("plan-build-push", baseParams);

  // Direct execute without VALIDATE_ONLY must fail closed.
  const direct = await runGovernedAction(
    runtime,
    "plan-build-push",
    { ...baseParams, dryRunVerified: true, validationDigest: digest, status: "executed" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(direct.executed, false);
  assert.equal(direct.validationResult, "INVALID");
  assert.match(direct.failureMessages.join(" "), /VALIDATION_REQUIRED_BEFORE_EXECUTE/);

  // VALIDATE_ONLY issues a single-use ticket.
  const validated = await runGovernedAction(
    runtime,
    "plan-build-push",
    { ...baseParams, dryRunVerified: false, validationDigest: digest, status: "validated" },
    "VALIDATE_ONLY",
  );
  assert.equal(validated.validationResult, "VALID");
  assert.equal(validated.executed, false);
  assert.equal(runtime.hasValidationTicket(digest), true);

  // First VALIDATE_AND_EXECUTE succeeds and persists the object.
  const executed = await runGovernedAction(
    runtime,
    "plan-build-push",
    { ...baseParams, dryRunVerified: true, validationDigest: digest, status: "executed" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(executed.validationResult, "VALID");
  assert.equal(executed.executed, true);
  assert.equal(runtime.hasValidationTicket(digest), false);

  const page = await runtime.client($Objects.MapsDeployOperation).fetchPage({ $pageSize: 10 });
  assert.equal(page.data.length, 1);
  assert.equal(page.data[0].operationId, "op-build-test-1");

  // Replaying the same VALIDATE_AND_EXECUTE without re-validating must fail closed.
  const replay = await runGovernedAction(
    runtime,
    "plan-build-push",
    { ...baseParams, dryRunVerified: true, validationDigest: digest, status: "executed" },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(replay.executed, false);
  assert.equal(replay.validationResult, "INVALID");
});

test("ADR-2608130100 Green-Cross and ADR-0093 Credential-Card invariants fail closed", async () => {
  const runtime = createMapsOsdkRuntime();
  const now = "2026-12-11T14:30:00.000Z";

  // egressDefaultOff: false must fail closed.
  const egressFail = await runGovernedAction(
    runtime,
    "plan-secrets-sync",
    {
      contractId: "c-bad-egress",
      secretName: MAPS_SECRET_NAME,
      namespace: MAPS_NAMESPACE,
      credentialSource: "credential-card-env",
      requiredKeys: "DATABASE_URL,B2_ACCESS_KEY_ID,B2_SECRET_ACCESS_KEY",
      keychainProhibited: true,
      redactionEnforced: true,
      egressDefaultOff: false,
      dryRunVerified: false,
      status: "validated",
      verifiedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(egressFail.validationResult, "INVALID");
  assert.match(egressFail.failureMessages.join(" "), /GREEN_CROSS_VIOLATION/);

  // macOS Keychain credential source must fail closed.
  const keychainFail = await runGovernedAction(
    runtime,
    "plan-secrets-sync",
    {
      contractId: "c-bad-keychain",
      secretName: MAPS_SECRET_NAME,
      namespace: MAPS_NAMESPACE,
      credentialSource: "macos-keychain",
      requiredKeys: "DATABASE_URL,B2_ACCESS_KEY_ID,B2_SECRET_ACCESS_KEY",
      keychainProhibited: false,
      redactionEnforced: true,
      egressDefaultOff: true,
      dryRunVerified: false,
      status: "validated",
      verifiedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(keychainFail.validationResult, "INVALID");
  assert.match(keychainFail.failureMessages.join(" "), /CREDENTIAL_CARD_VIOLATION/);
  assert.match(keychainFail.failureMessages.join(" "), /ADR_0093_VIOLATION/);

  // Plaintext secret leakage in planSummary must fail closed.
  const leakFail = await runGovernedAction(
    runtime,
    "plan-deploy",
    {
      operationId: "op-leak",
      contractId: `contract-${MAPS_SECRET_NAME}`,
      command: "secrets",
      targetDumper: "none",
      namespace: MAPS_NAMESPACE,
      imageRef: MAPS_IMAGE_REF,
      egressDefaultOff: true,
      credentialSource: "credential-card-env",
      dryRunVerified: false,
      status: "validated",
      planSummary: "postgresql://admin:supersecretpassword@db.example:5432/maps",
      recordedAt: now,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(leakFail.validationResult, "INVALID");
  assert.match(leakFail.failureMessages.join(" "), /SECRET_LEAK_BLOCKED/);
});

test("OSDK CLI supports info, plan-apply, plan-secrets, and verify-static cleanly", async () => {
  const workDir = await mkdtemp(join(tmpdir(), "maps-osdk-cli-"));
  const storePath = join(workDir, "store.json");
  try {
    const info = await runOsdkCli(["info"]);
    assert.equal(info.ontologyRid, ONTOLOGY_RID);
    assert.equal(Array.isArray(info.pinnedDataSources), true);
    assert.equal((info.pinnedDataSources as unknown[]).length, 2);

    const applyRes = (await runOsdkCli([
      "plan-apply",
      "--dumper",
      "gtfs-jp",
      "--mode",
      "VALIDATE_AND_EXECUTE",
      "--store",
      storePath,
    ])) as {
      validation: { validationResult: string };
      execution?: { executed: boolean };
    };
    assert.equal(applyRes.validation.validationResult, "VALID");
    assert.equal(applyRes.execution?.executed, true);

    const staticRes = (await runOsdkCli([
      "verify-static",
      "--mode",
      "VALIDATE_AND_EXECUTE",
      "--store",
      storePath,
    ])) as {
      validation: { validationResult: string };
      execution?: { executed: boolean };
    };
    assert.equal(staticRes.validation.validationResult, "VALID");
    assert.equal(staticRes.execution?.executed, true);

    const persisted = createMapsOsdkRuntime({ storagePath: storePath });
    const dumpers = await persisted.client($Objects.MapsBulkIngestDumper).fetchPage({ $pageSize: 10 });
    assert.equal(dumpers.data.length, 1);
    assert.equal(dumpers.data[0].dumperName, "gtfs-jp");

    const releases = await persisted
      .client($Objects.MapsStaticReleaseArtifact)
      .fetchPage({ $pageSize: 10 });
    assert.equal(releases.data.length, 1);
    assert.equal(releases.data[0].appId, "network.itonami.maps");
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
});

test("repository enforces Zero-.sh, Zero-.mjs, and Zero root/app package-lock.json", async () => {
  const files = await walkFiles(repoRoot, new Set([".git", "node_modules", "dist", "target"]));
  const relFiles = files.map((f) => f.slice(repoRoot.length + 1));
  const shOrMjs = relFiles.filter((rel) => rel.endsWith(".sh") || rel.endsWith(".mjs"));
  assert.deepEqual(shOrMjs, [], `Forbidden .sh/.mjs files found: ${shOrMjs.join(", ")}`);

  const forbiddenLocks = relFiles.filter(
    (rel) => rel === "package-lock.json" || rel === "app/package-lock.json",
  );
  assert.deepEqual(
    forbiddenLocks,
    [],
    `Forbidden npm lockfiles found: ${forbiddenLocks.join(", ")}`,
  );
});
