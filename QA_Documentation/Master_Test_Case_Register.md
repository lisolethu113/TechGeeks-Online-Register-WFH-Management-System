# Master Test Case Register

## Counting rules and common setup

This register counts suite-specific test definitions: 15 manual scenarios, 85 Vitest tests, 8 Cypress tests, and 26 API cases = **134 definitions**. Cypress cases that repeat a manual public-flow scenario are separately counted as automation definitions but cross-referenced to the same requirement. Legacy TP-14–TP-24 are crosswalks to the underlying automated tests and are not added as duplicate definitions.

“Executed” means a test actually ran and produced an observable result. A pending, blocked, or source-review-only case is not an executed pass. Unit tests use local deterministic fixtures. Database tests use PGlite migrations and test identities; no production database is contacted. API cases require an isolated project and controlled accounts; none were sent over HTTP.

## Manual browser scenarios

Source: [`TEST_PLAN.md`](../TEST_PLAN.md), execution records dated 2026-12-02. Browser cases TP-01–TP-13 passed; authenticated journeys TP-25/26 remain blocked. Steps and expected outcomes are retained from the original test plan.

| Test ID | Requirement | Module / scenario | Preconditions, steps, and test data | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|---|
| TP-01 | R-01 | Signed-out root route | Clear session; open `/`. | Redirect to sign-in. | URL resolved to `/login`. | PASS | `TEST_PLAN.md` |
| TP-02 | R-01 | Empty sign-in validation | Open sign-in; submit both fields empty. | Required-field messages; no Auth request. | Email and password messages appeared. | PASS | `TEST_PLAN.md`; WEB-03 |
| TP-03 | R-01 | Malformed sign-in email | Enter malformed email and non-empty password; submit. | Inline email validation; remain on sign-in. | Validation appeared; route remained `/login`. | PASS | `TEST_PLAN.md`; WEB-04 |
| TP-04 | R-01 | Password visibility | Toggle password visibility on and off. | Input switches between masked and visible. | Both states observed. | PASS | `TEST_PLAN.md`; WEB-05 |
| TP-05 | R-01 | Sign-in field semantics | Inspect email and password controls. | Email type `email`; password masked by default. | Both input types matched. | PASS | `TEST_PLAN.md`; WEB-02 |
| TP-06 | R-01 | Open recovery form | Click “Forgot password?” from sign-in. | Recovery route opens. | `/forgot-password` opened. | PASS | `TEST_PLAN.md`; WEB-06 |
| TP-07 | R-01 | Invalid recovery email | Submit malformed email on recovery page. | Inline error; no recovery request. | Invalid value rejected inline. | PASS | `TEST_PLAN.md` |
| TP-08 | R-01 | Return from recovery | Click “Back to sign in”. | Return to sign-in. | `/login` opened. | PASS | `TEST_PLAN.md`; WEB-06 |
| TP-09 | R-01 | Reset without recovery session | Open `/reset-password` without a recovery session. | Expired/invalid link state shown. | “Link expired” state appeared. | PASS | `TEST_PLAN.md` |
| TP-10 | R-05 | Signed-out candidate route | Open `/candidate` signed out. | Redirect to sign-in. | Redirected to `/login`. | PASS | `TEST_PLAN.md` |
| TP-11 | R-05 | Signed-out mentor route | Open `/mentor` signed out. | Redirect to sign-in. | Redirected to `/login`. | PASS | `TEST_PLAN.md` |
| TP-12 | — | Unknown route | Open a non-existent route. | Not-found page shown. | “Page not found” appeared. | PASS | `TEST_PLAN.md` |
| TP-13 | R-05 | Unauthorized route | Open `/unauthorized`. | Access-denied explanation and sign-in link shown. | Both appeared. | PASS | `TEST_PLAN.md` |
| TP-25 | R-02/R-03 | Candidate authenticated attendance journey | Requires dedicated candidate identity; sign in and complete attendance journey. | Correct dashboard and persisted attendance/location. | Not attempted; no test identity was accessible to the runner. | BLOCKED | `TEST_PLAN.md`; WEB-07 pending |
| TP-26 | R-02/R-04 | Mentor authenticated decision journey | Requires dedicated mentor and controlled WFH request; sign in and decide. | Assigned candidate visible; decision/notification persist. | Not attempted; no mentor identity/data accessible. | BLOCKED | `TEST_PLAN.md` |

## API cases

Source: [`Week_3/API Test Execution Report.md`](Week_3/API%20Test%20Execution%20Report.md). These are prepared cases, not HTTP results. “Not executed” means no request or response evidence exists.

| Test ID | Requirement | Module / endpoint | Preconditions, steps, and test data | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|---|
| API-01 | R-02 | Candidate sign-in | Controlled candidate credentials; POST Auth token endpoint. | Session and user ID returned. | No request sent. | BLOCKED | API execution report |
| API-02 | R-02 | Invalid sign-in | Controlled invalid credentials; POST Auth token endpoint. | Client error; no token. | No request sent. | BLOCKED | API execution report |
| API-03 | R-15 | Read own profile | Candidate token and candidate ID; GET profile. | Only own profile returned. | No request sent. | BLOCKED | API execution report |
| API-04 | R-17 | Unauthenticated profile read | No valid session; GET profile. | No protected profile data. | No request sent. | BLOCKED | API execution report |
| API-05 | R-15 | Update permitted profile fields | Candidate token; controlled name/phone; PATCH own profile. | Permitted fields updated only. | No request sent. | BLOCKED | API execution report |
| API-06 | R-06 | Read attendance overview | Candidate token and ID; GET overview. | Authorized rows only. | No request sent. | BLOCKED | API execution report |
| API-07 | R-06/R-08 | Check in | Candidate token; controlled valid coordinates; POST RPC. | Server-timestamped row created. | No request sent. | BLOCKED | API execution report |
| API-08 | R-17 | Direct attendance insert rejection | Candidate token; POST direct table insert. | Rejected; no row created. | No request sent. | BLOCKED | API execution report |
| API-09 | R-07 | Check out | Existing controlled test check-in; POST RPC. | Check-out follows valid sequence. | No request sent. | BLOCKED | API execution report |
| API-10 | R-09 | Read WFH requests | Candidate/mentor token; GET WFH overview. | RLS-limited rows returned. | No request sent. | BLOCKED | API execution report |
| API-11 | R-09 | Submit valid WFH request | Candidate token; valid weekday and controlled payload; POST RPC. | Pending request returned. | No request sent. | BLOCKED | API execution report |
| API-12 | R-09 | Reject invalid WFH date | Candidate token; weekend/past payload; POST RPC. | Rejected; no request created. | No request sent. | BLOCKED | API execution report |
| API-13 | R-09 | Reject duplicate pending request | Existing controlled pending request; repeat POST RPC. | Rejected; original remains unchanged. | No request sent. | BLOCKED | API execution report |
| API-14 | R-10/R-11 | Mentor decision | Assigned mentor token and controlled request; POST decision RPC. | One authorized decision recorded. | No request sent. | BLOCKED | API execution report |
| API-15 | R-05/R-10 | Reject unauthorized decision | Candidate or unassigned mentor token; POST decision RPC. | Authorization failure; request unchanged. | No request sent. | BLOCKED | API execution report |
| API-16 | R-13 | Read shift schedule | Authenticated test token; GET schedule. | Schedule fields returned. | No request sent. | BLOCKED | API execution report |
| API-17 | R-14 | Start/end break | Controlled active test shift; POST break RPCs. | Valid state transition only. | No request sent. | BLOCKED | API execution report |
| API-18 | R-19 | Submit progress report | Candidate token and controlled shift; POST RPC. | Progress saved for the test date. | No request sent. | BLOCKED | API execution report |
| API-19 | R-20 | Read progress/corrections/reviews | Assigned candidate/mentor token; GET resources. | RLS-limited rows returned. | No request sent. | BLOCKED | API execution report |
| API-20 | R-20 | Mentor review/correction | Assigned mentor and controlled shift; POST review/RPC. | Authorized change audited. | No request sent. | BLOCKED | API execution report |
| API-21 | R-12 | Read/mark notifications | Test token; GET then PATCH own unread rows. | Only own read state changes. | No request sent. | BLOCKED | API execution report |
| API-22 | R-02 | Update password | Controlled test identity; PUT Auth user endpoint. | Test account accepts new password. | No request sent. | BLOCKED | API execution report |
| API-23 | R-17 | Review method support | Source inspection of app methods and grants. | Document supported methods; avoid destructive call. | Source review found profile PATCH, Auth PUT, and no ordinary-user DELETE grant. | BLOCKED for HTTP; source review only | API Testing Plan |
| API-24 | R-02 | Sign out | Controlled session; POST Auth logout. | Session invalidated. | No request sent. | BLOCKED | API execution report |
| API-25 | R-01 | Password recovery | Controlled inbox; POST recovery endpoint. | Accepted without account enumeration. | No request sent; email side effect avoided. | BLOCKED | API execution report |
| API-26 | R-04/R-05 | Mentor lists assigned candidates | Assigned mentor token; GET candidate profiles. | Assigned candidates only. | No request sent. | BLOCKED | API execution report |

## Vitest automation inventory

All **85** tests below passed in the current `npm test` run. Test names identify the scenario; exact preconditions, steps, values, and assertions are in the linked source test. Unit cases use deterministic fixtures; DB cases use PGlite test identities and migrations.

### `src/lib/lib.test.js` — 17 tests

| Test ID | Requirement | Test scenario | Expected / actual | Status | Evidence |
|---|---|---|---|---|---|
| UT-001 | R-18 | Uses SAST for today regardless of UTC date | Date matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-002 | R-18 | Date helpers | Date helper assertions passed. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-003 | R-18 | Formats times in SAST | Time output matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-004 | R-06/R-07 | Open record today vs. past status | Status labels matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-005 | R-06 | Late status uses server-computed flag | Flag behavior matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-006 | R-06/R-07 | Sums hours and ignores open records | Sum matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-007 | R-08 | Captures coordinates and formats address parts | Location output matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-008 | R-08 | Keeps coordinates when reverse geocoding fails | Coordinates preserved. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-009 | R-08 | Reports permission, unavailable, and timeout failures | Error states matched assertions. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-010 | R-08 | Rejects invalid device coordinates | Invalid values rejected. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-011 | R-09 | Accepts valid weekday WFH request | Validation passed. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-012 | R-09 | Rejects past/weekend/far-future and invalid WFH details | Invalid cases rejected. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-013 | R-15 | Login/profile/rejection helper behavior | Helper assertions passed. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-014 | R-16 | Escapes CSV values and neutralizes formulas | Output matched safety assertions. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-015 | R-16 | Attendance report columns and values | Output matched assertions. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-016 | R-16 | WFH report includes decision columns | Output matched assertions. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |
| UT-017 | R-16 | Report filenames carry date range | Filename matched assertion. | PASS | [`lib.test.js`](../src/lib/lib.test.js) |

### `src/lib/shifts.test.js` — 12 tests

| Test ID | Requirement | Test scenario | Expected / actual | Status | Evidence |
|---|---|---|---|---|---|
| UTS-001 | R-13 | Standard schedule and net-work calculation | Schedule math matched. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-002 | R-13/R-14 | Clock-in first and no actions after clock-out/incomplete shift | Actions matched allowed states. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-003 | R-14 | Only end-break action while a break is open | Invalid actions unavailable. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-004 | R-14 | Suggests break by schedule and excludes taken break | Suggestions matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-005 | R-14 | Break inside or slightly early is allowed | State matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-006 | R-13 | Explains early/late schedule and early clock-out | Flags matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-007 | R-13 | Missing clock-in is not treated as present | Status matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-008 | R-13 | Lists detected shift exceptions | Flags matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-009 | R-13 | Open shift totals live; closed shift uses server values | Totals matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-010 | R-13 | Timeline shows only recorded times | Timeline matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-011 | R-18 | Expected days skip weekends/future/current pre-start | Date set matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |
| UTS-012 | R-18 | Counts recorded events; missing days remain missing | Summary matched assertion. | PASS | [`shifts.test.js`](../src/lib/shifts.test.js) |

### `src/lib/mentorLearningDemo.test.js` — 5 tests

| Test ID | Requirement | Test scenario | Expected / actual | Status | Evidence |
|---|---|---|---|---|---|
| LEARN-001 | R-19 | Provides fictional candidates in each cohort/stream | Fixture shape matched. | PASS | [`mentorLearningDemo.test.js`](../src/lib/mentorLearningDemo.test.js) |
| LEARN-002 | R-19 | Includes not-started, in-progress, completed examples | States present. | PASS | [`mentorLearningDemo.test.js`](../src/lib/mentorLearningDemo.test.js) |
| LEARN-003 | R-19 | Provides course path and unique IDs | IDs/path matched. | PASS | [`mentorLearningDemo.test.js`](../src/lib/mentorLearningDemo.test.js) |
| LEARN-004 | R-19 | Keeps progress consistent with course completion | Totals matched. | PASS | [`mentorLearningDemo.test.js`](../src/lib/mentorLearningDemo.test.js) |
| LEARN-005 | R-19 | Updates course completion and candidate progress | Progress updated as expected. | PASS | [`mentorLearningDemo.test.js`](../src/lib/mentorLearningDemo.test.js) |

### `supabase/tests/rls.test.js` — 21 tests

| Test ID | Requirement | Test scenario | Expected / actual | Status | Evidence |
|---|---|---|---|---|---|
| DBR-001 | R-05/R-15 | Signup profile ignores role metadata | Candidate role enforced. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-002 | R-15/R-17 | Candidate cannot change protected profile fields | Protected edits rejected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-003 | R-05 | Candidate sees self and own mentor only | Visibility matched policy. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-004 | R-05 | Mentor sees assigned candidates only | Visibility matched policy. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-005 | R-15/R-20 | Sensitive profile changes are audited | Audit record matched assertion. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-006 | R-06/R-07 | Check-out before check-in is rejected | Invalid order rejected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-007 | R-06 | Check-in succeeds once with server timestamp | Row and time matched assertion. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-008 | R-07 | Check-out succeeds once | Lifecycle assertion passed. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-009 | R-17 | Candidate cannot directly write attendance | Direct write rejected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-010 | R-05/R-06 | Mentor cannot check in | Unauthorized operation rejected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-011 | R-05/R-17 | Attendance visibility is self/assigned only | RLS result matched. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-012 | R-08 | Invalid coordinates are rejected | Coordinate constraints held. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-013 | R-09 | Duplicate/past/weekend WFH requests are rejected | Validation constraints held. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-014 | R-09/R-12 | Mentor receives request notification | Notification assertion passed. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-015 | R-05/R-10 | Candidate/unassigned mentor cannot decide | Unauthorized decision rejected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-016 | R-11 | Rejection requires a comment | Missing comment rejected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-017 | R-10 | Mentor approves once; second decision cannot overwrite | State remained protected. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-018 | R-10/R-12 | Candidate sees decision, reviewer, notification | Read model matched assertion. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-019 | R-17/R-20 | Audit trail is written and read-only | Audit permissions held. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-020 | R-09 | Rejected date can be requested again | Rule matched assertion. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |
| DBR-021 | R-05/R-17 | Unauthorized user sees nothing and cannot call protected actions | RLS/RPC restrictions held. | PASS | [`rls.test.js`](../supabase/tests/rls.test.js) |

### `supabase/tests/shifts.test.js` — 30 tests

| Test ID | Requirement | Test scenario | Expected / actual | Status | Evidence |
|---|---|---|---|---|---|
| DBSHIFT-001 | R-13 | Default schedule is 09:00–16:00 with scheduled breaks | Schedule matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-002 | R-13/R-17 | Candidate cannot change schedule | Write rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-003 | R-13/R-18 | On-time clock-in snapshots SAST schedule | Timestamp/flag matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-004 | R-18 | Scheduled start/end are correct in SAST | Display dates/times matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-005 | R-12/R-13 | Late arrival is flagged and mentor notified | Flag/notification matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-006 | R-13 | Duplicate same-day shift is rejected | Constraint held. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-007 | R-14 | Break requires active shift | Invalid action rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-008 | R-14 | Tea break uses server timestamps | Values matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-009 | R-14 | Two simultaneous breaks are rejected | Constraint held. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-010 | R-14 | Clock-out during break is rejected | Invalid transition rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-011 | R-14 | Break duration is recorded once | Duration/state matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-012 | R-12/R-14 | Excessive lunch is flagged/notified | Flag/notification matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-013 | R-14/R-17 | Candidate cannot write break rows directly | Write rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-014 | R-05/R-14 | Mentor/anonymous users cannot record breaks | Unauthorized operations rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-015 | R-13 | Elapsed/break/net durations and early flag are correct | Derived values matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-016 | R-13/R-14 | Closed shift without lunch reports missed lunch | Flag matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-017 | R-14 | Break cannot start after clock-out | Invalid transition rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-018 | R-13/R-14 | Incomplete shift and open break are flagged | Flags matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-019 | R-14/R-18 | Candidate cannot close prior-day break today | Invalid operation rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-020 | R-05/R-20 | Other mentors/candidates cannot correct shift | Unauthorized correction rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-021 | R-20 | Correction reason and record consistency required | Invalid correction rejected. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-022 | R-12/R-20 | Staff correction preserves originals and notifies candidate | Audit/notice matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-023 | R-20 | Staff can record forgotten clock-in | Correction row matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-024 | R-18/R-20 | Future or cross-date times are rejected | Date constraints held. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-025 | R-05/R-17 | Candidates see only own shifts, breaks, corrections | RLS matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-026 | R-05/R-17 | Mentors see assigned candidates only | RLS matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-027 | R-19 | Progress submission requires today's shift and completed tasks | Validation held. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-028 | R-19 | Progress report is saved/updated per candidate and date | Persistence matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-029 | R-20 | Assigned mentor review distinguishes flag from confirmed violation | Review outcome matched. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |
| DBSHIFT-030 | R-05/R-17/R-20 | Review cannot be spoofed, edited, or written by unauthorized roles | Permissions held. | PASS | [`shifts.test.js`](../supabase/tests/shifts.test.js) |

## Cypress automation cases

Current run: 6 pass, 0 fail, 2 pending. WEB-01–WEB-06 cross-reference the manual cases above and are separate Cypress definitions. WEB-07/08 remain pending because the credential variables are not accessible to this session.

| Test ID | Requirement | Scenario / expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|
| WEB-01 | R-01 | Root redirects signed-out visitor to sign-in. | Redirect and heading observed. | PASS | `Evidence/Cypress/cypress-run.txt` |
| WEB-02 | R-01 | Login inputs have correct semantics. | Email/password controls visible. | PASS | `cypress-run.txt` |
| WEB-03 | R-01 | Empty form shows required errors; no Auth call. | Both errors; zero calls. | PASS | `cypress-run.txt` |
| WEB-04 | R-01 | Malformed email rejected before Auth call. | Error visible; zero calls. | PASS | `cypress-run.txt` |
| WEB-05 | R-01 | Password visibility toggles and value is retained. | Both states observed. | PASS | `cypress-run.txt` |
| WEB-06 | R-01 | Recovery navigation and return to sign-in work. | Both transitions observed. | PASS | `cypress-run.txt` |
| WEB-07 | R-03 | Candidate dashboard navigates to WFH requests. | Not run; required credentials unavailable. | PENDING | No login attempted |
| WEB-08 | R-09 | Invalid WFH details show an error and do not call RPC. | Not run; required credentials unavailable. | PENDING | No login attempted |

## Legacy test-plan crosswalk

TP-14–TP-24 are retained as traceability IDs but refer to the automated test inventory above; they are not added as duplicate definitions.

| Legacy ID | Automated case references |
|---|---|
| TP-14 | UT-001–UT-006, UTS-011–UTS-012, DBSHIFT-003–DBSHIFT-004 |
| TP-15 | UT-011–UT-012, DBR-013–DBR-020 |
| TP-16 | UT-007–UT-010, DBR-012 |
| TP-17 | UT-014–UT-017 |
| TP-18 | UTS-001–UTS-012 |
| TP-19 | DBR-001–DBR-005 |
| TP-20 | DBR-006–DBR-012 |
| TP-21 | DBR-013–DBR-020 |
| TP-22 | DBSHIFT-001–DBSHIFT-019, DBSHIFT-027–DBSHIFT-028 |
| TP-23 | DBSHIFT-020–DBSHIFT-026, DBSHIFT-029–DBSHIFT-030 |
| TP-24 | LEARN-001–LEARN-005 |

## Register totals

| Category | Definitions | Passed | Failed | Blocked | Pending | Source review only |
|---|---:|---:|---:|---:|---:|---:|
| Manual browser cases | 15 | 13 | 0 | 2 | 0 | 0 |
| Vitest automation | 85 | 85 | 0 | 0 | 0 | 0 |
| Cypress automation | 8 | 6 | 0 | 0 | 2 | 0 |
| API cases | 26 | 0 HTTP | 0 | 25 | 0 | 1 |
| **Total definitions** | **134** | **104** | **0** | **27** | **2** | **1** |

The totals count Cypress definitions separately from overlapping manual scenarios. They exclude TP-14–TP-24 from the total because those legacy cases are crosswalks to the automated tests, not extra tests. API-23 is not included in the executed/pass numerator.
