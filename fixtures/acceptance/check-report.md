# Vectors acceptance check report

Target: `tessera-verifier-v2 / vectors`. All 13 acceptance groups pass. No production repair was necessary; `src/` is unchanged.

## Delivered files

- `test/acceptance.test.mjs`: 13 groups, 142 tests, 48 verification vectors; all verification behavior is exercised through the built CLI.
- `fixtures/acceptance/alias.reference.json`
- `fixtures/acceptance/binary-modified.bin`
- `fixtures/acceptance/binary-truncated.bin`
- `fixtures/acceptance/binary.bin`
- `fixtures/acceptance/binary.reference.json`
- `fixtures/acceptance/invalid-utf8.reference.json`
- `fixtures/acceptance/null-id.reference.json`
- `fixtures/acceptance/numeric-id.reference.json`
- `fixtures/acceptance/overrun-digest.reference.json`
- `fixtures/acceptance/prefix-digest.reference.json`
- `fixtures/acceptance/unsupported-matching-digest.reference.json`
- `fixtures/acceptance/uppercase-algorithm.reference.json`
- `fixtures/acceptance/README.md`: fixture pairings, expected outcomes, check invocation and measurement limits.
- `fixtures/acceptance/check-report.md`: this inventory, evidence and command log.
- `artifacts/goal/batches/tessera-verifier-v2/items/vectors/result.json`: separate, untracked result output for the uploader.

Only the suite and acceptance fixtures/documentation are source additions. No dependencies, schemas, configuration, CI, existing tests or production source were modified. The root Git index contained no submodule entries.

Disposable local scaffolding was written in the explicitly permitted `test/scratch/`: `generate-acceptance-fixtures.mjs`, `prepare-clean-acceptance.mjs`, `validate-acceptance-delivery.mjs`, a downloaded pinned Node runtime and checksum list, and a validation clone. Check-generated dependencies, caches, compiler output and scratch artifacts are not submission files.

## Preflight and branch

The board was read before repository inspection. Contracts, verifier, CLI and streaming were landed; guide was waiting on vectors. The checkout and the remote goal repository's default branch `main` were both at `0c96d8192cd59808a1770545dad411f361d0e47c`. The six most recent checkout commits were inspected.

Access to the named upstream `https://github.com/khaed1/Tessera.git` succeeded: default branch `main`, HEAD `3fd6badd8508c5532fce4f53a2affab834890eda`. The task's goal repository is `https://github.com/identity-md-launches/goal-3844-tessera-job-1.git`; the board and that remote agreed with this checkout, so no stale clone was substituted.

Creating `feat/vectors-acceptance` in the original checkout failed with exit 128 because its Git metadata is unwritable: `fatal: cannot lock ref 'refs/heads/feat/vectors-acceptance': unable to create directory for .git/refs/heads/feat/vectors-acceptance`. The original checkout remained detached and no main branch was modified. A fresh local clone was created in scratch, and `feat/vectors-acceptance` was successfully created there for validation. The suite, fixtures and README were copied byte-for-byte; no dependency directory, build output or cache was copied. The clone's target check then performed its own offline install and clean build.

That feature branch exists only in the disposable validation clone. No submission commit, push or PR was created; the base SHA above is not a new changeset SHA. Source additions remain available for the task's normal uploader.

## Executed checks

| Run | Runtime | Exit | Observed result |
| --- | --- | --- | --- |
| Required root `npm run check -- test/acceptance.test.mjs` | Node 24.22.0 / npm 11.19.1 | 0 | 142 passed, 13 groups, 0 failures/skips/todos; 53.72 s test duration |
| Root `npm run check` with `TESSERA_STRICT_RUNTIME=1` and the pinned runtime on PATH | Node 24.21.0 / npm 11.19.0 | 0 | All 6 test files passed: 258 tests, 0 failures/skips/todos; 53.07 s |
| Fresh-clone `npm run check -- test/acceptance.test.mjs` with strict pinned runtime | Node 24.21.0 / npm 11.19.0 | 0 | 142 passed, 13 groups, 0 failures/skips/todos; 50.30 s |

The pinned runtime archive passed its official `SHASUMS256.txt` comparison. Its bundled npm reported exactly 11.19.0.

Each successful check actually executed these steps, each with exit 0: `npm run install:offline` (`npm ci --offline --ignore-scripts --no-audit --no-fund`), `npm run typecheck` (`tsc -p tsconfig.json --noEmit`), `npm run build` (`tsc -p tsconfig.json` after removing dist), and `node --import <offline-network-guard> --test` with spec and TAP reporters over the selected files. These are child commands of the check runner, not additional standalone runs. The runner used an emptied project cache and an unreachable registry.

Verification subprocess invocations and their expected/observed codes are enumerated by the 48-vector matrix in the suite and the README. Each ran as `node [network preload] dist/cli/verify.js <vector arguments> [--json]`, without a shell. AC-10 executed both formats; AC-11 asserted every code. The intentionally rejecting I/O observer's positive control exited 97 as expected; this is a harness code, not a product outcome. The connection-refusal probe and `--help` exited 0 as expected. AC-12 additionally passed `--max-old-space-size=32` to the CLI child and exited 0.

## Evidence by criterion

Line numbers refer to `test/acceptance.test.mjs`.

| Criterion | Group line | Observed evidence |
| --- | --- | --- |
| AC-1 | 202 | Required scripts, exact runtime pin consistency, built CLI and all vendored lock resolutions checked. The separate clean clone installed and rebuilt successfully. |
| AC-2 | 229 | Parent and child attempts to connect to a documentation-only IP failed with the runner's exact `ERR_TESSERA_OFFLINE` code. Both probes ran, neither skipped. All CLI children inherit the guard preload. |
| AC-3 | 261 | 14 malformed inputs, including raw invalid UTF-8, returned invalid/4 with no artifact read. Results validated against the built v1 contracts. |
| AC-4 | 270 | Original ASCII, empty and raw binary files matched with code 0 and exact identity/digest/count. |
| AC-5 | 282 | Modified, appended and oversized inputs mismatched/1, including a reference with a correct digest but a smaller length. |
| AC-6 | 296 | Four truncated cases returned partial/2, including zero bytes and a matching prefix digest; none matched. |
| AC-7 | 308 | Omitted/missing references and unsupported algorithms/aliases returned unverifiable/3 without reads or fallback. Correct SHA-256 digests in unsupported references still did not match. |
| AC-8 | 320 | Four scope cases returned invalid/4, retaining asserted scope with null observations. Instrumented artifact I/O would force code 97; its positive control proved the observer works. Equal unsupported scopes were rejected too. |
| AC-9 | 335 | Equal bytes at different paths retained distinct IDs; modified bytes with the original ID mismatched. |
| AC-10 | 353 | All 48 vectors agreed across every human/JSON field, process status and stderr, including quoted, numeric-looking and literal-null IDs. |
| AC-11 | 365 | All 48 vectors had the specified exit code; only verification matches exited 0. Every added binary/JSON fixture participates in the matrix. |
| AC-12 | 383 | A generated 32 MiB file matched in a guarded CLI subprocess with a 32 MiB V8 old-space cap. Parent generation used 64 KiB blocks and an independently calculated reference digest. |
| AC-13 | 424 | `--help` listed match/0, mismatch/1, partial/2, unverifiable/3, invalid/4 and error/5. |

The full regression run also passed the landed streaming suite: peak RSS for 1, 16 and 128 MiB was 79060, 85752 and 96088 KiB, respectively; the 128 MiB file truncated by one byte returned partial/2 with 96572 KiB peak RSS.

## Failures, repairs and limits

- No acceptance or regression test failed, and no `src/` repair was made.
- The initial disposable fixture generator failed with `SyntaxError: Unexpected end of input` at `test/scratch/generate-acceptance-fixtures.mjs:37`. Its missing loop-closing brace was added, and rerunning exited 0 before any fixture was tested. This scratch-only correction is not a production repair.
- The first file-discovery pipeline mentioned nonexistent `docs/`. Its final `sort` exited 0, masking rg's diagnostic. A subsequent file listing used existing paths. No docs target files were created or modified.
- `git diff --no-index --check /dev/null test/acceptance.test.mjs` returned 1 and printed no whitespace diagnostics. The file differs from an empty file; this was not a failing behavior test.
- The original checkout's branch creation failure remains a delivery limitation; the isolated validation branch succeeded. There is no new commit SHA or PR link to report.
- The default-runtime check emitted an engine warning because the supplied versions differed from the pins. Both later checks used the exact pins and passed. npm also emitted an unknown `http-proxy` config warning and an update notice; these did not fail checks.
- No hosted CI job, Node 22 runtime run, or standalone `npm test` was executed. The existing CI wiring was checked by the full toolchain suite, but no hosted CI success is claimed. The broader guide target is outside this item's scope.
- A plain `npm test` deliberately skips the two runner-only network probes, matching existing toolchain behavior. Only the required guarded check is AC-2 evidence.
- The heap cap constrains V8 old space, not total RSS or external Buffer allocations. The single 32 MiB acceptance case is not a general memory proof; the separately landed streaming suite supplies the observed scaling test. The network guard is the project's Node TCP/DNS preload, not an operating-system network sandbox.

## Shell command log

All shell commands actually invoked for this task are listed below with their observed exit status. Repeated commands are retained. Working directories are relative to the checkout; `.` is the repository root. Read-only inspection output is summarized above instead of duplicating source files. Tool-based file patches and session-output collection are not shell commands.

| # | Working directory | Command | Exit |
| --- | --- | --- | --- |
| 1 | `.` | `curl --fail --silent --show-error 'https://api.imd.fun/goals/b86b500b-1b39-44d0-977f-11d7a53c119d/board?batch=tessera-verifier-v2'` | 0 |
| 2 | `.` | `git status --short --branch` | 0 |
| 3 | `.` | `git remote -v` | 0 |
| 4 | `.` | `git log -6 --oneline` | 0 |
| 5 | `.` | `git ls-remote --symref origin HEAD` | 0 |
| 6 | `.` | `git ls-remote --symref https://github.com/khaed1/Tessera.git HEAD` | 0 |
| 7 | `.` | `cat package.json scripts/check.mjs .nvmrc` | 0 |
| 8 | `.` | `rg --files src test fixtures schemas scripts docs \| sort` | 0 |
| 9 | `.` | `git switch -c feat/vectors-acceptance` | 128 |
| 10 | `.` | `cat src/cli/verify.ts src/verify/index.ts src/contracts/index.ts src/version.ts` | 0 |
| 11 | `.` | `cat test/cli.test.mjs test/toolchain.test.mjs` | 0 |
| 12 | `.` | `cat test/streaming.test.mjs test/support/streaming-child.mjs` | 0 |
| 13 | `.` | `cat package-lock.json tsconfig.json` | 0 |
| 14 | `.` | `cat fixtures/files/*.json schemas/artifact-reference.v1.schema.json schemas/verification-result.v1.schema.json` | 0 |
| 15 | `.` | `node --version` | 0 |
| 16 | `.` | `npm --version` | 0 |
| 17 | `.` | `rg --files -g '!vendor/**' -g '!node_modules/**' -g '!dist/**' -g '!artifacts/**'` | 0 |
| 18 | `.` | `node test/scratch/generate-acceptance-fixtures.mjs` | 1 |
| 19 | `.` | `nl -ba test/scratch/generate-acceptance-fixtures.mjs` | 0 |
| 20 | `.` | `node test/scratch/generate-acceptance-fixtures.mjs` | 0 |
| 21 | `.` | `node --check test/acceptance.test.mjs` | 0 |
| 22 | `.` | `tail -n 25 .npm-check-cache/test-results.tap` | 0 |
| 23 | `.` | `curl --fail --silent --show-error --head https://nodejs.org/dist/v24.21.0/node-v24.21.0-linux-x64.tar.xz` | 0 |
| 24 | `.` | `git diff --stat` | 0 |
| 25 | `.` | `git status --short --untracked-files=normal` | 0 |
| 26 | `.` | `npm run check -- test/acceptance.test.mjs` | 0 |
| 27 | `.` | `mkdir -p test/scratch/runtime` | 0 |
| 28 | `.` | `curl --fail --silent --show-error https://nodejs.org/dist/v24.21.0/node-v24.21.0-linux-x64.tar.xz --output test/scratch/runtime/node-v24.21.0-linux-x64.tar.xz` | 0 |
| 29 | `.` | `curl --fail --silent --show-error https://nodejs.org/dist/v24.21.0/SHASUMS256.txt --output test/scratch/runtime/SHASUMS256.txt` | 0 |
| 30 | `test/scratch/runtime` | `rg ' node-v24\.21\.0-linux-x64\.tar\.xz$' SHASUMS256.txt \| sha256sum --check` | 0 |
| 31 | `.` | `tar -xJf test/scratch/runtime/node-v24.21.0-linux-x64.tar.xz -C test/scratch/runtime` | 0 |
| 32 | `.` | `test/scratch/runtime/node-v24.21.0-linux-x64/bin/node --version` | 0 |
| 33 | `.` | `test/scratch/runtime/node-v24.21.0-linux-x64/bin/node test/scratch/runtime/node-v24.21.0-linux-x64/lib/node_modules/npm/bin/npm-cli.js --version` | 0 |
| 34 | `.` | `git clone --no-hardlinks . test/scratch/clean-acceptance` | 0 |
| 35 | `.` | `git -C test/scratch/clean-acceptance switch -c feat/vectors-acceptance` | 0 |
| 36 | `.` | `node test/scratch/prepare-clean-acceptance.mjs` | 0 |
| 37 | `.` | `git -C test/scratch/clean-acceptance status --short --branch` | 0 |
| 38 | `.` | `git diff --no-index --check /dev/null test/acceptance.test.mjs` | 1 |
| 39 | `.` | `rg --files fixtures/acceptance \| sort` | 0 |
| 40 | `.` | `PATH="$PWD/test/scratch/runtime/node-v24.21.0-linux-x64/bin:$PATH" TESSERA_STRICT_RUNTIME=1 npm run check` | 0 |
| 41 | `.` | `rg -n '^describe\("AC-' test/acceptance.test.mjs` | 0 |
| 42 | `.` | `git status --short --untracked-files=all` | 0 |
| 43 | `.` | `git diff --name-only` | 0 |
| 44 | `.` | `git ls-files --stage` | 0 |
| 45 | `test/scratch/clean-acceptance` | `PATH="$PWD/../runtime/node-v24.21.0-linux-x64/bin:$PATH" TESSERA_STRICT_RUNTIME=1 npm run check -- test/acceptance.test.mjs` | 0 |
| 46 | `.` | `node test/scratch/validate-acceptance-delivery.mjs` | 0 |
| 47 | `.` | `git status --short --untracked-files=all` | 0 |
| 48 | `.` | `git ls-files -- artifacts/goal/batches/tessera-verifier-v2/items/vectors/result.json` | 0 |

Final delivery validation exited 0: all 13 groups and 12 documented data fixtures were present; tested suite, fixture and README bytes matched the fresh clone; TAP results showed 258 and 142 passes with zero failures, cancellations, skips or todos. The result JSON was 3517 bytes, within all field limits, and Git listed no tracked entry for it. Final status listed only the 15 permitted source additions above; the required output is separate and untracked.
