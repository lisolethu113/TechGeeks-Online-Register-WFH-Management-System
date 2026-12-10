# Final Regression Testing Report

## Execution summary

Execution date: **2026-12-10**. Tests used local Vitest/PGlite fixtures, a local Vite preview, Cypress with headless Chrome 158, and k6 2.4.0. No production system or candidate data was used.

| Suite | Defined | Passed | Failed | Blocked / pending | Notes |
|---|---:|---:|---:|---:|---|
| Vitest unit + PGlite integration | 85 | 85 | 0 | 0 | 5 files; includes the 51-test DB subset. |
| `npm run test:db` subset | 51 | 51 | 0 | 0 | Included in the 85 above; do not add twice. |
| Cypress browser suite | 8 | 6 | 0 | 2 pending | Credential-dependent candidate cases did not run. |
| Legacy test-plan scenarios | 26 | 24 | 0 | 2 blocked | TP-14–TP-24 summarize the automated tests above; not additive. |
| Postman API register | 26 | 0 HTTP | 0 | 25 blocked | API-23 is source review only; it is not an executed HTTP test. |

Across the portfolio register, **104 recorded PASS outcomes, 0 FAIL, 27 BLOCKED, 2 PENDING, and 1 source-review-only case** are listed. The 104 passes comprise 13 historical manual outcomes from 2026-12-02, 85 current Vitest outcomes, and 6 current Cypress outcomes. They are not 104 fresh Week 4 executions. The current automated run is 91/91 = **100%** among executed Vitest/Cypress cases; pending cases are excluded. Neither rate implies full product coverage.

## Regression scope and results

| Module/scenario | Earlier recorded result | Current regression result | Defects / evidence |
|---|---|---|---|
| Authentication form and public recovery routes | TP-01–TP-09 PASS | Cypress public cases PASS; local login screenshot captured | `cypress-run.txt`, `login-screen.png` |
| Candidate/mentor authenticated dashboards | TP-25/26 BLOCKED | Still pending/blocked; test credentials were not accessible to this session | Cypress: two pending |
| Role access and RLS | TP-19–TP-23 PASS in PGlite | 51 database tests pass in current run | `npm-test-db.txt` |
| Attendance check-in/out | Earlier PGlite tests PASS | Included in current 85/85 Vitest run | No remote API request |
| WFH submission and decisions | Earlier validation/RLS tests PASS | Included in current 85/85 run; no authenticated browser/API request | No live request/decision |
| Notifications | Earlier database checks PASS | Database suite passed; browser notification view not exercised | No live notification UI |
| Shifts and breaks | Earlier helper/database tests PASS | Helper and DB tests pass; no authenticated browser operation | `npm-test.txt`, `npm-test-db.txt` |
| Profile management | Earlier helper/RLS tests PASS | Helper and database cases pass; no authenticated profile-edit UI | No live user profile changed |
| CSV report generation | Earlier unit tests PASS | CSV escaping, formula neutralization, and column assertions pass | No authenticated UI download |
| Date/timezone | Earlier SAST tests PASS | Date/time helper and database schedule checks pass | No deployed timezone test |
| Learning progress | Earlier unit/DB tests PASS | Learning helper and database cases pass | No authenticated UI journey |
| D-01 default test timeout | Resolved in Week 2 | Reconfirmed: `npm test` 85/85; `npm run test:db` 51/51 | D-01 stays resolved |

## Build and static analysis

- `npm run build`: PASS. Main minified JS chunk is **804.47 KB** (231.43 KB gzip), above Vite's 500 KB advisory threshold.
- `npm run lint`: exit code 0 with **11 warnings** (10 fast-refresh export warnings and one set-state-in-effect warning).
- `npm audit`: **2 high-severity dependency findings** remain for React Router (`react-router` transitively used by direct `react-router-dom`), advisory IDs GHSA-2rq8-3rm6-2w8f and GHSA-qhgm-jj2j-75wj. No remediation was applied.

## API regression limitation

The Week 3 collection has 31 prepared requests in seven folders and 31 syntactically valid test scripts. The API execution register has 26 cases, but no HTTP request was sent. The current environment has no Postman/Newman executable and no API credentials accessible to this session; the populated `.env` was not read. A trial Newman installation introduced 21 audit findings including one critical finding and was removed. No API pass or defect is claimed.

## Conclusion

Local helper and database regression is green, and the public Cypress flows remain green. Authenticated candidate/mentor UI journeys, API-over-HTTP behavior, and hosted Supabase permissions remain unverified. The next safe step is to make controlled test identities/configuration available through a local non-tracked runner and execute the blocked cases against the isolated project.
