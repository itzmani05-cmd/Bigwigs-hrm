# 05 - End-to-end workflow scenarios

"API e2e" = executed over HTTP against the real application and a real Postgres clone (Jest + supertest).
"Browser e2e" = would drive the React UI; **none were executed** (the repo has Playwright installed but zero specs).
Status: **Pass** (executed, passed) / **Partial** / **Not Run**.

| ID | Workflow | Steps | Expected | Layer | Status |
|---|---|---|---|---|---|
| E2E-01 | Employee signs in, applies, HR approves, balance updates | login -> `POST /leave-requests` -> HR `POST /:id/approve` -> `GET /me` | balance pending 0, used n, remaining correct; audit rows; notification | API e2e | **Pass** (`leave.e2e-spec`) |
| E2E-02 | Leave rejected / cancelled / sent back returns days; dates re-usable | as above with reject, cancel, send-back | balance restored; re-apply succeeds | API e2e | **Pass** |
| E2E-03 | **Leave nobody answers (the 21 November case)** | pending request, first day passes -> list shows `isOverdue` -> job: reminder / escalation to Admins + notice to employee -> job again (no duplicates) -> late approve **or** late reject | flag true; 1 escalation + 1 employee notice; status still PENDING; decided requests never chased; balance correct either way | API e2e (job invoked directly with a fixed clock) | **Pass** |
| E2E-03b | ...and payroll does not charge LOP while pending; charges it after a late reject; not after a late approve; attendance corrected on approve | create absence + pending leave -> run payroll calc -> decide -> recalculate | LOP held / charged / cleared | API e2e | **Partial**: "held while pending" proven at engine level (`lop.spec.ts`); the full run -> decide -> recalculate and the attendance correction are **Not Run** |
| E2E-04 | Concurrent leave contention (5 parallel applies, 3 parallel approvals, approve/reject/cancel race) | parallel requests | single winner; balance conserved | API e2e | **Pass** (and failed on the original code) |
| E2E-05 | Auth lifecycle | register -> no permissions -> login -> logout -> token refused; lockout; deactivation | as specified | API e2e | **Pass** (`auth-security.e2e-spec`) |
| E2E-06 | Cross-site forgery | admin cookie + foreign Origin form POST | refused | API e2e | **Pass** (after fix) |
| E2E-07 | Payroll month: components -> structure -> salary -> declaration -> run -> calculate -> approve -> finalise -> payslip -> reports | existing | totals consistent; finalised immutable | API e2e | **Pass** (pre-existing `payroll.e2e-spec` 72 + `payroll-integrity` 44 tests, executed) |
| E2E-08 | Payslip PDF access | owner downloads; other employee indistinguishable from missing | 200 / identical 404 | API e2e | **Pass** (`payslip-pdf.e2e-spec` 23) |
| E2E-09 | Policy publish and acknowledge | existing | | API e2e | **Pass** (`policies.e2e-spec` 23) |
| E2E-10 | New hire: create employee -> onboarding checklist -> shift assignment -> first check-in -> first payroll (joining mid-month) | | proration correct | API e2e | Not Run |
| E2E-11 | Daily attendance: check-in -> break -> check-out -> late/early/half-day classification -> report totals -> payroll LOP | | | API e2e | Not Run |
| E2E-12 | Overnight shift worker across midnight and DST-free IST; device in another timezone | | one record on correct date | API e2e | Not Run |
| E2E-13 | Shift change keeps history | assign A -> change to B on date D -> historical attendance still judged against A | old assignment preserved | API e2e | Not Run (**critical**) |
| E2E-14 | Exit: resignation -> approval -> checklist -> handover -> final settlement -> letters -> account deactivation -> payroll exit-month proration | | | API e2e | Not Run (unit coverage: `settlement.calculator.spec`) |
| E2E-15 | Asset lifecycle: create -> assign -> request -> maintenance -> return -> retire | | | API e2e | Not Run (module has no tests) |
| E2E-16 | Client invoicing: client -> invoice -> send -> payment allocation -> PDF/CSV | | totals tie to payments | API e2e | Not Run |
| E2E-17 | Project work: project -> members -> board groups -> tasks -> assign -> comment/attach -> overdue | | | API e2e | Not Run |
| E2E-18 | Browser: login, role-based sidebar, direct URL to forbidden page, refresh persistence | | redirect / 403 state | Browser e2e | Not Run (component-level: `RouteGuards.test.tsx`, `Sidebar.test.tsx` - the latter has 4 pre-existing failures, UI-002) |
| E2E-19 | Browser: apply leave form validation, half-day toggles, double-click submit, API failure toast, loading/empty/error states | | single request; clear messages | Browser e2e | Not Run |
| E2E-20 | Browser: responsive layouts (mobile / tablet), console errors on every route | | none | Browser e2e | Not Run |

## Suggested next step
Add Playwright specs for E2E-18..20 (login, leave apply/approve, payslip download) and an API e2e for E2E-03b/E2E-11/E2E-13 - these cover the remaining "leave -> attendance -> payroll" integration and "historical records preserved" requirements that this session could not close.
