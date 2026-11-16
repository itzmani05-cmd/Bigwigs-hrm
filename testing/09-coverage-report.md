# 09 - Coverage report

All numbers below are computed from the repository and the JSON reports of the runs recorded in `07-test-execution-report.md`.
**Caveat:** no line-coverage tool (`jest --coverage`) was run, so there are no line/branch percentages. "Coverage" here is *endpoint-level and
scenario-level*; section 1 is measured from recorded e2e traffic, the rest from test inventories.

## 1. Endpoint coverage (379 endpoints) - MEASURED

Method: the e2e harness records every request (`E2E_ROUTE_LOG`; log saved as `results/e2e-routes.log`, 886 requests from the 7 e2e suites) and
`tools/measure-coverage.js` joins it to the routes extracted from the controllers. No string-matching heuristics.

| Measure | Endpoints | Share of 379 |
|---|---|---|
| Received at least one request (includes the anonymous sweep) | 379 | 100.0% |
| Answered with something other than 401 (guard passed, or permission / validation / handler ran) | 86 | 22.7% |
| Answered with a 2xx at least once (a success path ran) | 70 | 18.5% |
| **Never exercised beyond the 401 check** | 293 | 77.3% |

Reading it correctly: "2xx" means a success path ran at least once, not that validation, permissions, concurrency and edge cases were tested.
Only leave, auth, payroll, payroll-reports and policies were tested in depth. **This is not full-site coverage.** Line/branch coverage was not measured.

| Module | Endpoints | Beyond 401 | With a 2xx | Controller has a spec | Unit spec files in module |
|---|---|---|---|---|---|
| activity | 6 | 0 | 0 | 0 | 1 |
| analytics | 1 | 1 | 0 | 0 | 0 |
| app.controller.ts | 1 | 1 | 1 | 1 | 0 |
| assets | 34 | 0 | 0 | 0 | 0 |
| attendance | 10 | 0 | 0 | 0 | 2 |
| audit | 2 | 1 | 0 | 0 | 0 |
| audit-flags | 9 | 1 | 0 | 0 | 2 |
| auth | 6 | 6 | 5 | 6 | 6 |
| bank-details | 7 | 1 | 0 | 0 | 1 |
| billing | 36 | 0 | 0 | 0 | 4 |
| boards | 6 | 0 | 0 | 0 | 1 |
| calendar | 15 | 0 | 0 | 0 | 1 |
| chat | 10 | 0 | 0 | 0 | 3 |
| checklists | 8 | 0 | 0 | 8 | 5 |
| employees | 24 | 4 | 0 | 0 | 7 |
| exits | 26 | 0 | 0 | 15 | 10 |
| leave | 17 | 7 | 6 | 9 | 3 |
| my-team | 2 | 0 | 0 | 0 | 1 |
| notifications | 4 | 0 | 0 | 0 | 3 |
| organization | 22 | 0 | 0 | 0 | 1 |
| payroll | 44 | 39 | 37 | 0 | 7 |
| payroll-reports | 15 | 15 | 15 | 15 | 19 |
| policies | 6 | 6 | 6 | 0 | 1 |
| projects | 12 | 0 | 0 | 0 | 2 |
| rbac | 9 | 4 | 0 | 0 | 0 |
| shift-assignments | 19 | 0 | 0 | 0 | 2 |
| sticky-notes | 5 | 0 | 0 | 0 | 1 |
| tasks | 18 | 0 | 0 | 0 | 2 |
| work-sessions | 5 | 0 | 0 | 0 | 1 |

## 2. Server unit tests by folder (executed: 989 tests, 0 failed)

| Folder | Tests |
|---|---|
| exits | 162 |
| payroll | 160 |
| payroll-reports | 123 |
| checklists | 65 |
| auth | 56 |
| leave | 45 |
| employees | 42 |
| billing | 38 |
| common | 36 |
| chat | 31 |
| attendance | 26 |
| notifications | 25 |
| policies | 22 |
| audit-flags | 22 |
| bank-details | 20 |
| shift-assignments | 20 |
| projects | 17 |
| calendar | 16 |
| tasks | 12 |
| work-sessions | 10 |
| activity | 10 |
| storage | 8 |
| organization | 8 |
| my-team | 7 |
| sticky-notes | 4 |
| boards | 3 |
| app.controller.spec.ts | 1 |

## 3. E2E suites against a real Postgres clone (executed: 227 tests, 0 failed)

| Spec | Tests | Origin |
|---|---|---|
| payroll.e2e-spec.ts | 72 | existing |
| payroll-integrity.e2e-spec.ts | 44 | existing |
| payslip-pdf.e2e-spec.ts | 23 | existing |
| app.e2e-spec.ts | 9 | existing |
| policies.e2e-spec.ts | 23 | existing |
| leave.e2e-spec.ts | 27 | **added in this audit** |
| auth-security.e2e-spec.ts | 29 | **added in this audit** |

## 4. Client (Vitest): 256 tests, 6 failed (all pre-existing)

40 test files for 64 pages and 229 components. Covered: login / forgot / reset pages, route guards, sidebar, top bar, leave approval lists, payroll runs and
payslips, policies, exit tasks, asset modal, employee profile sections, invoice widgets, shared UI states.
**Not covered by any client test:** attendance pages, projects/tasks UI, calendar, chat UI, billing pages beyond two widgets, roles admin UI,
dashboard beyond one bar, payroll setup pages.

## 5. Scenario coverage against the 20 requested categories

| Category | Status |
|---|---|
| Positive / Negative / Validation | Leave, Auth, RBAC and the payroll engine: strong (this audit). Other modules: existing unit specs only. |
| Boundary | Leave (0.5-day, 366-day, balance edges), PF / ESI / PT / tax thresholds, auth lockout and throttle: done. Attendance and shift boundaries: designed, **not run**. |
| Authentication / Authorization / Security | JWT forgery, revocation, expiry, lockout, throttle, user enumeration, IDOR on employee records, privilege escalation, anonymous sweep: **done**. Full role x endpoint matrix: **not run**. SQL injection: login probe only. Stored XSS: **not run**. CSRF: see 04 (needs review). |
| Database integrity | Row-lock races for leave verified on real Postgres; finalised payroll immutability (existing e2e). FK / cascade / orphan matrix: **not run** (designed in 03). |
| Concurrency | Leave apply / approve / reject / cancel and same-second login: done (found 5 bugs). Attendance check-in, invoice numbering, asset assignment, notification dedupe across instances: **not run**. |
| Financial | Tax, PF, ESI, PT and rounding checked against hand-computed values; payroll lifecycle (existing e2e). Retro-corrections, negative net pay and mid-month joining / exit as e2e: **not run**. |
| Timezone / date | Leave balance year (UTC vs local clock) bug found and fixed; overdue logic uses UTC dates. Attendance, overnight shifts and company-timezone behaviour: **not run**. |
| Performance | **Not run** (no load tooling). |
| UI / UX and browser E2E | **Not run** (no Playwright specs exist; none executed). |
