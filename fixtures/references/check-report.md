# Contracts output repair check report

This repair removes unrecognized fields from the required result JSON. Its only
top-level keys are now status, check and notes. Contract source and test behavior
are unchanged. This report holds the detailed delivery record outside that strict
output object.

## Files written in this repair

- fixtures/references/check-report.md (this report)
- artifacts/goal/batches/tessera-verifier-v2/items/contracts/result.json (separate application/json output, left untracked)

## Existing target files preserved

- fixtures/references/README.md
- fixtures/references/invalid/bad-hex.json
- fixtures/references/invalid/missing-field.json
- fixtures/references/invalid/negative-length.json
- fixtures/references/invalid/odd-hex.json
- fixtures/references/invalid/short-sha256.json
- fixtures/references/invalid/unknown-fingerprint-property.json
- fixtures/references/invalid/unknown-property.json
- fixtures/references/invalid/unsafe-length.json
- fixtures/references/invalid/wrong-type.json
- fixtures/references/invalid/wrong-version.json
- fixtures/references/results/invalid/bad-hex.json
- fixtures/references/results/invalid/missing-field.json
- fixtures/references/results/invalid/missing-measurement-field.json
- fixtures/references/results/invalid/negative-length.json
- fixtures/references/results/invalid/short-sha256.json
- fixtures/references/results/invalid/unknown-match-measurement.json
- fixtures/references/results/invalid/unknown-measurement-property.json
- fixtures/references/results/invalid/unknown-outcome.json
- fixtures/references/results/invalid/unknown-property.json
- fixtures/references/results/invalid/wrong-exit-code.json
- fixtures/references/results/invalid/wrong-reason.json
- fixtures/references/results/invalid/wrong-tool.json
- fixtures/references/results/invalid/wrong-type.json
- fixtures/references/results/invalid/wrong-version.json
- fixtures/references/results/valid/bad-usage.json
- fixtures/references/results/valid/io-error-after-read.json
- fixtures/references/results/valid/io-error-unknown-reference.json
- fixtures/references/results/valid/io-error.json
- fixtures/references/results/valid/length-exceeded.json
- fixtures/references/results/valid/malformed-reference.json
- fixtures/references/results/valid/match.json
- fixtures/references/results/valid/mismatch.json
- fixtures/references/results/valid/missing-reference.json
- fixtures/references/results/valid/partial-empty.json
- fixtures/references/results/valid/partial.json
- fixtures/references/results/valid/scope-mismatch.json
- fixtures/references/results/valid/unsupported-algorithm.json
- fixtures/references/valid/empty-file.json
- fixtures/references/valid/other-scope.json
- fixtures/references/valid/same-bytes-distinct-identity.json
- fixtures/references/valid/sha256-abc.json
- fixtures/references/valid/unsupported-algorithm.json
- schemas/artifact-reference.v1.schema.json
- schemas/verification-result.v1.schema.json
- src/contracts/index.ts
- test/contracts.test.mjs

## Commands executed during this repair

All commands ran from the repository root. Multiline entries are the exact shell
invocations; their exit code is the returned shell status. The Node/npm version
commands succeeded before the failing scratch-directory discovery in that entry.
Editing through the tool API is not a shell command. The finalizer below writes
this report and the result, validates the JSON shape and sizes, and runs the
listed Git audits. Its helper lives in disposable test/scratch and is not submitted.

### 1. Exit 0

```sh
curl --fail --silent --show-error 'https://api.imd.fun/goals/b86b500b-1b39-44d0-977f-11d7a53c119d/board?batch=tessera-verifier-v2'
```

Board retrieved: contracts working, dependent targets waiting.

### 2. Exit 0

```sh
git status --short --branch
 git log -5 --format='%h %s'
 git remote -v
```

Clean starting checkout on imd-submission; current commit b8ce7ab52949dc35bfc36bc7dc29731f9e63ddc4.

### 3. Exit 0

```sh
cat artifacts/goal/batches/tessera-verifier-v2/items/contracts/result.json
 cat package.json
 cat scripts/check.mjs
 cat tsconfig.json
 cat src/version.ts
```

Read existing result, pinned toolchain, offline check, compiler settings and tool identity.

### 4. Exit 2

```sh
rg --files schemas src/contracts fixtures/references test docs/architecture artifacts/goal/batches/tessera-verifier-v2/items/contracts
```

Listed scoped files; docs/architecture does not exist in this checkout (no line number). No implementation change needed for this output-format repair.

### 5. Exit 0

```sh
git ls-remote --symref origin HEAD
 git ls-remote --symref https://github.com/khaed1/Tessera.git HEAD
 git rev-parse HEAD
```

Both repositories accessible. Both default branches are main. Goal HEAD b0e1f2b220a44a175d51af7310e346fbc10f7e80; upstream HEAD 3fd6badd8508c5532fce4f53a2affab834890eda; local submission HEAD b8ce7ab52949dc35bfc36bc7dc29731f9e63ddc4.

### 6. Exit 0

```sh
cat src/contracts/index.ts schemas/artifact-reference.v1.schema.json schemas/verification-result.v1.schema.json fixtures/references/README.md
 cat test/contracts.test.mjs
```

Reviewed existing contracts, fixtures documentation and tests; retained them unchanged.

### 7. Exit 2

```sh
node --version
 npm --version
 rg --files --hidden --no-ignore test/scratch -g '*npm-cli.js' -g '*canonical-contracts.md' -g '*audit*' -g '*check*' -g '*node'
```

Version commands printed v24.22.0 and 11.19.1. rg failed because test/scratch did not yet exist (no line number); the earlier attempt's downloaded pinned runtime was not available.

### 8. Exit 0

```sh
npm run check -- test/contracts.test.mjs
```

Offline vendored install, typecheck, clean build and 59 contract tests passed; zero failed, skipped or todo. Engine-version and npm notices described below.

### 9. Exit 0

```sh
git diff --check
```

No whitespace errors.

### 10. Exit 0

```sh
git diff --check
```

No whitespace errors after writing the repair.

### 11. Exit 0

```sh
git diff --name-only
```

No tracked source files changed by this repair.

### 12. Exit 0

```sh
git diff --name-only b0e1f2b220a44a175d51af7310e346fbc10f7e80
```

The carried target source files are all inside the assigned paths.

### 13. Exit 0

```sh
git ls-files --others --exclude-standard
```

The new check report is inside fixtures/references.

### 14. Exit 0

```sh
git ls-files -- artifacts/goal/batches/tessera-verifier-v2/items/contracts/result.json
```

The separately uploaded result is untracked.

### 15. Exit 0

```sh
node test/scratch/finalize-contracts-result.mjs
```

Wrote the two listed repair files; JSON keys/size, allowed paths and untracked output assertions passed. The Git subprocesses are listed individually above.

## Check evidence and limits

The required command exited 0. Offline vendored installation, strict TypeScript
checking, the clean build and all 59 contract tests passed: 59 pass, 0 fail,
0 skipped, 0 todo. All 18 valid and 24 invalid JSON fixtures were exercised
against standalone schemas and typed validators. Tests also cover all-error
paths, strict input preservation, runtime schema loading and typed result narrowing.

The installed Node 24.22.0 and npm 11.19.1 differ from the package pins of
24.21.0 and 11.19.0. npm emitted EBADENGINE, an unknown http-proxy environment
option warning, and an update notice. No runtime or configuration was changed.
Two read-only discovery commands exited 2: docs/architecture was absent and
test/scratch was initially absent. Neither diagnostic named a source line or
represented a test failure. The reported output-shape failure is repaired;
a local assertion checks the exact keys and size bounds. The external acceptance
runner has not been rerun here.

Remote access was confirmed for the goal repository and upstream Tessera.
The existing imd-submission branch at
b8ce7ab52949dc35bfc36bc7dc29731f9e63ddc4 was retained; no main-branch change,
new commit, push or PR was performed. Prior attempt claims are not new test
evidence: this repair did not rerun a clean clone, the exact pinned runtime,
Node 22 or remote CI. The broader verifier, CLI, streaming and goal acceptance
checks remain other targets; this report claims only the contracts check.
