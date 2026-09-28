# BIGWIGS WorkOS — Differentiation Roadmap

Context: this app already combines HR (attendance, leave, payroll) and
project management (projects/boards/tasks) in one schema, with real RBAC
(`Role` / `Permission` / `RolePermission` / `UserRole`) and an audit trail
(`AuditLog`). Most competing HRMS products (Zoho People, Keka, greytHR,
BambooHR) keep HR and PM in separate tools, so the biggest unique angle
isn't "add another module" — it's **cross-module intelligence**: using data
the system already collects to answer questions competitors can't, because
their attendance data and their project data live in different products.

This doc goes deep on the 4 ideas discussed, grounded in the actual current
schema (`server/prisma/schema.prisma`) and module layout (`server/src/*`),
plus a few smaller bonus ideas at the end.

**Important prerequisite found while researching this:** there is currently
no payroll *processing* engine in `server/src` — only `payroll-reports`,
which reads `PayrollRun` / `PayrollItem` / `PayrollLine` / `Payslip` tables
that nothing in the codebase currently writes to (`seed.ts` doesn't create
any either). Everything in the Payroll admin UI beyond the reports module is
still mock data (see `client/src/lib/payrollMockData.ts`). This matters for
idea #4 below and is called out again there.

---

## Priority summary

| # | Idea | Uniqueness | Effort | Depends on |
|---|------|-----------|--------|------------|
| 1 | Effort-to-Output correlation | High — no mainstream HRM does this | M (MVP) / L (accurate) | none |
| 2 | Cross-module anomaly/trust engine | High — extends an already-designed system | M | Audit Flags backend (not yet built either) |
| 3 | Temporary permission delegation | Medium-High — rare even in enterprise HRM | S | none |
| 4 | What-if payroll/tax simulator | High, but blocked | L | **Payroll processing engine (doesn't exist yet)** |

Suggested build order: **3 → 1 → 2 → (payroll engine) → 4**. Delegation is
cheap and self-contained. Effort-to-output only needs read access to
existing tables. The anomaly engine reuses a contract that's already
designed on the frontend. The simulator is the most valuable long-term but
sits behind a much bigger prerequisite (a real payroll engine), so it
shouldn't be scheduled first.

---

## 1. Effort-to-Output Correlation

### Why it's unique
HR systems track attendance/hours. PM tools track task completion. Nobody
correlates the two per person, per team, over time — because they're
usually different products with different vendors. Here, `WorkSession` and
`Task`/`TaskAssignee` already sit in the same database against the same
`Employee.id`. That join is currently unused.

### Two versions (be honest about accuracy)

**MVP (heuristic, no new tracking, ships fast):**
Correlate daily totals — `SUM(WorkSession.durationMinutes)` for an employee
on a day vs. `COUNT(Task)` where `Task.completedAt` falls on that day and
the employee is in `TaskAssignee`. This is a coarse proxy (task size isn't
weighted, and a task closed today may have been worked on for a week), but
it requires zero new data collection.

**Accurate version (v2):** add explicit per-task time logging:

```prisma
model TaskTimeLog {
  id            String    @id @default(uuid()) @db.Uuid
  taskId        String    @map("task_id") @db.Uuid
  employeeId    String    @map("employee_id") @db.Uuid
  workSessionId String?   @map("work_session_id") @db.Uuid // optional link to an active session
  minutes       Int
  note          String?
  loggedAt      DateTime  @default(now()) @map("logged_at") @db.Timestamptz

  task        Task         @relation(fields: [taskId], references: [id], onDelete: Cascade)
  employee    Employee     @relation(fields: [employeeId], references: [id])
  workSession WorkSession? @relation(fields: [workSessionId], references: [id])

  @@index([taskId])
  @@index([employeeId])
  @@map("task_time_logs")
}
```

A small "log time" action on a task card (reusing the existing `Modal`
component) writes rows here. Over a sprint/month you get real
hours-per-task, not a same-day heuristic.

### Backend
New module `server/src/analytics` (or `insights`), following the
`payroll-reports` pattern (`*.controller.ts` / `*.service.ts` / DTO):

- `GET /analytics/effort-output?employeeId=&teamId=&from=&to=` — self-scoped
  the same way `PayrollReportAccessService` does (own data unless an
  elevated permission is held).
- `GET /analytics/effort-output/summary` — org/team rollup, elevated only.

Response shape: per employee/day/week — `loggedMinutes`, `tasksCompleted`,
`avgMinutesPerTask`, and a simple `signal` enum
(`HEALTHY` / `HOURS_HIGH_OUTPUT_LOW` / `HOURS_LOW_OUTPUT_HIGH` / `NO_DATA`)
computed from a configurable threshold — avoid a black-box "productivity
score"; show the two raw numbers side by side and let the reader judge.

### Frontend
- New page `pages/analytics/EffortOutputPage.tsx` for managers/leads
  (`teams:manage-members` or `project-members:manage` holders), reusing
  `StatTile`, `Card`, `Badge`, and a Recharts scatter/bar combo like
  `PayrollOverviewPage`'s chart.
- A personal variant embedded in the existing dashboard for individual
  employees ("You logged 38h and closed 6 tasks this week") — no
  comparison to peers, self-view only, to avoid it feeling like
  surveillance.

### Risks / tradeoffs
- Easy to misread as a productivity-shaming tool. Frame it as a
  **workload-balance** signal for managers (who's overloaded / who's
  blocked), not a performance score, and never surface team-wide rankings.
  This is a product-ethics decision worth confirming with the user before
  building.
- The MVP heuristic will be noisy for anyone doing meetings/support work
  with few task closures — document that limitation in the UI itself
  (a caption, not a disclaimer buried in docs).

---

## 2. Cross-Module Anomaly / Trust Engine

### Why it's unique
`client/src/lib/auditFlagsMock.ts` already documents a **fully designed**
attendance-anomaly contract (`MISSING_CHECK_OUT`, `DUPLICATE_CHECK_IN`,
`OVERLAPPING_SESSIONS`, etc.) that has no backend yet — the page currently
runs on in-memory mock data. Rather than building that backend narrowly for
attendance only, generalize it once to a shared detection engine and add
leave/payroll flag types. Very few HRMS tools cross-reference leave and
payroll anomalies in one place; most treat them as separate reports someone
has to manually reconcile.

### New flag types to add (beyond the attendance ones already speced)

| Flag | Detection logic | Data source |
|------|------------------|-------------|
| `LOP_NEAR_PAYDAY` | LOP days recorded within N days of `PayrollRun.payDate`, repeated ≥2 months | `PayrollLOP`, `PayrollRun` |
| `LEAVE_WEEKEND_CLUSTER` | ≥3 leave requests in 90 days that start/end adjacent to a weekend or holiday | `LeaveRequest`, `Holiday` |
| `SALARY_REVISION_OUTSIDE_BAND` | New `EmployeeSalary.monthlyGross` outside ±X% of the salary structure's typical range | `EmployeeSalary`, `SalaryStructure` |
| `APPROVAL_SELF_ADJACENT` | Approver and requester share a reporting line in an unusual way (e.g. same-day mutual approvals) | `LeaveApproval`, `Employee.reportingManagerId` |
| `TDS_JUMP` | `PayrollTds.amount` changes >X% month over month without a regime change | `PayrollTds`, `TaxComputation` |

### Backend
Build `server/src/audit-flags` as its own module (the mock file's header
already sketches this): a scheduled/on-demand detection job per flag type,
persisted to a new table so flags have state (open/under review/resolved),
not recomputed on every page load:

```prisma
model AuditFlag {
  id           String    @id @default(uuid()) @db.Uuid
  flagType     String    @map("flag_type") @db.VarChar(50)
  domain       String    @db.VarChar(20) // ATTENDANCE | LEAVE | PAYROLL | APPROVAL
  employeeId   String    @map("employee_id") @db.Uuid
  priority     String    @db.VarChar(10) // HIGH | MEDIUM | LOW
  status       String    @default("OPEN") @db.VarChar(20)
  detectedAt   DateTime  @default(now()) @map("detected_at") @db.Timestamptz
  reason       String
  metadata     Json?
  assignedTo   String?   @map("assigned_to") @db.Uuid
  resolvedAt   DateTime? @map("resolved_at") @db.Timestamptz
  resolutionNote String? @map("resolution_note")

  employee Employee @relation(fields: [employeeId], references: [id])

  @@index([employeeId])
  @@index([domain])
  @@index([status])
  @@map("audit_flags")
}
```

Endpoints match the mock file's suggested contract exactly (it was written
to make this a find-and-replace, not a rewrite):
`GET /audit-flags`, `GET /audit-flags/summary`, `GET /audit-flags/:id`,
`PATCH /audit-flags/:id/status`, `POST /audit-flags/:id/resolve`,
`POST /audit-flags/:id/dismiss`, `POST /audit-flags/:id/assign`.

New permissions in `seed.ts`: `audit-flags:read`, `audit-flags:manage`
(the client currently stands in with `attendance:read-all` — swap that once
these exist).

### Frontend
`AuditFlagsPage.tsx` and `AuditFlagDetailDrawer.tsx` already exist and were
built against this exact shape — add a `domain` filter/tab
(Attendance / Leave / Payroll / Approvals) to the existing filter bar
instead of a new page.

### Effort note
This is "medium" *if* the attendance-only backend gets built first (it
doesn't exist either right now, despite the page existing). If nothing
attendance-side exists yet, budget for both at once rather than twice.

---

## 3. Temporary Permission Delegation

### Why it's unique
The RBAC model here is already more granular than most SMB HRMS (per-action
permissions, not just role tiers), which makes delegation cheap to add and
genuinely useful: e.g. a Team Leader going on leave can hand off task
approvals for exactly 5 days without a permanent role change or an admin
manually editing `UserRole` twice (once to grant, once to remember to
revoke — which is exactly the kind of thing that gets forgotten).

**Honest caveat:** leave approval routing (`LeaveWorkflowStep.approverRoleId`)
is *role*-based, not person-based — if a role has multiple holders, the
workflow already has redundancy and delegation adds less value there. It
matters most where a role effectively has one holder (a specific team's
lead) or where you want to hand off to someone *outside* the normal
hierarchy (a peer covering during leave).

### Data model

```prisma
model PermissionDelegation {
  id            String    @id @default(uuid()) @db.Uuid
  delegatorId   String    @map("delegator_id") @db.Uuid // who is handing off
  delegateId    String    @map("delegate_id") @db.Uuid   // who receives it
  roleId        String?   @map("role_id") @db.Uuid       // delegate the whole role...
  permissionId  String?   @map("permission_id") @db.Uuid // ...or just one permission
  reason        String?
  startsAt      DateTime  @map("starts_at") @db.Timestamptz
  endsAt        DateTime  @map("ends_at") @db.Timestamptz
  revokedAt     DateTime? @map("revoked_at") @db.Timestamptz
  createdAt     DateTime  @default(now()) @map("created_at") @db.Timestamptz

  delegator  User        @relation("DelegationFrom", fields: [delegatorId], references: [id])
  delegate   User        @relation("DelegationTo", fields: [delegateId], references: [id])
  role       Role?       @relation(fields: [roleId], references: [id])
  permission Permission? @relation(fields: [permissionId], references: [id])

  @@index([delegateId])
  @@index([delegatorId])
  @@index([endsAt])
  @@map("permission_delegations")
}
```

A `CHECK` constraint (one of `roleId`/`permissionId` set, not both) mirrors
the pattern already used elsewhere in this schema (see the
`EmployeeDocument` verified-pair comment).

### Backend
`RbacService.getUserPermissionKeys(userId)` (used by `hasPermission` /
`PermissionsGuard` today) is the single choke point — extend it to union in
any permission reachable through an active, non-revoked delegation where
`now() BETWEEN startsAt AND endsAt`. Everything downstream (`@RequirePermissions`
guards, the client's `hasPermission`) keeps working unchanged, since they
just consume the resolved permission set.

New endpoints in `server/src/rbac`:
- `POST /rbac/delegations` — create (only for permissions/roles the
  delegator themselves holds — you can't delegate what you don't have).
- `GET /rbac/delegations?scope=mine|received` 
- `DELETE /rbac/delegations/:id` (revoke early)

New permission: `delegations:manage` (self-serve, no elevated permission
needed to delegate your *own* access — the guard is "can't delegate more
than you hold", enforced in the service, not via RBAC).

### Frontend
Small addition to `RolesPermissionsPage.tsx` / a new
"My Delegations" card on `UserProfileSettingsPage.tsx`: a form (delegate
to, role-or-permission picker, date range, reason) plus a list of
active/past delegations, reusing `Modal`, `Badge` (status: Active/Expired/
Revoked), and `TableFooter`. An expiring-soon banner on the dashboard for
the delegate ("You have delegated access to Leave Approvals until Oct 5").

### Effort
Small — one new table, one service-layer change
(`getUserPermissionKeys`), one small CRUD controller, one settings-page
addition. No new module structure needed.

---

## 4. What-If Payroll / Tax Simulator

### Why it's unique, and the blocker
`TaxComputation` already models the exact fields a simulator needs
(`annualGross`, `exemptions`, `deductions`, `taxableIncome`,
`taxBeforeRebate`, `rebate`, `surcharge`, `cess`, `totalTax`, `monthlyTds`)
for both `OLD` and `NEW` regimes. A slab-based calculator against those
fields, run in-memory against hypothetical inputs instead of committing a
row, is a small amount of *math* — but there is currently **no tax/payroll
calculation service in `server/src` at all**. `payroll-reports` only reads
rows; nothing computes or writes `PayrollItem` / `PayrollTds` /
`TaxComputation` yet, and `seed.ts` doesn't create any either. Building the
simulator well means either:

- (a) build it as a **standalone calculator** that duplicates slab/rebate
  logic independently of a future payroll engine (fast, but you'll
  maintain two copies of tax math later), or
- (b) build the **real payroll calculation engine first** (computing
  `PayrollItem` from `EmployeeSalary` + attendance + `PayrollStatutoryRule`
  + `ProfessionalTaxRule`) as a service, and have the simulator call the
  *same* pure function with hypothetical inputs instead of persisting.

**(b) is the right long-term call** — it also unblocks the entire rest of
the Payroll admin module, which is currently mock data because there's
nothing generating real `PayrollRun`s. This should probably be scoped and
discussed as its own project, not bundled into "add a simulator."

### If scoped as (a) — standalone, ships without the engine
`server/src/payroll-reports` (or a new `payroll-tools` module) gets a pure
function `computeTax(input: { annualGross, regime, declarations }): TaxComputationResult`
extracted so it has no DB side effects, plus:

- `POST /payroll/simulate` — body: hypothetical CTC/regime/declaration
  inputs, self-scoped like the reports module (no elevated permission
  needed for your own numbers). Returns the same shape as
  `TaxComputation` without writing a row.
- Employee-facing: embed in the "Tax Declarations" tab of the new
  `MyPayslipsPage.tsx` self-service page (currently a "coming soon" card —
  natural home for this) — sliders/inputs for rent paid, 80C investments,
  insurance, etc., live-updating projected monthly TDS via the same
  reusable `StatTile`/`Card` components.
- HR-facing: a "simulate a raise" tool on `EmployeeDetailPage.tsx` —
  input a new CTC, see projected net pay and employer cost before
  committing an `EmployeeSalary` change.

### Effort
Large either way. As (a): medium-large (real tax slab logic is genuinely
fiddly — old vs. new regime, surcharge slabs, rebate thresholds change by
FY). As (b): large, but it's foundational work the product needs regardless
of this feature.

---

## Bonus ideas (smaller, lower priority — noted for later)

- **Live presence + current task view.** `UserSession`/`PageVisit`
  already back an online/offline heartbeat (`PRESENCE_INACTIVITY_THRESHOLD_SECONDS`
  in `.env`). Pair that with each employee's current open `WorkSession` and
  any `Task` they're assigned with `startDate <= today <= dueDate` for a
  "who's online and what they're working on right now" team view — cheap
  to build once effort-to-output data plumbing (#1) exists, mostly a new
  read query + a live-updating card grid.
- **Contact-HR is currently a hardcoded phone number** (`tel:+916369925623`
  in `GlobalFooter.tsx` and the new `MyPayslipsPage.tsx`). A lightweight
  "Ask HR" ticket/thread tied to the existing `Communications` nav item
  would remove that hardcoding and give HR a queue instead of a phone line.
- **Audit-log-backed "explain this number" links.** `AuditLog` already
  records `PAYROLL_REPORT_GENERATED` events with metadata. Surfacing "why
  did my TDS change this month" by diffing two `TaxComputation` snapshots
  would be a nice trust-building detail once the payroll engine (idea #4's
  blocker) exists.

---

## Recommended next step

Pick one to scope in detail (data model + API contract + UI wireframe-level
detail + a real implementation plan) rather than building all four at once.
Given effort vs. payoff, **#3 (delegation)** is the fastest concrete win,
and **#1 (effort-to-output, MVP version)** is the strongest "nobody else
does this" story for minimal new infrastructure. #4 is the highest ceiling
but should be discussed as part of a broader "build the real payroll
engine" conversation, not scoped as a standalone feature.
