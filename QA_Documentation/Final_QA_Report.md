# CAPACITI Online Register & Work-From-Home Management System
## Final Quality Assurance Report

**Team:** The Tech Geeks
**Project:** CAPACITI Online Register & Work-From-Home Management System
**Report date:** 2026-12-10
**Environment:** Local Windows test environment; no production data used

## 1. Cover page

This report consolidates Week 1–4 QA records and current local regression/performance evidence.

## 2. Executive summary

The local Vitest/PGlite suites passed **85/85** tests, Cypress passed **6/6 executed** tests with **2 pending**, and the local k6 static-route smoke test passed all **90 requests** at 1, 3, and 5 VUs. The separate historical manual record has 13 public-route passes dated 2026-12-02; these are not counted as fresh Week 4 executions. No functional failure was observed in the executed cases. The earlier D-01 hook-timeout defect remains resolved and was retested.

The Week 3 Postman collection is prepared and its 31 request scripts validate syntactically, but no HTTP API request was executed. Candidate/mentor authenticated journeys remain blocked because their local credentials were not accessible to this execution process. The two high-severity React Router dependency advisories remain open. Requirement coverage is **17/20 = 85.0%** under the documented counting rule; source-code coverage was not measured.

## 3. Introduction

The portfolio consolidates evidence, execution status, defects, risk, and testing limitations. Prepared requests, source inspection, and pending cases are kept distinct from observed runtime results.

## 4. Project overview

Candidates record attendance, WFH requests, shifts, breaks, profiles, and learning progress. Tech Champions review assigned candidates, decide WFH requests, manage corrections, review progress, and export reports.

## 5. Objectives of testing

- Verify business rules, role boundaries, validation, date handling, and reporting.
- Retest D-01 after its Week 2 resolution.
- Consolidate prior outcomes and avoid fabricated evidence.
- Measure a small, safe local performance workload.
- Identify remaining access, API, coverage, and dependency risks.

## 6. Application architecture

React 19/Vite SPA with React Router; Supabase Auth, PostgREST, Postgres RPCs, grants, and RLS; static Vercel deployment. There is no custom `/api/*` server. The browser uses `@supabase/supabase-js`.

## 7. Testing methodology

Vitest covered deterministic helper logic and PGlite migration/RPC/RLS behavior. Cypress exercised public login/recovery flows. k6 measured local GET response behavior. Postman artifacts were checked offline; no API request was sent. See [`Final_Integrated_Test_Plan.md`](Final_Integrated_Test_Plan.md).

## 8. Testing scope

Included: authentication form behavior, route guards, role/RLS rules, attendance, WFH, notifications, shifts/breaks, profiles, CSV, date/time, learning, corrections/reviews, build/lint, and local `/login` response performance.

Excluded: production, real candidate records, email delivery, authenticated journeys without accessible test identities, HTTP API execution without a safe runner/config, and remote API load testing.

## 9. Manual testing results

The legacy plan records TP-01–TP-13 public browser checks as PASS and TP-25/26 authenticated candidate/mentor flows as BLOCKED. The latter remain blocked. Historical records are in [`TEST_PLAN.md`](../TEST_PLAN.md); the current local login image is in [`Week_4/Evidence/Cypress/login-screen.png`](Week_4/Evidence/Cypress/login-screen.png).

## 10. API testing results

The Postman collection contains 31 requests, seven folders, and 31 syntactically valid test scripts. API-01–API-26 have no HTTP execution evidence: 25 are blocked and API-23 is source review only. Newman was not retained because its dependency tree introduced 21 audit findings, including one critical; the workspace `.env` was not read. No HTTP status or API defect is claimed.

## 11. Unit testing results

The current `npm test` run passed **85/85** tests across five files: 34 helper tests, 21 RLS tests, and 30 shift/database tests. This set includes unit and database integration tests; see [Master_Test_Case_Register.md](Master_Test_Case_Register.md).

## 12. Integration testing results

The PGlite-backed `npm run test:db` subset passed **51/51** tests across two files. These tests exercise migrations, RPCs, grants, RLS, notifications, audit, and shift rules locally. They are not HTTP tests against hosted Supabase.

## 13. Automated testing results

| Tool | Defined | Passed | Failed | Pending |
|---|---:|---:|---:|---:|
| Vitest | 85 | 85 | 0 | 0 |
| Cypress | 8 | 6 | 0 | 2 |
| **Total automated definitions** | **93** | **91** | **0** | **2** |

The executed automation pass rate is 91/91 = **100%**. Pending cases were excluded.

## 14. Regression testing results

Current automated results are consistent with prior local evidence for the exercised flows. D-01 remains resolved: current `npm test` passed 85 tests and `npm run test:db` passed 51. The 13 public manual passes are historical records dated 2026-12-02, not Week 4 reruns. Authenticated dashboard and live API behavior remain unverified. Full results are in [`Final_Regression_Testing_Report.md`](Final_Regression_Testing_Report.md).

## 15. Performance testing results

The local Vite preview `/login` route returned HTTP 200 and HTML for 10, 30, and 50 requests at 1, 3, and 5 VUs. p95 response times were 3.16, 7.89, and 12.22 ms respectively; failed-request rate was 0% in these local samples. This does not measure Supabase or production performance. See [`Performance_Testing_Report.md`](Performance_Testing_Report.md).

## 16. Test coverage analysis

| Metric | Result |
|---|---:|
| Requirements identified | 20 |
| Requirements with an executed test | 17 |
| Requirements tested successfully | 17 |
| Requirements not tested | 3 |
| Requirement coverage | **85.0%** |
| Code coverage | Not measured |

Coverage counts only executed tests and does not imply line/branch coverage. See [`Requirements_Traceability_Matrix.md`](Requirements_Traceability_Matrix.md).

## 17. Defect analysis

Two records are tracked: D-01 (Medium/P3), resolved and retested; D-02 (High/P2), open dependency security finding affecting React Router versions below 7.18.5 with GHSA-2rq8-3rm6-2w8f and GHSA-qhgm-jj2j-75wj. No functional application failure was confirmed in the executed tests. See [`Master_Defect_Register.md`](Master_Defect_Register.md).

## 18. Risk assessment

| Risk | Rating | Basis / mitigation |
|---|---|---|
| React Router advisories | High | Update to supported patched version and retest. |
| Authenticated workflows unverified | High | Provide controlled local candidate/mentor identities. |
| API HTTP behavior unverified | High | Execute prepared tests via a safe runner against isolated Supabase. |
| Performance scope limited to static local route | Medium | Add a separately authorized read-only API test with a defined SLA. |
| Main JS chunk 804.47 KB | Medium | Consider code splitting and compare future builds. |
| 11 lint warnings | Low | Triage separately; lint exits 0. |
| No source coverage measurement | Medium | Add coverage instrumentation only after tool/dependency review. |

## 19. Outstanding issues

- Successful login/session, candidate dashboard, and mentor dashboard are not tested.
- No HTTP API request/response evidence exists.
- Postman collection runner and accessible test credentials are not available in this execution process.
- API performance was not measured.
- D-02 is open; no dependency fix was applied.
- No code coverage report exists.

## 20. Recommendations

1. Make controlled candidate/mentor credentials accessible locally without committing or sharing them.
2. Select a safe API runner with an acceptable dependency audit; execute read-only cases before controlled mutations.
3. Retest authenticated UI and API flows using disposable test records.
4. Triage D-02 and rerun audit/build/tests after a dependency update.
5. Profile and split the oversized main bundle; address lint warnings in separate changes.
6. Define API performance targets before running a remote workload.

## 21. Overall quality assessment

**Assessment: Partially verified; local quality baseline is strong, release readiness is not established.** Local unit/database behavior and public browser validation passed. The system still lacks evidence for authenticated end-to-end flows and hosted API behavior; dependency advisories and bundle-size concerns remain. The 85% requirements figure is a traceability measure, not a complete product or code coverage claim.

## 22. Conclusion

Available local evidence supports the tested validation, helper, migration, RLS, and shift rules. The portfolio preserves blocked cases and known risks rather than presenting them as passes. A final release-quality conclusion requires safe authenticated/API execution and remediation or acceptance of the open dependency risk.
