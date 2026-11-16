# Testing audit - progress and how to continue

Last updated: 2026-11-16 (session 2 complete). Branch `design-fix`. Nothing has been committed.

## Done in session 1
- [x] Phase 1 discovery -> `00-feature-inventory.md` (379 endpoints, 97 models, roles/permissions, jobs, rules, integrations, gaps). Endpoint data is regenerable: `node testing/tools/extract-endpoints.js && node testing/tools/coverage-map.js`.
- [x] Phase 2 test-case design -> `01-master-test-cases.xlsx` (153 feature cases + 3,055 generated API cases) and `02-api-test-cases.md`; generator: `python testing/tools/generate-reports.py` (curated cases live in `testing/tools/cases.py`).
- [x] Module worked end to end: **Leave** (service spec + real-DB e2e incl. the "21 November" lifecycle), **Auth/RBAC/Security** (e2e incl. 374-route anonymous sweep), **Payroll engine arithmetic** (independent hand-computed spec), **CSRF**.
- [x] Bugs found and fixed with regression tests: BUG-001..008 (see `06-bug-report.md`, `08-regression-test-cases.md`).
- [x] Reports 00-09 written; numbers come from `testing/results/*.json`.

## Session 2 - modules with no HTTP tests (run log; every line below was executed)
Run command: `cd server && PAYROLL_E2E_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/hrm_qa_template npm run test:e2e -- <name>` (specs call `bootstrap({ resetThrottleOnSignIn: true })` when they sign in more than 5 users; the login throttle itself is untouched in prod and in the auth spec).

| Module | Spec | Result | Bugs found -> fixed |
|---|---|---|---|
| Attendance | `server/test/attendance.e2e-spec.ts` | 34/34 pass | BUG-009 |
| Shift management (defs, assignments, rotations, change/swap requests) | `server/test/shifts.e2e-spec.ts` | 25/25 pass | BUG-010, 011, 012 |
| Leave -> attendance -> payroll (pending at run time, late approve/reject/unpaid, correction after retro approval, cancel) | `server/test/leave-payroll-attendance.e2e-spec.ts` | 10/10 pass | none (OBS-010, OBS-011) |
| Assets (setup lists, register, lifecycle state machine, requests + review, documents/uploads) | `server/test/assets.e2e-spec.ts` | 33/33 pass | BUG-013 (OBS-013, 014) |
| Billing (clients, invoice maths + numbering, payments/allocations, reversal, reports) | `server/test/billing.e2e-spec.ts` | 27/27 pass | BUG-014 |
| Projects, boards, tasks, members, comments, assignees, attachments, sheet | `server/test/projects-tasks.e2e-spec.ts` | 29/29 pass | BUG-015, 016, 017, 018 |
| Employee offboarding (resignation, approval chain, checklist-gated access revocation, session lock-out, settlement) | `server/test/exits.e2e-spec.ts` | 13/13 pass | BUG-019 (OBS-017) |
| Organization (departments, designations, teams + membership) and employee records (create, reporting lines, deactivate) | `server/test/organization.e2e-spec.ts` | 22/22 pass | BUG-020, BUG-021 (OBS-015, 016) |
| Chat (company + project channels, messages, pagination, unread, stored-XSS handling) | `server/test/chat.e2e-spec.ts` | 11/11 pass | none (OBS-018); SSE delivery to members NOT covered over HTTP |
| Admin: roles/permissions, role assignment, audit log, audit flags, workforce analytics | `server/test/admin.e2e-spec.ts` | 18/18 pass | BUG-022, 023, 024, 025, 026 (OBS-019) |
| Role x endpoint permission matrix (372 routes x 7 principals = 2,604 requests; 1,263 must-deny, 1,152 must-allow, 189 open checks) | `server/test/permission-matrix.e2e-spec.ts` -> `testing/results/permission-matrix.json` | 3/3 pass, 0 failures | none; extractor gap: 2 SSE routes (`/notifications/stream`, `/chat/channels/:id/events`) are not in `endpoints.json` and are excluded from the matrix; `DELETE /employees/:id/documents/:id` checks its permission inline |
| Browser E2E (real Chromium + real client + real API): login, route guards, HR approving a leave in the UI, live chat between two browsers, stored XSS, deactivated user | `server/test/browser.e2e-spec.ts` (screenshots on failure in `testing/results/browser/`) | 6/6 pass | none. Note: it initially failed because the CSRF guard refused the browser's origin until `CLIENT_URL` was set - the guard working as designed |
| Stored XSS | per-module API probes (chat, tasks comments, assets documents, departments/designations) + the browser test above | pass | none: bodies are stored verbatim and returned as `application/json`; the client has no `dangerouslySetInnerHTML`/`innerHTML`; hostile text rendered as literal text in the DOM and never executed |
| Payroll pending-leave integration (late approval / rejection / unpaid) and attendance correction after retrospective leave approval | `server/test/leave-payroll-attendance.e2e-spec.ts` | 10/10 pass | none (OBS-010, OBS-011) |

### Final regression run (session 2, all executed)
- Server unit: **991 passed / 0 failed** (`testing/results/server-unit.json`).
- Server e2e (real PostgreSQL clones, 19 suites): **458 passed / 0 failed** with `--maxWorkers=3` (`testing/results/server-e2e.json`). With default parallelism two older suites (`policies`, `payslip-pdf`) hit their 30 s `afterAll` hook timeout while dropping their cloned database under load, and one clean-up assertion flaked; neither is a product failure. Use `npm run test:e2e -- --maxWorkers=3` for a full run.
- Client (vitest): 250 passed / 6 failed - the same 6 pre-existing failures (Sidebar x4, TeamSection x2, UI-001/UI-002), unchanged.
- Bugs fixed this session: BUG-009 to BUG-026 (18), all with regression tests (`08-regression-test-cases.md`). Nothing committed or pushed.
- Reports 00-05, 07, 09 and the xlsx were NOT regenerated this session; `06` and `08` and this file are current.

### Not covered in session 2 (honest list)
- Live SSE delivery to a *member* over HTTP (only the refusal path is tested; the browser test does prove two browsers exchange chat messages).
- Calendar, notifications, sticky notes, bank details, checklists/onboarding, policies, my-team, activity/presence, payroll-reports beyond the earlier session got no new HTTP specs here (several are exercised only by the permission matrix and anonymous sweep).
- `npm audit`, helmet/CORS headers (needs booting `main.ts`), upload attacks beyond the asset/task cases.
- Client component tests for attendance, projects, calendar; the 6 pre-existing client failures (UI-001/UI-002) are unchanged.
- Decisions still owed by the owner: see OBS list in `06-bug-report.md` (esp. OBS-019 Admin granting HR, OBS-001 self-registration, OBS-004, OBS-017).


## Not done (carried over from session 1; items 2-4 and the matrix/XSS/browser parts of 5-6 are now done, see above)
1. **Decisions needed from the owner** (affect what to test/fix): OBS-001 public self-registration; OBS-004 cancelling approved past leave; UI-001 reporting manager card; BUG-006 send-back semantics; BUG-004 half-day overlap exception; OBS-002 year-spanning leave; OBS-006 leave accrual.
2. **Attendance + Shift e2e** (TC-ATTE-*, TC-SHIF-*, E2E-11..13): check-in/out races, overnight shifts, timezone, shift-change history preservation, then the leave -> attendance -> payroll integration (E2E-03b).
3. **Payroll e2e extras**: pending leave at run time -> late approve / reject -> recalculate; retro corrections; negative net pay; mid-month join/exit.
4. **Modules with zero tests**: assets (34 endpoints), rbac admin (role CRUD effects), analytics, audit; then billing (invoice numbering race), organization, projects/tasks HTTP-level.
5. **Security leftovers**: SEC-AUTHZ-MATRIX (role x endpoint), stored XSS, notifications + sticky-notes IDOR probes, `npm audit`, upload attacks over HTTP, cookie/CORS/helmet (needs a test that boots `main.ts`).
6. **Client**: resolve the 6 failing tests after UI-001/UI-002 decisions; add Playwright specs (login, leave apply/approve, payslip download); component tests for attendance, projects, calendar, chat.
7. Optional hardening from the audit: DB exclusion constraint for overlapping leave; unique key for notification dedupe (see 03).

## How to run everything
```bash
# Unit (no DB):                 cd server && npx jest
# Client:                       cd client && npx vitest run
# E2E (needs a LOCAL template DB; never point at the .env database):
#   one-time (PowerShell/bash), using the local PostgreSQL service with trust auth:
#     psql -h 127.0.0.1 -U postgres -c "CREATE DATABASE hrm_qa_template"
#     export DATABASE_URL=postgresql://postgres@127.0.0.1:5432/hrm_qa_template DIRECT_URL=$DATABASE_URL
#     cd server && npx prisma migrate deploy --config=prisma7.config.ts && npx nest build
#     node dist/prisma/seed.js; node dist/prisma/scripts/add-payroll-setup.js; node dist/prisma/scripts/add-exit-setup.js; node dist/prisma/scripts/add-policies-setup.js
#     unset DATABASE_URL DIRECT_URL
#   each run:
#     PAYROLL_E2E_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/hrm_qa_template npm run test:e2e
```
The template DB `hrm_qa_template` currently exists on this machine's local PostgreSQL 18. The e2e harness clones it per spec file and drops each clone. `server/.env` points to a remote Supabase database and contains live SMTP credentials: the harness now forces SMTP off (TEST-002) but never rely on `.env` for tests.

## Keeping the inventory honest
- Coverage is measured: run e2e with `E2E_ROUTE_LOG=<file>`, copy the log to `testing/results/e2e-routes.log`, then `node testing/tools/measure-coverage.js`.
- After adding a controller route, re-run `extract-endpoints.js` - the anonymous-sweep test reads that file, so a new unguarded route fails the suite.
- Re-run `generate-reports.py` and `gen-coverage.py` after new test runs (they read `testing/results/*.json`; refresh those with `jest --json --outputFile=...` / `vitest --reporter=json`).
