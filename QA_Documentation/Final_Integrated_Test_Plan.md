# Final Integrated Test Plan

## Project overview

**Application:** CAPACITI Online Register & Work-From-Home Management System
**Team:** The Tech Geeks
**Purpose:** Record candidate attendance, WFH requests, shifts, breaks, progress, and mentor decisions while enforcing role-based access.

## Testing objectives

1. Revalidate available unit, database/RLS, and browser suites.
2. Verify important business rules across attendance, WFH, shifts, breaks, profiles, notifications, reports, and date handling.
3. Keep HTTP/API and browser outcomes distinct from source inspection.
4. Report requirements coverage and test pass rate using observed execution only.
5. Test performance against a local, read-only route without production load.

## Application architecture

The application is a React 19/Vite SPA with React Router. The browser uses `@supabase/supabase-js` to call Supabase Auth, PostgREST resources, and PostgreSQL RPC functions. PostgreSQL RLS, grants, and RPC checks enforce candidate/Tech Champion permissions. Vercel serves the static frontend; there is no custom `/api/*` server.

## Scope

In scope: sign-in form and recovery navigation; candidate/mentor route guards; authentication roles and RLS; attendance check-in/out; location validation; WFH submission and decisions; notifications; shifts and breaks; profile edits; CSV generation; timezone calculations; learning progress; corrections/reviews/audit; local performance of the built `/login` route.

Out of scope for this execution: production requests or writes, real candidate data, email delivery, authenticated Supabase UI journeys without test credentials, HTTP API execution without a runner/config accessible to this session, and load testing against any remote endpoint.

## Testing strategy

| Level | Tool/evidence | Strategy |
|---|---|---|
| Unit/helper | Vitest | Validate deterministic date, validation, location, CSV, shift, and learning logic. |
| Database/integration | PGlite + Vitest | Apply migrations and exercise RPC, constraints, permissions, notifications, audit, and RLS with fixtures. |
| Browser | Cypress + headless Chrome | Run public/auth-form flows; leave credential-dependent cases pending rather than bypassing authentication. |
| API | Postman collection | Validate collection and assertion-script syntax offline; execute only when a safe runner and local test credentials are accessible. |
| Performance | k6 | Send low-volume GET requests to the local Vite preview `/login` route at 1, 3, and 5 VUs. No database/API claim is made. |

## Test environment

Windows, Node.js v26.1.0, npm 11.13.0, Vite 8.3.4, Vitest 5.0.5, Cypress 16.5.1, Chrome 158 headless, PGlite 0.5.10, and k6 2.4.0. Local build preview was bound to `127.0.0.1:4173`. The workspace `.env` was not read. No production environment was contacted.

## Entry and exit criteria

**Entry:** dependencies available; local tests run against PGlite; browser and preview servers bound to loopback; controlled fixtures for database tests.

**Exit:** record actual output; no test counted as passed unless executed; isolate blocked/pending API and authenticated cases; verify no secrets in generated artifacts; stop local servers.

## Schedule and execution

The Week 4 execution was performed on 2026-12-10. Local tests, build, lint, Cypress, offline Postman validation, and local k6 runs were executed. API execution was not performed. See [`Final_Regression_Testing_Report.md`](Final_Regression_Testing_Report.md) and [`Performance_Testing_Report.md`](Performance_Testing_Report.md).

## Risks and assumptions

- Candidate and mentor authenticated journeys require controlled credentials; none were exposed to this execution process.
- The API test register describes prepared requests, not observed HTTP behavior.
- The local performance run measures static route response only; it is not a Supabase API or production capacity test.
- Two high-severity React Router advisories remain open in the current dependency tree.
- Vite reports an 804.47 KB minified main chunk; lint exits successfully with 11 warnings.
- No source-code coverage instrumentation is configured; code coverage was not measured.
