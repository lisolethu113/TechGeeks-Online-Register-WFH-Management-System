# Master Defect Register

## Status summary

| Total records | Resolved | Open | Confirmed functional failures in Week 4 |
|---:|---:|---:|---:|
| 2 | 1 | 1 | 0 |

“Open” includes a confirmed dependency advisory finding. Warnings and blocked tests are tracked as risks/limitations, not application defects.

| ID | Defect | Module | Date identified | Reproduction / expected / actual | Severity | Priority | Evidence | Root cause | Fix / retest | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| D-01 | Default test command timed out during PGlite migration setup | Test infrastructure | 2026-12-02 | Before fix, run `npm test`; PGlite `beforeAll` exceeded Vitest's 10-second hook timeout and skipped database tests. Expected: default suite completes. Actual before fix: setup timed out. | Medium | P3 – Medium | [`TEST_PLAN.md`](../TEST_PLAN.md), [`QA_PRACTICAL_SUBMISSION.md`](../QA_PRACTICAL_SUBMISSION.md), current `Evidence/Local_Regression/npm-test.txt` | Migration setup may exceed the default hook timeout. | Set `--hookTimeout=60000` in both scripts. Current retest: `npm test` 85/85 and `npm run test:db` 51/51 passed. | Resolved and retested |
| D-02 | React Router dependency affected by two high-severity advisories | Dependency security | 2026-12-10 (reconfirmed) | `npm audit` identifies installed `react-router`/`react-router-dom` versions in the affected range. Expected: dependencies outside advisory ranges. Actual: `react-router` 7.18.4 is below the fixed 7.18.5 boundary; advisories GHSA-2rq8-3rm6-2w8f and GHSA-qhgm-jj2j-75wj are reported. | High | P2 – High | [`Evidence/Local_Regression/npm-audit.txt`](Week_4/Evidence/Local_Regression/npm-audit.txt) | Vulnerable package versions in the lockfile; no root cause beyond dependency selection established. | Update to a supported patched version, review release notes, then rerun the full suite and audit. No dependency remediation was applied in this QA task. | Open |

## Defect classification

- **Test infrastructure / reliability:** D-01, resolved and regression-tested.
- **Dependency security:** D-02, open and awaiting dependency triage.
- **Functional application defects:** none confirmed by the executed tests.
- **Performance/build advisory:** Vite's main minified JS chunk is 804.47 KB, above its 500 KB advisory threshold. This is not a confirmed functional defect.
- **Code-quality observations:** lint exits 0 with 11 warnings. These are not treated as defects without demonstrated impact.

## Testing limitations

No HTTP API defect can be confirmed from zero executed HTTP requests. Candidate and mentor authenticated UI scenarios remain blocked/pending. Do not close a defect without successful retest evidence.
