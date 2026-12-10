# CAPACITI QA Portfolio

## Project overview

This portfolio records evidence-based testing of the CAPACITI Online Register & Work-From-Home Management System, maintained by The Tech Geeks. The application is a React/Vite single-page app served by Vercel. Supabase provides authentication, PostgREST, PostgreSQL RPC functions, row-level security (RLS), and database permissions.

The portfolio distinguishes observed results from prepared tests and blocked work. No production records were used. The Week 4 authenticated API cases remain blocked because the test credentials/configuration are not available to this execution process.

## QA objectives

- Validate application flows and database rules using repeatable local tests.
- Preserve test execution evidence and report limitations accurately.
- Trace features to test cases, automation, and observed outcomes.
- Keep performance testing local and low-volume unless an isolated API target is explicitly available.
- Avoid committing credentials, tokens, or real personal data.

## Testing tools

- Vitest for helper/unit tests and PGlite migration, RPC, and RLS tests.
- Cypress with headless Chrome for browser flows.
- Postman collection for prepared API cases; no HTTP requests are claimed in this portfolio.
- k6 for a controlled local static-route performance smoke test.
- PowerPoint 16 for the editable presentation.

## Weekly activity

| Week | Activity and canonical records |
|---|---|
| Week 1 | Initial plan and execution evidence in [`TEST_PLAN.md`](../TEST_PLAN.md). |
| Week 2 | Test execution and D-01 follow-up in [`QA_PRACTICAL_SUBMISSION.md`](../QA_PRACTICAL_SUBMISSION.md). |
| Week 3 | API plan, Postman artifacts, execution register, Cypress report, and evidence in [`Week_3/`](Week_3/). |
| Week 4 | Consolidated plan, register, traceability, regression, performance, Agile, final report, and evidence. See [`Week_4/`](Week_4/). |

Week 1 and Week 2 records remain at the repository root as the canonical originals; their index folders link back to them rather than duplicating or moving them.

## Important deliverables

- [`Final_QA_Report.md`](Final_QA_Report.md) — executive project summary and quality assessment.
- [`Final_Integrated_Test_Plan.md`](Final_Integrated_Test_Plan.md)
- [`Master_Test_Case_Register.md`](Master_Test_Case_Register.md)
- [`Master_Defect_Register.md`](Master_Defect_Register.md)
- [`Requirements_Traceability_Matrix.md`](Requirements_Traceability_Matrix.md)
- [`Final_Regression_Testing_Report.md`](Final_Regression_Testing_Report.md)
- [`Performance_Testing_Report.md`](Performance_Testing_Report.md)
- [`Agile_QA_Report.md`](Agile_QA_Report.md)
- [`Final_QA_Project_Presentation.pptx`](Final_QA_Project_Presentation.pptx)

## Running the tests

From the repository root:

```powershell
npm test
npm run test:db
npm run build
npm run lint
```

For Cypress, start the local Vite server in one terminal and run Cypress in another:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
npm run test:e2e -- --browser chrome
```

The two authenticated Cypress cases require local `CYPRESS_CANDIDATE_EMAIL`, `CYPRESS_CANDIDATE_PASSWORD`, and `CYPRESS_CANDIDATE_ID` values for a controlled test account. Do not commit or share those values.

For the local k6 smoke test, build and preview the app on `127.0.0.1:4173`, then run:

```powershell
k6 run --vus 1 --duration 10s QA_Documentation\Week_4\Performance_Testing\static-route-smoke.js
```

The script targets only the local preview. It must not be changed to send load to production. Measured results are in [`Week_4/Performance_Testing/results/`](Week_4/Performance_Testing/results/).

Import the Week 3 Postman collection and placeholder environment only for controlled test use. The populated environment must remain local and unexported. The saved API cases are not evidence of executed requests.

## Reports and evidence

Week 4 terminal output and a local login-screen image are in [`Week_4/Evidence/`](Week_4/Evidence/). k6 summaries and outputs are in [`Week_4/Performance_Testing/results/`](Week_4/Performance_Testing/results/). Cypress terminal output is actual; its two credential-dependent cases remain pending. Week 3 API response folders contain README markers because no API request/response evidence was generated.

The workspace `.env` is intentionally excluded from this portfolio. No secret values were copied into reports or artifacts.
