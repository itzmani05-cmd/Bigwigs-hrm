# Code health report

Branch `chore/code-health` (unmerged). Started from `a99eaa2`.

**Status: in progress, paused 26 Nov 2026.** Phase 0 is done, Phase 1 mostly done, Phase 2 part done, Phase 3 not started. See [Where to resume](#where-to-resume).

## Baseline (at `a99eaa2`)

| Check | Result |
|---|---|
| Install | Existing `node_modules` listed cleanly with `npm ls`. A clean `npm ci` was **not** run (C: drive is nearly full) |
| Client build | **Failed**: 1 type error (`HrDashboard.tsx`, missing `JSX` namespace) |
| Client lint (oxlint) | 2 errors, 44 warnings |
| Client tests | 273 passed, 2 failed (`TeamSection`) |
| Server build | Passed |
| Server type check including tests | 2 errors |
| Server ESLint | 831 errors (825 formatting) |
| Server unit tests | 1001 / 1001 |
| Server end-to-end (local database) | 453 / 458 |
| Strict pass, client | 10 extra type errors (6 implicit return, 3 `override`, 1 `JSX`) |
| Strict pass, server (`--strict`, unused) | 128 errors, 112 of them uninitialised DTO fields (normal for NestJS) |
| Bundle (`dist`) | 10,313 KB total; entry JS 165.61 kB (49.80 kB gzip) |
| Browser smoke | 624 page visits, 36 with messages: all either 401 on `/auth/me` while signed out, or 403 for a project manager opening a project they are not on |
| Slowest pages (ms, 1440px) | dashboard 1533, my attendance 1420, project sheet 1382, leave 1227, settings bank 1103 |

Strict settings were applied with command-line flags only; committed configs are unchanged apart from the `@/` path alias.

## Behaviour fixes

Each is its own commit.

| Severity | Fix |
|---|---|
| High (security) | Only a Super Admin can remove the Super Admin role. Before, the Admin role could take it away |
| Medium (security) | Password reset links are no longer written to production logs when mail is not configured |
| Medium | Server decides "today" in the company time zone (invoices, payroll dates, checklist overdue, exit date checks) |
| Medium | Client does the same for holiday lists, leave cancel eligibility, calendar highlight, earliest resignation date |
| Medium | Attendance report includes people on permission or unpaid leave who have no check-ins |
| Medium | Approved leave shows on attendance screens; people on leave are not listed as "Not checked in" |
| Medium | Employee tab "Present" counts late and early-checkout days, matching hours worked; averages skip unfinished days |
| Medium | Team day view draws the shift window from the shift saved on each record |
| Medium | Project progress shows "Behind by N%" instead of "On pace" whenever work trails time used |
| Low | Demo seed no longer creates two open resignations for one employee (the app itself already blocked this) |
| Low | Each copy of the team attendance date stepper opens its own date picker (inside the page split commit) |

Intended visual change: the employee attendance calendar gained a "Leave" colour and legend entry.

## Other problems fixed

- Client build error and a hooks-order error on the payroll overview.
- Stale tests: end-to-end fixtures for the account setup gate and sign-up approval, the new public sign-up role route, 8 routes added to the endpoint inventory, `TeamSection` tests (reporting manager case is now `it.todo`).
- Server test type errors.

## Dead code removed

- Client: `lib/teamsApi.ts`, `pages/teams/TeamsPage.tsx`, `components/anim/Reveal.tsx`, `components/auth/AuthArt.tsx`, `components/auth/DottedGlobe.tsx`, `components/leave/leaveTypeIcons.ts`, and unused exports (about 1,090 lines).
- Server: unused helpers in `seed-two-shift-business.ts`, the `source-map-support` dev dependency.
- No commented-out code blocks were found by search.

## Checked, nothing to fix

- No raw unsafe SQL, no `dangerouslySetInnerHTML` or `innerHTML`.
- The role x route permission matrix passed, including the new routes.
- Timers and listeners found by search are cleaned up or short-lived.
- Currency formatting uses Indian grouping.

## Structure and file splits

The client now uses `features/<module>/{components,hooks,api,utils,pages}` and `shared/`, imported through `@/`.

| File | Lines before → after | New pieces |
|---|---|---|
| TeamAttendancePage | 894 → 132 | 5 hooks, period / stats utils, controls, toolbar, summary table, records table, row, card, day bar, not-checked-in list |
| PayrollRunDetailPage | 615 → 99 | actions hook, items hook, 9 section components |
| payroll API | 632 → 22 | one file per resource |
| billing API | 559 → 26 | invoices, clients, payments, reports, cache |
| Sidebar | 770 → 349 | nav config, rail sizing, menus, parts |
| ProjectMembersTab | 770 → 401 | add form, manage modal |
| OffboardingPage | 701 → 227 | progress utils, exit detail, dialogs |
| InvoiceDetailPage | 658 → 473 | cancel modal, menu, status banner |
| AccountSetupPage | 658 → 254 | schemas, personal and bank steps |
| PaymentsPage | 612 → 347 | payment detail panel |
| EmployeesPage | 592 → 437 | list utils, stats hooks, row menu, shift cell |
| PayrollEmployeesPage | 557 → 238 | salary modal and drawer |
| NewEmployeePage | 528 → 425 | form utils, layout parts |
| InvoiceReportsPage | 501 → 328 | presets, revenue list |

## Current numbers

| Check | Before | Now |
|---|---|---|
| Client build | Failed | Passes |
| Client lint | 2 errors, 44 warnings | 0 errors, 44 warnings |
| Client tests | 273 pass, 2 fail | 285 pass, 1 todo |
| Server unit tests | 1001 pass | 1006 pass |
| Server end-to-end | 453 / 458 | Affected suites passed after each fix; **full run not repeated** |
| Server ESLint | 831 | 765 (760 formatting) |
| Client files over 500 lines | 17 | 2 |
| Server files over 500 lines | 13 | 13 |
| Functions over 80 lines (client / server) | 157 / 43 | 155 / 43 |
| Components with more than 10 props | 5 | 5 |
| `dist` size | 10,313 KB | 10,383 KB |
| Entry JS | 165.61 kB | 165.69 kB |

Full lists: `testing/code-health/metrics/`.

**Not yet verified:** no screenshot or browser smoke run since the baseline, so the UI has not been visually compared after the moves and splits.

## Needs review

1. **Role approval escalation:** Admin and HR can approve a sign-up (or assign another user) into Admin or HR, even a role with more permissions than their own. Only Super Admin is protected.
2. Self-registration is open when `SIGNUP_ALLOWED_DOMAINS` is empty, and `GET /auth/signup-roles` publicly lists role names.
3. The reporting manager card was removed from the team tab in `9b902aa`. Was that intended?
4. "On pace" fix removed the 10-point tolerance on the project page. My Team health still uses it ("On track").
5. Automatic access removal on the last working day still uses the UTC date, so it runs from 05:30 IST.
6. Team attendance loads at most 500 employees and 500 day records; larger companies would get an incomplete "Not checked in" list.
7. The server error log keeps query strings (the request log strips them).
8. Paid leave other than permission has no column in the attendance report.
9. The calendar feed does not say which days of a longer leave are half days, so they count as whole days on screen.
10. The local demo database still holds the duplicate resignation; re-seed to clear it.

## Still open

- Split `PendingApprovals.tsx` (555) and `TaskDetailModal.tsx` (525), then the 13 server services over 500 lines.
- Functions over 80 lines and components over 200 lines.
- Phase 3: naming, nesting, magic values, one form pattern, comments, formatter on touched files.
- Marking a notification read has no error message on failure.
- Many secondary queries (mostly dropdown options) show no error state.
- Profile overview shift countdown and invoice default date still use the browser time zone.
- Remaining lint warnings, including some new "only export components" ones from moved constants.
- Final checks: full server end-to-end, browser smoke after changes, screenshot comparison at 1440px and 390px in light and dark, dev-mode console warnings.

## Where to resume

- Tools: `testing/code-health/tools/` (`split.js` moves code and fixes imports, `sr.py` exact replace, `metrics.js`, `unexport.js`).
- Baseline screenshots and logs: `D:\hrm-codehealth-baseline\`.
- Browser smoke: `cd server && npm run build`, then `node testing/smoke/run.mjs --out <dir>` (clones the local `bigwigs_demo` database; add `--dev` for React warnings). The saved baseline screenshots show 25-26 Nov data, so for a fair pixel comparison on a later day, re-shoot the baseline the same day from a worktree of `a99eaa2` (put it on D:) and run both with the same `SMOKE_NOW`. A pixel-diff script still has to be written.
- Server end-to-end: set `PAYROLL_E2E_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/hrm_codehealth_template` and blank `SMTP_*` and `SUPABASE_*`, then `npm run test:e2e -- --maxWorkers=3`. Never use the database in `server/.env`.
