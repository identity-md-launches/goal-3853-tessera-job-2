#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import {
  EXIT_CODES, SCHEMA_VERSION, SUPPORTED_SCOPE, decodeContractJson, parseVerificationResult,
  type VerificationResult,
} from "../contracts/index.js";
import { verifyArtifact } from "../verify/index.js";
import { TOOL_ID } from "../version.js";

const usage = "Usage: verify --reference <file> --file <path> [--scope whole-file] [--json]";
const help = [
  usage,
  "Compare original file bytes offline using SHA-256.",
  "  --json     Print one Verification Result v1 object",
  "  --help     Show this help",
  "  --version  Show the tool identifier",
  "",
  "Verification exit codes:",
  ...Object.entries(EXIT_CODES).map(([name, code]) => `  ${code} ${name}`),
].join("\n");

function options(args: string[]) {
  const { values, tokens } = parseArgs({
    args, strict: true, allowPositionals: false, tokens: true,
    options: {
      reference: { type: "string" },
      file: { type: "string" },
      scope: { type: "string" },
      json: { type: "boolean" },
    },
  });
  const seen = new Set<string>();
  for (const token of tokens) {
    if (token.kind !== "option" || seen.has(token.name)) return;
    seen.add(token.name);
  }
  if (!values.file?.trim() || values.reference?.trim() === "" || values.scope?.trim() === "") return;
  return { file: values.file, reference: values.reference, scope: values.scope ?? SUPPORTED_SCOPE };
}

function failure(reasonCode: "bad-usage" | "malformed-reference" | "io-error"): VerificationResult {
  const outcome = reasonCode === "io-error" ? "error" : "invalid";
  return parseVerificationResult({
    schemaVersion: SCHEMA_VERSION, toolId: TOOL_ID, outcome, reasonCode, exitCode: EXIT_CODES[outcome],
    artifactId: null, scope: null, algorithm: null,
    expected: { digest: null, byteLength: null },
    observed: { digest: null, byteLength: null },
  });
}

async function verify(args: string[]): Promise<VerificationResult> {
  let inputs;
  try {
    inputs = options(args);
  } catch {
    return failure("bad-usage");
  }
  if (!inputs) return failure("bad-usage");
  const { file, reference, scope } = inputs;
  if (!reference) return verifyArtifact(undefined, file, scope);

  let bytes;
  try {
    bytes = await readFile(reference);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return verifyArtifact(undefined, file, scope);
    }
    return failure("io-error");
  }

  let decoded: unknown;
  try {
    decoded = decodeContractJson(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return failure("malformed-reference");
  }
  // A file containing JSON null is present but fails the reference schema.
  if (decoded === null) return failure("malformed-reference");

  return verifyArtifact(decoded, file, scope);
}

function human(result: VerificationResult): string {
  const { expected, observed, ...context } = result;
  const fields = {
    ...context,
    "expected.digest": expected.digest,
    "expected.byteLength": expected.byteLength,
    "observed.digest": observed.digest,
    "observed.byteLength": observed.byteLength,
  };
  return Object.entries(fields).map(([label, value]) => {
    // Quote ambiguous or multiline strings so an opaque ID cannot add report lines.
    const text = typeof value === "string" && value !== "null" && /^[a-zA-Z0-9:._/-]+$/.test(value)
      ? value : JSON.stringify(value);
    return `${label}: ${text}`;
  }).join("\n");
}

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === "--help") {
  console.log(help);
} else if (args.length === 1 && args[0] === "--version") {
  console.log(TOOL_ID);
} else {
  const result = await verify(args);
  if (result.reasonCode === "bad-usage") console.error(usage);
  else if (result.exitCode >= 3) console.error(`verify: ${result.reasonCode}`);
  console.log(args.includes("--json") ? JSON.stringify(result) : human(result));
  process.exitCode = result.exitCode;
}
