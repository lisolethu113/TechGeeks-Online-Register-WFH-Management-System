# Performance Findings and Recommendations

## Findings

The local Vite production preview returned HTTP 200 with HTML for all 90 k6 requests. Each 10-second run had zero failed requests and all response checks passed.

| Virtual users | Requests | Average | p95 | Maximum | Failed |
|---:|---:|---:|---:|---:|---:|
| 1 | 10 | 2.72 ms | 3.16 ms | 3.16 ms | 0 |
| 3 | 30 | 5.06 ms | 7.89 ms | 8.20 ms | 0 |
| 5 | 50 | 5.67 ms | 12.22 ms | 53.01 ms | 0 |

This is a small, loopback-only static-route smoke test. It does not measure browser rendering, Supabase, APIs, production hosting, or SLA compliance; no SLA was supplied.

## Recommendations

1. Retain these results as a local baseline, not a production capacity claim.
2. Before API performance testing, approve an isolated non-production endpoint, read-only workload, concurrency ceiling, and success/latency thresholds.
3. Profile the 804.47 KB minified main JavaScript chunk and assess route-level code splitting.
4. Preserve the loopback-only target in [`static-route-smoke.js`](static-route-smoke.js).

Detailed workload context is in [`Performance_Test_Plan.md`](Performance_Test_Plan.md); complete results and limitations are in [`Performance_Testing_Report.md`](../../Performance_Testing_Report.md).
