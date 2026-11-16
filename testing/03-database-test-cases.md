# 03 - Database integrity test cases

Facts below were read from `server/prisma/schema.prisma`, the 47 migrations, and the live constraint catalogue of the isolated template database.
Status key: **Verified** = executed in this audit; **Existing** = covered by a pre-existing e2e spec that passed in this audit but not mapped case-by-case; **Not Run** = designed only.
All destructive cases must run on a cloned template database (the e2e harness does this); never on the `.env` database.

## Schema facts
* 97 models, 56 enums. Foreign keys: 39 `onDelete: Cascade`, 8 `SetNull`, 4 `Restrict` (the rest default to restrict/no action).
* 21 composite `@@unique` + 38 single-column `@unique`. Money columns: 71 `Decimal(14,2)` fields.
* **DB-level guards beyond Prisma** (hand-written migrations): non-negative CHECKs (leave balances, attendance minutes, durations), `end >= start` CHECKs (leave, exit/joining dates, tasks, events), and triggers for **payroll finalised-run immutability**, **TDS immutability**, **overtime immutability/consistency**, LOP date within the payroll period, tax-computation/declaration/employee consistency, task hierarchy and break integrity.
* Leave: `leave_balances` has `used/pending/remaining/allocated/carried_forward >= 0` CHECKs; `leave_requests` has `end_date >= start_date` and `duration_days > 0`. There is **no** exclusion constraint preventing overlapping requests (overlap is enforced in application code only - see OBS-008) and no CHECK tying `allocated + carried = used + pending + remaining`.

## Cases

| ID | Area | Scenario | Expected | Status |
|---|---|---|---|---|
| DB-001 | Leave balance | 5 concurrent applications vs 2-day balance (row-lock behaviour) | exactly 2 rows; balance pending 2 remaining 0 | **Verified** (`leave.e2e-spec.ts`; original code produced 4) |
| DB-002 | Leave balance | approve/reject/cancel racing: `used+pending+remaining` conserved | conserved in all 3 rounds | **Verified** |
| DB-003 | Leave approval | unique `(leaveRequestId, approvalLevel)` + double approve | single row | **Verified** |
| DB-004 | Leave balance | negative balance rejected by CHECK even if application code is bypassed (raw `UPDATE ... remaining_days = -1`) | CHECK violation | Not Run (constraint present, confirmed in catalogue; update not attempted) |
| DB-005 | Leave request | `end_date < start_date`, `duration_days <= 0` insert via raw SQL | CHECK violation | Not Run |
| DB-006 | Leave request | overlapping rows for one employee inserted directly | currently **accepted** by DB (no exclusion constraint) | Not Run - documents OBS-008 |
| DB-007 | Payroll | finalised run: `UPDATE`/`DELETE` of run, items, lines, TDS, overtime rejected by triggers | exception | Existing (`payroll-integrity.e2e-spec.ts`, 44 tests) |
| DB-008 | Payroll | unique `(payrollMonth, payrollYear)` run; unique `(payrollRunId, employeeId)` item; duplicate run creation | 409 / constraint | Existing (`payroll.e2e-spec.ts`) |
| DB-009 | Payroll | `PayrollLOP` date outside the run period rejected | trigger error | Existing / Not mapped |
| DB-010 | Payroll | Decimal precision: 14,2 columns store 2dp; calculation rounds before persisting; sum of lines = item totals = run totals | exact equality | Partly existing (`payroll-integrity`); full reconciliation Not Run |
| DB-011 | Attendance | unique `(employeeId, attendanceDate)`; two simultaneous check-ins | one row, second 409 | Not Run |
| DB-012 | Attendance | `late_minutes`, `total_work_minutes` negative rejected | CHECK | Not Run |
| DB-013 | Shifts | `EmployeeShiftAssignment`: changing an employee's shift end-dates the old assignment instead of overwriting it; overlapping assignments for one employee are impossible (constraint or service rule - to be confirmed from `shift-assignments.service.ts`) | history preserved; no overlap | Not Run (**critical**, see TC-SHIF cases) |
| DB-014 | Employee | `exit_date >= joining_date` | CHECK | Not Run |
| DB-015 | Employee | delete employee that has attendance/leave/payroll rows | blocked (restrict) or documented cascade; no orphans | Not Run |
| DB-016 | Cascades | list every `onDelete: Cascade` edge (39) and assert child counts after deleting the parent in a clone DB; confirm none cascades into financial/audit history | no loss of payroll/audit/invoice data | Not Run |
| DB-017 | Orphans | query for rows whose optional FK is NULL where business rules say required (e.g. attendance without employee shift, payroll item without salary) | 0 | Not Run |
| DB-018 | Transactions | failure injected mid-way in `apply()` / `decide()` rolls back balance and request together | no partial write | Not Run (the new code relies on the transaction; a fault-injection test is recommended) |
| DB-019 | Billing | `BillingSequence` produces unique invoice numbers under 20 concurrent creations | unique, gap policy documented | Not Run |
| DB-020 | Billing | `PaymentAllocation` unique `(paymentId, invoiceId)`; allocations never exceed payment or invoice | enforced | Not Run |
| DB-021 | Timestamps | `timestamptz` columns store UTC; `@db.Date` columns (joining date, holiday date) never shift by timezone when read/written from a server in another TZ | same calendar day | Partly (BUG-005 class verified for leave year) |
| DB-022 | Audit | audit log rows are append-only; no endpoint can update/delete | enforced | Not Run |
| DB-023 | Notifications | no unique `(userId,type,entityId)`; concurrent notify duplicates | documents OBS-005 | Not Run |
| DB-024 | Migrations | `prisma migrate deploy` on an empty DB succeeds and the schema matches `schema.prisma` (drift check) | no drift | **Verified (deploy)** - all 47 migrations applied to the template DB; drift check (`migrate diff`) Not Run |
| DB-025 | Seed | `seed.ts` is idempotent; `add-*-setup.js` scripts re-runnable | safe twice | Partly (each run once; re-run Not Run) |

## Recommended DB hardening (from this audit)
1. Add `EXCLUDE USING gist (employee_id WITH =, daterange(start_date, end_date, '[]') WITH &&) WHERE (status IN ('PENDING','APPROVED'))` on `leave_requests` (needs `btree_gist`) - closes OBS-008 for all leave types, including simultaneous requests.
2. Add a unique index or `ON CONFLICT DO NOTHING` path for notifications `(user_id, type, entity_id)` where dedupe is intended (OBS-005).
