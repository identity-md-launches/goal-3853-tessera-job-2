/**
 * Tool identity for the Tessera offline verifier toolchain.
 *
 * These constants are the single source of tool identity embedded in
 * verification output. They must equal `name` and `version` in package.json;
 * test/toolchain.test.mjs enforces that.
 */
export const TOOL_NAME = "tessera" as const;
export const TOOL_VERSION = "0.1.0" as const;
/** Stable identifier `<name>/<version>` used in machine-readable output. */
export const TOOL_ID = `${TOOL_NAME}/${TOOL_VERSION}` as const;
/** Node.js LTS release the toolchain is pinned to (see .nvmrc). */
export const NODE_RUNTIME = "24.21.0" as const;

export interface ToolIdentity {
  readonly name: typeof TOOL_NAME;
  readonly version: typeof TOOL_VERSION;
}

export const TOOL_IDENTITY: ToolIdentity = Object.freeze({
  name: TOOL_NAME,
  version: TOOL_VERSION,
});
