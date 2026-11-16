# -*- coding: utf-8 -*-
"""
Curated, feature-level test cases (hand-designed from reading the code).

Status rules (see testing/07-test-execution-report.md):
  Pass     = an automated test mapped to this case was EXECUTED in this session and passed (evidence column says which)
  Fail     = executed and failed
  Blocked  = cannot be run in this environment (reason in actual column)
  Not Run  = designed but not executed. Where an existing automated suite plausibly covers it, evidence says
             "existing suite: <spec>" - that is a pointer, NOT a claim of case-by-case verification.
  N/A      = feature does not exist in the codebase
"""

AUTO_AUTH = "server/test/auth-security.e2e-spec.ts"
AUTO_LEAVE_E2E = "server/test/leave.e2e-spec.ts"
AUTO_LEAVE_UNIT = "server/src/leave/leave-requests.service.spec.ts"
AUTO_MATH = "server/src/payroll/engine/independent-math.spec.ts"

# (module, feature, scenario, preconditions, test data, steps, expected, priority, type, endpoint, model, status, actual, evidence)
C = []


def add(module, feature, scenario, pre, data, steps, expected, priority, ttype, endpoint, model,
        status="Not Run", actual="", evidence=""):
    C.append((module, feature, scenario, pre, data, steps, expected, priority, ttype, endpoint, model,
              status, actual, evidence))


def ok(ev, actual="Executed; behaved as expected."):
    return dict(status="Pass", actual=actual, evidence=ev)


# ------------------------------------------------------------------ AUTH
M = "Authentication"
add(M, "Login", "Valid credentials sign the user in and set an HttpOnly cookie; no password hash in response",
    "Active user exists", "valid email+password", "POST /auth/login", "200, cookie access_token HttpOnly, body has no passwordHash",
    "Critical", "Positive / Security", "POST /api/v1/auth/login", "User, AuthSession", **ok(AUTO_AUTH + " > login > succeeds with correct credentials"))
add(M, "Login", "Wrong password and unknown email return the same message (no user enumeration)",
    "-", "wrong password; unknown email", "POST /auth/login twice", "Both 401 with identical message",
    "High", "Security / Negative", "POST /api/v1/auth/login", "User", **ok(AUTO_AUTH + " > same answer for wrong password and unknown email"))
add(M, "Login", "Empty / malformed / wrong-typed fields", "-", "{}, '', 'not-an-email', {email:123,password:{$ne:null}}",
    "POST /auth/login", "400 for each", "High", "Validation / Negative", "POST /api/v1/auth/login", "-",
    **ok(AUTO_AUTH + " > login > 400 for ..."))
add(M, "Login", "SQL-injection style credentials", "-", "' OR '1'='1", "POST /auth/login", "400/401, never 200/500",
    "High", "Security", "POST /api/v1/auth/login", "User", **ok(AUTO_AUTH + " > SQL / NoSQL style payloads"))
add(M, "Login", "Email is case-insensitive", "User exists", "UPPERCASE email", "POST /auth/login", "200", "Medium", "Positive",
    "POST /api/v1/auth/login", "User", **ok(AUTO_AUTH + " > is case-insensitive on the email"))
add(M, "Login", "REGRESSION BUG-007: sign in 3x within the same second", "User exists", "3 parallel logins", "POST /auth/login x3",
    "All 200 with 3 distinct session tokens (was 409 Conflict)", "High", "Concurrency / Regression", "POST /api/v1/auth/login",
    "AuthSession", **ok(AUTO_AUTH + " > REGRESSION same second; server/src/auth/access-token.spec.ts",
                        "Failed before fix (3x 409), passes after fix."))
add(M, "Login", "Deactivated employee cannot sign in and existing session dies", "Signed-in user", "set isActive=false",
    "login; GET /auth/me with old cookie", "401 / 401", "Critical", "Authorization", "POST /api/v1/auth/login", "User",
    **ok(AUTO_AUTH + " > a deactivated user cannot sign in"))
add(M, "Login", "Account locked after 5 consecutive wrong passwords; lock expires", "-", "5 wrong passwords then correct",
    "POST /auth/login", "6th attempt 429 even with right password; after lock expiry 200", "High", "Security / Boundary",
    "POST /api/v1/auth/login", "User.failedLoginAttempts/lockedUntil", **ok(AUTO_AUTH + " > five wrong passwords lock the account"))
add(M, "Login", "Rate limit: 6th sign-in within a minute is refused", "-", "7 bad logins", "POST /auth/login x7",
    "first 5 -> 401, rest 429", "High", "Security", "POST /api/v1/auth/login", "-", **ok(AUTO_AUTH + " > rate limits sign-in attempts"))
add(M, "Login", "Concurrent wrong passwords may under-count failures (read-modify-write)", "-", "20 parallel wrong passwords",
    "POST /auth/login x20 (throttle disabled)", "Account locks after 5 failures regardless of parallelism", "Medium", "Concurrency / Security",
    "POST /api/v1/auth/login", "User", status="Not Run", evidence="HYPOTHESIS only (recordFailedLogin is not atomic); mitigated by 5/min throttle - see OBS-003")
add(M, "Registration", "Weak passwords rejected (short / no digit / no letter)", "-", "Ab1; Abcdefghijk; 1234567890123",
    "POST /auth/register", "400", "High", "Validation", "POST /api/v1/auth/register", "User", **ok(AUTO_AUTH + " > rejects a weak password"))
add(M, "Registration", "Email/name normalised; new account holds no permissions", "-", "' New.X@E2E.test ', '  New Person '",
    "register then GET /payroll/runs, /roles", "201, lower-cased trimmed; 403 on privileged routes", "Critical", "Authorization",
    "POST /api/v1/auth/register", "User", **ok(AUTO_AUTH + " > registers, trims and lower-cases"))
add(M, "Registration", "Duplicate email in any case -> 409", "User exists", "same email, upper case", "POST /auth/register", "409",
    "Medium", "Negative", "POST /api/v1/auth/register", "User", **ok(AUTO_AUTH + " > 409 for a duplicate email"))
add(M, "Registration", "Self-registration is open when SIGNUP_ALLOWED_DOMAINS is empty", "env empty", "any email", "POST /auth/register",
    "Business decision: confirm self-signup is intended in production", "High", "Security / Config", "POST /api/v1/auth/register", "User",
    status="Not Run", evidence="OBS-001 - requires clarification")
add(M, "JWT", "Missing / garbage / tampered / unsigned(alg none) / wrong-secret / expired tokens", "-", "6 token variants", "GET /auth/me",
    "401 for all", "Critical", "Security", "GET /api/v1/auth/me", "AuthSession", **ok(AUTO_AUTH + " > rejects a missing, malformed, tampered, ..."))
add(M, "JWT", "Validly signed token with no session row is rejected", "-", "signed with real secret, never issued", "GET /auth/me",
    "401", "Critical", "Security", "GET /api/v1/auth/me", "AuthSession", **ok(AUTO_AUTH + " > rejects a perfectly signed token that was never issued"))
add(M, "Session", "Logout revokes the session server-side", "Signed in", "token", "logout then reuse token", "401 afterwards",
    "Critical", "Security", "POST /api/v1/auth/logout", "AuthSession", **ok(AUTO_AUTH + " > logout revokes the session"))
add(M, "Session", "Expired session row refused although JWT not expired", "Signed in", "expiresAt in past", "GET /auth/me", "401",
    "High", "Security", "GET /api/v1/auth/me", "AuthSession", **ok(AUTO_AUTH + " > an expired session row is refused"))
add(M, "Session", "Refresh-token behaviour", "-", "-", "-", "Not implemented: single access token + server-side session; no refresh endpoint",
    "Low", "N/A", "-", "-", status="N/A", actual="No refresh endpoint exists in auth.controller.ts")
add(M, "Password reset", "Reset token single-use, expiry, clears lockout, mail not sent in tests", "User exists", "valid/expired/used token",
    "POST /auth/forgot-password, /auth/reset-password", "Valid once; expired/used -> 400", "High", "Positive / Negative",
    "POST /api/v1/auth/reset-password", "PasswordResetToken", evidence="existing suite: server/src/auth/auth.service.spec.ts 'reset password token checks' (not mapped case-by-case)")
add(M, "Route guards (UI)", "Direct URL access without permission redirects", "Logged in as employee", "/roles, /payroll/runs",
    "open URL", "Redirect / forbidden state, no data flash", "High", "UI / Authorization", "-", "-",
    evidence="existing suite: client/src/components/layout/RouteGuards.test.tsx (not mapped case-by-case)")

# ------------------------------------------------------------------ RBAC
M = "RBAC & Access control"
add(M, "Anonymous access", "Every non-public route (374 of 379) rejects unauthenticated callers with 401", "-", "all routes discovered in controllers",
    "send request without cookie to each route", "401 for every route", "Critical", "Security / Authorization", "ALL", "-",
    **ok(AUTO_AUTH + " > every route turns anonymous callers away", "374 routes swept; 0 failures; 5 intentionally public routes excluded."))
add(M, "Admin areas", "Employee role refused roles, audit logs, payroll runs/reports, approvals queue, audit flags, analytics", "Employee signed in",
    "7 admin URLs", "GET each", "403 for each", "Critical", "Authorization", "multiple", "Role, Permission", **ok(AUTO_AUTH + " > an employee is refused every admin-only area"))
add(M, "IDOR", "Employee cannot read or patch a colleague's record (team, projects, timeline, bank details, PATCH employee)", "2 employees",
    "colleague id", "GET/PATCH /employees/:id/...", "403/404; record unchanged", "Critical", "Security / IDOR", "/api/v1/employees/:id/*", "Employee",
    **ok(AUTO_AUTH + " > cannot read or change a colleague's record (IDOR)"))
add(M, "Privilege escalation", "Employee cannot assign self Super Admin, edit roles, create a role", "Employee signed in", "role ids",
    "POST/PATCH role endpoints", "403/404; no UserRole created", "Critical", "Security", "/api/v1/users/:id/roles, /roles", "UserRole",
    **ok(AUTO_AUTH + " > cannot grant itself a role"))
add(M, "CSRF", "BUG-008: state-changing request with a foreign Origin (cross-site form) is refused; no-Origin API clients and the app's own origin still work",
    "Admin signed in; pending leave", "Origin: https://evil.example, form-encoded", "POST /leave-requests/:id/approve", "403 and request still PENDING (was 201 APPROVED)",
    "Critical", "Security / Regression", "ALL POST/PATCH/PUT/DELETE", "LeaveRequest", **ok(AUTO_LEAVE_E2E + " > CSRF; server/src/common/csrf-origin.guard.spec.ts (14 tests)",
                                                                                     "Failed before fix (201/APPROVED), passes after fix."))
add(M, "Permission matrix", "Each role (Super Admin 142, Admin 129, HR 80, Project Manager 42, Employee 41, Team Leader 31 permissions) reaches exactly its permitted endpoints",
    "6 users", "all RequirePermissions routes", "call each route per role", "200/2xx only with the permission, else 403", "Critical",
    "Authorization", "ALL", "RolePermission", evidence="Not Run: requires per-endpoint valid payloads; designed in 04-security-test-cases.md SEC-AUTHZ-MATRIX")
add(M, "Route protection gap", "6 controllers have no PermissionsGuard (photo, projects, team, timeline, notifications, sticky-notes): access is enforced in services", "-",
    "-", "review + IDOR probes", "Each enforces self-or-elevated", "High", "Security / Review", "multiple", "-",
    evidence="Reviewed employee-* controllers (assertSelfOrElevated); notifications & sticky-notes not yet probed - see 04-security-test-cases.md")

# ------------------------------------------------------------------ LEAVE
M = "Leave Management"
add(M, "Apply", "Apply 1 working day with enough balance: pending +1, remaining -1", "Balance 12", "2031-03-03, 1 day", "POST /leave-requests",
    "201; request PENDING; balance pending=1 remaining=11", "Critical", "Positive", "POST /api/v1/leave-requests", "LeaveRequest, LeaveBalance",
    **ok(AUTO_LEAVE_UNIT + " > holds the days; " + AUTO_LEAVE_E2E + " > apply approve cancel"))
add(M, "Apply", "Insufficient balance incl. half-day boundary (0.5 left: 1 day refused, half day accepted)", "Balance 0.5", "1 day; half day",
    "POST /leave-requests", "400 then 201", "Critical", "Boundary", "POST /api/v1/leave-requests", "LeaveBalance",
    **ok(AUTO_LEAVE_E2E + " > 400 when the balance is too small, including the half-day boundary"))
add(M, "Apply", "Weekend-only range, end<start, unknown leave type, inactive type, no balance row, no employee profile", "-", "see scenario",
    "POST /leave-requests", "400 / 400 / 404 / 404 / 400 / 400", "High", "Negative / Validation", "POST /api/v1/leave-requests", "-",
    **ok(AUTO_LEAVE_UNIT + " + " + AUTO_LEAVE_E2E + " > validation"))
add(M, "Apply", "Working-day arithmetic: weekends and mandatory holidays excluded, optional holidays not; half-day edges -0.5; 366-day cap (367 refused)", "-",
    "Fri-Mon; holiday on Tue; 2026-01-01..2027-01-01", "workingDuration()", "2 / 2 / 366 ok, 367 refused", "High", "Boundary",
    "POST /api/v1/leave-requests", "Holiday", **ok(AUTO_LEAVE_UNIT + " > workingDuration"))
add(M, "Apply", "BUG-001: 5 simultaneous applications for a 2-day balance", "Balance 2", "5 x 1 day (different dates)",
    "POST x5 in parallel", "Exactly 2 succeed; pending=2 remaining=0 (was: all five could succeed)", "Critical", "Concurrency / Regression",
    "POST /api/v1/leave-requests", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " > five simultaneous applications; " + AUTO_LEAVE_UNIT,
                                                    "Fails on original code (real Postgres), passes after fix."))
add(M, "Apply", "BUG-004: overlapping requests (same dates / partial overlap / adjacent day / other employee / re-apply after cancel or reject)", "Balance 10",
    "03-05 then 03 and 05-06, 06", "POST /leave-requests", "overlap 400; adjacent 201; others 201", "Critical", "Validation / Regression",
    "POST /api/v1/leave-requests", "LeaveRequest", **ok(AUTO_LEAVE_E2E + " > overlap (4 tests)", "Fails on original code, passes after fix."))
add(M, "Apply", "Morning + afternoon half-day on the same date allowed; a second morning half-day refused", "Balance 5", "FIRST_HALF, SECOND_HALF, FIRST_HALF",
    "POST x3", "201, 201, 400", "Medium", "Edge", "POST /api/v1/leave-requests", "LeaveRequest", **ok(AUTO_LEAVE_E2E + " > half-day"))
add(M, "Apply", "BUG-005: leave dated 1 Jan uses the right balance year on a server west of UTC", "Balance year 2027", "2027-01-01", "POST", "balance 2027 used",
    "High", "Timezone / Regression", "POST /api/v1/leave-requests", "LeaveBalance", **ok(AUTO_LEAVE_UNIT + " > REGRESSION balance year",
                                                                                         "Emulated UTC-8 clock; failed before fix."))
add(M, "Apply", "Mass assignment: status/employeeId in body cannot approve or impersonate", "-", "{status:'APPROVED', employeeId:other}", "POST",
    "Ignored (201 PENDING own) or 400", "Critical", "Security", "POST /api/v1/leave-requests", "LeaveRequest", **ok(AUTO_LEAVE_E2E + " > unknown fields"))
add(M, "Apply", "Leave spanning a year boundary (Dec 29 - Jan 3)", "Balances both years", "2026-12-29..2027-01-03", "POST",
    "Business rule unclear: whole span is charged to the START year", "Medium", "Edge / Clarification", "POST /api/v1/leave-requests", "LeaveBalance",
    evidence="OBS-002 - requires clarification")
add(M, "Decide", "Approve: pending->used, one approval row, approver recorded", "Pending request", "-", "POST /:id/approve",
    "APPROVED; used=2 pending=0", "Critical", "Workflow", "POST /api/v1/leave-requests/:id/approve", "LeaveApproval", **ok(AUTO_LEAVE_UNIT + " + e2e"))
add(M, "Decide", "Reject restores the full balance; cannot be re-decided or cancelled", "Pending", "-", "reject; approve; cancel", "REJECTED; 400; 400",
    "Critical", "Workflow / State transition", "POST /api/v1/leave-requests/:id/reject", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " > terminal states"))
add(M, "Decide", "BUG-002: three approvers click Approve at once", "Pending 2 days", "3 parallel approves", "POST x3", "1x201, 2x400; used=2; one approval row",
    "Critical", "Concurrency / Regression", "POST /api/v1/leave-requests/:id/approve", "LeaveApproval", **ok(AUTO_LEAVE_E2E + " > two approvers approving at once"))
add(M, "Decide", "BUG-003: approve vs reject vs cancel race: days conserved whoever wins (3 rounds)", "Pending 2 days", "-", "parallel",
    "pending=0; used+remaining=5; used matches final status", "Critical", "Concurrency / Regression", "multiple", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " > approve racing reject racing cancel"))
add(M, "Decide", "BUG-006: Send-back releases held days and frees the dates", "Pending", "-", "POST /:id/send-back", "SENT_BACK; pending 0; remaining restored; can re-apply",
    "High", "Workflow / Regression", "POST /api/v1/leave-requests/:id/send-back", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " > send-back"),)
add(M, "Decide", "Employee cannot approve/reject/see approvals queue; request unchanged", "Employee signed in", "-", "POST approve/reject; GET pending-approvals",
    "403", "Critical", "Authorization", "POST /api/v1/leave-requests/:id/approve", "LeaveRequest", **ok(AUTO_LEAVE_E2E + " > an employee cannot approve"))
add(M, "Cancel", "Cancel pending/approved returns days; cannot cancel someone else's; cancel twice restores once", "-", "-", "PATCH /:id/cancel",
    "balance restored once", "High", "Workflow", "PATCH /api/v1/leave-requests/:id/cancel", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " + " + AUTO_LEAVE_UNIT))
add(M, "Cancel", "Cancel an APPROVED leave whose dates have already passed", "Approved, past", "-", "PATCH cancel",
    "Business rule unclear: currently allowed; attendance/payroll not re-evaluated", "High", "Edge / Clarification", "PATCH /api/v1/leave-requests/:id/cancel",
    "LeaveRequest, Attendance", evidence="OBS-004 - requires clarification")
add(M, "Overdue (21 Nov scenario)", "Pending request flagged overdue once its first day arrives; reminders; escalation to Admins; employee notified; nothing auto-decided",
    "Pending, start in past", "start 2026-11-02", "GET pending-approvals; run LeaveEscalationService.check", "isOverdue=true; LEAVE_ESCALATED to admin; LEAVE_OVERDUE to employee; status PENDING",
    "Critical", "Workflow / Integration", "GET /api/v1/leave-requests/pending-approvals", "Notification", **ok(AUTO_LEAVE_E2E + " > is flagged overdue once the date passes"))
add(M, "Overdue (21 Nov scenario)", "Running the job again (next day / second instance) sends no duplicate notifications", "Above", "check() x3",
    "run job 3 times", "exactly 1 of each notification", "Critical", "Idempotency", "-", "Notification", **ok(AUTO_LEAVE_E2E + " > no duplicates",
                                                                                                  "Sequential runs verified. Concurrent runs: see OBS-005."))
add(M, "Overdue (21 Nov scenario)", "Before the date: only approvers get a reminder; no employee notice, no escalation", "Pending, start in future", "-", "check()",
    "LEAVE_REMINDER only", "High", "Workflow", "-", "Notification", **ok(AUTO_LEAVE_E2E + " > before the date it only reminds approvers"))
add(M, "Overdue (21 Nov scenario)", "Late approval: used days correct; decided requests never chased again", "Overdue pending", "-", "approve; check()",
    "used 1 remaining 4; no notices", "Critical", "Workflow", "POST /api/v1/leave-requests/:id/approve", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " > late approval"))
add(M, "Overdue (21 Nov scenario)", "Late rejection: held days returned; REJECTED", "Overdue pending", "-", "reject", "remaining 5", "Critical", "Workflow",
    "POST /api/v1/leave-requests/:id/reject", "LeaveBalance", **ok(AUTO_LEAVE_E2E + " > late rejection"))
add(M, "Overdue (21 Nov scenario)", "Employees who already left are not chased", "Pending, employee TERMINATED", "-", "check()", "no notifications", "Medium", "Edge",
    "-", "Notification", **ok(AUTO_LEAVE_E2E + " > does not chase requests of employees who have already left"))
add(M, "Overdue (21 Nov scenario)", "Payroll holds (does not charge LOP) an absence covered by a pending leave; charges it once nothing covers it", "-",
    "ABSENT day + pending leave", "buildDayLedger", "held vs charged", "Critical", "Financial / Integration", "-", "PayrollLOP",
    **ok("server/src/payroll/engine/lop.spec.ts > buildDayLedger: undecided leave", "Unit level only. Full payroll-run e2e with a pending leave NOT yet written."))
add(M, "Overdue (21 Nov scenario)", "After a late REJECT, a re-run payroll charges LOP for the absent day; after late APPROVE it does not (paid vs unpaid type)", "Draft payroll run",
    "reject / approve then recalculate", "recalculate run", "LOP matches decision", "Critical", "Financial / Integration", "POST /api/v1/payroll/runs/:id/recalculate",
    "PayrollLOP", status="Not Run", evidence="GAP: designed, not automated this session (needs attendance+leave+payroll fixtures)")
add(M, "Overdue (21 Nov scenario)", "Approved leave corrects attendance for those days", "Approved leave over absent attendance", "-", "GET /attendance/report", "day shows ON_LEAVE not ABSENT",
    "Critical", "Integration", "GET /api/v1/attendance/report", "Attendance", evidence="GAP: designed, not automated this session")
add(M, "Notifications", "Applying for leave notifies approvers; decision notifies the applicant", "-", "-", "apply; approve", "notification rows exist, no duplicates", "High", "Integration",
    "POST /api/v1/leave-requests", "Notification", evidence="existing suite: leave-requests.controller.spec.ts 'notifies the applicant when leave is approved' (unit, mocked)")
add(M, "List", "Invalid status / non-UUID employeeId on list return 400 not 500", "-", "status=BOGUS; employeeId=abc", "GET /leave-requests", "400", "Medium", "Validation",
    "GET /api/v1/leave-requests", "-", evidence="existing suite: leave-requests.controller.spec.ts (unit)")
add(M, "Leave balance admin", "Create/update balances, carry-forward, accrual", "-", "-", "leave-balances endpoints", "Business rules: confirm accrual & carry-forward exist", "High", "Positive",
    "/api/v1/leave-balances", "LeaveBalance", evidence="Not Run. Accrual/carry-forward: carriedForwardDays column exists; no accrual job found - OBS-006")

# ------------------------------------------------------------------ EMPLOYEES
M = "Employee Management"
for scenario, expected, prio, tt, ev in [
    ("Create employee with all required fields", "201; code unique; user optional", "Critical", "Positive", "existing suite: employees.service.spec.ts"),
    ("Create with duplicate employee code / email / phone", "409 each", "Critical", "Negative", "existing suite: employees.service.spec.ts"),
    ("Missing / over-long / invalid fields (email, phone, dates)", "400 with field messages", "High", "Validation", "existing suite: dto specs"),
    ("Exit date before joining date", "400", "High", "Boundary", ""),
    ("Deactivate employee with pending leave, open payroll, assigned assets", "Allowed/blocked per rule; related records preserved", "Critical", "Workflow", ""),
    ("Search, filter (department/status), pagination boundaries (page 0, -1, limit 10000)", "correct rows; invalid -> 400", "High", "Functional", ""),
    ("Employee import (bulk)", "Verify whether implemented", "Medium", "Functional", ""),
    ("Employee record shows related payroll, attendance, leave", "consistent with DB", "High", "Integration", ""),
    ("Employee views own record but not colleague's (documents, bank, personal info)", "403 for others", "Critical", "Authorization", AUTO_AUTH + " (4 of the routes)"),
]:
    add(M, "Employees CRUD", scenario, "Admin/HR signed in", "see scenario", "API + UI", expected, prio, tt, "/api/v1/employees", "Employee", evidence=ev)
add(M, "Bank details", "Change request flow: employee requests, HR approves/rejects; employee cannot see others'", "-", "-", "bank-details endpoints", "pending/approved states; audit",
    "Critical", "Workflow / Security", "/api/v1/employees/:id/bank-details", "EmployeeBankDetail, BankDetailChangeRequest", evidence="existing suite: bank-details.service.spec.ts + client BankDetailsSection tests")
add(M, "Documents", "Upload accepts only allowed types/sizes with real file-signature check; verify/delete permissions", "-", "exe renamed .pdf; oversize", "POST documents",
    "400/413", "High", "Security", "/api/v1/employees/:id/documents", "EmployeeDocument", evidence="existing suite: common/file-signature.spec.ts, upload-limits.spec.ts, documents.service.spec.ts")

# ------------------------------------------------------------------ ATTENDANCE
M = "Attendance"
for scenario, expected, prio, tt in [
    ("Check-in then check-out same day", "one record, hours computed", "Critical", "Positive"),
    ("Duplicate check-in", "409/400, one record", "Critical", "Negative"),
    ("Check-out without check-in", "400", "Critical", "Negative"),
    ("Two simultaneous check-ins (double click)", "exactly one record", "Critical", "Concurrency"),
    ("Late arrival beyond grace period vs shift start", "status LATE", "High", "Business rule"),
    ("Early departure", "flagged", "High", "Business rule"),
    ("Half-day thresholds (boundary minutes)", "HALF_DAY vs PRESENT at exact boundary", "High", "Boundary"),
    ("Weekend and holiday check-in", "treated per policy (overtime/extra) not LOP", "Medium", "Edge"),
    ("Overnight shift crossing midnight (22:00-06:00)", "single record attributed to correct date", "Critical", "Edge / Timezone"),
    ("Timezone: employee device in another TZ, server in UTC, company Asia/Kolkata", "dates use COMPANY_TIMEZONE", "Critical", "Timezone"),
    ("Manual correction / regularization by HR with reason; audit trail", "record updated; audit log written; employee notified", "High", "Workflow"),
    ("Employee cannot edit own attendance or see others'", "403", "Critical", "Authorization"),
    ("Attendance report totals equal sum of daily rows (present/absent/leave/holiday)", "exact match to DB", "Critical", "Report accuracy"),
]:
    add(M, "Attendance", scenario, "Employee with shift", "see scenario", "API + UI", expected, prio, tt, "/api/v1/attendance*", "Attendance, WorkSession",
        evidence="existing suite: attendance.service.spec.ts, attendance-access.service.spec.ts (not mapped case-by-case)")

# ------------------------------------------------------------------ SHIFTS
M = "Shift Management"
for scenario, expected, prio, tt in [
    ("Create/edit shift (start, end, grace, break)", "saved; duration computed", "High", "Positive"),
    ("Night shift crossing midnight duration", "e.g. 22:00-06:00 = 8h", "Critical", "Boundary"),
    ("Assign shift to employee from a date", "assignment row with effective dates", "Critical", "Positive"),
    ("Change employee shift: history preserved", "old assignment end-dated, not overwritten; past attendance still evaluated against old shift", "Critical", "Regression / Integrity"),
    ("Future-dated assignment takes effect on its date (hourly job)", "applies once", "High", "Scheduler"),
    ("Overlapping assignments for one employee", "rejected", "Critical", "Validation"),
    ("Temporary swap / shift change request approve/reject", "state machine PENDING->APPROVED/REJECTED; applies once", "High", "Workflow"),
    ("Rotation (weekly pattern) generates correct assignments", "per ShiftRotationWeek", "Medium", "Functional"),
]:
    add(M, "Shifts & assignments", scenario, "Shifts exist", "see scenario", "API + UI", expected, prio, tt, "/api/v1/shifts*, /api/v1/shift-assignments*", "Shift, EmployeeShiftAssignment, ShiftChangeRequest",
        evidence="existing suite: shift-assignments/assignment-plan.spec.ts, shift-requests.service.spec.ts (not mapped case-by-case)")

# ------------------------------------------------------------------ PAYROLL
M = "Payroll"
add(M, "Income tax (new regime)", "Slab, 87A rebate, marginal relief, surcharge, cess (0, 400k, 12L, 12.1L, 15L, 24L, 60L)", "-", "7 incomes", "computeAnnualTax",
    "0 / 0 / 0 / 10,400 / 109,200 / 312,000 / 1,578,720 (hand-computed)", "Critical", "Financial", "-", "TaxComputation", **ok(AUTO_MATH + " > new regime"))
add(M, "Income tax (old regime)", "Slabs, rebate cliff at 5L (no marginal relief), cess", "-", "2.5L,5L,5L+1,10L,15L", "computeAnnualTax",
    "0 / 0 / 13,000 / 117,000 / 273,000", "Critical", "Financial", "-", "TaxComputation", **ok(AUTO_MATH + " > old regime"))
add(M, "Income tax", "Monotonic: more income never means less tax; a raise never costs more than raise+4% cess", "-", "0..80L step 25k", "loop", "holds",
    "High", "Financial / Property", "-", "-", **ok(AUTO_MATH + " > monotonic / marginal relief"))
add(M, "Taxable income", "New regime: 75k std deduction only; old: HRA least-of-3, 80C cap 1.5L, 80D 25k, 24(b) 2L, PT; never negative", "-", "see spec", "computeTaxableIncome",
    "exemptions 240,000; deductions 427,400", "Critical", "Financial", "-", "TaxDeclaration", **ok(AUTO_MATH + " > taxable income"))
add(M, "Provident fund", "Employee 12% capped at ceiling; employer split EPS 8.33% (cap 1,250) / EPF / EDLI 0.5%; EPF+EPS = 12% of base", "-", "wage 30k, 12k, 50k no ceiling",
    "computePf", "1,800 / 1,250 / 550 / 75 ; 1,440 / 1,000 / 440 / 60 ; 6,000 / 1,250 / 4,750", "Critical", "Financial", "-", "StatutoryContribution", **ok(AUTO_MATH + " > provident fund"))
add(M, "ESI", "0.75%/3.25% rounded UP; ceiling 21,000 on contractual gross (not LOP-reduced pay); boundary 21,000/21,001", "-", "20,000; 18,333", "computeEsi",
    "150/650 ; 138/596 ; none above ceiling", "Critical", "Financial / Boundary", "-", "StatutoryContribution", **ok(AUTO_MATH + " > ESI"))
add(M, "Professional tax", "Slab inclusive bounds; monthly/half-yearly (Mar,Sep)/yearly (Mar)", "-", "21,000..30,000", "computeProfessionalTax", "per slab", "High", "Financial / Boundary",
    "-", "ProfessionalTaxRule", **ok(AUTO_MATH + " > professional tax"))
add(M, "Rounding", "round2 float traps (1.005, 2.675, 0.1+0.2), ceilRupee noise, roundRupee halves", "-", "-", "money.ts", "exact", "High", "Financial", "-", "-", **ok(AUTO_MATH + " > money rounding"))
add(M, "Monthly TDS", "Spread remaining tax over remaining months; never negative; no divide by zero", "-", "-", "monthlyTds", "10,000 / 10,000 / 0 / 1,000", "High", "Financial", "-", "PayrollTds", **ok(AUTO_MATH + " > monthly TDS"))
add(M, "Payroll run lifecycle", "Create -> calculate -> review -> approve -> lock/finalize -> pay; duplicate run for same month; finalized run immutable (DB refuses delete)", "Seeded template DB", "-",
    "payroll.e2e-spec flows", "state machine enforced", "Critical", "Workflow", "/api/v1/payroll/runs*", "PayrollRun, PayrollItem",
    status="Pass", actual="Existing e2e suite executed: payroll.e2e-spec (72 tests) + payroll-integrity.e2e-spec (44 tests) all passed.", evidence="server/test/payroll.e2e-spec.ts, payroll-integrity.e2e-spec.ts (not mapped case-by-case)")
add(M, "Payslips", "PDF payslip download: owner only; other employee's id indistinguishable from non-existent; PDF content", "-", "-", "GET /payroll/reports/payslips/:id/pdf", "200 PDF owner; 404 identical otherwise",
    "Critical", "Security / Functional", "/api/v1/payroll/reports/payslips/:id/pdf", "Payslip", status="Pass", actual="payslip-pdf.e2e-spec 23 tests passed (after fixing a flawed assertion, see TEST-001).",
    evidence="server/test/payslip-pdf.e2e-spec.ts")
add(M, "LOP", "LOP by method (calendar days / FIXED_30 / working days); LOP never exceeds basis; joining/exit mid-month", "-", "-", "buildDayLedger", "per method", "Critical", "Financial",
    "-", "PayrollLOP", status="Pass", actual="Existing unit suite executed: lop.spec.ts all passed.", evidence="server/src/payroll/engine/lop.spec.ts (not mapped case-by-case)")
add(M, "Negative net pay", "Deductions larger than earnings must not produce negative net salary (or must be flagged)", "-", "salary 10k, loan EMI 20k", "calculate run",
    "net >= 0 or explicit shortfall flag", "Critical", "Financial / Boundary", "/api/v1/payroll/runs/:id/calculate", "PayrollItem", evidence="Not Run - verify in payroll-calculator.spec (partial)")
add(M, "Retro corrections", "Attendance/leave corrected after payroll calculated but before lock: recalculation picks it up; after lock: adjustment", "-", "-", "recalculate", "totals change correctly",
    "Critical", "Financial / Workflow", "/api/v1/payroll/runs/:id/recalculate", "PayrollAdjustment", evidence="GAP: not automated this session")
add(M, "Statutory rule change", "New rule version applies from effective date; old runs unchanged", "-", "-", "statutory-rules", "versioned", "High", "Financial", "/api/v1/payroll/statutory-rules*", "PayrollStatutoryRule",
    evidence="existing suite: payroll.e2e-spec (rules)")

# ------------------------------------------------------------------ PROJECTS / TASKS
M = "Projects & Tasks"
for scenario, expected, prio, tt in [
    ("Create/update/delete project; members and roles", "owner/manager permissions enforced", "High", "Positive"),
    ("Non-member cannot read/modify project or its tasks (IDOR)", "403/404", "Critical", "Security"),
    ("Create task with deadline; assign/reassign; status transitions", "valid transitions only", "High", "Workflow"),
    ("Overdue tasks flagged and notified once", "no duplicates", "Medium", "Scheduler"),
    ("Comments and attachments: auth, size/type limits", "enforced", "High", "Security"),
    ("Board groups: create, reorder (bulk PATCH reorder), delete with tasks", "order persisted; tasks not orphaned", "Medium", "Integrity"),
    ("Two users edit the same task concurrently", "no lost update / deterministic", "Medium", "Concurrency"),
]:
    add(M, "Projects/Tasks/Boards", scenario, "Project exists", "see scenario", "API + UI", expected, prio, tt, "/api/v1/projects*, /api/v1/tasks*, /api/v1/boards*", "Project, Task, Board",
        evidence="existing suite: projects/*.spec.ts, tasks/*.spec.ts, boards.service.spec.ts (not mapped case-by-case)")

# ------------------------------------------------------------------ NOTIFICATIONS
M = "Notifications"
add(M, "Leave escalation", "No duplicate notification per (user,type,request)", "-", "-", "run job repeatedly", "1 each", "High", "Idempotency", "-", "Notification", **ok(AUTO_LEAVE_E2E))
add(M, "Leave escalation", "Two scheduler instances run the same minute (multi-instance deploy)", "2 instances", "check() in parallel", "Promise.all", "still 1 each",
    "Medium", "Concurrency", "-", "Notification", evidence="OBS-005: alreadyNotified+notify is check-then-act (no unique constraint) - not yet reproduced")
add(M, "Read state & access", "Mark read; user cannot read/modify another user's notification", "-", "-", "notifications endpoints", "403/404", "High", "Security",
    "/api/v1/notifications*", "Notification", evidence="existing suite: notifications.service.spec.ts; controller has no PermissionsGuard - service-level check needs IDOR probe (open item)")
add(M, "Delivery failure", "Failed email delivery does not break the business action and is not retried forever", "-", "SMTP down", "approve leave", "action succeeds", "High", "Error handling",
    "-", "-", evidence="Observed in this session: SMTP 421 errors during the first e2e run did NOT fail any request; see testing/06-bug-report.md OBS-007")

# ------------------------------------------------------------------ OTHER MODULES
for module, feats, ep, model, specs in [
    ("Dashboard & Reports", [
        ("Totals equal DB aggregates (employees, attendance, leave, payroll)", "Critical", "Report accuracy"),
        ("Date and department filters; empty state", "High", "Functional"),
        ("Role-based data visibility (employee sees only own)", "Critical", "Authorization"),
        ("Headcount analytics endpoint role guard", "High", "Security")],
     "/api/v1/analytics/*, /api/v1/payroll/reports*, /api/v1/attendance/report", "multiple", "existing suite: payroll-reports/*.spec.ts, billing-aggregates.spec.ts"),
    ("Organization", [
        ("Departments/designations/teams CRUD; delete with employees attached", "High", "Integrity"),
        ("Team membership add/remove, leader rules", "High", "Workflow"),
        ("Duplicate names/codes", "Medium", "Validation")],
     "/api/v1/departments*, /designations*, /teams*", "Department, Designation, Team", "existing suite: organization/teams.service.spec.ts (teams only)"),
    ("Holidays & Calendar", [
        ("Holiday CRUD; mandatory vs optional; effect on leave duration and attendance", "Critical", "Integration"),
        ("Events and attendees; birthdays", "Medium", "Functional"),
        ("Greeter/birthday announcers post once per day", "Low", "Scheduler")],
     "/api/v1/holidays*, /events*, /calendar*", "Holiday, Event", "existing suite: calendar/calendar.spec.ts, chat/holiday-greeter.service.spec.ts"),
    ("Assets", [
        ("Create asset, assign to employee, return, maintenance, retire, restore - state machine", "Critical", "Workflow"),
        ("Assign already-assigned asset / retire assigned asset", "Critical", "Negative"),
        ("Employee requests asset; manager approves/rejects/cancels", "High", "Workflow"),
        ("Document upload/download authorization", "High", "Security"),
        ("Concurrent assignment of the same asset", "Critical", "Concurrency")],
     "/api/v1/assets* (34 endpoints)", "Asset, AssetAssignment, AssetRequest", "NO automated tests exist for this module (0 specs)"),
    ("Billing (Clients/Invoices/Payments)", [
        ("Invoice numbering sequence unique under concurrent creation", "Critical", "Concurrency"),
        ("Invoice totals, tax, rounding; payment allocation; overpayment; delete/cancel rules", "Critical", "Financial"),
        ("Invoice PDF and CSV export authorization", "High", "Security"),
        ("Status transitions DRAFT->SENT->PAID/CANCELLED", "High", "Workflow")],
     "/api/v1/clients*, /invoices*, /payments*", "Invoice, Payment, PaymentAllocation, BillingSequence", "existing suite: billing/*.spec.ts (util, ledger, payments, aggregates)"),
    ("Exit / Offboarding", [
        ("Exit request workflow, notice period, last working day", "Critical", "Workflow"),
        ("Final settlement calculation (leave encashment, notice recovery, dues)", "Critical", "Financial"),
        ("Exit letters generated; checklists/tasks assigned; handover", "High", "Functional"),
        ("Exit automation job (hourly) idempotent", "High", "Scheduler")],
     "/api/v1/exits*", "EmployeeExit, FinalSettlement", "existing suite: exits/*.spec.ts incl. settlement.calculator.spec.ts"),
    ("Checklists / Onboarding", [("Template to employee checklist; auto-check items; lifecycle", "High", "Workflow")], "/api/v1/checklists*", "EmployeeChecklist", "existing suite: checklists/*.spec.ts"),
    ("Policies", [("Publish, acknowledge, versioning; read vs manage permission", "High", "Authorization")], "/api/v1/policies*", "PolicyDocument", "server/test/policies.e2e-spec.ts (23 tests passed)"),
    ("Chat", [("Channels, DMs: membership and unread counts; moderation; no cross-channel read", "High", "Authorization")], "/api/v1/chat*", "ChatChannel, ChatMessage", "existing suite: chat/*.spec.ts"),
    ("Audit Flags & Audit Log", [("Scan creates flags once; assign/resolve/dismiss transitions; audit log read-only and restricted", "High", "Workflow / Security")], "/api/v1/audit-flags*, /audit-logs*", "AuditFlag, AuditLog", "existing suite: audit-flags/*.spec.ts"),
    ("Work sessions / Presence", [("Heartbeat throttling, inactivity threshold, presence visibility", "Medium", "Functional")], "/api/v1/activity*, /presence*, /work-sessions*", "WorkSession, UserSession", "existing suite: work-sessions, activity specs"),
    ("Sticky notes", [("Notes private to owner (IDOR)", "High", "Security")], "/api/v1/sticky-notes*", "StickyNote", "existing suite: sticky-notes.service.spec.ts; controller has no PermissionsGuard"),
    ("Roles & Permissions admin", [("Create role, change permissions, revoke; effect on live sessions; last Super Admin cannot be removed", "Critical", "Security")], "/api/v1/roles*, /permissions, /users/:id/roles", "Role, Permission, UserRole", "NO dedicated spec (0 specs in rbac/) - only the sweep and escalation probes ran"),
]:
    for scenario, prio, tt in feats:
        add(module, module, scenario, "Seeded data", "see scenario", "API + UI", "Behaves per business rule; no unauthorised access", prio, tt, ep, model, evidence=specs)

# ------------------------------------------------------------------ CLIENT UI (executed Vitest results, including the 6 pre-existing failures)
M = "Client UI"
add(M, "Sidebar", "Sidebar groups pages by audience; Company group content per role", "Vitest + Testing Library", "admin / employee / limited permissions",
    "render <Sidebar/>", "Company group lists only Policies (test expectation)", "Medium", "UI / Regression", "-", "-",
    status="Fail", actual="4 tests fail: Company group now also contains 'Holidays & Events' (no permission gate) so expected lists are stale (e.g. ['Policies','Holidays & Events'] vs ['Policies']).",
    evidence="client/src/components/layout/Sidebar.test.tsx (4 failures, pre-existing at baseline) - see UI-002")
add(M, "Employee profile > Team tab", "Shows reporting manager, team leader and teammates; explains when there is no manager", "Vitest", "API returns reportingManager",
    "render <TeamSection/>", "'Maya Rao' (manager) and 'No reporting manager assigned yet.' visible", "High", "UI / Regression", "GET /api/v1/employees/:id/team", "Employee",
    status="Fail", actual="2 tests fail: component no longer renders the reporting manager (card removed in commit 9b902aa 'added onboarding page'); API still returns it.",
    evidence="client/src/components/employee/TeamSection.test.tsx (pre-existing) - see UI-001")
add(M, "Client suite", "All other client component/page/lib tests (250)", "-", "-", "vitest run", "pass", "High", "UI / Unit", "-", "-",
    status="Pass", actual="250 of 256 passed", evidence="client/ vitest run, JSON in testing/results/client.json")
add(M, "Browser E2E", "Full workflows in a real browser (login -> apply leave -> approve -> payslip), responsive layouts, console errors, repeated clicking, refresh/direct URL, loading/empty/error states",
    "Client + server + DB running", "-", "Playwright or manual", "No console errors; states render; no duplicate submits", "High", "E2E / UI", "-", "-",
    status="Not Run", actual="", evidence="Playwright is installed but the repo has no specs; not executed in this session - see 05-e2e-test-cases.md")

M = "External integrations"
add(M, "SMTP", "Real mail delivery of password reset / notices", "-", "-", "send", "Delivered", "Medium", "Integration", "POST /api/v1/auth/forgot-password", "PasswordResetToken",
    status="Blocked", actual="Deliberately not run: .env holds live SMTP credentials; test harness now forces SMTP off (TEST-002).", evidence="")
add(M, "Supabase Storage", "Real upload/download/signed URL of documents, photos, policy files", "-", "-", "upload", "Stored & retrievable", "Medium", "Integration", "multiple", "EmployeeDocument",
    status="Blocked", actual="No sandbox bucket available; .env points at the live project. Storage is faked in e2e (fakeStorage) and unit-tested with mocks.", evidence="existing suite: storage/supabase-storage.service.spec.ts (mock)")
add(M, "Sentry", "Errors are reported without leaking PII", "-", "-", "trigger error", "Event sanitised", "Low", "Integration", "-", "-",
    status="Blocked", actual="Requires a Sentry project/DSN; not configured for tests.", evidence="")
