# 04 - Security test cases

Status key: **Pass** = executed in this audit and passed; **Fixed** = executed, failed on the original code, fixed and re-verified; **Open** = executed or reviewed, needs an owner decision; **Not Run** = designed only.
All were run against an isolated local database clone, never against the live service.

| ID | Category | Scenario | Expected | Status | Evidence |
|---|---|---|---|---|---|
| SEC-AUTH-01 | Broken authentication | Anonymous request to every non-public route (374) | 401 | **Pass** | `auth-security.e2e-spec.ts > every route turns anonymous callers away` |
| SEC-AUTH-02 | JWT | missing / garbage / tampered payload / `alg:none` / wrong secret / expired | 401 | **Pass** | `> JWT and session validation` |
| SEC-AUTH-03 | JWT | validly signed token without a server-side session row | 401 | **Pass** | same |
| SEC-AUTH-04 | Session | logout revokes the token server-side; reused token refused | 401 | **Pass** | same |
| SEC-AUTH-05 | Session | expired `AuthSession` row refused though JWT valid | 401 | **Pass** | same |
| SEC-AUTH-06 | Account takeover | 5 wrong passwords lock the account for 15 min; 6th attempt 429 even with the right password; lock expires | as stated | **Pass** | `> login` |
| SEC-AUTH-07 | Rate limiting | 6th sign-in per minute per client -> 429 | 429 | **Pass** | `> rate limits sign-in attempts` |
| SEC-AUTH-08 | User enumeration | wrong password vs unknown email return identical response; dummy bcrypt hash used for unknown users (timing) | identical | **Pass** (message); timing Not Run | `> same answer ...`; `auth.service.ts` getDummyHash |
| SEC-AUTH-09 | Enumeration (registration) | duplicate email reveals the account exists | - | **Open** (OBS-011) | 409 |
| SEC-AUTH-10 | Account state | deactivated user cannot sign in and the live session dies | 401/401 | **Pass** | `> a deactivated user cannot sign in` |
| SEC-AUTH-11 | Reliability | two sign-ins in one second | 200/200 | **Fixed** (BUG-007) | regression tests |
| SEC-AUTH-12 | Open registration | anyone can self-register when `SIGNUP_ALLOWED_DOMAINS` is empty | restricted in prod | **Open** (OBS-001, High) | `.env` has it empty |
| SEC-AUTH-13 | Password policy | min length, letter + digit; no max (bcrypt 72-byte truncation) | enforced | Partly - weak passwords rejected (**Pass**); >72-byte behaviour Not Run | |
| SEC-AUTH-14 | Password reset | single-use, expiring token; reset clears lockout; response does not reveal existence | as stated | Not Run at HTTP level; unit coverage in `auth.service.spec.ts` |
| SEC-AUTH-15 | Concurrency | parallel wrong passwords under-count the lockout (non-atomic counter) | locks at 5 | **Open** hypothesis (OBS-003) | |
| SEC-CSRF-01 | CSRF | cross-site form POST with the victim's cookie approves a leave | refused | **Fixed** (BUG-008) | `leave.e2e-spec.ts > CSRF`, `csrf-origin.guard.spec.ts` |
| SEC-CSRF-02 | CSRF | cookie flags: `HttpOnly` yes (**Pass**), `Secure` + `SameSite=None` only when `NODE_ENV=production` (reviewed in code; not asserted - harness is not production) | | Partly | `auth.controller.ts` |
| SEC-AUTHZ-01 | Broken access control | employee refused roles, audit logs, payroll runs/reports, approvals queue, audit flags, analytics | 403 | **Pass** | `> an employee is refused every admin-only area` |
| SEC-AUTHZ-02 | IDOR | employee reading / patching a colleague's team, projects, timeline, bank details, employee record | 403/404, unchanged | **Pass** | `> IDOR` |
| SEC-AUTHZ-03 | Privilege escalation | employee tries to grant self a role / edit roles / create role | 403/404, no UserRole | **Pass** | `> cannot grant itself a role` |
| SEC-AUTHZ-04 | Privilege escalation | self-registered account has no permissions | 403 on privileged routes | **Pass** | `> registers, trims ...` |
| SEC-AUTHZ-05 | Leave approvals | employee cannot approve/reject/see queue; cannot cancel a colleague's request | 403 / 400 | **Pass** | `leave.e2e-spec.ts > access control` |
| SEC-AUTHZ-MATRIX | Role x endpoint matrix | for each of 6 roles call every `@RequirePermissions` route | allowed iff permission held | Not Run | designed; needs per-route payload fixtures |
| SEC-AUTHZ-06 | Routes without `PermissionsGuard` | `employee-photo`, `employee-projects`, `employee-team`, `employee-timeline`, `notifications`, `sticky-notes` controllers rely on service-level checks | each enforces owner/elevated access | Partly: 3 employee-* verified by IDOR test; **notifications and sticky-notes not probed** | |
| SEC-AUTHZ-07 | Permission changes | revoking a role takes effect on already-issued sessions (permissions read per request) | immediate | Not Run (code reads `getUserPermissionKeys` per request, so expected) | |
| SEC-MASS-01 | Mass assignment | `status`, `employeeId` in leave body ignored | 201 PENDING own | **Pass** | `leave.e2e-spec.ts > unknown fields` |
| SEC-MASS-02 | Mass assignment | `role`, `isActive`, `passwordHash` on register / profile / employee PATCH | stripped (global `whitelist: true`) | Partly: register verified; others Not Run | |
| SEC-INJ-01 | SQL injection | `' OR '1'='1` as credentials | 400/401 | **Pass** | |
| SEC-INJ-02 | SQL injection | search/filter query params across list endpoints (Prisma parameterises; check raw queries) | no 500 | Not Run; `grep $queryRaw` review recommended |
| SEC-XSS-01 | Stored XSS | `<img onerror>` in names, comments, task text, chat, policy titles, invoice notes, leave reason | stored inert; escaped in UI; PDFs escape | Not Run |
| SEC-XSS-02 | Reflected | error messages echo user input? (`path` is echoed in the error envelope - JSON only) | no HTML context | Not Run |
| SEC-FILE-01 | Uploads | extension/MIME spoofing (exe as pdf), oversize, zip bombs, path traversal in filename | rejected | Existing unit specs (`file-signature.spec.ts`, `upload-limits.spec.ts`) executed and passed; HTTP-level Not Run |
| SEC-FILE-02 | Download authz | employee downloads another employee's document / payslip | 403/404 identical to missing | Payslip: **Pass** (`payslip-pdf.e2e-spec`, TEST-001); documents Not Run |
| SEC-EXPO-01 | Sensitive data | no `passwordHash` in login/register/`/auth/me` responses | absent | **Pass** (login, register) |
| SEC-EXPO-02 | Sensitive data | error responses contain no stack, SQL, file paths | absent | **Pass** for a 400 path; 500 path covered by `all-exceptions.filter.spec.ts` |
| SEC-EXPO-03 | Sensitive data | salary / bank / tax data visible only to self + payroll roles | enforced | Existing e2e (payroll access), full matrix Not Run |
| SEC-EXPO-04 | Config | Swagger disabled in production; `.env` secrets never logged | | Reviewed in `main.ts` (disabled when `NODE_ENV=production`); logs Not Run |
| SEC-HDR-01 | Headers/CORS | helmet headers, CORS allow-list, 10 MB body limit | present | **Not testable with current harness** (`main.ts` not exercised) - OBS-010 |
| SEC-DOS-01 | Rate limiting | global 100/min and per-route limits; heartbeat min interval | enforced | Auth routes **Pass**; global Not Run |
| SEC-SUP-01 | Dependency risk | `npm audit` for server and client | no high/critical | Not Run |
| SEC-LOG-01 | Audit trail | privileged actions (approve, role change, payroll approve) write audit rows | present | Leave: **Pass** (`leave.e2e-spec > records the decision in the audit log`); others Not Run |

## Notes
* No destructive or denial-of-service attack was performed against any live service. The sweep and race tests ran on a throwaway local clone.
* Highest-priority open decisions: **OBS-001** (public self-registration), **OBS-004** (cancelling approved past leave), then run SEC-AUTHZ-MATRIX and SEC-XSS-01.
