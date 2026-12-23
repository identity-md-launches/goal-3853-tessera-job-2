# Acceptance evidence

Run `npm run check` from a clean checkout with the [pinned tools](README.md).
Each row names a test and reruns its entire suite, including related cases.

| Criterion | Test | Rerun |
| --- | --- | --- |
| AC-1 | `installed node_modules match the lock exactly` | `npm run check -- test/toolchain.test.mjs` |
| AC-2 | `test processes run with network disabled under npm run check` | `npm run check -- test/toolchain.test.mjs` |
| AC-3 | `hex encodes bytes strictly, including unsupported algorithms and trailing newlines` | `npm run check -- test/contracts.test.mjs` |
| AC-4 | `AC-4: matching bytes exit 0 with outcome match / bytes-match` | `npm run check -- test/verifier.test.mjs` |
| AC-5 | `AC-5: a byte changed in place is mismatch / digest-mismatch, non-zero exit` | `npm run check -- test/verifier.test.mjs` |
| AC-6 | `AC-6: a truncated file is partial / truncated and never match, across chunk sizes` | `npm run check -- test/verifier.test.mjs` |
| AC-7 | `AC-7: a missing reference is unverifiable / missing-reference, with no file access` | `npm run check -- test/verifier.test.mjs` |
| AC-8 | `AC-8: a scope mismatch is invalid / scope-mismatch, decided before the file is opened` | `npm run check -- test/verifier.test.mjs` |
| AC-9 | `AC-9: two artifactIds over the same bytes each match and stay distinct` | `npm run check -- test/verifier.test.mjs` |
| AC-10 | `AC-10: human and JSON renderings of a result carry the same semantics` | `npm run check -- test/verifier.test.mjs` |
| AC-11 | `all outcome, reason and exit-code combinations are checked; only match exits zero` | `npm run check -- test/contracts.test.mjs` |
| AC-12 | `AC-12: 1, 16 and 128 MiB stream under a 32 MiB heap with bounded RSS growth` | `npm run check -- test/streaming.test.mjs` |
| AC-13 | `guide outcomes and reasons agree with the contracts` | `npm run check -- test/docs.test.mjs` |

AC-1 also requires the clean install, typecheck and build preceding the
tests. The toolchain suite checks pipeline configuration locally. Hosted
Azure execution remains unverified. AC-3 includes the valid and malformed
fixture matrix. AC-7 covers both missing references and unsupported methods.
AC-11 checks the outcome, reason and status combinations. For AC-13 review
the [tool choices and replayed reports](README.md) and the
[canonical mapping](compatibility.md) alongside the executable checks.

For cross-checks through the built CLI across all criteria, run
`npm run check -- test/acceptance.test.mjs`.

Review regressions run in three of the same files. The verifier suite checks
equal unsupported scopes and concurrent reuse of a reference. The contracts
suite checks reported measurements and the supported scope and algorithm.
The acceptance suite checks fractional byte counts before file access and
valid integers written in decimal and exponent form. Run all three with
`npm run check -- test/verifier.test.mjs test/contracts.test.mjs test/acceptance.test.mjs`.
