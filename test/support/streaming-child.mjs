// One verification per process so maxRSS measures this file independently.
import { readFile } from "node:fs/promises";
import { verifyArtifact } from "../../dist/verify/index.js";

const [filePath, referencePath] = process.argv.slice(2);
const reference = JSON.parse(await readFile(referencePath, "utf8"));
const result = await verifyArtifact(reference, filePath, "whole-file");

process.stdout.write(JSON.stringify({ result, maxRSSKiB: process.resourceUsage().maxRSS }));
process.exitCode = result.exitCode;
