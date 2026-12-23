Fixtures for the canonical record validators in `src/contracts/canonical/`.
Every identity, source and location is a fixture value; none is a real claim.
The bytes described are UTF-8 `abc` and the empty file, as in `../references/`.

- `model/`, `model-version/`, `artifact/`, `source/`: single records, each with
  `valid/` and `invalid/`. The expected path and keyword of every invalid
  record is listed in `test/canonical-records.test.mjs`.
- `sets/`: arrays for `validateRecordSet`. The expected findings are listed in
  `test/canonical-relationships.test.mjs`.
- `json/invalid/`: JSON text that `JSON.parse` accepts but `decodeRecordJson`
  must reject. A repeated name or a rounded number is lost once decoded, so
  read these as text.
