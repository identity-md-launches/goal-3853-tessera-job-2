# Verify a file offline

Tessera compares the original bytes of one local file with one supplied
reference. A match says nothing about trust, publisher, rights, safety or
package completeness. Two artifact IDs can match the same bytes and remain
distinct. See [compatibility](compatibility.md) and [acceptance tests](acceptance.md).

## Start from a clean checkout

Provision Node.js 24.21.0 LTS and npm 11.19.0 before disconnecting. Keep
`vendor/npm`, the lockfile, schemas and fixtures in the checkout. From its
root, check the versions against `.nvmrc` and `package.json`, then run

```sh
node --version
npm --version
npm run check
```

This installs from local tarballs with an empty cache and unreachable
registry, checks types, removes dist, builds and runs the suites with a
TCP/DNS guard. See `.npm-check-cache/test-results.tap` for results. To run
the stages separately (without the check runner's guard), use

```sh
npm run install:offline
npm run typecheck
npm run build
npm test
```

The runtime pin fixes the ESM, stream and crypto implementations. The npm
pin keeps lockfile interpretation consistent across installs. Strict
TypeScript 6.0.3 checks discriminated results and emits NodeNext modules
from src to dist. Node's built-in `node:test` runs the compiled code without
a transpiler or external runner. At runtime Ajv 8.20.0 (`Ajv2020`) compiles
the local JSON Schema 2020-12 contracts. Only the compiler probe in
`test/toolchain.test.mjs` registers the vendored ajv-formats 3.0.1 plugin.

## Run verify

After building, use `npm run verify -- --reference fixtures/files/sample.reference.json --file fixtures/files/sample.bin`
for a human report. The examples invoke the built entry point directly
with `--json` for one JSON object on stdout. Diagnostics go to stderr.
Both views report the same fields. The default scope is `whole-file`.
Use `--scope whole-file` to request it explicitly. Only match exits zero
for verification. Standalone `--help` and `--version` are informational.

| Outcome | Exit | Reason codes | Decision |
| --- | --- | --- | --- |
| match | 0 | bytes-match | Exact length and digest agree. |
| mismatch | 1 | digest-mismatch, length-exceeded | Equal length with different digest, or extra bytes. |
| partial | 2 | truncated | EOF before the declared length, even for a matching prefix. |
| unverifiable | 3 | missing-reference, unsupported-algorithm | Omitted or missing reference, or unknown method. No fallback. |
| invalid | 4 | malformed-reference, scope-mismatch, bad-usage | Invalid UTF-8, JSON or schema, incompatible scope, or bad arguments. |
| error | 5 | io-error | Artifact I/O failed or reference read failed other than missing path. |

## JSON contracts

All fields below are required. Both schemas reject extra properties,
including inside nested objects. Names must contain a non-whitespace
character. Counts are integers from 0 through 9007199254740991. Digests
are nonempty lowercase hex byte pairs, exactly 64 characters for sha-256.

### [Artifact Reference v1](../../schemas/artifact-reference.v1.schema.json)

| Field | Meaning |
| --- | --- |
| schemaVersion | String `"1"`. |
| artifactId | Opaque name for the record, independent of path and digest. |
| scope | Exact name of the bytes covered. Only whole-file is supported, without decoding, extraction or normalization. |
| fingerprint.algorithm | Exact method name. Only `sha-256` runs. |
| fingerprint.digest | Expected digest under that method. |
| byteLength | Expected number of original bytes, including zero for an empty file. |

Unknown scope and algorithm names can pass schema validation. Both the CLI
and the library require the requested and asserted scopes to be `whole-file`
before checking the algorithm or opening the artifact. The library captures
the submitted identity, length, scope and fingerprint before asynchronous I/O.

For JSON text, use `decodeContractJson` before either parse helper. It checks
the original byteLength tokens, including decimal and exponent forms.
An ordinary JSON decoder can round a fraction to an integer and lose that
information before validation. The CLI uses the checked decoder.

### [Verification Result v1](../../schemas/verification-result.v1.schema.json)

| Field | Meaning |
| --- | --- |
| schemaVersion | String `"1"`. |
| toolId | Constant `tessera/0.1.0` identifying the checker. |
| outcome | Decision string from the table. |
| reasonCode | One specific reason string allowed for that decision. |
| exitCode | Corresponding integer process status. |
| artifactId | Reference record name. |
| scope | Asserted reference scope, even if rejected. |
| algorithm | Asserted method, even if unsupported. |
| expected.byteLength | Declared count. |
| expected.digest | Declared fingerprint value. |
| observed.byteLength | Count actually read, potentially only through the first excess chunk. |
| observed.digest | Computed digest, covering only the observed prefix on truncation. |

The last seven fields can be null when unknown. Zero is a measurement.
Match, mismatch and partial require all three names, both expected values
and an observed count. Bytes-match and digest-mismatch also require an
observed digest. Overrun stops the stream without finalizing a digest.
For imported results, use `parseVerificationResult(decodeContractJson(text))`
from `dist/contracts/index.js`. Both `parseVerificationResult` and
`validateVerificationResult` check the schema and then compare the two
measurements according to the reason code. In particular, a match requires
equal counts and digests. Running only the portable schema omits that
comparison. To test actual bytes, call `verifyArtifact` or use the CLI.

## Library example

After building, run this module from the checkout root with Node 24.

```js
import { readFile } from "node:fs/promises";
import { decodeContractJson, parseArtifactReference } from "./dist/contracts/index.js";
import { verifyArtifact } from "./dist/verify/index.js";

const bytes = await readFile("fixtures/files/sample.reference.json");
const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const ref = parseArtifactReference(decodeContractJson(text));
const result = await verifyArtifact(ref, "fixtures/files/sample.bin", "whole-file");
console.log(result);
```

## Memory check

The verifier feeds a Node file stream into one incremental SHA-256 hash,
counting bytes and releasing chunks as it goes. With fixed chunkSize
(default 64 KiB highWaterMark), live artifact buffering stays independent
of file length. The CLI reads reference JSON into memory separately.

Run `npm run check -- test/streaming.test.mjs`. Fresh children verify
1, 16 and 128 MiB under `--max-old-space-size=32`. The test prints peak
resident memory from `process.resourceUsage().maxRSS` in KiB and MiB,
including native buffers. The 128 MiB peak may exceed the 1 MiB peak by
at most 24 MiB. It also checks a one-byte truncation. The heap setting
limits V8 old space only. Peak RSS varies by platform.

## Hosted CI

No hosted run of [azure-pipelines.yml](../../azure-pipelines.yml) was
observed. The owner must connect the GitHub repository to Azure Pipelines,
authorize repository access, select the existing YAML at the root and
enable an Ubuntu 24.04 hosted agent with parallel-job capacity. Queue a
run and verify push and main-targeted PR checks. Provisioning Node and npm
can require network access. The pipeline then runs the offline check and
checks for a clean working tree.

## Replayed examples

Each command stands alone. The following stdout objects are pretty-printed.
The last path is deliberately absent.

### match (exit 0)

```sh
node dist/cli/verify.js --reference fixtures/files/sample.reference.json --file fixtures/files/sample.bin --json
```

```json
{
  "schemaVersion": "1",
  "outcome": "match",
  "reasonCode": "bytes-match",
  "exitCode": 0,
  "artifactId": "urn:tessera:fixture:verifier-sample",
  "scope": "whole-file",
  "algorithm": "sha-256",
  "expected": {
    "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    "byteLength": 3
  },
  "observed": {
    "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    "byteLength": 3
  },
  "toolId": "tessera/0.1.0"
}
```

### mismatch (exit 1)

```sh
node dist/cli/verify.js --reference fixtures/files/sample.reference.json --file fixtures/files/modified.bin --json
```

```json
{
  "schemaVersion": "1",
  "outcome": "mismatch",
  "reasonCode": "digest-mismatch",
  "exitCode": 1,
  "artifactId": "urn:tessera:fixture:verifier-sample",
  "scope": "whole-file",
  "algorithm": "sha-256",
  "expected": {
    "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    "byteLength": 3
  },
  "observed": {
    "digest": "a52d159f262b2c6ddb724a61840befc36eb30c88877a4030b65cbe86298449c9",
    "byteLength": 3
  },
  "toolId": "tessera/0.1.0"
}
```

### partial (exit 2)

```sh
node dist/cli/verify.js --reference fixtures/files/sample.reference.json --file fixtures/files/truncated.bin --json
```

```json
{
  "schemaVersion": "1",
  "outcome": "partial",
  "reasonCode": "truncated",
  "exitCode": 2,
  "artifactId": "urn:tessera:fixture:verifier-sample",
  "scope": "whole-file",
  "algorithm": "sha-256",
  "expected": {
    "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    "byteLength": 3
  },
  "observed": {
    "digest": "fb8e20fc2e4c3f248c60c39bd652f3c1347298bb977b8b4d5903b85055620603",
    "byteLength": 2
  },
  "toolId": "tessera/0.1.0"
}
```

### unverifiable (exit 3)

```sh
node dist/cli/verify.js --reference fixtures/files/unsupported-algorithm.reference.json --file fixtures/files/sample.bin --json
```

```json
{
  "schemaVersion": "1",
  "outcome": "unverifiable",
  "reasonCode": "unsupported-algorithm",
  "exitCode": 3,
  "artifactId": "urn:tessera:fixture:verifier-sample",
  "scope": "whole-file",
  "algorithm": "sha-512",
  "expected": {
    "digest": "abababababababababababababababababababababababababababababababababababababababababababababababababababababababababababab",
    "byteLength": 3
  },
  "observed": {
    "digest": null,
    "byteLength": null
  },
  "toolId": "tessera/0.1.0"
}
```

### invalid (exit 4)

```sh
node dist/cli/verify.js --reference fixtures/files/scope-mismatch.reference.json --file fixtures/files/sample.bin --json
```

```json
{
  "schemaVersion": "1",
  "outcome": "invalid",
  "reasonCode": "scope-mismatch",
  "exitCode": 4,
  "artifactId": "urn:tessera:fixture:verifier-sample",
  "scope": "component",
  "algorithm": "sha-256",
  "expected": {
    "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    "byteLength": 3
  },
  "observed": {
    "digest": null,
    "byteLength": null
  },
  "toolId": "tessera/0.1.0"
}
```

### error (exit 5)

```sh
node dist/cli/verify.js --reference fixtures/files/sample.reference.json --file fixtures/files/absent.bin --json
```

```json
{
  "schemaVersion": "1",
  "outcome": "error",
  "reasonCode": "io-error",
  "exitCode": 5,
  "artifactId": "urn:tessera:fixture:verifier-sample",
  "scope": "whole-file",
  "algorithm": "sha-256",
  "expected": {
    "digest": "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    "byteLength": 3
  },
  "observed": {
    "digest": null,
    "byteLength": null
  },
  "toolId": "tessera/0.1.0"
}
```
