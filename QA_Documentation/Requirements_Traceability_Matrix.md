# Requirements Traceability Matrix

## Requirement coverage

Coverage counts a requirement only when at least one test relevant to that requirement was actually executed. Source-only API review, blocked cases, and pending cases do not count as executed tests. Unit and PGlite tests count for the rules they exercise; they do not count as Postman/API HTTP coverage.

| Measure | Count |
|---|---:|
| Requirements identified | 20 |
| Requirements with at least one executed test | 17 |
| Requirements with a passing executed test | 17 |
| Requirements not tested | 3 |
| Requirement coverage | 17 / 20 = **85.0%** |
| Code coverage | **Not measured**; no coverage provider or coverage run exists |

## Matrix

| Req ID | Requirement / module | Related test cases | Manual coverage | API HTTP coverage | Automation coverage | Execution status | Outstanding gap |
|---|---|---|---|---|---|---|---|
| R-01 | Sign-in form, validation, password recovery navigation | TP-02–TP-09; WEB-02–WEB-06 | Pass | None | Cypress public flows pass | Tested | Successful authenticated sign-in remains untested. |
| R-02 | Successful authenticated session and logout | TP-25/26; API-01/24 | Blocked | Not run | No authenticated Cypress credentials | Not tested | Supply controlled identities and run end-to-end session lifecycle. |
| R-03 | Candidate dashboard and authenticated navigation | TP-25; WEB-07 | Blocked | Not run | Candidate Cypress case pending | Not tested | Candidate account/ID not accessible to runner. |
| R-04 | Mentor dashboard and assigned-candidate view | TP-26; API-26 | Blocked | Not run | No mentor browser case executed | Not tested | Controlled mentor identity and assignment required. |
| R-05 | Role-based access and candidate/mentor boundaries | TP-10/11/19; DBR-001–006, DBR-010–011, DBR-021 | Signed-out guards pass | Not run | PGlite RLS tests pass | Tested | HTTP authorization behavior remains unverified. |
| R-06 | Attendance check-in | TP-20; DBR-006–012 | Not run as a live user | Not run | PGlite RPC/constraint tests pass | Tested | No live API check-in request. |
| R-07 | Attendance check-out | TP-20; DBR-006–012 | Not run as a live user | Not run | PGlite order/duplicate tests pass | Tested | No live API check-out request. |
| R-08 | Location capture and coordinate validation | TP-16/20; UT-007–010; DBR-012 | Public UI not authenticated | Not run | Unit and PGlite checks pass | Tested | Device/browser location journey not run with a candidate account. |
| R-09 | WFH request submission and validation | TP-15/21; WEB-08; UT-011/012; DBR-013–014, DBR-020 | Browser case pending | Not run | Unit and database checks pass | Tested | UI/API request not executed with an authenticated candidate. |
| R-10 | WFH approval | TP-21; DBR-015–018 | Blocked | Not run | PGlite decision tests pass | Tested | No live mentor decision. |
| R-11 | WFH rejection and required comment | TP-21; DBR-016–018 | Blocked | Not run | PGlite validation tests pass | Tested | No live mentor decision. |
| R-12 | Notification creation, visibility, and read state | TP-21/22; DBR-014, DBR-018 | No authenticated UI run | Not run | PGlite notification/RLS tests pass | Tested | Browser notification interaction remains unverified. |
| R-13 | Shift schedule and attendance lifecycle | TP-18/22; UTS-001–012; DBSHIFT-001–006, DBSHIFT-015–019 | No authenticated UI run | Not run | Unit and PGlite tests pass | Tested | Candidate/mentor shift screens not exercised with real test accounts. |
| R-14 | Tea/lunch break lifecycle | TP-18/22; UTS-002–005; DBSHIFT-007–014, DBSHIFT-017–019 | No authenticated UI run | Not run | Unit and PGlite tests pass | Tested | No live API/browser break operation. |
| R-15 | Candidate profile management | TP-19; UT-013; DBR-001–005 | Authenticated edit not run | Not run | Helper and PGlite tests pass | Tested | Profile edit UI remains unverified. |
| R-16 | CSV report generation and formula safety | TP-17; UT-014–017 | No authenticated export | Not run | CSV unit tests pass | Tested | UI download with controlled dataset not captured. |
| R-17 | Database grants and RLS | TP-19–23; DBR-001–021; DBSHIFT-013, 020, 025–026, 030 | Not applicable | Not run | PGlite migration/RLS suites pass | Tested | Supabase-hosted policy behavior not verified over HTTP. |
| R-18 | Date, SAST timezone, and week calculations | TP-14; UT-001–006; UTS-011–012; DBSHIFT-003–004 | Not applicable | Not run | Unit/database tests pass | Tested | Production timezone behavior not tested against a deployed project. |
| R-19 | Learning progress and updates | TP-24; LEARN-001–005; DBSHIFT-027–028 | No authenticated UI run | Not run | Unit and PGlite tests pass | Tested | Candidate/mentor learning screens not exercised end-to-end. |
| R-20 | Shift correction, review, audit, and candidate notice | TP-23; DBSHIFT-020–026, DBSHIFT-029–030 | No authenticated UI run | Not run | PGlite tests pass | Tested | No live mentor correction/review. |

## Coverage interpretation

Requirement coverage is not code coverage. The 85.0% result reflects executed tests against 17 of 20 listed requirements. It does not imply 85% of source lines, branches, or functions are covered. The three untested requirements are successful authenticated session/logout, candidate dashboard, and mentor dashboard.
