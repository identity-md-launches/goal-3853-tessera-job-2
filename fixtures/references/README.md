These fixtures exercise the v1 JSON Schemas and typed validators in
`src/contracts/index.ts`. All identities are fixture subjects, independent of
their content fingerprints. No fixture asserts provenance, trust, rights or
package completeness.

- `valid/`: references for UTF-8 `abc` (three bytes, no newline), a second identity
  with those same bytes, an empty file, an unsupported `sha-512` method for `abc`,
  and a `component` scope. The last two are schema-valid; the verifier must decide
  support and scope compatibility before reading bytes.
- `invalid/`: missing field, wrong type, bad hex, negative length, unknown field,
  wrong schema version, unknown nested field, short SHA-256 digest, odd hex and an
  unsafe integer byte count. These are valid JSON documents with invalid contracts.
- `results/valid/`: every outcome and reason code, including unknown reference
  context, an empty truncated observation, and I/O failure before or after reads.
  The digest-mismatch observation is UTF-8 `abd`; the partial observation is `ab`.
  Length-exceeded and interrupted reads retain their observed counts without
  inventing a digest. Null means unknown; zero means a known zero-byte observation.
- `results/invalid/`: malformed and inconsistent results, including the six basic
  invalid-input classes, incorrect exit/reason/tool codes, unknown outcome,
  missing or unknown nested properties, unknown match measurements and short hex.

Both contracts use `schemaVersion: "1"`. A result has `outcome`, `reasonCode`,
`exitCode`, `artifactId`, `scope`, `algorithm`, `expected` and `observed` (each with
`digest` and `byteLength`), and `toolId` equal to `TOOL_ID` from `src/version.ts`.
Every key is required; result context and measurement values may be null when
unknown. Match requires known context and measurements. Schema validation checks
structure and outcome codes; it does not read a file or establish byte equality.

| Outcome | Exit code | Reason codes |
| --- | --- | --- |
| match | 0 | bytes-match |
| mismatch | 1 | digest-mismatch, length-exceeded |
| partial | 2 | truncated |
| unverifiable | 3 | missing-reference, unsupported-algorithm |
| invalid | 4 | malformed-reference, scope-mismatch, bad-usage |
| error | 5 | io-error |

`validateArtifactReference(value)` and `validateVerificationResult(value)` return
`{ valid: true, value, errors: [] }` or `{ valid: false, errors }`.
`parseArtifactReference(value)` and `parseVerificationResult(value)` accept decoded
JSON values and throw `ContractValidationError` on failure. Each issue includes
`keyword`, `message`, `path` (JSON Pointer to the bad or missing property), the
corresponding `instancePath`, `schemaPath` and `params`. The root pointer is `""`.
For result measurements, the helpers also report `consistency` errors after
schema validation. Use `decodeContractJson` for JSON text so fractional
counts cannot be rounded away before validation.
Validation preserves inputs, returns all errors, and never resolves schema IDs
over the network. A deployed build must retain `schemas/` alongside `dist/`.

Run the complete offline contract check from the repository root:

```sh
npm run check -- test/contracts.test.mjs
```
