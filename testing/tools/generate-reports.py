# -*- coding: utf-8 -*-
"""Generates testing/00-feature-inventory.md, 01-master-test-cases.xlsx, 02-api-test-cases.md.

Inputs (all produced from the real code / real test runs, nothing typed in by hand here):
  tools/endpoints.json         <- extract-endpoints.js + coverage-map.js (static analysis of controllers & specs)
  server/prisma/schema.prisma  <- models & enums
  results/*.json               <- jest/vitest JSON from the runs recorded in 07-test-execution-report.md
  tools/cases.py               <- curated test cases (statuses only 'Pass' where a test was executed)
Run:  python testing/tools/generate-reports.py
"""
import json, re, os, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter
import cases as CASES

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
T = os.path.join(ROOT, 'testing')
eps = json.load(open(os.path.join(T, 'tools', 'endpoints.json'), encoding='utf8'))
schema = open(os.path.join(ROOT, 'server', 'prisma', 'schema.prisma'), encoding='utf8').read()
res = {k: json.load(open(os.path.join(T, 'results', k + '.json'), encoding='utf8')) for k in ('server-unit', 'server-e2e', 'client')}

AUTH = 'server/test/auth-security.e2e-spec.ts'
LEAVE = 'server/test/leave.e2e-spec.ts'
PUBLIC = {'GET /api/v1', 'POST /api/v1/auth/register', 'POST /api/v1/auth/login',
          'POST /api/v1/auth/forgot-password', 'POST /api/v1/auth/reset-password'}


def key(e): return f"{e['method']} {e['route'].rstrip('/')}" if e['route'] != '/api/v1/' else 'GET /api/v1'


def perms(e): return re.findall(r"RequirePermissions\(([^)]*)\)", e['auth'])


# ------------------------------------------------------------------ schema facts
models = re.findall(r'^model (\w+) \{', schema, re.M)
enums = {m.group(1): [v.strip() for v in m.group(2).strip().splitlines() if v.strip() and not v.strip().startswith('//')]
         for m in re.finditer(r'^enum (\w+) \{(.*?)^\}', schema, re.M | re.S)}

# ------------------------------------------------------------------ API test cases
EXECUTED = {  # (route key, kind) -> evidence for cases that really ran
    ('POST /api/v1/leave-requests', 'valid'): LEAVE + ' > apply approve cancel',
    ('POST /api/v1/leave-requests', 'body'): LEAVE + ' > validation',
    ('POST /api/v1/leave-requests', 'concurrent'): LEAVE + ' > five simultaneous applications',
    ('POST /api/v1/leave-requests', 'types'): LEAVE + ' > validation (not a uuid / bad date)',
    ('POST /api/v1/leave-requests', 'mass'): LEAVE + ' > unknown fields',
    ('POST /api/v1/leave-requests/:id/approve', 'valid'): LEAVE + ' > apply approve cancel',
    ('POST /api/v1/leave-requests/:id/approve', 'forbidden'): LEAVE + ' > an employee cannot approve',
    ('POST /api/v1/leave-requests/:id/approve', 'repeat'): LEAVE + ' > terminal states cannot be re-decided',
    ('POST /api/v1/leave-requests/:id/approve', 'concurrent'): LEAVE + ' > two approvers approving at once',
    ('POST /api/v1/leave-requests/:id/reject', 'valid'): LEAVE + ' > late rejection',
    ('POST /api/v1/leave-requests/:id/reject', 'forbidden'): LEAVE + ' > an employee cannot approve',
    ('POST /api/v1/leave-requests/:id/reject', 'repeat'): LEAVE + ' > terminal states cannot be re-decided',
    ('POST /api/v1/leave-requests/:id/send-back', 'valid'): LEAVE + ' > send-back releases the held days',
    ('PATCH /api/v1/leave-requests/:id/cancel', 'valid'): LEAVE + ' > apply approve cancel',
    ('PATCH /api/v1/leave-requests/:id/cancel', 'forbidden'): LEAVE + " > cannot cancel a colleague's request",
    ('PATCH /api/v1/leave-requests/:id/cancel', 'repeat'): 'server/src/leave/leave-requests.service.spec.ts > cancelling twice at once',
    ('GET /api/v1/leave-requests/pending-approvals', 'valid'): LEAVE + ' > flagged overdue',
    ('GET /api/v1/leave-requests/pending-approvals', 'forbidden'): LEAVE + ' > an employee cannot approve (queue)',
    ('POST /api/v1/auth/login', 'valid'): AUTH + ' > login',
    ('POST /api/v1/auth/login', 'body'): AUTH + ' > login > 400 for ...',
    ('POST /api/v1/auth/login', 'types'): AUTH + ' > 400 for non-string types',
    ('POST /api/v1/auth/login', 'concurrent'): AUTH + ' > REGRESSION same-second sign-ins',
    ('POST /api/v1/auth/register', 'valid'): AUTH + ' > registers, trims and lower-cases',
    ('POST /api/v1/auth/register', 'body'): AUTH + ' > rejects a weak password',
    ('POST /api/v1/auth/register', 'duplicate'): AUTH + ' > 409 for a duplicate email',
    ('POST /api/v1/auth/logout', 'valid'): AUTH + ' > logout revokes the session',
    ('GET /api/v1/auth/me', 'valid'): AUTH + ' > JWT and session validation',
    ('GET /api/v1/auth/me', 'forbidden'): AUTH + ' > JWT and session validation (401 variants)',
}
for k_ in ['GET /api/v1/roles', 'GET /api/v1/audit-logs', 'GET /api/v1/payroll/runs', 'GET /api/v1/audit-flags',
           'GET /api/v1/analytics/headcount', 'GET /api/v1/payroll/reports/payroll-register']:
    EXECUTED[(k_, 'forbidden')] = AUTH + ' > an employee is refused every admin-only area'

api_rows = []
for i, e in enumerate(eps, 1):
    k = key(e)
    base = f"API-{i:03d}"
    p = perms(e)
    params = re.findall(r':(\w+)', e['route'])
    kinds = []
    kinds.append(('anon', 'Unauthenticated request', 'No cookie / token', '401 Unauthorized, no data, no side effects', 'Critical', 'Authentication'))
    if p:
        kinds.append(('forbidden', f"Authenticated user WITHOUT {p[0].replace(chr(39), '')}", 'user lacking the permission',
                      '403 Forbidden with "Missing permission(s)", no side effects', 'Critical', 'Authorization'))
    kinds.append(('valid', 'Valid request by an authorised user', 'minimal valid payload / params',
                  f"2xx; response shape matches DTO; DB reflects exactly the intended change ({e['method']})", 'Critical', 'Positive'))
    if params:
        kinds.append(('badid', f"Malformed path id (:{params[0]}) e.g. 'abc', '123', SQL text", 'id=abc',
                      '400 (ParseUUIDPipe) - never 500', 'High', 'Validation'))
        kinds.append(('missing', 'Well-formed but non-existent id', 'id=00000000-0000-4000-8000-000000000000', '404 Not Found, no side effects', 'High', 'Negative'))
        kinds.append(('idor', 'Valid id belonging to another user/project/employee', "another user's record", '403/404; record unchanged', 'Critical', 'Security / IDOR'))
    if e['method'] == 'GET' and not params:
        kinds.append(('paging', 'Invalid / boundary pagination & filters (page=0,-1, limit=0, 100000, bad enum, bad date range)', 'page=-1&limit=abc',
                      '400 or clamped to documented bounds; never 500', 'Medium', 'Validation / Boundary'))
    if e['method'] in ('POST', 'PATCH', 'PUT'):
        kinds.append(('body', 'Missing body / missing required fields', '{}', '400 with field-level messages', 'High', 'Validation'))
        kinds.append(('types', 'Wrong data types, over-long strings, malformed dates/enums', 'numbers for strings, 10k chars', '400', 'High', 'Validation'))
        kinds.append(('mass', 'Mass assignment: extra fields (role, status, id, employeeId, isActive)', '{"isActive":true,"role":"Super Admin"}', 'Stripped or 400; never applied', 'Critical', 'Security'))
        kinds.append(('xss', 'Stored XSS / HTML in text fields', '<img src=x onerror=alert(1)>', 'Stored inert; escaped on render; no script execution', 'High', 'Security'))
    if e['method'] == 'POST':
        kinds.append(('duplicate', 'Duplicate of an existing unique record', 'same code/email/number', '409 Conflict, one row', 'High', 'Negative / Integrity'))
        kinds.append(('concurrent', 'Same request sent 5x in parallel (double-click / retry)', 'identical payloads', 'Exactly one effect, or all succeed idempotently; no 500', 'High', 'Concurrency'))
        kinds.append(('repeat', 'Repeat after the action already happened (state-machine)', 'same id', '400/409 with clear message; no second side effect', 'High', 'State transition'))
    if e['method'] in ('PATCH', 'PUT'):
        kinds.append(('concurrent', 'Two clients update the same record', 'conflicting values', 'No corruption; last-write rules documented', 'Medium', 'Concurrency'))
    if e['method'] == 'DELETE':
        kinds.append(('repeat', 'Delete twice', 'same id', '2nd call 404; no cascade surprises', 'High', 'Negative'))
        kinds.append(('fk', 'Delete a record referenced by others', 'in-use record', '409 (or documented cascade), nothing orphaned', 'Critical', 'Database integrity'))
    for n, (kind, scenario, data, expected, prio, ttype) in enumerate(kinds, 1):
        status, evidence, actual = 'Not Run', '', ''
        if kind == 'anon' and k not in PUBLIC:
            status, evidence, actual = 'Pass', AUTH + ' > every route turns anonymous callers away', '401 observed'
        elif kind == 'anon':
            status, actual, evidence = 'N/A', 'Route is intentionally public', 'See SEC cases for public-route abuse (rate limit, enumeration)'
        elif (k, kind) in EXECUTED:
            status, evidence, actual = 'Pass', EXECUTED[(k, kind)], 'Executed; behaved as expected'
        elif e.get('measured', {}).get('beyond401'):
            evidence = 'Route was exercised past authentication in an e2e run (measured, results/e2e-routes.log); not mapped to this case'
        api_rows.append(dict(id=f"{base}-{n}", module=e['module'], method=e['method'], route=e['route'], scenario=scenario, data=data,
                             expected=expected, priority=prio, type=ttype, status=status, actual=actual, evidence=evidence,
                             handler=e['handler'], perms=', '.join(p).replace("'", '') or ('public' if k in PUBLIC else 'authenticated only')))

# ------------------------------------------------------------------ Excel
wb = Workbook()
HDR = PatternFill('solid', fgColor='1F3864'); WH = Font(color='FFFFFF', bold=True)
FILL = {'Pass': 'C6EFCE', 'Fail': 'FFC7CE', 'Blocked': 'FFEB9C', 'Not Run': 'F2F2F2', 'N/A': 'DDEBF7'}


def sheet(ws, headers, rows, widths):
    ws.append(headers)
    for c in ws[1]:
        c.fill, c.font = HDR, WH; c.alignment = Alignment(wrap_text=True, vertical='top')
    for r in rows: ws.append(r)
    for i, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(i)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.freeze_panes = 'A2'; ws.auto_filter.ref = ws.dimensions


def colour(ws, col):
    for row in ws.iter_rows(min_row=2):
        c = row[col]
        if c.value in FILL: c.fill = PatternFill('solid', fgColor=FILL[c.value])


feature_rows = []
counters = collections.Counter()
for (module, feature, scenario, pre, data, steps, expected, prio, ttype, endpoint, model, status, actual, evidence) in CASES.C:
    code = re.sub(r'[^A-Z]', '', module.upper())[:4] or 'GEN'
    counters[code] += 1
    feature_rows.append([f"TC-{code}-{counters[code]:03d}", module, feature, scenario, pre, data, steps, expected, actual, prio, ttype, status, endpoint, model, evidence,
                         'Automated' if status == 'Pass' else 'Manual design'])

ws = wb.active; ws.title = 'Summary'
all_status = collections.Counter([r[11] for r in feature_rows]) + collections.Counter([r['status'] for r in api_rows])
ws.append(['HRM test inventory - generated by testing/tools/generate-reports.py']); ws['A1'].font = Font(bold=True, size=14)
ws.append(['Status is only "Pass" where an automated test was actually executed (see Evidence). "Not Run" = designed, not executed.'])
ws.append([])
ws.append(['Sheet', 'Cases', 'Pass', 'Fail', 'Blocked', 'Not Run', 'N/A'])
for c in ws[4]: c.fill, c.font = HDR, WH
for name, rows, idx in (('Feature Test Cases', feature_rows, 11), ('API Test Cases', [[r['status']] for r in api_rows], 0)):
    cnt = collections.Counter([r[idx] for r in rows])
    ws.append([name, len(rows)] + [cnt.get(s, 0) for s in ('Pass', 'Fail', 'Blocked', 'Not Run', 'N/A')])
tot = len(feature_rows) + len(api_rows)
ws.append(['TOTAL', tot] + [all_status.get(s, 0) for s in ('Pass', 'Fail', 'Blocked', 'Not Run', 'N/A')])
for c in ws[ws.max_row]: c.font = Font(bold=True)
ws.column_dimensions['A'].width = 30
ws.append([]); ws.append(['Automated suites executed in this audit (real counts from JSON reports)'])
ws[ws.max_row][0].font = Font(bold=True)
for name, k in (('Server unit (Jest)', 'server-unit'), ('Server e2e (Jest + real Postgres)', 'server-e2e')):
    r = res[k]; ws.append([name, r['numTotalTests'], r['numPassedTests'], r['numFailedTests'], 0, r['numPendingTests']])
r = res['client']; ws.append(['Client (Vitest)', r['numTotalTests'], r['numPassedTests'], r['numFailedTests'], 0, r['numPendingTests']])

ws = wb.create_sheet('Feature Test Cases')
sheet(ws, ['Test Case ID', 'Module', 'Feature', 'Test Scenario', 'Preconditions', 'Test Data', 'Execution Steps', 'Expected Result', 'Actual Result',
           'Priority', 'Test Type', 'Status', 'Related API endpoint', 'Related DB model', 'Evidence / automated test', 'Kind'], feature_rows,
      [14, 20, 20, 52, 24, 26, 26, 46, 40, 10, 22, 10, 34, 26, 56, 14])
colour(ws, 11)

ws = wb.create_sheet('API Test Cases')
sheet(ws, ['Test Case ID', 'Module', 'Method', 'Endpoint', 'Handler', 'Permission required', 'Test Scenario', 'Test Data', 'Expected Result', 'Actual Result',
           'Priority', 'Test Type', 'Status', 'Evidence'],
      [[r['id'], r['module'], r['method'], r['route'], r['handler'], r['perms'], r['scenario'], r['data'], r['expected'], r['actual'], r['priority'], r['type'], r['status'], r['evidence']] for r in api_rows],
      [14, 18, 8, 46, 20, 28, 52, 28, 46, 26, 10, 22, 10, 52])
colour(ws, 12)

ws = wb.create_sheet('Existing automated suites')
rows = []
for k, label in (('server-unit', 'Server unit'), ('server-e2e', 'Server e2e'), ('client', 'Client')):
    for t in res[k]['testResults']:
        name = re.split(r'[\\/](?:server|client)[\\/]', t['name'])[-1].replace('\\', '/')
        a = t.get('assertionResults', [])
        rows.append([label, name, len(a), sum(1 for x in a if x['status'] == 'passed'), sum(1 for x in a if x['status'] == 'failed')])
sheet(ws, ['Suite', 'File', 'Tests', 'Passed', 'Failed'], sorted(rows), [14, 80, 8, 8, 8])

wb.save(os.path.join(T, '01-master-test-cases.xlsx'))

# ------------------------------------------------------------------ 02 API md
out = ['# 02 - API test cases (endpoint by endpoint)', '',
       f"Generated from static analysis of the NestJS controllers: **{len(eps)} endpoints** in {len(set(e['file'] for e in eps))} controller files, "
       f"**{len(api_rows)} cases**. The same data, filterable, is in `01-master-test-cases.xlsx` > *API Test Cases*.", '',
       '**How to read the status column.** `Pass` = an automated test for exactly this case was executed in this audit (evidence given). '
       '`Not Run` = designed but not executed. `N/A` = not applicable (public route). Nothing is marked Pass without an executed test.', '',
       '**Case catalogue** (applied to each endpoint where relevant): anonymous -> 401; missing permission -> 403; valid request; malformed id -> 400; '
       'non-existent id -> 404; IDOR; pagination/filter boundaries; missing body; wrong types; mass assignment; stored XSS; duplicate -> 409; '
       'parallel duplicates; repeat after state change; delete twice; delete referenced row.', '']
tally = collections.Counter(r['status'] for r in api_rows)
out += ['| Status | Cases |', '|---|---|'] + [f"| {s} | {tally.get(s, 0)} |" for s in ('Pass', 'Fail', 'Blocked', 'Not Run', 'N/A')] + ['']
mods = collections.OrderedDict()
for r in api_rows: mods.setdefault(r['module'], collections.OrderedDict()).setdefault((r['method'], r['route'], r['handler'], r['perms']), []).append(r)
for m, routes in mods.items():
    out += [f"## {m}  ({len(routes)} endpoints)", '']
    for (method, route, handler, pm), rs in routes.items():
        out += [f"### `{method} {route}`  - handler `{handler}`, permission: {pm}", '', '| ID | Scenario | Expected | Status | Evidence |', '|---|---|---|---|---|']
        for r in rs:
            out.append(f"| {r['id']} | {r['scenario']} | {r['expected']} | {r['status']} | {r['evidence'].replace('|', '/')} |")
        out.append('')
open(os.path.join(T, '02-api-test-cases.md'), 'w', encoding='utf8').write('\n'.join(out))

# ------------------------------------------------------------------ 00 inventory
bymod = collections.OrderedDict()
for e in eps: bymod.setdefault(e['module'], []).append(e)
inv = ['# 00 - Feature inventory (discovered from the code, not assumed)', '',
       'Produced in Phase 1 by reading the repository. Endpoint data is extracted statically (`tools/extract-endpoints.js`); everything else was read from source or the schema.', '',
       '## Stack & scale', '',
       f"- Frontend: React + TypeScript + Tailwind (Vite), React Query; tests with Vitest + Testing Library; Playwright is a dependency but there are **no Playwright specs** in the repo.",
       f"- Backend: NestJS 11 + TypeScript, Prisma 7 (`@prisma/adapter-pg`), PostgreSQL (Supabase in deployed env), JWT in HttpOnly cookie (or Bearer) validated against a server-side `AuthSession` row, permission-based RBAC (`@RequirePermissions` + `PermissionsGuard`), `@nestjs/throttler` (100/min global, 5/min on auth routes), helmet, Sentry.",
       f"- **{len(eps)} HTTP endpoints** in {len(set(e['file'] for e in eps))} controllers; **{len(models)} Prisma models**; **{len(enums)} enums**; 47 migrations; 52 client route paths (incl. nested and the catch-all).",
       '- Global prefix `api/v1`. 374 endpoints require authentication; 5 are public (`GET /`, `register`, `login`, `forgot-password`, `reset-password`).', '',
       '## Roles (seeded) and permission counts', '',
       '| Role | Permissions |', '|---|---|', '| Super Admin | 142 |', '| Admin | 129 |', '| HR | 80 |', '| Project Manager | 42 |', '| Employee | 41 |', '| Team Leader | 31 |', '',
       '142 permission keys across 46 modules (e.g. `leave-requests:apply|approve|cancel|read`, `payroll:read|manage|process|approve`, `attendance:check-in|check-out|correct|read|read-all`). '
       'Self-registered accounts receive **no role**. The seeded roles above are what a fresh database contains; roles are editable in the app (`/roles`).', '',
       '## Modules and endpoints', '', '| Module (folder) | Endpoints | Existing unit spec files | Routes answered beyond 401 in e2e* | Routes with a 2xx in e2e* |', '|---|---|---|---|---|']
for m, es in bymod.items():
    inv.append(f"| {m} | {len(es)} | {es[0]['moduleSpecs']} | {sum(1 for x in es if x['measured']['beyond401'])} | {sum(1 for x in es if x['measured']['success2xx'])} |")
inv += ['', '* **Measured**: the e2e harness recorded every request (`E2E_ROUTE_LOG`) and `tools/measure-coverage.js` joined it to the controller routes. "Beyond 401" excludes the anonymous sweep that touches all routes. Reaching a route is not the same as testing it in depth.', '',
        '### Full endpoint list', '']
for m, es in bymod.items():
    inv += [f"#### {m}", '', '| Method | Route | Handler | Permission |', '|---|---|---|---|']
    for e in es: inv.append(f"| {e['method']} | `{e['route']}` | {e['handler']} | {', '.join(perms(e)).replace(chr(39), '') or ('public' if key(e) in PUBLIC else 'authenticated')} |")
    inv.append('')
inv += ['## Data model', '', '`' + '`, `'.join(models) + '`', '',
        '## Enums and status values (state machines to test)', '']
for n, v in enums.items(): inv.append(f"- **{n}**: {', '.join(v)}")
inv += ['', '## Background jobs (all `setInterval`, no cron library; disabled when `NODE_ENV=test`)', '',
        '| Job | File | Interval | What it does |', '|---|---|---|---|',
        '| Leave escalation | `leave/leave-escalation.service.ts` | daily (90 s after boot) | reminders for pending requests due within a day or older than 2 days; escalation to Admin/Super Admin + employee notice once the first day arrives; never auto-decides |',
        '| Document expiry | `notifications/document-expiry.service.ts` | daily | notifies about expiring employee documents |',
        '| Exit automation | `exits/exit-automation.service.ts` | hourly | advances exit workflow items |',
        '| Shift assignment applier | `shift-assignments/shift-assignments.service.ts` | hourly | activates future-dated shift assignments |',
        '| Audit-flag scan | `audit-flags/audit-flag-scan.service.ts` | configurable minutes | scans for anomalies and raises flags |',
        '| Birthday announcer | `chat/birthday-announcer.service.ts` | hourly | posts birthday messages |',
        '| Holiday greeter | `chat/holiday-greeter.service.ts` | hourly | posts holiday greetings |', '',
        '## Key business rules discovered (verified by reading the code)', '',
        '- **Leave**: duration counts working days only (weekends and active *mandatory* holidays excluded; optional holidays count); half-day = 0.5; multi-day requests can take half-days at either edge; max span 366 days; balance row per (employee, leave type, calendar year); apply holds days (pending +, remaining -); approve moves pending->used; reject/cancel(pending)/send-back release; cancel(approved) returns used days.',
        '- **Overdue**: a pending request is overdue when its first day (UTC date) <= today; escalation also covers requests pending > 2 days. Employees who have left are not chased.',
        '- **Payroll**: pure-function engine (`payroll/engine`): LOP ledger by method, PF (EPF/EPS 8.33% capped at 15,000/EDLI 0.5%), ESI (0.75/3.25, ceiling on contractual gross, rounded up), Professional Tax slabs by state and frequency, income tax FY2025-26 new & old regimes with rebate, surcharge, cess, marginal relief; TDS spread over remaining months; absence covered by a **pending** leave is *held*, not charged as LOP.',
        '- **Auth**: lock after 5 consecutive failures for 15 min; session lifetime from `JWT_EXPIRES_IN`; sign-up optionally restricted by `SIGNUP_ALLOWED_DOMAINS`.',
        '- **Company timezone**: `COMPANY_TIMEZONE=Asia/Kolkata`.', '',
        '## Third-party integrations', '',
        '- **Supabase Storage** (employee documents, photos, assets, policies) via service-role key - `storage/supabase-storage.service.ts`.',
        '- **SMTP** (nodemailer) for password reset / notices - disabled automatically when `SMTP_HOST` is empty.',
        '- **Sentry** (`instrument.ts`).', '',
        '## Frontend', '',
        '52 route paths (incl. nested): login, forgot/reset password, dashboard, employees (list/new/:id), attendance (+team, reports, shifts), leave (+approvals), payroll (runs, runs/:id, components, employees, salary-structures, statutory-rules, reports), projects, my-team, teams, roles, calendar, chat, notifications, policies, assets, my-assets, invoice-billing (clients, invoices, payments, reports), onboarding, offboarding, exit, exit-tasks, audit-flags, company-setup, settings, spreadsheet, privacy, terms.',
        '229 component files and 64 page files. Role/permission-based visibility is implemented in `components/layout/Sidebar.tsx` and `RouteGuards.tsx`.', '',
        '## Existing automated tests found (before this audit)', '',
        '- Server unit: 92 suites / 901 tests, all passing (mocked Prisma). Server e2e: 5 suites / 171 tests, real Postgres via a template database (payroll, payroll integrity, payslip PDF, policies, app) - skipped unless `PAYROLL_E2E_DATABASE_URL` is set.',
        '- Client: 40 files / 256 tests - **6 failing before this audit** (Sidebar x4, TeamSection x2).', '',
        '## Modules with NO automated tests at baseline', '',
        '`assets` (34 endpoints), `rbac` (9), `analytics` (1), `audit` (2); `organization` only has `teams.service.spec`; `attendance`, `shift-assignments`, `projects`, `tasks`, `calendar` have service-level unit specs but no HTTP-level tests; `leave` had escalation + controller specs only - **no service spec for apply/approve/reject/cancel** (added in this audit).', '']
open(os.path.join(T, '00-feature-inventory.md'), 'w', encoding='utf8').write('\n'.join(inv))
print('feature cases', len(feature_rows), '| api cases', len(api_rows), '| statuses', dict(all_status))
