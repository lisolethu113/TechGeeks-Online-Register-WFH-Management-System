# Agile QA Report

## Purpose and evidence boundary

This report proposes QA practices for future sprints. It does not claim that sprint ceremonies, planning sessions, reviews, or team discussions actually occurred. User stories below are based on implemented application behavior.

## QA in a sprint

1. **Refinement:** QA reviews user stories, role boundaries, validation, data side effects, timezones, and failure states.
2. **Planning:** developers and QA identify dependencies, test data, risks, and acceptance criteria.
3. **Development:** developers add unit/database tests alongside changes; QA reviews testability and prepares manual/API cases.
4. **Continuous testing:** CI runs lint, Vitest, build, and Cypress public flows. Database tests use disposable local fixtures.
5. **Verification:** QA executes acceptance tests in an isolated environment, records evidence, and retests confirmed fixes.
6. **Review and release readiness:** team checks unresolved defects, coverage gaps, security advisories, migrations, and rollback plans.

## User stories and acceptance criteria

### Candidate attendance

As a candidate, I want to check in and check out so my work time is recorded accurately.

- A candidate must be authenticated and authorized.
- Check-in records a server timestamp and required location coordinates.
- Duplicate check-in and out-of-order check-out are rejected.
- A completed record is visible only to the candidate and assigned Tech Champion.

### Work-from-home request

As a candidate, I want to request WFH for an eligible date so my Tech Champion can decide.

- Past, weekend, duplicate-pending, and invalid requests are rejected.
- A valid request creates a pending record and notification.
- Candidate location is optional; no home address is inferred.
- Candidate can see the decision and reviewer comment.

### Mentor decision

As a Tech Champion, I want to approve or reject an assigned candidate's request so decisions are recorded consistently.

- Only the assigned Tech Champion can decide.
- Rejection requires a comment.
- A decision cannot be overwritten by a second request.
- The candidate receives an in-app notification.

### Shift and break tracking

As a candidate, I want to track my scheduled shift and breaks so the recorded timeline is accurate.

- State transitions follow clock-in, break start/end, and clock-out rules.
- The database supplies timestamps.
- Overlapping, duplicate, or out-of-sequence operations are rejected.
- Incomplete records remain incomplete; missing events are not fabricated.

### Profile and reporting

As a candidate or Tech Champion, I want permitted profile and report features so I can manage or review attendance.

- Candidates can update only permitted fields.
- RLS limits report rows to self or assigned candidates.
- CSV output escapes quotes/newlines and neutralizes spreadsheet formulas.

## Definition of Done

- Acceptance criteria are testable and reviewed.
- Unit/database tests cover changed rules and role boundaries.
- Lint and build pass; Cypress public tests pass.
- API/browser evidence uses isolated test identities and is redacted.
- Defects are triaged with severity/priority; unresolved high risks are disclosed.
- Documentation and traceability are updated.
- No credentials, real personal data, or production test writes are included.

## Defect management and collaboration

Record a reproducible case, expected/actual behavior, environment, evidence, severity, and priority. A developer fix is not closed until QA retests it successfully. If a test is blocked by access or environment, record the blocker instead of treating it as a pass. Developers and QA should jointly review ambiguous requirements and test data assumptions.

## Continuous testing and release readiness

Run `npm test`, `npm run test:db`, `npm run build`, and `npm run lint` on each change; run Cypress on relevant UI changes. Before release, review the traceability matrix, unresolved defects/advisories, migration order, controlled test results, backup/rollback readiness, and required user/privacy notices.
