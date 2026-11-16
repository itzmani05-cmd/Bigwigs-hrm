# 06 - Bug report

Every "confirmed" bug below was **reproduced by a failing automated test on the original code** and is **fixed with the same test now passing**.
Observations (OBS) are things found by reading the code that were *not* changed because the correct business behaviour is a decision for the owner.

Evidence method for each fix: the new spec was run against the original source restored from `git` (HEAD) and failed; it was then run against the fix and passed.
Unit (in-memory Prisma stand-in): 8 of 35 new leave tests failed on the original. E2E (real Postgres): 6 of 25 failed on the original; the other 19 pass either way.

## Confirmed bugs (fixed)

| ID | Sev | Module | Summary | Status |
|---|---|---|---|---|
| BUG-001 | **Critical** | Leave | Concurrent applications can spend the same balance | Fixed |
| BUG-002 | **High** | Leave | Two approvers approving at once approve the request twice | Fixed |
| BUG-003 | **High** | Leave | Approve / reject / cancel racing leaves the balance inconsistent | Fixed |
| BUG-004 | **High** | Leave | Overlapping leave requests are accepted (same dates charged twice) | Fixed |
| BUG-005 | Medium | Leave | Balance year taken from the server's local clock, not the UTC leave date | Fixed |
| BUG-006 | Medium | Leave | "Send back" keeps the days held forever; the request cannot be cancelled | Fixed |
| BUG-007 | **High** | Auth | Signing in twice within the same second returns **409 Conflict** | Fixed |
| BUG-008 | **High (security)** | All state-changing routes | **CSRF**: a cross-site HTML form could act with a victim's cookie (e.g. approve a leave request) | Fixed |
| BUG-009 | Medium | Attendance | Simultaneous check-ins on a day that already has a no-check-in row (e.g. ABSENT) **all succeed**, each overwriting `checkInAt` | Fixed |
| BUG-010 | **High** | Shifts | Concurrent shift assignments / cancels / rotation applies / swap approvals return **500** (SERIALIZABLE write conflict never retried) | Fixed |
| BUG-011 | Medium | Shifts | `employee.shiftId` is never set for an employee whose cached shift is NULL (`NOT: {shiftId: x}` does not match NULL in SQL) - affects lists, shift filters and the hourly sync | Fixed |
| BUG-012 | **High** | Shift requests | Simultaneous approve + reject (or two approves) on one request **all return 200**; the request can end REJECTED while the schedule was changed | Fixed |
| BUG-013 | Medium | Assets | Five simultaneous identical issue/return/replacement requests for one asset **all become pending requests** (check-then-insert race) | Fixed |
| BUG-014 | Low | Billing | Simultaneous status changes of one payment (e.g. 3 x REVERSED) each pass the transition check and each write a `PAYMENT_REVERSED` audit entry for one reversal | Fixed |
| BUG-015 | Medium | Projects/Tasks | Project end date < start date, or task due date < start date, returns **500** (DB CHECK constraint is the only guard) | Fixed |
| BUG-016 | Medium | Tasks | Ten simultaneous task creates in one column share positions (measured: 5 distinct of 10); move/reorder renumber without a lock | Fixed |
| BUG-017 | **High (authz)** | Projects/Tasks | The project member role **VIEWER ("read-only") is not enforced**: a viewer can edit/move tasks, comment, assign and upload attachments | Fixed |
| BUG-018 | Medium | Tasks | A **refused** attachment upload (outsider / viewer / unknown task, 403/404) leaves the uploaded file on disk: any signed-in user can fill the disk | Fixed |
| BUG-019 | Medium | Offboarding | Five simultaneous resignations by one employee **create 3 open exits** (check-then-insert) | Fixed |
| BUG-020 | **High (data loss)** | Organization | **Deleting a department or designation that is in use succeeds (200)** and silently blanks it on every employee (also teams and leave workflows) - FKs are ON DELETE SET NULL, so the "in use" guard never fired | Fixed |
| BUG-021 | Medium | Employees | Reporting lines can form a **loop** (A -> B -> A); only "self" was refused. Breaks approval chains / org charts | Fixed |
| BUG-022 | **High** | RBAC | A failed role update (bad permission id / duplicate name) **leaves the role with zero permissions** (delete-then-create without a transaction) | Fixed |
| BUG-023 | **High** | RBAC | A **deactivated role still grants all its permissions** (`role.isActive` was never read) | Fixed |
| BUG-024 | **Critical (security)** | RBAC | **Privilege escalation**: an Admin (no payroll rights by design) could assign themselves the Super Admin or HR role and gain payroll approval | Fixed (partially - see OBS-019) |
| BUG-025 | Low | Audit | `GET /audit-logs/:unknownId` returned **200 with an empty body** | Fixed |
| BUG-026 | Medium | Analytics | Workforce headcount **drops people at the moment their exit is approved** instead of on their last day (exit date in the future) | Fixed |

### BUG-001 - Concurrent applications overspend the leave balance (Critical)
* **Where:** `server/src/leave/leave-requests.service.ts` `apply()`.
* **Repro:** balance 2 days; send five 1-day applications for different dates at the same time. **Measured on the original code against real Postgres: 4 of the 5 simultaneous applications succeeded for a 2-day balance** (the balance check ran before the transaction against a stale read, and the row was then overwritten with absolute values computed from that stale read - lost updates, so pending/remaining no longer match the requests; the `remaining_days >= 0` CHECK is never tripped because the writes are stale, not negative). Test: `leave.e2e-spec.ts > five simultaneous applications...` and the unit equivalent.
* **Root cause:** read-check-then-write with absolute values (`pendingDays: Number(balance.pendingDays) + n`) outside any lock.
* **Fix:** inside the transaction, a guarded atomic update `updateMany({ where: { id, remainingDays: { gte: n } }, data: { pendingDays: { increment: n }, remainingDays: { decrement: n } } })`; `count === 0` -> "Not enough leave balance". Postgres row-locks the balance row, so concurrent applications serialise.
* **Impact if unfixed:** employees could take more leave than allocated; payroll LOP and balances disagree.

### BUG-002 / BUG-003 - Double / racing decisions (High)
* **Repro:** three parallel `POST /leave-requests/:id/approve` -> **measured on the original (real Postgres): none of the duplicate calls was rejected** (expected 2 of 3 to return 400, got 0), i.e. several `LeaveApproval` rows; approve vs reject vs cancel in parallel could leave `pending/used/remaining` inconsistent (days created or destroyed).
* **Root cause:** `assertPending()` ran outside the transaction; the balance was then written with absolute values; nothing claimed the request atomically.
* **Fix:** a single private `decide()`; the transaction first *claims* the request with `updateMany({ where: { id, status: 'PENDING' }, data: { status } })` and aborts (400 "Only pending leave requests can be actioned") when `count === 0`; balance moves with `increment`/`decrement`. `cancel()` claims on the status it read.
* **Tests:** `two approvers approving at once`, `approve racing reject racing cancel` (3 rounds), unit versions.

### BUG-004 - Overlapping leave accepted (High)
* **Repro:** apply for 3-5 March, then 3 March again, then 5-6 March -> all accepted; the same days are deducted several times. (No overlap logic existed anywhere in `leave/`.)
* **Fix:** inside the same transaction, reject when the employee has a PENDING or APPROVED request with `startDate <= newEnd AND endDate >= newStart` ("...overlaps these dates"). Cancelled / rejected / sent-back requests do not block. A morning half-day and an afternoon half-day on the same date are allowed (the only exception).
* **Residual:** overlap across *different leave types* is serialised only by the per-type balance row lock; two simultaneous overlapping requests of different types could both pass. Needs a DB constraint or advisory lock to close completely (see OBS-008).
* **Needs confirmation:** the half-day exception and "adjacent days are fine" are my reading of the intended rule.

### BUG-005 - Balance year used the server's local timezone (Medium)
* `startDate.getFullYear()` on a UTC-midnight date. On a server west of UTC, 1 Jan 2027 resolves to **2026** and the wrong (or no) balance is used. Fixed to `getUTCFullYear()` in `apply()` and `getBalanceOrThrow()`. Test emulates a UTC-8 clock (Jest cannot change the real TZ).
* Same pattern, **not changed**: `employees.service.ts:240` `new Date().getFullYear()` (uses "now", so only wrong for the first hours of 1 January on a non-IST host) - see OBS-009.

### BUG-006 - Send-back left days held forever (Medium)
* `sendBack()` set status `SENT_BACK` but left `pendingDays` held; `cancel()` only accepts PENDING/APPROVED, and there is no edit/resubmit endpoint -> the employee's days stay locked with no way to release them.
* **Fix:** send-back now releases the held days exactly like a rejection (the employee re-applies). **Business-rule note:** if the intended design is that a sent-back request is *edited and resubmitted* while holding the days, this fix should be revisited - no such endpoint exists in the code today.

### BUG-007 - Two sign-ins in the same second -> 409 Conflict (High)
* **Repro (found by the new e2e suite, not by reading):** `POST /auth/login` twice within one second for the same user. Both JWTs are byte-identical (same `sub`, `email`, `iat`), `AuthSession.tokenHash` is unique, Prisma throws P2002 and the global exception filter returns **409 Conflict**. Real-world triggers: double-click on "Sign in", client retry, two devices, automated re-login.
* **Fix:** `signAccessToken` adds a random `jwtid` (UUID) to every token. Tokens remain valid for the same lifetime; `JwtStrategy` is unaffected.
* **Tests:** `auth-security.e2e-spec.ts > REGRESSION: signing in twice within the same second` (3 parallel logins; all 409 before), `src/auth/access-token.spec.ts`.

### BUG-008 - No CSRF defence on cookie-authenticated writes (High, security)
* **Repro (measured):** signed in as an admin, `POST /leave-requests/:id/approve` with header `Origin: https://evil.example`, `Content-Type: application/x-www-form-urlencoded` -> **201 Created; the leave request became APPROVED**. The server has no CSRF token and no Origin check.
* **Why it is exploitable in production:** the auth cookie is `SameSite=None; Secure` (client and API are on different sites), so a browser attaches it to a request made by *any* page. CORS does not protect writes: an auto-submitted `<form method=post>` is a "simple request" with no preflight, and the server parses form-encoded bodies like JSON. An attacker who is an ordinary employee with a pending request only needs HR/admin to open a page they control. The same applies to every POST/PATCH/DELETE (logout, payroll actions, role changes) that does not require a JSON-only body.
* **Fix:** new global guard `server/src/common/csrf-origin.guard.ts` (registered in `AppModule` as an `APP_GUARD`): unsafe methods carrying an `Origin` that is neither one of the `CLIENT_URL` origins nor the API's own host get **403 "Cross-site request refused"**. Requests with no `Origin` (curl, server-to-server, API clients) and same-origin requests (Swagger UI) are unaffected. Working browser clients cannot break: a credentialed JSON call from another origin already needed that origin in `CLIENT_URL` to pass CORS.
* **Tests:** `leave.e2e-spec.ts > CSRF: a decision posted from a foreign Origin...` (failed before: 201/APPROVED) and `requests with no Origin ... or the app own origin are still accepted`; 14 unit tests in `csrf-origin.guard.spec.ts` incl. look-alike origins, `Origin: null`, trailing slash, multiple clients.
* **Deployment check required:** `CLIENT_URL` on the production API must list every real web-app origin (it already must, for CORS). If the app is ever served from a second domain that is *not* in `CLIENT_URL`, writes from it will now get 403.
* **Not fixed / residual:** same-site attackers (a hostile subdomain of an allowed site) are out of scope for an Origin check; `SameSite=None` stays necessary for the current cross-site deployment.

### BUG-009 - Concurrent check-ins overwrite each other (Medium)
* **Repro (measured, real Postgres):** a day already holds an ABSENT row with no check-in; six simultaneous `POST /attendance/check-in` -> **6 x 200** (expected 1 x 200, 5 x 409). Each request ran `update(where: id)` after its own stale read, so the last write won and `checkInAt` moved later - with a shift that can silently turn PRESENT into LATE. (Without a pre-existing row the unique key already protected the day.)
* **Fix:** `attendance.service.ts checkIn()` claims the row with `updateMany({ where: { id, checkInAt: null } })`; `count === 0` -> 409 "already checked in".
* **Test:** `attendance.e2e-spec.ts > CONCURRENCY: check-in racing on a day that already has an ABSENT row`.

### BUG-010 - Shift schedule changes return 500 under concurrency (High)
* **Repro (measured):** 8 simultaneous overlapping `POST /employees/:id/shift-assignments` -> several `500 TransactionWriteConflict`; also seen on concurrent swap approvals. The code correctly uses SERIALIZABLE but never retries the transaction Postgres aborts; the abort can surface at `COMMIT` as a raw `DriverAdapterError`, not only as P2034.
* **Fix:** `serializable()` helper in `shift-assignments.service.ts` retries up to 6 times with jitter (recognising both error shapes), then answers **409** instead of 500. Used by assign, cancel, swap (`runTogether`) and rotation apply.
* **Test:** `shifts.e2e-spec.ts > CONCURRENCY: eight simultaneous overlapping assignments...` (no 5xx, no overlapping rows).

### BUG-011 - Cached employee shift never set from NULL (Medium)
* **Repro (measured):** employee with `shiftId = NULL` is assigned a shift effective today -> assignment row exists but `employee.shiftId` stays NULL. `syncCurrent`/`syncAll` filtered with `NOT: { shiftId: x }`, which Postgres evaluates as `NOT (shift_id = x)` = NULL for a NULL column, so such employees are never updated (including by the hourly job). Lists, the shift filter's fallback for old attendance rows, and My Team read this cached column.
* **Fix:** explicit `OR: [{ shiftId: null }, { shiftId: { not: x } }]` in both places.
* **Test:** `shifts.e2e-spec.ts > assigning from today updates the cached employee shift`.
* **Pattern to grep for elsewhere:** `NOT: { <nullableColumn>: ... }` in Prisma filters.

### BUG-012 - Shift request decisions are not exclusive (High)
* **Repro (measured):** approve + reject + approve fired at once on one CHANGE request -> three 200s (expected one). The service read the status, applied the schedule change, then blindly `update`d the status, so a late "reject" could overwrite an "approve" that had already changed the schedule (request REJECTED, schedule changed), and notifications were sent for both.
* **Fix:** `decide()`, `respondAsPartner()` and `cancel()` first claim the request atomically (`updateMany where status = <expected>`, `count 0` -> 409); only the winner applies the change, and if applying fails the request is put back to PENDING_APPROVAL.
* **Tests:** `shifts.e2e-spec.ts > CONCURRENCY: approve racing reject...`; two new unit tests in `shift-requests.service.spec.ts` (claim lost; apply failure restores pending). The existing unit tests were re-pointed from `update` to `updateMany` (same assertions on the resulting status).

### BUG-013 - Duplicate asset requests under concurrency (Medium)
* **Repro (measured):** five parallel `POST /my-assets/requests` (REPORT_ISSUE, same asset) -> **5 x 201 and 5 PENDING rows**; the duplicate guard ("You already have a pending request...") ran as a separate read before the insert. A reviewer then sees the same fault five times, and approving one opens a repair while the others stay pending.
* **Fix:** `asset-requests.service.ts createRequest()` now does holder check + duplicate check + insert in one transaction after `SELECT ... FOR UPDATE` on the asset row.
* **Test:** `assets.e2e-spec.ts > CONCURRENCY: five simultaneous identical issue reports leave one pending request`.

### BUG-014 - Duplicate audit entries for racing payment updates (Low)
* **Repro (measured):** three simultaneous `PATCH /payments/:id {status:'REVERSED'}` -> 3 x 200 and three `PAYMENT_REVERSED` audit rows for a single reversal (the payment was read before any lock). Money was **not** double-counted (invoice totals are re-derived from allocations), only the audit trail was wrong.
* **Fix:** `payments.service.ts update()` takes `SELECT ... FOR UPDATE` on the payment row before reading it; the losers then see the new status and are logged as plain `PAYMENT_UPDATED`.
* **Test:** `billing.e2e-spec.ts > CONCURRENCY: two simultaneous reversals of one payment reverse it once`.
* Note: re-sending the same status (REVERSED -> REVERSED) is accepted as a no-op by design.

### BUG-015 - Reversed dates give 500 (Medium)
* **Repro (measured):** `POST /projects` with `startDate 2026-06-10, endDate 2026-06-01` and `POST /boards/:id/tasks` with `startDate > dueDate` -> **500** (Postgres CHECK `projects_end_after_start_check` / `tasks_due_after_start_check` surfaces as an unhandled error).
* **Fix:** `assertDates()` in `projects.service.ts` and `tasks.service.ts` (create, and update against the stored counterpart date) -> 400 with a message.
* **Tests:** `projects-tasks.e2e-spec.ts > end date before start date is refused`, `the due date cannot be before the start date`.

### BUG-016 - Task positions collide under concurrency (Medium)
* **Repro (measured):** 10 parallel creates into one group -> 10 rows but only **5 distinct `position` values** (read "last position" then insert). Move/reorder also renumber a column read-modify-write.
* **Fix:** create/move/reorder run in an interactive transaction behind `pg_advisory_xact_lock(hashtext(groupId))`; siblings are re-read inside the lock.
* **Tests:** `CONCURRENCY: ten simultaneous task creates in one group get distinct positions`, `positions stay a clean 0..n-1 sequence`. Unit spec `tasks.service.spec.ts` mocks adapted to the interactive transaction (same assertions).

### BUG-017 - VIEWER project role is read-only only on the sheet (High, authorization)
* **Repro (measured):** a project member with role VIEWER (the UI says "Can follow along, read-only") could `PATCH /tasks/:id`, move tasks, post comments, add assignees and upload attachments; only the project sheet checked the role. Server-side `assertMember` ignored `role`.
* **Fix:** new `ProjectAccessService.assertWriter()` (OWNER/MANAGER/MEMBER or read-all) used by task create/update/move/reorder, assignee add/remove, comment create and attachment upload. Reads, and a viewer deleting/editing nothing of others', are unchanged.
* **Tests:** `members create/update/move; viewers may read but not write...`; unit mocks gained `assertWriter`.
* **Needs confirmation:** I read "read-only" literally. If viewers should be able to comment, relax `task-comments.service.ts create` back to `assertMember`.

### BUG-018 - Refused uploads leave files on disk (Medium)
* **Repro (measured):** `POST /tasks/:id/attachments` as a non-member -> 403, but the multipart file had already been written to `UPLOADS_DIR`; files in the folder grew by one per refused request (up to 1 MB each). Needs only `task-attachments:create`, which every Employee holds.
* **Fix:** `task-attachments.service.ts create()` unlinks the file when the access check fails. (Asset documents already did this.)
* **Test:** `attachments: upload / list / download / delete with access checks` compares directory size before/after refused uploads.

### BUG-019 - Duplicate open exits under concurrency (Medium)
* **Repro (measured):** 5 parallel `POST /exits` by one employee -> 3 x 201, three open `EmployeeExit` rows ("An exit is already in progress" is a read before the insert).
* **Fix:** `exits.service.ts submit()` runs check + insert in one transaction under `pg_advisory_xact_lock(hashtext('exit:'||employeeId))`. Unit mocks (`exits.service.spec.ts`, `exits.lifecycle.spec.ts`) gained a transaction stand-in; assertions unchanged (162 tests pass).
* **Test:** `exits.e2e-spec.ts > one open exit per employee; simultaneous submissions create one`.

### BUG-020 - Deleting an in-use department / designation wipes it from employees (High)
* **Repro (measured):** assign a department to an employee, `DELETE /departments/:id` -> **200**; the employee's `departmentId` is now NULL (same for designations). `rethrowIfInUse` waits for a FK error (P2003) that never comes because `employees_department_id_fkey` / `teams_...` / `leave_workflows_...` are `ON DELETE SET NULL`. A department-scoped leave workflow would silently fall back to the default one.
* **Fix:** `departments.service.ts` / `designations.service.ts remove()` count employees (+ teams, leave workflows) first and answer **409 "still in use. Deactivate it instead"**.
* **Tests:** `organization.e2e-spec.ts > a record in use cannot be deleted (409)` (both routes).
* **Check elsewhere:** other lookups deleted with `rethrowIfInUse` (shifts, leave types...) rely on RESTRICT FKs; shifts verified by `shifts.e2e-spec.ts`. Assets' locations behave like this too (OBS-013).

### BUG-021 - Reporting-line loops (Medium)
* **Repro (measured):** A manages B, then `PATCH /employees/A {reportingManagerId: B}` -> 200. Only `id === manager` was rejected.
* **Fix:** `employees.service.ts update()` walks the proposed manager's chain and refuses with 400 if it reaches the employee.
* **Test:** `organization.e2e-spec.ts > a reporting line cannot point at oneself, and cannot loop`.
* **Residual:** `POST /employees` takes a `reportingManagerId` of an existing employee, which cannot loop (the new employee has no reports yet).

### BUG-022 - Failed role update erases the role's permissions (High)
* **Repro (measured):** role with 2 permissions; `PATCH /roles/:id {permissionIds:[<nonexistent>]}` -> error, and **0 permissions remain** (`rolePermission.deleteMany` ran, then the update failed on the foreign key). Same with a duplicate name. Everyone holding that role instantly loses all access.
* **Fix:** `rbac.service.ts updateRole()` swaps permissions and updates the role in one `$transaction`.
* **Test:** `admin.e2e-spec.ts > a failed update never strips the role of its permissions`.

### BUG-023 - Deactivated roles still grant permissions (High)
* **Repro (measured):** a user holds role R with `audit-logs:read`; `PATCH /roles/R {isActive:false}` -> the user's next `GET /audit-logs` is still **200**. `loadPermissionKeys` filtered on the user-role being unrevoked but never on `role.isActive`.
* **Fix:** the permission query now requires `role.isActive = true`.
* **Test:** `admin.e2e-spec.ts > a deactivated role grants nothing`.

### BUG-024 - Privilege escalation through role assignment (Critical)
* **Repro (measured):** signed in as an Admin (holds `user-roles:assign`, but no `payroll:*` - the seed withholds payroll from Admin): `POST /users/<own id>/roles {roleId: <Super Admin>}` -> **201**, and `GET /payroll/runs` then returns 200. Also possible for someone else, or with the HR role (which carries payroll:approve/process/manage).
* **Fix:** `rbac.service.ts assertNoEscalation()`: refuse (403) when the role carries permissions the actor lacks and either the target is the actor themselves or the role is "Super Admin".
* **Tests:** `admin.e2e-spec.ts > PRIVILEGE ESCALATION...` (self->Super Admin, other->Super Admin, self->HR all 403; ordinary assignment still 201; Super Admin may grant anything).
* **Residual (OWNER DECISION, OBS-019):** an Admin can still give *another* person the HR role (payroll rights), and the Employee role carries two permissions Admin lacks (`payroll-reports:read`, `tax-declarations:submit`), so a strict "subset of mine" rule would also have blocked ordinary Employee assignments; I did not change that policy.

### BUG-025 / BUG-026
* **BUG-025:** `audit-logs.controller.ts get()` now throws 404 for an unknown id (was `findUnique` -> null -> 200). Test: `audit log > pagination bounds, bad ids, unknown id`.
* **BUG-026:** `workforce-analytics.service.ts` counts an employee as current while `exitDate` is in the future. Test: `an employee serving notice ... is still counted until the last day`.

## Test defects found (not product bugs)

| ID | Where | Finding | Action |
|---|---|---|---|
| TEST-001 | `server/test/payslip-pdf.e2e-spec.ts` ("refuses another employee's payslip, in the same words...") | Compared two 404 bodies byte-for-byte, but the error envelope legitimately echoes `path` (different id) and a `timestamp` -> the test could never pass. Pre-existing failure. | Assertion now compares `statusCode`, `error`, `message` (the intent: same words for "forbidden" and "missing"). Not weakened - the information-leak check is intact. |
| TEST-002 | `server/test/helpers/payroll-harness.ts` | e2e suites load `.env` via `dotenv`; the app then used the **live SMTP credentials** and tried to send real mail (Gmail answered `421 4.3.0` throttling). Recipients were `@e2e.test` addresses, so no real person was emailed, but real SMTP traffic was generated. | Harness now forces `SMTP_HOST`/`SMTP_USER` empty (mailer's documented "not configured" mode) before booting the app. Verified: no SMTP attempts in later runs. |
| TEST-003 | `server/test/app.e2e-spec.ts` (pre-existing) | Booted `AppModule` directly with `.env`'s `DATABASE_URL` (live Supabase) and no mail guard; ran in every full `test:e2e`. It made read-only lookups only, but it is a safety hole. | Moved onto the harness (local clone, SMTP off, skipped without `PAYROLL_E2E_DATABASE_URL`); all 9 original assertions kept. |

## Open issues needing a decision (not changed)

| ID | Sev | Finding | Why not changed |
|---|---|---|---|
| UI-001 | Medium | `TeamSection` no longer shows the **reporting manager** on the employee Team tab (card removed in commit `9b902aa "added onboarding page"`); API still returns it; 2 existing tests fail. | Unclear whether removal was intended (manager is only visible in Offboarding now). If intended, update the 2 tests; if not, restore the card. |
| UI-002 | Low | `Sidebar.test.tsx`: 4 tests fail because `Holidays & Events` was added to the Company group with no permission gate. | Test expectations look stale, but I did not edit existing tests to match a UI I wasn't asked to judge. |
| OBS-001 | **High (config)** | `POST /auth/register` is public. With `SIGNUP_ALLOWED_DOMAINS` empty (the default in `.env.example` and `.env`) **anyone on the internet can create an account**. New accounts get no role, and 374 routes enforce auth, so impact is limited - but they can reach every endpoint that has no `@RequirePermissions`/service check (e.g. presence, chat if open to all authenticated users, calendar). | Business decision: is self-signup intended in production? If not, set `SIGNUP_ALLOWED_DOMAINS` or remove the route. |
| OBS-002 | Medium | Leave spanning two calendar years (e.g. 29 Dec - 3 Jan) is charged entirely to the *start* year's balance. | Needs a policy decision (split per year?). |
| OBS-003 | Low | `recordFailedLogin` is a non-atomic read-modify-write: parallel wrong passwords can under-count toward the 5-strike lock. Mitigated by the 5/min route throttle. | Hypothesis only - not reproduced. |
| OBS-004 | High | An employee can cancel an **APPROVED** leave after its dates have passed; balance is restored but attendance/payroll for those days are not re-evaluated. | Needs a policy (HR-only after the fact? recalc?). |
| OBS-005 | Low | Escalation job dedupe is check-then-notify (`alreadyNotified` then `notify`); two app instances running the job in the same instant can double-notify. No unique constraint on `(userId,type,entityId)`. | Not reproduced; relevant only to multi-instance deploys. |
| OBS-006 | Medium | No leave accrual / carry-forward job exists (only a `carriedForwardDays` column). Balances are set manually or at creation. | Feature gap vs the requested scenarios; confirm whether accrual is meant to exist. |
| OBS-007 | Info | Failed mail delivery (SMTP errors seen in the first e2e run) never failed a business request - good. There is no retry; failed notifications are lost. | Design note. |
| OBS-008 | Medium | Overlap check across different leave types is not fully race-proof (see BUG-004 residual). | Needs DB-level guard. |
| OBS-010 | Medium | An approver **must have an employee profile**: `POST /leave-requests/:id/approve` by a Super Admin user with no `Employee` row returns 400 "The current user has no employee profile". | Confirm intended (a pure admin account cannot approve leave). |
| OBS-011 | Low | HR correcting a day to PRESENT after approved leave covers it leaves both; payroll counts the day once (as leave) and the leave balance stays used. Nothing prompts HR to cancel the leave. Verified in `leave-payroll-attendance.e2e-spec.ts`. | Policy: should a correction on a leave day be refused or release the leave day? |
| OBS-012 | Low | A shift's start/end can be edited while attendance rows reference it; LATE/EARLY status of old rows is not recomputed but later corrections re-derive with the *new* times. | Design note. |
| OBS-013 | Low | Deleting an asset **location** that assets sit in succeeds (200) and silently clears `currentLocationId` on those assets (FK is ON DELETE SET NULL), whereas categories (and, per test, vendors) refuse with 409. | Decide whether locations should also be "deactivate instead". |
| OBS-014 | Info | LIKE wildcards in search boxes are not escaped (`search=%` matches everything). No injection (parameterised), only surprising results. Applies to every `contains` search. | Cosmetic. |
| OBS-015 | Low | Department/designation/team/shift codes are case-sensitive: `ENG` and `eng` can coexist (see `organization.e2e-spec.ts > codes that differ only by case`). | Decide whether to normalise. |
| OBS-016 | Low | Designations only enforce a unique **code**; two designations may share a name (departments reject both). | Likely oversight. |
| OBS-017 | Medium | With the default `EXIT_AUTO_REVOKE_POLICY` access is revoked on the last day **even with open steps**; a leaver's issued assets then stay `ASSIGNED` to a TERMINATED employee and their pending leave stays PENDING. Manual revoke is blocked by the checklist (verified), the scheduler is not. | Confirm this is the intended "security first" trade-off. |
| OBS-018 | Low | A refused `GET /chat/channels/:id/events` (SSE) answers **200 with an empty, closed stream** instead of 403. Nothing leaks (verified: a message posted meanwhile never reaches the outsider) but the status is misleading and clients may retry forever. Live delivery to members is not covered over HTTP (supertest cannot hold a stream reliably). | Cosmetic. |
| OBS-019 | **High (policy)** | An Admin can still assign the **HR** role (which carries `payroll:approve/process/manage`) to *another* user; the seed intentionally withholds payroll from Admin. | Owner decision: should Admin be able to grant HR? |
| OBS-009 | Low | `employees.service.ts:240` uses `new Date().getFullYear()` (server-local clock) when creating initial balances. | Low impact (first hours of 1 Jan, non-IST server). |
| OBS-010 | Info | `main.ts` bootstrap (helmet, CORS, trust-proxy, body limits) is **not** exercised by the e2e harness, which builds its own app. Security headers, CORS and the 10 MB JSON limit have no automated test. (The CSRF guard lives in `AppModule`, so it *is* covered.) | Test-architecture gap. |
| OBS-011 | Info | `POST /auth/register` with an existing email returns 409 (reveals that the account exists). Sign-in is enumeration-safe; registration is not. | Common trade-off; confirm acceptable. |

## Not found
* Payroll arithmetic: 36 independent hand-computed checks (tax slabs, rebate, marginal relief, surcharge, PF/EPS/EDLI, ESI rounding, PT frequency, rounding) matched the implementation. One of my own assertions was wrong (cess on marginal relief) and was corrected - not a payroll defect.
* No IDOR on employee-scoped routes tested; no privilege escalation via role endpoints tested; every non-public route rejects anonymous callers.
