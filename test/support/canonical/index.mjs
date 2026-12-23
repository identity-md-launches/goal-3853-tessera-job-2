import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Ajv2020 } from "ajv/dist/2020.js";

export const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
export const readText = (relative) => readFileSync(path.join(ROOT, relative), "utf8");
export const readJson = (relative) => JSON.parse(readText(relative));
export const listJson = (dir) => readdirSync(path.join(ROOT, dir)).filter((name) => name.endsWith(".json")).sort();
export const readSchema = (name) => readJson(`schemas/${name}.v1.schema.json`);

/** A deterministic, well-formed identifier. */
export const id = (kind, n) =>
  `urn:tessera:${kind}:${String(n).padStart(8, "0")}-0000-4000-8000-${String(n).padStart(12, "0")}`;

/** Fresh minimal records, so that a test may change them. */
export const sample = (kind) => readJson(`fixtures/canonical/${kind}/valid/minimal.json`);

/** Compile a published schema as an outside consumer would, without our wrapper. */
export function compileSchema(name) {
  const ajv = new Ajv2020({ strict: true, allErrors: true, ownProperties: true });
  ajv.addSchema(readSchema("artifact-reference"));
  ajv.addSchema(readSchema("record-common"));
  return ajv.compile(readSchema(name));
}

export function deepFreeze(value) {
  if (value !== null && typeof value === "object") {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

export function assertIssue(result, expectedPath, keyword) {
  assert.equal(result.valid, false, `expected ${expectedPath} [${keyword}], got a valid result`);
  assert.ok(result.errors.some((issue) => issue.path === expectedPath && issue.keyword === keyword),
    `expected ${expectedPath} [${keyword}], got ${JSON.stringify(result.errors)}`);
}

export function assertValid(result) {
  assert.equal(result.valid, true, JSON.stringify(result.errors));
}
