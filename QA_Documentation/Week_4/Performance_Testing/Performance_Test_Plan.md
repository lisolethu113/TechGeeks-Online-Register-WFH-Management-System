# Local Performance Test Plan

## Objective

Collect a small baseline for response time, throughput, and failed-request rate on the built SPA's login route. This is a static frontend route smoke test, not a backend/API capacity test.

## Target and safety controls

- Target: `GET http://127.0.0.1:4173/login` only.
- Tool: k6 2.4.0.
- Data: no candidate records or credentials; request is read-only.
- Safety: target is hard-coded to loopback in the test script; production and remote Supabase are not addressed.
- Environment: local Vite production preview from `npm run build`.

## Scenarios

Run sequentially for 10 seconds each at 1, 3, then 5 virtual users. Each iteration sleeps one second after the GET. Check HTTP 200 and `text/html`. Do not increase concurrency without a new target safety review.

## Metrics

Record request count and rate, average, median, p90, p95, maximum response time, `http_req_failed`, and check pass/fail counts. No latency SLA was provided; the checks validate route response only.

## Execution

1. Run `npm run build`.
2. Start `npm run preview -- --host 127.0.0.1 --port 4173`.
3. Confirm `GET /login` returns 200 on loopback.
4. Run `k6 run --vus 1 --duration 10s ...`, then 3 VUs, then 5 VUs.
5. Save console output and `--summary-export` JSON for each run.
6. Stop the local preview and compare the captured evidence with the performance report.
