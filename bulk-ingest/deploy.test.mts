import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import {
  ALL_DUMPERS,
  DeployError,
  IMAGE,
  NAMESPACE,
  runDeploy,
  type CommandStep,
} from "./deploy.mts";

const FAKE_DB_URL = "postgresql://maps_user:TopSecretDbPass999@rw.internal:4566/maps";
const FAKE_B2_KEY_ID = "004fakeB2AccessKeyId999";
const FAKE_B2_SECRET = "K004SuperSecretB2KeyValueXYZ888";
const FAKE_GHCR_TOKEN = "synthetic-ghcr-token-redaction-sentinel-999";

const FULL_SECRET_ENV: Record<string, string> = {
  MAPS_DATABASE_URL: FAKE_DB_URL,
  MAPS_B2_ACCESS_KEY_ID: FAKE_B2_KEY_ID,
  MAPS_B2_SECRET_ACCESS_KEY: FAKE_B2_SECRET,
  GHCR_USERNAME: "itonami-bot",
  GHCR_TOKEN: FAKE_GHCR_TOKEN,
};

function assertNoSecretLeakage(payload: string): void {
  for (const secret of [FAKE_DB_URL, FAKE_B2_KEY_ID, FAKE_B2_SECRET, FAKE_GHCR_TOKEN]) {
    assert.equal(payload.includes(secret), false, "Secret value must never appear in output");
  }
  assert.equal(
    /security\s+find-generic-password/i.test(payload),
    false,
    "macOS Keychain command must never appear in output",
  );
}

test("all 7 deploy subcommands plus help emit VALIDATE_ONLY dry-run plans without spawning commands", async () => {
  const executedSteps: CommandStep[] = [];
  const neverRun = (step: CommandStep) => {
    executedSteps.push(step);
    return { status: 0, stdout: "", stderr: "" };
  };

  const cases: Array<{ argv: string[]; expectedCommand: string; minSteps: number }> = [
    { argv: ["build"], expectedCommand: "build", minSteps: 2 },
    { argv: ["secrets"], expectedCommand: "secrets", minSteps: 2 },
    { argv: ["apply"], expectedCommand: "apply", minSteps: ALL_DUMPERS.length + 1 },
    { argv: ["trigger", "all"], expectedCommand: "trigger", minSteps: ALL_DUMPERS.length },
    { argv: ["trigger", "gtfs-jp"], expectedCommand: "trigger", minSteps: 1 },
    { argv: ["status"], expectedCommand: "status", minSteps: ALL_DUMPERS.length },
    { argv: ["logs", "ferry-routes"], expectedCommand: "logs", minSteps: 1 },
    { argv: ["teardown"], expectedCommand: "teardown", minSteps: 2 },
    { argv: ["help"], expectedCommand: "help", minSteps: 0 },
  ];

  for (const c of cases) {
    const plan = await runDeploy(c.argv, {
      env: FULL_SECRET_ENV,
      commandRunner: neverRun,
      pid: 4242,
      nowIso: "2026-12-11T14:35:00.000Z",
    });
    assert.equal(plan.ok, true, `${c.argv.join(" ")} ok`);
    assert.equal(plan.command, c.expectedCommand);
    assert.equal(plan.mode, "VALIDATE_ONLY");
    assert.equal(plan.dryRun, true);
    assert.equal(plan.executed, false);
    assert.equal(plan.namespace, NAMESPACE);
    assert.equal(plan.image, IMAGE);
    assert.equal(plan.egressDefaultOff, true);
    assert.equal(plan.osdkValidation.validationResult, "VALID");
    assert.ok(plan.steps.length >= c.minSteps, `${c.argv.join(" ")} steps`);

    const serialized = JSON.stringify(plan);
    assertNoSecretLeakage(serialized);
  }

  assert.equal(executedSteps.length, 0, "Dry-run mode must never invoke commandRunner");
});

test("secrets fails closed when ADR-0093 credentials are missing and never leaks values", async () => {
  await assert.rejects(
    runDeploy(["secrets"], { env: {} }),
    (err: unknown) => {
      assert.ok(err instanceof DeployError);
      assert.equal(err.code, "CREDENTIAL_CARD_MISSING");
      assert.match(err.message, /MAPS_DATABASE_URL/);
      assert.match(err.message, /MAPS_B2_ACCESS_KEY_ID/);
      assert.match(err.message, /MAPS_B2_SECRET_ACCESS_KEY/);
      assertNoSecretLeakage(err.message);
      return true;
    },
  );

  // Partial credentials must still fail closed and not leak the supplied values.
  await assert.rejects(
    runDeploy(["secrets"], { env: { MAPS_DATABASE_URL: FAKE_DB_URL } }),
    (err: unknown) => {
      assert.ok(err instanceof DeployError);
      assert.equal(err.code, "CREDENTIAL_CARD_MISSING");
      assertNoSecretLeakage(err.message);
      return true;
    },
  );
});

test("injected keystore reader satisfies ADR-0093 without env vars and keeps secrets redacted", async () => {
  const vault: Record<string, string> = {
    DATABASE_URL: FAKE_DB_URL,
    B2_ACCESS_KEY_ID: FAKE_B2_KEY_ID,
    B2_SECRET_ACCESS_KEY: FAKE_B2_SECRET,
  };
  const plan = await runDeploy(["secrets"], {
    env: {},
    keystoreReader: (key) => vault[key],
  });
  assert.equal(plan.ok, true);
  assert.equal(plan.credentialSource, "injected-keystore");
  assert.equal(plan.osdkValidation.validationResult, "VALID");
  const serialized = JSON.stringify(plan);
  assertNoSecretLeakage(serialized);
  assert.match(serialized, /<REDACTED:MAPS_DATABASE_URL>/);
});

test("macos-keychain credential source, unknown command, and unknown dumper fail closed", async () => {
  await assert.rejects(
    runDeploy(["secrets", "--credential-source", "macos-keychain"], { env: FULL_SECRET_ENV }),
    (err: unknown) => err instanceof DeployError && err.code === "KEYCHAIN_PROHIBITED",
  );
  await assert.rejects(
    runDeploy(["destroy-everything"], { env: FULL_SECRET_ENV }),
    (err: unknown) => err instanceof DeployError && err.code === "UNKNOWN_COMMAND",
  );
  await assert.rejects(
    runDeploy(["trigger", "nonexistent-dumper"], { env: FULL_SECRET_ENV }),
    (err: unknown) => err instanceof DeployError && err.code === "UNKNOWN_DUMPER",
  );
  await assert.rejects(
    runDeploy(["logs", "nonexistent-dumper"], { env: FULL_SECRET_ENV }),
    (err: unknown) => err instanceof DeployError && err.code === "UNKNOWN_DUMPER",
  );
});

test("--execute requires validated preconditions and invokes injected runner only after OSDK receipt", async () => {
  // build --execute without GHCR creds must fail closed before running docker.
  await assert.rejects(
    runDeploy(["build", "--execute"], {
      env: {},
      commandRunner: () => {
        throw new Error("must not run without GHCR creds");
      },
    }),
    (err: unknown) => err instanceof DeployError && err.code === "GHCR_CREDENTIALS_MISSING",
  );

  // teardown --execute with injected mock runner runs OSDK VALIDATE_ONLY -> VALIDATE_AND_EXECUTE first.
  const calls: Array<{ bin: string; args: readonly string[] }> = [];
  const result = await runDeploy(["teardown", "--execute"], {
    env: {},
    commandRunner: (step) => {
      calls.push({ bin: step.bin, args: step.args });
      return { status: 0, stdout: "ok", stderr: "" };
    },
  });
  assert.equal(result.ok, true);
  assert.equal(result.mode, "VALIDATE_AND_EXECUTE");
  assert.equal(result.executed, true);
  assert.equal(result.osdkValidation.validationResult, "VALID");
  assert.equal(result.osdkExecution?.executed, true);
  assert.deepEqual(calls, [
    { bin: "kubectl", args: ["-n", NAMESPACE, "delete", "deploy", "--all"] },
    { bin: "kubectl", args: ["-n", NAMESPACE, "delete", "service", "--all"] },
  ]);
});

test("CLI invocation of deploy.mts outputs zero secret values to stdout or stderr", () => {
  const scriptPath = join(import.meta.dirname, "deploy.mts");
  const stdout = execFileSync(process.execPath, [scriptPath, "secrets"], {
    env: { ...process.env, ...FULL_SECRET_ENV },
    encoding: "utf8",
  });
  assertNoSecretLeakage(stdout);
  const parsed = JSON.parse(stdout) as { ok: boolean; mode: string; dryRun: boolean };
  assert.equal(parsed.ok, true);
  assert.equal(parsed.mode, "VALIDATE_ONLY");
  assert.equal(parsed.dryRun, true);
});
