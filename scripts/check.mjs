#!/usr/bin/env node
// Offline, reproducible project check.
//
//   npm run check                      -> install, typecheck, build, run every test suite
//   npm run check -- test/a.test.mjs   -> install, typecheck, build, run exactly the given suites
//
// Steps:
//   1. validate the requested test files exist (fail fast, before installing)
//   2. `npm run install:offline` against an empty project-local cache with an
//      unreachable registry, so the install can only succeed from vendor/npm
//   3. `npm run typecheck`
//   4. clean `npm run build` (dist/ removed first)
//   5. `node --test` over the suites, with a preload that refuses any outbound
//      network connection or DNS lookup made inside the test processes
// Any failed step, a missing suite, or a run that executes zero tests exits non-zero.

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE_DIR = path.join(ROOT, ".npm-check-cache");
const TEST_DIRS = ["test", "handoff"];
// Unroutable port on loopback: any accidental registry request fails immediately.
const DEAD_REGISTRY = "http://127.0.0.1:9/";

// Preload injected into every test process: refuses TCP connections and DNS
// lookups. Local IPC (unix sockets / named pipes) and child processes stay allowed.
const NETWORK_GUARD = `
import net from "node:net";
import dns from "node:dns";
const refuse = (what) => {
  const err = new Error("network access is disabled during offline checks: " + what);
  err.code = "ERR_TESSERA_OFFLINE";
  throw err;
};
const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  let opts = args[0];
  if (Array.isArray(opts)) opts = opts[0];
  if (opts && typeof opts === "object" && typeof opts.path === "string") return connect.apply(this, args);
  if (typeof opts === "string" && Number.isNaN(Number(opts))) return connect.apply(this, args);
  refuse("socket connect");
};
for (const name of ["lookup", "resolve", "resolve4", "resolve6", "resolveAny"]) {
  dns[name] = () => refuse("dns." + name);
  if (dns.promises) dns.promises[name] = async () => refuse("dns.promises." + name);
}
globalThis.__TESSERA_OFFLINE_GUARD__ = true;
`;
const GUARD_URL = "data:text/javascript," + encodeURIComponent(NETWORK_GUARD);

function log(msg) {
  process.stdout.write(`[check] ${msg}\n`);
}

function fail(msg, code = 1) {
  process.stderr.write(`[check] FAILED: ${msg}\n`);
  process.exit(code);
}

function parseArgs(argv) {
  const args = argv[0] === "--" ? argv.slice(1) : argv.slice();
  for (const a of args) {
    if (a.startsWith("-")) fail(`unknown option ${a}; usage: npm run check [-- <test files...>]`, 2);
  }
  return args;
}

function discoverSuites() {
  const found = [];
  for (const dir of TEST_DIRS) {
    const abs = path.join(ROOT, dir);
    if (!existsSync(abs)) continue;
    for (const name of readdirSync(abs).sort()) {
      if (name.endsWith(".test.mjs") && statSync(path.join(abs, name)).isFile()) {
        found.push(`${dir}/${name}`);
      }
    }
  }
  return found;
}

function resolveSuites(requested) {
  if (requested.length === 0) {
    const all = discoverSuites();
    if (all.length === 0) fail("no test suites found (test/*.test.mjs, handoff/*.test.mjs)");
    return all;
  }
  const missing = [];
  const suites = [];
  for (const rel of requested) {
    const abs = path.resolve(ROOT, rel);
    if (!existsSync(abs) || !statSync(abs).isFile()) missing.push(rel);
    else suites.push(path.relative(ROOT, abs).split(path.sep).join("/"));
  }
  if (missing.length) fail(`missing test suite(s): ${missing.join(", ")}`);
  return suites;
}

function offlineEnv() {
  const env = { ...process.env };
  // Drop inherited npm_config_* values (e.g. a user cache/registry) so the run is hermetic.
  for (const key of Object.keys(env)) {
    if (/^npm_config_/i.test(key)) delete env[key];
  }
  return {
    ...env,
    npm_config_cache: CACHE_DIR,
    npm_config_offline: "true",
    npm_config_registry: DEAD_REGISTRY,
    npm_config_audit: "false",
    npm_config_fund: "false",
    npm_config_ignore_scripts: "true",
    npm_config_update_notifier: "false",
    npm_config_progress: "false",
  };
}

function npmCommand() {
  const execpath = process.env.npm_execpath;
  if (execpath && /npm-cli\.js$/.test(execpath) && existsSync(execpath)) {
    return { cmd: process.execPath, pre: [execpath], shell: false };
  }
  return { cmd: process.platform === "win32" ? "npm.cmd" : "npm", pre: [], shell: process.platform === "win32" };
}

function run(label, cmd, args, opts = {}) {
  const shown = args.map((a) => (a === GUARD_URL ? "<offline-network-guard>" : a));
  log(`${label}: ${[path.basename(cmd), ...shown].join(" ")}`);
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env: offlineEnv(), ...opts });
  if (res.error) fail(`${label}: ${res.error.message}`);
  if (res.status !== 0) fail(`${label} exited with ${res.status ?? res.signal}`);
}

function npm(label, script) {
  const { cmd, pre, shell } = npmCommand();
  run(label, cmd, [...pre, "run", script], { shell });
}

const suites = resolveSuites(parseArgs(process.argv.slice(2)));
log(`node ${process.version}, suites: ${suites.join(" ")}`);

// 1. Install from vendor/npm only, with an empty project-local cache.
rmSync(CACHE_DIR, { recursive: true, force: true });
mkdirSync(CACHE_DIR, { recursive: true });
npm("install", "install:offline");

// 2-3. Typecheck and clean build.
npm("typecheck", "typecheck");
rmSync(path.join(ROOT, "dist"), { recursive: true, force: true });
npm("build", "build");

// 4. Tests: spec output to the console, TAP to a file for counting.
const tapFile = path.join(CACHE_DIR, "test-results.tap");
run("test", process.execPath, [
  "--import", GUARD_URL,
  "--test",
  "--test-reporter=spec", "--test-reporter-destination=stdout",
  "--test-reporter=tap", `--test-reporter-destination=${tapFile}`,
  ...suites,
], { env: { ...offlineEnv(), TESSERA_OFFLINE_CHECK: "1" } });

const tap = existsSync(tapFile) ? readFileSync(tapFile, "utf8") : "";
const count = (k) => Number((tap.match(new RegExp(`^# ${k} (\\d+)$`, "m")) || [])[1] ?? NaN);
const tests = count("tests");
const failed = count("fail");
if (!Number.isFinite(tests) || tests === 0) fail("no tests were executed");
if (failed !== 0) fail(`${failed} test(s) failed`);
log(`OK: ${tests} tests passed (${count("pass")} pass, ${count("skipped")} skipped, ${count("todo")} todo) in ${suites.length} suite(s)`);
