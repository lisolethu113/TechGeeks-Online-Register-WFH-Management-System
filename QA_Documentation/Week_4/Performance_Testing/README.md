# Week 4 Performance Testing

This folder contains a controlled k6 smoke test of the **local** built-app `/login` route. It does not target Supabase or production.

- [`Performance_Test_Plan.md`](Performance_Test_Plan.md) — workload, safety boundary, and metrics.
- [`static-route-smoke.js`](static-route-smoke.js) — loopback-only k6 script.
- [`results/`](results/) — captured text output and k6 summary JSON for 1, 3, and 5 VUs.
- [`../../Performance_Testing_Report.md`](../../Performance_Testing_Report.md) — results, interpretation, limits, and recommendations.

Run only against local `127.0.0.1:4173` after building and starting Vite preview. Do not edit the script to send load to production.
