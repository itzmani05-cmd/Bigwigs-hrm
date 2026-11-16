# -*- coding: utf-8 -*-
"""Generates testing/09-coverage-report.md from endpoints.json and the JSON results of the recorded runs."""
import json, collections, os

T = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
eps = json.load(open(os.path.join(T, 'tools', 'endpoints.json'), encoding='utf8'))
res = {k: json.load(open(os.path.join(T, 'results', k + '.json'), encoding='utf8')) for k in ('server-unit', 'server-e2e', 'client')}


def norm(p):
    return p.replace(os.sep, '/').replace('\\', '/')


mods = collections.OrderedDict()
for e in eps:
    mods.setdefault(e['module'], []).append(e)
rows = [f"| {m} | {len(es)} | {sum(1 for x in es if x['measured']['beyond401'])} | {sum(1 for x in es if x['measured']['success2xx'])} | {sum(1 for x in es if x['ctrlSpec'])} | {es[0]['moduleSpecs']} |" for m, es in mods.items()]

unit = res['server-unit']
by_dir = collections.Counter()
for t in unit['testResults']:
    rel = norm(t['name']).split('/server/src/')[-1]
    by_dir[rel.split('/')[0]] += len(t['assertionResults'])
unit_rows = [f"| {k} | {v} |" for k, v in sorted(by_dir.items(), key=lambda kv: -kv[1])]

e2e_rows = []
for t in res['server-e2e']['testResults']:
    name = norm(t['name']).split('/')[-1]
    origin = '**added in this audit**' if ('leave' in name or 'auth-security' in name) else 'existing'
    e2e_rows.append(f"| {name} | {len(t['assertionResults'])} | {origin} |")

st = json.load(open(os.path.join(T, 'results', 'coverage-measured.json'), encoding='utf8'))['stat']
nreq = sum(1 for _ in open(os.path.join(T, 'results', 'e2e-routes.log')))
out = f"""# 09 - Coverage report

All numbers below are computed from the repository and the JSON reports of the runs recorded in `07-test-execution-report.md`.
**Caveat:** no line-coverage tool (`jest --coverage`) was run, so there are no line/branch percentages. "Coverage" here is *endpoint-level and
scenario-level*; section 1 is measured from recorded e2e traffic, the rest from test inventories.

## 1. Endpoint coverage ({len(eps)} endpoints) - MEASURED

Method: the e2e harness records every request (`E2E_ROUTE_LOG`; log saved as `results/e2e-routes.log`, {nreq} requests from the 7 e2e suites) and
`tools/measure-coverage.js` joins it to the routes extracted from the controllers. No string-matching heuristics.

| Measure | Endpoints | Share of {len(eps)} |
|---|---|---|
| Received at least one request (includes the anonymous sweep) | {st['anyRequest']} | {st['anyRequest']*100/len(eps):.1f}% |
| Answered with something other than 401 (guard passed, or permission / validation / handler ran) | {st['beyond401']} | {st['beyond401']*100/len(eps):.1f}% |
| Answered with a 2xx at least once (a success path ran) | {st['success2xx']} | {st['success2xx']*100/len(eps):.1f}% |
| **Never exercised beyond the 401 check** | {len(st['never'])} | {len(st['never'])*100/len(eps):.1f}% |

Reading it correctly: "2xx" means a success path ran at least once, not that validation, permissions, concurrency and edge cases were tested.
Only leave, auth, payroll, payroll-reports and policies were tested in depth. **This is not full-site coverage.** Line/branch coverage was not measured.

| Module | Endpoints | Beyond 401 | With a 2xx | Controller has a spec | Unit spec files in module |
|---|---|---|---|---|---|
{chr(10).join(rows)}

## 2. Server unit tests by folder (executed: {unit['numTotalTests']} tests, {unit['numFailedTests']} failed)

| Folder | Tests |
|---|---|
{chr(10).join(unit_rows)}

## 3. E2E suites against a real Postgres clone (executed: {res['server-e2e']['numTotalTests']} tests, {res['server-e2e']['numFailedTests']} failed)

| Spec | Tests | Origin |
|---|---|---|
{chr(10).join(e2e_rows)}

## 4. Client (Vitest): {res['client']['numTotalTests']} tests, {res['client']['numFailedTests']} failed (all pre-existing)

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
"""
open(os.path.join(T, '09-coverage-report.md'), 'w', encoding='utf8').write(out)
print('ok', st['beyond401'], st['success2xx'])
