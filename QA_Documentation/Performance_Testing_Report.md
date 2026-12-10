# Performance Testing Report

## Objective and tool

The goal was to introduce controlled performance testing without contacting production or changing candidate data. k6 2.4.0 was installed with approval. The test targets only the local production preview at `http://127.0.0.1:4173/login`.

## Environment and workload

The built Vite application was served by `npm run preview` on loopback. k6 issued GET requests to the static `/login` route; each virtual user waited one second between iterations. Workload increased sequentially: 1 VU, then 3 VUs, then 5 VUs, each for 10 seconds. Response checks required HTTP 200 and an HTML content type. No remote endpoint or database was load-tested.

## Measured results

Latency values are milliseconds. Throughput is the observed k6 request rate. Failure rate is `http_req_failed`; all checks were HTTP status/content-type assertions.

| VUs | Duration | Requests | Throughput (req/s) | Average | Median | p90 | p95 | Max | Failed requests | Checks |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 10 s | 10 | 0.993 | 2.72 | 2.69 | 3.16 | 3.16 | 3.16 | 0 / 10 (0%) | 20 / 20 |
| 3 | 10 s | 30 | 2.981 | 5.06 | 5.10 | 7.53 | 7.89 | 8.20 | 0 / 30 (0%) | 60 / 60 |
| 5 | 10 s | 50 | 4.931 | 5.67 | 3.92 | 9.17 | 12.22 | 53.01 | 0 / 50 (0%) | 100 / 100 |

At 5 VUs, one request reached 53.01 ms; the p95 was 12.22 ms. The response sample is small and local, so these numbers describe only this machine's static preview behavior.

## Findings and limitations

- The local route returned HTTP 200 with HTML for all 90 requests; no request failures were recorded.
- Latency rose modestly from the 1-VU baseline; the 5-VU run had one short outlier.
- No performance SLA was supplied, so these results do not constitute an SLA pass.
- The test does not measure browser rendering, Supabase Auth, PostgREST, RPC, database contention, network latency, or production hosting.
- No candidate records were created or changed.

## Recommendations

1. Treat this as a local smoke baseline only.
2. To assess API capacity, prepare a dedicated non-production Supabase project and read-only endpoint; establish workload ceilings and success/latency thresholds first.
3. Keep the load low until the test project owner approves higher concurrency.
4. Profile the 804.47 KB minified main bundle separately; consider route-level code splitting and repeat build measurement.

## Evidence

Detailed k6 plans and results are in [`Week_4/Performance_Testing/`](Week_4/Performance_Testing/). Machine-readable summaries are `results/k6-1vu-summary.json`, `results/k6-3vu-summary.json`, and `results/k6-5vu-summary.json`.
