# 08 - Regression test cases (one or more per fixed bug)

Each test below failed on the original code (restored from git) and passes on the fix. Run commands are at the bottom.

| Bug | Regression test | File | Fails before fix? |
|---|---|---|---|
| BUG-001 | `REGRESSION: two simultaneous applications can never spend more than the balance` | `server/src/leave/leave-requests.service.spec.ts` | yes |
| BUG-001 | `five simultaneous applications for a 2-day balance: exactly two succeed` (real Postgres) | `server/test/leave.e2e-spec.ts` | yes |
| BUG-002 | `REGRESSION: two approvers clicking at once approve the request exactly once` | `leave-requests.service.spec.ts` | yes |
| BUG-002 | `two approvers approving at once: one wins, balance moves once, one approval row` (3 parallel) | `leave.e2e-spec.ts` | yes |
| BUG-003 | `REGRESSION: approve racing reject cannot leave a half-applied balance` | `leave-requests.service.spec.ts` | yes |
| BUG-003 | `REGRESSION: approve racing the employee cancelling stays consistent` | `leave-requests.service.spec.ts` | yes |
| BUG-003 | `approve racing reject racing cancel: days are conserved whoever wins` (3 rounds, real DB) | `leave.e2e-spec.ts` | yes |
| BUG-003 | `REGRESSION: cancelling twice at once restores the balance only once` | `leave-requests.service.spec.ts` | passes either way (guards the new `cancel()` claim logic) |
| BUG-004 | `REGRESSION: the same dates cannot be requested twice (overlap)` | `leave-requests.service.spec.ts` | yes |
| BUG-004 | `REGRESSION: a partly overlapping range is refused` | `leave-requests.service.spec.ts` | yes |
| BUG-004 | `refuses the same or overlapping dates while pending or approved` | `leave.e2e-spec.ts` | yes |
| BUG-004 | `a morning and an afternoon half-day on one date are both accepted` | `leave.e2e-spec.ts` | yes (third request must be refused) |
| BUG-004 | `allows the dates again after cancellation or rejection`; `a rejected or cancelled request does not block re-applying` | both | guards against over-blocking |
| BUG-005 | `REGRESSION: the balance year is the calendar year of the leave date, whatever the server timezone` (emulated UTC-8) | `leave-requests.service.spec.ts` | yes |
| BUG-006 | `REGRESSION: a sent-back request releases its held days` and `... stops blocking its dates` | `leave-requests.service.spec.ts` | yes |
| BUG-006 | `send-back releases the held days and frees the dates to re-apply` | `leave.e2e-spec.ts` | yes |
| BUG-007 | `REGRESSION: signing in twice within the same second works and issues distinct sessions` | `server/test/auth-security.e2e-spec.ts` | yes (3 x 409) |
| BUG-007 | `issues a different token on every call, even within the same second` (+2 more) | `server/src/auth/access-token.spec.ts` | yes (tokens identical) |
| BUG-008 | `CSRF: a decision posted from a foreign Origin as a plain HTML form is refused` (+ own-origin / no-Origin still accepted) | `server/test/leave.e2e-spec.ts` | yes (201 / APPROVED) |
| BUG-008 | 14 guard tests (safe methods, foreign / look-alike / `null` origins, multi-origin `CLIENT_URL`, no Origin, same host) | `server/src/common/csrf-origin.guard.spec.ts` | n/a (new unit) |
| BUG-009 | `CONCURRENCY: check-in racing on a day that already has an ABSENT row` | `server/test/attendance.e2e-spec.ts` | yes (6 x 200) |
| BUG-010 | `CONCURRENCY: eight simultaneous overlapping assignments never produce a 500` | `server/test/shifts.e2e-spec.ts` | yes (500 TransactionWriteConflict) |
| BUG-011 | `assigning from today updates the cached employee shift` | `server/test/shifts.e2e-spec.ts` | yes (shiftId stayed null) |
| BUG-012 | `CONCURRENCY: approve racing reject...` + 2 unit tests | `shifts.e2e-spec.ts`, `shift-requests.service.spec.ts` | yes (3 x 200) |
| BUG-013 | `CONCURRENCY: five simultaneous identical issue reports leave one pending request` | `server/test/assets.e2e-spec.ts` | yes (5 x 201) |
| BUG-014 | `CONCURRENCY: two simultaneous reversals of one payment reverse it once` | `server/test/billing.e2e-spec.ts` | yes (3 audit rows) |
| BUG-015 | `end date before start date is refused`, `the due date cannot be before the start date` | `server/test/projects-tasks.e2e-spec.ts` | yes (500) |
| BUG-016 | `CONCURRENCY: ten simultaneous task creates ... distinct positions` | `server/test/projects-tasks.e2e-spec.ts` | yes (5 of 10) |
| BUG-017 | `members create/update/move; viewers may read but not write` | `server/test/projects-tasks.e2e-spec.ts` | yes (viewer edit succeeded) |
| BUG-018 | `attachments: ... refused uploads leave no file` | `server/test/projects-tasks.e2e-spec.ts` | yes (files grew) |
| BUG-019 | `one open exit per employee; simultaneous submissions create one` | `server/test/exits.e2e-spec.ts` | yes (3 rows) |
| BUG-020 | `a record in use cannot be deleted (409)` (departments, designations) | `server/test/organization.e2e-spec.ts` | yes (200, employees blanked) |
| BUG-021 | `a reporting line cannot point at oneself, and cannot loop` | `server/test/organization.e2e-spec.ts` | yes (200) |
| BUG-022 | `a failed update never strips the role of its permissions` | `server/test/admin.e2e-spec.ts` | yes (0 permissions left) |
| BUG-023 | `a deactivated role grants nothing` | `server/test/admin.e2e-spec.ts` | yes (still 200) |
| BUG-024 | `PRIVILEGE ESCALATION: nobody can grant themselves...` | `server/test/admin.e2e-spec.ts` | yes (201 + payroll 200) |
| BUG-025 | `pagination bounds, bad ids, unknown id` | `server/test/admin.e2e-spec.ts` | yes (200) |
| BUG-026 | `an employee serving notice ... still counted` | `server/test/admin.e2e-spec.ts` | yes (8 -> 7) |
| TEST-001 | `refuses another employee's payslip, in the same words as for one that doesn't exist` | `server/test/payslip-pdf.e2e-spec.ts` | yes (pre-existing failure) |

## Standing regression guards added (not tied to a bug)

* `auth-security.e2e-spec.ts > every route turns anonymous callers away` - reads `testing/tools/endpoints.json`, so **any new controller route that forgets its guard fails CI** (re-run `node testing/tools/extract-endpoints.js` after adding routes).
* `independent-math.spec.ts` - 36 hand-computed payroll expectations; any drift in tax/PF/ESI/PT/rounding fails.
* `leave.e2e-spec.ts > nobody answers before the leave date` - overdue flag, reminder vs escalation, employee notice, no duplicates, late approve / reject.

## Run

```bash
# unit (no database needed)
cd server && npx jest src/leave src/auth/access-token.spec.ts src/payroll/engine/independent-math.spec.ts

# e2e against a throwaway local database (never the .env database)
#   1. create a template DB, migrate it with explicit URLs, seed it:
#        createdb hrm_qa_template
#        DATABASE_URL=postgresql://postgres@127.0.0.1:5432/hrm_qa_template DIRECT_URL=$DATABASE_URL npx prisma migrate deploy --config=prisma7.config.ts
#        npx nest build && DATABASE_URL=... DIRECT_URL=... node dist/prisma/seed.js
#        (then dist/prisma/scripts/add-payroll-setup.js, add-exit-setup.js, add-policies-setup.js)
#   2. run:
PAYROLL_E2E_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/hrm_qa_template npm run test:e2e
```
The harness clones the template per spec file and drops the clone afterwards. It refuses non-local hosts unless `PAYROLL_E2E_ALLOW_REMOTE=1`.
