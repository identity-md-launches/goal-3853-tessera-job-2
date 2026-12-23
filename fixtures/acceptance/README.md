# Offline verifier acceptance fixtures

Run from the repository root:

```sh
npm run check -- test/acceptance.test.mjs
```

The check runner installs from vendored tarballs into an empty local cache,
type-checks, builds, and runs all thirteen acceptance groups with its outbound
TCP/DNS guard enabled. The suite passes that preload to every CLI subprocess.
AC-2 requires the guard's specific `ERR_TESSERA_OFFLINE` error in both the test
process and a child; an unrelated connection failure does not count. A plain
`npm test` skips those two guard probes, as the existing toolchain suite does;
it is not evidence for AC-2. The required check must run them without skips.

All verification cases invoke `node dist/cli/verify.js` as a subprocess. JSON
reports must validate as Verification Result v1. Expected outcomes and exit
codes come from the fixed acceptance contract, independently of production's
exit-code map. AC-10 reconstructs all twelve human fields, including nulls,
measurements, opaque IDs and tool identity, and compares them with JSON.

## Added fixtures

Binary files have no text decoding or newline normalization. `binary.bin` is
exactly nine bytes, hexadecimal `006162630d0a80ff0a` (NUL, ASCII, CRLF, bytes
outside UTF-8, and LF). Its SHA-256 digest is
`6e9d2930ca35d78031526adf3735a254052a8d1fe3f3c19737a15b2086726119`.

| Fixture | Paired input | Expected verification outcome / exit |
| --- | --- | --- |
| `binary.bin` | `binary.reference.json` | `match` / 0, all 9 original bytes |
| `binary.reference.json` | `binary.bin` | `match` / 0 |
| `binary-modified.bin` | `binary.reference.json` | `mismatch` / 1; byte at offset 6 changes from `80` to `81`, length stays 9 |
| `binary-truncated.bin` | `binary.reference.json` | `partial` / 2; final LF removed, length 8 |
| `prefix-digest.reference.json` | `../files/truncated.bin` (`ab`) | `partial` / 2, even though its digest equals the observed prefix; expected length is 3 |
| `overrun-digest.reference.json` | `../files/sample.bin` (`abc`) | `mismatch` / 1 (`length-exceeded`), even though its digest describes `abc`; expected length is 2 |
| `alias.reference.json` | `../files/sample.bin` | `unverifiable` / 3; `sha256` is not an alias for `sha-256` |
| `uppercase-algorithm.reference.json` | `../files/sample.bin` | `unverifiable` / 3; `SHA-256` is not normalized |
| `unsupported-matching-digest.reference.json` | `../files/sample.bin` | `unverifiable` / 3; asserted algorithm `sha-512` must not fall back to SHA-256 even with the correct SHA-256 digest |
| `numeric-id.reference.json` | `../files/sample.bin` | `match` / 0; artifact ID is the string `123` |
| `null-id.reference.json` | `../files/sample.bin` | `match` / 0; artifact ID is the string `null`, not an unknown identity |
| `invalid-utf8.reference.json` | `../files/sample.bin` | `invalid` / 4; an otherwise valid reference has raw `ff` inside its artifact ID, so decoding must fail |

The unsupported-algorithm references intentionally contain the correct SHA-256
digest of `abc`. A verifier that silently substitutes SHA-256 would incorrectly
match them. The prefix and overrun references deliberately make digest equality
insufficient: length must also agree.

## Reused fixtures and invocation cases

Paths below are relative to `fixtures/`. Every listed case also participates in
the human/JSON parity and exit-code matrix; AC-11 detects untested added `.json`
or `.bin` fixtures.

| Fixture or invocation | Expected outcome / exit |
| --- | --- |
| `files/sample.reference.json` + `files/sample.bin` | `match` / 0 |
| `files/empty.reference.json` + `files/empty.bin` | `match` / 0, known length zero |
| `files/sample-second-identity.reference.json` + `files/sample.bin` | `match` / 0 with a distinct ID |
| `cli/quoted.json` + `files/sample.bin` | `match` / 0, preserving the opaque quoted/multiline ID |
| Sample reference + `files/modified.bin` | `mismatch` / 1 (`digest-mismatch`) |
| Sample reference + `files/appended.bin` | `mismatch` / 1 (`length-exceeded`) |
| Empty reference + `files/sample.bin` | `mismatch` / 1 (`length-exceeded`) |
| Sample reference + `files/truncated.bin` or `files/empty.bin` | `partial` / 2 |
| Omitted reference or nonexistent reference path | `unverifiable` / 3 (`missing-reference`), including when the artifact is also absent |
| `files/unsupported-algorithm.reference.json` + sample or absent artifact | `unverifiable` / 3 (`unsupported-algorithm`) |
| `files/scope-mismatch.reference.json` + sample or absent artifact | `invalid` / 4 (`scope-mismatch`) |
| Sample reference with `--scope component` | `invalid` / 4 (`scope-mismatch`) |
| Scope-mismatch reference with `--scope component` | `invalid` / 4; equal unsupported scopes cannot verify v1 original bytes |
| `files/malformed.reference.json`, `cli/broken.txt`, `cli/null.json` | `invalid` / 4 (`malformed-reference`) |
| `references/invalid/bad-hex.json`, `missing-field.json`, `negative-length.json`, `odd-hex.json`, `short-sha256.json`, `unknown-fingerprint-property.json`, `unknown-property.json`, `unsafe-length.json`, `wrong-type.json`, `wrong-version.json` | Each `invalid` / 4 (`malformed-reference`) against the sample file |
| Missing `--file`, unknown flag, repeated file flag, missing flag value | `invalid` / 4 (`bad-usage`) |
| Sample reference + nonexistent artifact | `error` / 5 (`io-error`) |
| `--reference fixtures/cli` (directory) + sample artifact | `error` / 5 (`io-error`) |

`intentionally-absent.bin` and `intentionally-absent.reference.json` must not
exist; the suite checks that explicitly. They describe absent paths, not files
to create. Help is a successful informational command; the rule that only
`match` exits 0 applies to verification invocations. `--help` must list all six
verification outcomes and their codes.

## Observation and memory checks

AC-3, AC-7 and AC-8 install a child-only observer that forbids opening or reading
the artifact path through Node's file APIs. Reference and schema reads remain
available. Any artifact access forces exit 97, including when the CLI catches
the observer's error. AC-8 first verifies this observer with a matching input as
a negative control. Exit 97 is test instrumentation, not a verifier outcome.

AC-9 copies `abc` to a new scratch path and verifies it against the second ID.
Both IDs remain distinct despite equal measurements. Modified bytes retain the
original ID but mismatch; identity alone cannot establish byte equality.

AC-12 generates exactly 32 MiB in `test/scratch/` in 64 KiB deterministic binary
blocks. Each block contains its index. The test computes the reference digest
while writing, then starts the built CLI with `--max-old-space-size=32`, the
network guard, and a 30-second process timeout. It requires `match`, exit 0,
the expected identity, digest and byte count. Generated files are removed by
the suite and are not submitted. This bounds V8 old space, not total process
RSS or external Buffer allocations; the separate landed streaming suite tests
RSS growth across increasing file sizes. No hardware-independent total-memory
bound is inferred from this single acceptance case.

`check-report.md` records the commands actually run, their exit codes, the
delivered file inventory and any limitations. These README/report files are
documentation, not verification inputs. Runtime pins, CI, schema design and
the broader architecture guide belong to the existing toolchain and the other
batch targets; this suite does not add dependencies or redefine those contracts.
