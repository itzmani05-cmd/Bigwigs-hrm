# 07 - Test execution report

Date of runs: 2026-11-16. Branch `design-fix`. All figures come from the Jest / Vitest JSON reports saved in `testing/results/`.

## 1. What was executed

| Suite | Before this audit | After this audit | Notes |
|---|---|---|---|
| Server unit (Jest, mocked Prisma) | 92 suites / 901 tests / 0 failed | **96 suites / 989 tests / 0 failed** | +4 suites, +88 tests |
| Server e2e (Jest + real Postgres clone) | 5 suites / 171 tests / **1 failed** (test defect TEST-001) | **7 suites / 227 tests / 0 failed** | +2 suites (leave 27, auth-security 29), TEST-001 corrected, app smoke suite moved onto the safe harness (TEST-003) |
| Client (Vitest + Testing Library) | 40 files / 256 tests / **6 failed** | 40 files / 256 tests / **6 failed** | unchanged - failures are pre-existing (UI-001, UI-002), see 06 |
| `tsc --noEmit` (server), `nest build` (server), `tsc -b && vite build` (client) | - | all succeed | client build prints the existing >500 kB chunk warning |
| ESLint on every file I created or changed | - | clean | |

Totals executed after the audit: **1,472 automated tests, 1,466 passing, 6 failing (all in the client, all pre-existing).**
The server e2e figure of 171 before the audit could only be obtained after building the isolated database described below; with no `PAYROLL_E2E_DATABASE_URL` those suites are skipped.

## 2. Test-case ledger (`01-master-test-cases.xlsx`)

| Status | Feature cases | API cases | Total |
|---|---|---|---|
| Pass (an automated test mapped to the case was executed) | 58 | 406 | 464 |
| Fail | 2 | 0 | 2 |
| Blocked | 3 | 0 | 3 |
| Not Run (designed only) | 89 | 2,644 | 2,733 |
| N/A | 1 | 5 | 6 |
| **Total** | **153** | **3,055** | **3,208** |

**Read this honestly:** 3,208 cases were designed; **464 (14%) were executed and passed**, of which 374 are the single "anonymous request -> 401" case repeated over every route. The large "Not Run" block is mostly the generated per-endpoint matrix (validation, IDOR, duplicates, concurrency per endpoint) for modules that were not worked on in this session. Where a pre-existing suite plausibly covers a case, the Evidence column names it, but those are pointers, not verified mappings.

Blocked (3): real SMTP delivery, real Supabase Storage, Sentry - deliberately not exercised (live credentials in `.env`; no sandbox).
Fail (2): the 6 pre-existing client test failures, grouped by file (Sidebar x4, TeamSection x2).

## 3. Environment and safety

* **Correction to an earlier statement.** The pre-existing `server/test/app.e2e-spec.ts` booted the app itself, bypassing the harness, so during the full `npm run test:e2e` runs (about four of them) it connected to the database in `server/.env` (the remote Supabase pooler) and ran two **read-only** lookups (a user lookup by email and a reset-token lookup) plus unauthenticated requests that fail before any query. No writes were possible from that suite and all background schedulers are disabled under test, but a connection to the live database did happen. It is fixed (TEST-003): the suite now uses the harness and is skipped unless a local template DB is configured. Verified: with `PAYROLL_E2E_DATABASE_URL` unset, all 7 e2e suites are skipped and nothing connects.
* All migrations, seeding and every other e2e suite used explicit URLs for a **new local database `hrm_qa_template`**; the harness clones it per spec file and drops each clone (verified: no leftover clone databases). Existing local databases (including `bigwigshrm`) were not read or modified. Unit tests use mocks.
* **SMTP:** the harness forces `SMTP_HOST`/`SMTP_USER` empty before the app boots, and a permanent e2e test asserts the booted app has no mail transport. The only mail attempts ever made were in the very first e2e run, before the fix (Gmail answered 421; recipients were `@e2e.test`).
* Not touched: any Supabase storage bucket (e2e uses the in-memory fake or none) and no real email recipient.
* **Left behind:** the local database `hrm_qa_template` (needed to re-run e2e) and `server/dist/` (git-ignored build output). Drop with `dropdb hrm_qa_template` when no longer needed.
* No production source was changed before the behaviour was characterised by a failing test.

## 4. Production code changes (all covered by regression tests, see 08)

| File | Change |
|---|---|
| `server/src/leave/leave-requests.service.ts` | Atomic guarded balance updates; claim-then-update decisions; overlap rule; UTC year; send-back releases days (BUG-001..006) |
| `server/src/auth/auth.service.ts` | Unique `jwtid` per access token (BUG-007) |
| `server/src/common/csrf-origin.guard.ts` (new) + `server/src/app.module.ts` (+6 lines) | Global Origin guard refusing cross-site writes (BUG-008) |

Test-infrastructure changes: `server/test/helpers/payroll-harness.ts` (force SMTP off), `server/test/payslip-pdf.e2e-spec.ts` (assertion fix). No existing test was deleted, skipped or weakened.

## 5. What was NOT executed (be explicit)

* Browser-level E2E, responsive layouts, console errors, repeated-click behaviour (no Playwright specs; not run).
* Performance / load tests.
* Role x endpoint permission matrix; stored-XSS payloads; CSRF analysis against the production cookie settings; file-upload attack cases.
* Attendance, shift, project/task, asset, billing, organization, exit, chat HTTP-level tests (existing unit specs only, where they exist).
* Payroll e2e for: pending leave at run time -> late approve / reject -> recalculation, retro attendance corrections, negative net pay, mid-month join/exit.
* `jest --coverage` line coverage.

## 6. Quality-gate checklist (Phase 10)

| Gate | Result |
|---|---|
| Every discovered feature has test coverage | **No** - modules without any automated test: assets, rbac (admin), analytics, audit. Designed cases exist for all modules (xlsx), not executed. |
| Every API endpoint has test coverage | **No** - measured: all 379 receive a request (anonymous sweep), but only 86 (22.7%) are answered past authentication and 70 (18.5%) have a 2xx success path run in e2e; 293 (77.3%) are never exercised beyond the 401 check. |
| Critical workflows tested | Partly - leave lifecycle, auth/session, payroll lifecycle (existing), payslip access: yes. Attendance->payroll integration, billing, exits: no. |
| Payroll calculations independently verified | **Yes for the engine** (tax, PF, ESI, PT, rounding, TDS); **not** for a full run with LOP/overtime/adjustments end to end beyond the existing suites. |
| Role permissions verified | Spot-checked (employee vs admin areas, IDOR, escalation); full matrix not run. |
| Leave / attendance / payroll integration | Leave<->payroll hold at unit level only; attendance correction on late approval **not** tested. |
| No duplicate notifications | Verified for the leave escalation job (sequential runs). Concurrent runs: OBS-005. |
| Historical records preserved | Shift-assignment history **not** tested this session. |
| Tests reproducible | Yes: commands in 08; e2e needs the local template DB steps. |
| Production DB not modified | **Not modified**, but see the section 3 correction: the old app smoke suite did open read-only connections to the `.env` database in earlier full e2e runs. |
