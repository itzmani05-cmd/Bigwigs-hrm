# 00 - Feature inventory (discovered from the code, not assumed)

Produced in Phase 1 by reading the repository. Endpoint data is extracted statically (`tools/extract-endpoints.js`); everything else was read from source or the schema.

## Stack & scale

- Frontend: React + TypeScript + Tailwind (Vite), React Query; tests with Vitest + Testing Library; Playwright is a dependency but there are **no Playwright specs** in the repo.
- Backend: NestJS 11 + TypeScript, Prisma 7 (`@prisma/adapter-pg`), PostgreSQL (Supabase in deployed env), JWT in HttpOnly cookie (or Bearer) validated against a server-side `AuthSession` row, permission-based RBAC (`@RequirePermissions` + `PermissionsGuard`), `@nestjs/throttler` (100/min global, 5/min on auth routes), helmet, Sentry.
- **379 HTTP endpoints** in 65 controllers; **97 Prisma models**; **56 enums**; 47 migrations; 52 client route paths (incl. nested and the catch-all).
- Global prefix `api/v1`. 374 endpoints require authentication; 5 are public (`GET /`, `register`, `login`, `forgot-password`, `reset-password`).

## Roles (seeded) and permission counts

| Role | Permissions |
|---|---|
| Super Admin | 142 |
| Admin | 129 |
| HR | 80 |
| Project Manager | 42 |
| Employee | 41 |
| Team Leader | 31 |

142 permission keys across 46 modules (e.g. `leave-requests:apply|approve|cancel|read`, `payroll:read|manage|process|approve`, `attendance:check-in|check-out|correct|read|read-all`). Self-registered accounts receive **no role**. The seeded roles above are what a fresh database contains; roles are editable in the app (`/roles`).

## Modules and endpoints

| Module (folder) | Endpoints | Existing unit spec files | Routes answered beyond 401 in e2e* | Routes with a 2xx in e2e* |
|---|---|---|---|---|
| activity | 6 | 1 | 0 | 0 |
| analytics | 1 | 0 | 1 | 0 |
| app.controller.ts | 1 | 0 | 1 | 1 |
| assets | 34 | 0 | 0 | 0 |
| attendance | 10 | 2 | 0 | 0 |
| audit | 2 | 0 | 1 | 0 |
| audit-flags | 9 | 2 | 1 | 0 |
| auth | 6 | 6 | 6 | 5 |
| bank-details | 7 | 1 | 1 | 0 |
| billing | 36 | 4 | 0 | 0 |
| boards | 6 | 1 | 0 | 0 |
| calendar | 15 | 1 | 0 | 0 |
| chat | 10 | 3 | 0 | 0 |
| checklists | 8 | 5 | 0 | 0 |
| employees | 24 | 7 | 4 | 0 |
| exits | 26 | 10 | 0 | 0 |
| leave | 17 | 3 | 7 | 6 |
| my-team | 2 | 1 | 0 | 0 |
| notifications | 4 | 3 | 0 | 0 |
| organization | 22 | 1 | 0 | 0 |
| payroll | 44 | 7 | 39 | 37 |
| payroll-reports | 15 | 19 | 15 | 15 |
| policies | 6 | 1 | 6 | 6 |
| projects | 12 | 2 | 0 | 0 |
| rbac | 9 | 0 | 4 | 0 |
| shift-assignments | 19 | 2 | 0 | 0 |
| sticky-notes | 5 | 1 | 0 | 0 |
| tasks | 18 | 2 | 0 | 0 |
| work-sessions | 5 | 1 | 0 | 0 |

* **Measured**: the e2e harness recorded every request (`E2E_ROUTE_LOG`) and `tools/measure-coverage.js` joined it to the controller routes. "Beyond 401" excludes the anonymous sweep that touches all routes. Reaching a route is not the same as testing it in depth.

### Full endpoint list

#### activity

| Method | Route | Handler | Permission |
|---|---|---|---|
| POST | `/api/v1/activity/heartbeat` | heartbeat | authenticated |
| GET | `/api/v1/activity/me` | me | activity:read |
| GET | `/api/v1/activity/users/:userId` | userActivity | activity:read |
| GET | `/api/v1/activity/users/:userId/sessions` | sessions | activity:read |
| GET | `/api/v1/presence` | list | activity:read-all |
| GET | `/api/v1/presence/:userId` | get | activity:read |

#### analytics

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/analytics/headcount` | headcount | employees:read |

#### app.controller.ts

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/` | getHello | public |

#### assets

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/asset-requests` | list | asset-requests:review |
| POST | `/api/v1/asset-requests/:id/approve` | approve | asset-requests:review |
| POST | `/api/v1/asset-requests/:id/reject` | reject | asset-requests:review |
| GET | `/api/v1/my-assets` | overview | my-assets:read |
| POST | `/api/v1/my-assets/requests` | createRequest | my-assets:request |
| POST | `/api/v1/my-assets/requests/:id/cancel` | cancelRequest | my-assets:request |
| GET | `/api/v1/asset-categories` | listCategories | assets:read |
| POST | `/api/v1/asset-categories` | createCategory | asset-setup:manage |
| PATCH | `/api/v1/asset-categories/:id` | updateCategory | asset-setup:manage |
| DELETE | `/api/v1/asset-categories/:id` | removeCategory | asset-setup:manage |
| GET | `/api/v1/asset-locations` | listLocations | assets:read |
| POST | `/api/v1/asset-locations` | createLocation | asset-setup:manage |
| PATCH | `/api/v1/asset-locations/:id` | updateLocation | asset-setup:manage |
| DELETE | `/api/v1/asset-locations/:id` | removeLocation | asset-setup:manage |
| GET | `/api/v1/asset-vendors` | listVendors | assets:read |
| POST | `/api/v1/asset-vendors` | createVendor | asset-setup:manage |
| PATCH | `/api/v1/asset-vendors/:id` | updateVendor | asset-setup:manage |
| DELETE | `/api/v1/asset-vendors/:id` | removeVendor | asset-setup:manage |
| GET | `/api/v1/assets` | list | assets:read |
| GET | `/api/v1/assets/filters` | filters | assets:read |
| GET | `/api/v1/assets/assignable-employees` | assignableEmployees | assets:assign |
| GET | `/api/v1/assets/documents/:documentId/download` | downloadDocument | assets:read |
| DELETE | `/api/v1/assets/documents/:documentId` | removeDocument | assets:update |
| GET | `/api/v1/assets/:id` | get | assets:read |
| POST | `/api/v1/assets` | create | assets:create |
| PATCH | `/api/v1/assets/:id` | update | assets:update |
| DELETE | `/api/v1/assets/:id` | remove | assets:delete |
| POST | `/api/v1/assets/:id/assign` | assign | assets:assign |
| POST | `/api/v1/assets/:id/return` | markReturned | assets:assign |
| POST | `/api/v1/assets/:id/maintenance` | startMaintenance | assets:maintain |
| POST | `/api/v1/assets/:id/maintenance/resolve` | resolveMaintenance | assets:maintain |
| POST | `/api/v1/assets/:id/retire` | retire | assets:retire |
| POST | `/api/v1/assets/:id/restore` | restore | assets:retire |
| POST | `/api/v1/assets/:id/documents` | uploadDocument | assets:update |

#### attendance

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/attendance` | list | attendance:read |
| GET | `/api/v1/attendance/report` | report | attendance:read |
| GET | `/api/v1/attendance/daily-summary` | dailySummary | attendance:read |
| POST | `/api/v1/attendance/check-in` | checkIn | attendance:check-in |
| POST | `/api/v1/attendance/check-out` | checkOut | attendance:check-out |
| POST | `/api/v1/attendance/manual` | markForEmployee | attendance:correct |
| GET | `/api/v1/attendance/:attendanceId` | get | attendance:read |
| PATCH | `/api/v1/attendance/:attendanceId` | update | attendance:correct |
| POST | `/api/v1/attendance/:attendanceId/correct` | correctAttendance | attendance:correct |
| GET | `/api/v1/employees/:employeeId/attendance` | list | attendance:read |

#### audit

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/audit-logs` | list | audit-logs:read |
| GET | `/api/v1/audit-logs/:id` | get | audit-logs:read |

#### audit-flags

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/audit-flags` | list | audit-flags:read |
| GET | `/api/v1/audit-flags/summary` | summary | audit-flags:read |
| GET | `/api/v1/audit-flags/filters` | filters | audit-flags:read |
| POST | `/api/v1/audit-flags/scan` | scan | audit-flags:manage |
| GET | `/api/v1/audit-flags/:id` | get | audit-flags:read |
| PATCH | `/api/v1/audit-flags/:id/status` | setStatus | audit-flags:manage |
| POST | `/api/v1/audit-flags/:id/resolve` | resolve | audit-flags:manage |
| POST | `/api/v1/audit-flags/:id/dismiss` | dismiss | audit-flags:manage |
| POST | `/api/v1/audit-flags/:id/assign` | assign | audit-flags:manage |

#### auth

| Method | Route | Handler | Permission |
|---|---|---|---|
| POST | `/api/v1/auth/register` | register | public |
| POST | `/api/v1/auth/login` | login | public |
| POST | `/api/v1/auth/logout` | logout | authenticated |
| GET | `/api/v1/auth/me` | me | authenticated |
| POST | `/api/v1/auth/forgot-password` | forgotPassword | public |
| POST | `/api/v1/auth/reset-password` | resetPassword | public |

#### bank-details

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/bank-detail-requests` | list | employee-bank-details:approve |
| GET | `/api/v1/bank-detail-requests/:id/reveal` | reveal | employee-bank-details:approve |
| POST | `/api/v1/bank-detail-requests/:id/approve` | approve | employee-bank-details:approve |
| POST | `/api/v1/bank-detail-requests/:id/reject` | reject | employee-bank-details:approve |
| GET | `/api/v1/employees/:employeeId/bank-details` | get | employee-bank-details:read |
| POST | `/api/v1/employees/:employeeId/bank-details/change-requests` | requestChange | employee-bank-details:update |
| DELETE | `/api/v1/employees/:employeeId/bank-details/change-requests/:requestId` | cancel | employee-bank-details:update |

#### billing

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/client-industries` | list | clients:read |
| POST | `/api/v1/client-industries` | create | client-industries:manage |
| PATCH | `/api/v1/client-industries/:id` | update | client-industries:manage |
| DELETE | `/api/v1/client-industries/:id` | remove | client-industries:manage |
| GET | `/api/v1/clients` | list | clients:read |
| GET | `/api/v1/clients/filters` | filters | clients:read |
| GET | `/api/v1/clients/:id` | get | clients:read |
| POST | `/api/v1/clients` | create | clients:create |
| PATCH | `/api/v1/clients/:id` | update | clients:update |
| DELETE | `/api/v1/clients/:id` | remove | clients:delete |
| GET | `/api/v1/invoices` | list | invoices:read |
| GET | `/api/v1/invoices/export` | export | invoices:read |
| GET | `/api/v1/invoices/:idOrNo` | get | invoices:read |
| GET | `/api/v1/invoices/:idOrNo/activity` | activity | invoices:read |
| GET | `/api/v1/invoices/:idOrNo/pdf` | pdf | invoices:read |
| POST | `/api/v1/invoices` | create | invoices:create |
| PATCH | `/api/v1/invoices/:idOrNo` | update | invoices:update |
| POST | `/api/v1/invoices/:idOrNo/send` | send | invoices:send |
| POST | `/api/v1/invoices/:idOrNo/cancel` | cancel | invoices:cancel |
| DELETE | `/api/v1/invoices/:idOrNo` | remove | invoices:delete |
| GET | `/api/v1/payments` | list | payments:read |
| GET | `/api/v1/payments/export` | export | payments:read |
| GET | `/api/v1/payments/open-invoices/:clientId` | openInvoices | payments:create |
| GET | `/api/v1/payments/:idOrNo` | get | payments:read |
| POST | `/api/v1/payments` | create | payments:create |
| PATCH | `/api/v1/payments/:idOrNo` | update | payments:update |
| DELETE | `/api/v1/payments/:idOrNo` | remove | payments:delete |
| GET | `/api/v1/billing/reports/overview` | overview | billing-reports:read |
| GET | `/api/v1/billing/reports/summary` | summary | billing-reports:read |
| GET | `/api/v1/billing/reports/revenue-trend` | trend | billing-reports:read |
| GET | `/api/v1/billing/reports/status-breakdown` | statusBreakdown | billing-reports:read |
| GET | `/api/v1/billing/reports/revenue-by-client` | byClient | billing-reports:read |
| GET | `/api/v1/billing/reports/revenue-by-project` | byProject | billing-reports:read |
| GET | `/api/v1/billing/reports/aging` | aging | billing-reports:read |
| GET | `/api/v1/billing/reports/upcoming-dues` | upcomingDues | billing-reports:read |
| GET | `/api/v1/billing/reports/export` | export | billing-reports:read |

#### boards

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/boards/:boardId/groups` | list | board-groups:read |
| POST | `/api/v1/boards/:boardId/groups` | create | board-groups:manage |
| PATCH | `/api/v1/boards/:boardId/groups/reorder` | reorder | board-groups:manage |
| PATCH | `/api/v1/groups/:groupId` | update | board-groups:manage |
| DELETE | `/api/v1/groups/:groupId` | remove | board-groups:manage |
| GET | `/api/v1/projects/:projectId/task-board` | taskBoard | tasks:read |

#### calendar

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/calendar` | getCombined | calendar:read |
| GET | `/api/v1/calendar/birthdays` | getBirthdays | calendar:read |
| GET | `/api/v1/employees/:employeeId/calendar` | getForEmployee | calendar:read |
| GET | `/api/v1/events` | list | events:read |
| GET | `/api/v1/events/:id` | get | events:read |
| POST | `/api/v1/events` | create | events:create |
| PATCH | `/api/v1/events/:id` | update | events:update |
| DELETE | `/api/v1/events/:id` | remove | events:delete |
| GET | `/api/v1/events/:eventId/attendees` | listAttendees | events:read |
| POST | `/api/v1/events/:eventId/attendees` | addAttendee | events:manage-attendees |
| DELETE | `/api/v1/events/:eventId/attendees/:employeeId` | removeAttendee | events:manage-attendees |
| GET | `/api/v1/holidays` | list | holidays:read |
| POST | `/api/v1/holidays` | create | holidays:create |
| PATCH | `/api/v1/holidays/:id` | update | holidays:update |
| DELETE | `/api/v1/holidays/:id` | remove | holidays:delete |

#### chat

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/chat/channels` | listChannels | chat:read |
| GET | `/api/v1/chat/unread` | unread | chat:read |
| GET | `/api/v1/chat/channels/company` | companyChannel | chat:read |
| GET | `/api/v1/chat/projects/:projectId/channel` | projectChannel | chat:read |
| GET | `/api/v1/chat/channels/:channelId` | channel | chat:read |
| GET | `/api/v1/chat/channels/:channelId/messages` | listMessages | chat:read |
| POST | `/api/v1/chat/channels/:channelId/messages` | send | chat:read, chat:post |
| POST | `/api/v1/chat/channels/:channelId/read` | markRead | chat:read |
| PATCH | `/api/v1/chat/messages/:messageId` | update | chat:read, chat:post |
| DELETE | `/api/v1/chat/messages/:messageId` | remove | chat:read |

#### checklists

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/checklists/mine` | mine | authenticated |
| PATCH | `/api/v1/checklists/mine/items/:itemId` | updateOwnItem | authenticated |
| GET | `/api/v1/checklists` | list | checklists:read |
| GET | `/api/v1/checklist-templates` | listTemplates | checklists:manage |
| PUT | `/api/v1/checklist-templates/:id/items` | replaceTemplateItems | checklists:manage |
| GET | `/api/v1/employees/:employeeId/checklists/:type` | get | checklists:read |
| POST | `/api/v1/employees/:employeeId/checklists/:type/start` | start | checklists:manage |
| PATCH | `/api/v1/checklist-items/:itemId` | updateItem | checklists:update |

#### employees

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/employees/:employeeId/documents` | list | employee-documents:read |
| POST | `/api/v1/employees/:employeeId/documents` | create | employee-documents:create |
| GET | `/api/v1/employees/:employeeId/documents/:documentId/url` | getFileUrl | employee-documents:read |
| PATCH | `/api/v1/employees/:employeeId/documents/:documentId/verify` | verify | employee-documents:verify |
| DELETE | `/api/v1/employees/:employeeId/documents/:documentId` | remove | authenticated |
| GET | `/api/v1/employees/:employeeId/emergency-contacts` | list | employee-emergency-contacts:read |
| POST | `/api/v1/employees/:employeeId/emergency-contacts` | create | employee-emergency-contacts:create |
| PATCH | `/api/v1/employees/:employeeId/emergency-contacts/:contactId` | update | employee-emergency-contacts:update |
| DELETE | `/api/v1/employees/:employeeId/emergency-contacts/:contactId` | remove | employee-emergency-contacts:delete |
| GET | `/api/v1/employees/:employeeId/photo` | get | authenticated |
| POST | `/api/v1/employees/:employeeId/photo` | upload | authenticated |
| DELETE | `/api/v1/employees/:employeeId/photo` | remove | authenticated |
| GET | `/api/v1/employees/:employeeId/projects` | get | authenticated |
| GET | `/api/v1/employees/:employeeId/team` | get | authenticated |
| GET | `/api/v1/employees/:employeeId/timeline` | get | authenticated |
| GET | `/api/v1/employees` | list | employees:read |
| GET | `/api/v1/employees/assignable-roles` | listAssignableRoles | employees:create |
| GET | `/api/v1/employees/:employeeId` | get | employees:read |
| POST | `/api/v1/employees` | create | employees:create |
| PATCH | `/api/v1/employees/:employeeId` | update | employees:update |
| PATCH | `/api/v1/employees/:employeeId/activate` | activate | employees:activate |
| PATCH | `/api/v1/employees/:employeeId/deactivate` | deactivate | employees:deactivate |
| GET | `/api/v1/employees/:employeeId/personal-info` | get | employee-personal-info:read |
| PUT | `/api/v1/employees/:employeeId/personal-info` | upsert | employee-personal-info:update |

#### exits

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/exits` | list | exit:manage |
| GET | `/api/v1/exits/mine` | mine | exit:submit |
| GET | `/api/v1/exits/tasks` | tasks | exit:submit |
| PATCH | `/api/v1/exits/tasks/:itemId` | setTaskStatus | exit:submit |
| GET | `/api/v1/exits/team` | team | exit:submit |
| GET | `/api/v1/exits/:id` | get | exit:submit |
| POST | `/api/v1/exits` | submit | exit:submit |
| POST | `/api/v1/exits/:id/manager-approve` | managerApprove | exit:submit |
| POST | `/api/v1/exits/:id/approve` | approve | exit:manage |
| POST | `/api/v1/exits/:id/reject` | reject | exit:submit |
| POST | `/api/v1/exits/:id/withdraw` | withdraw | exit:submit |
| GET | `/api/v1/exits/:id/handover` | handoverPreview | exit:manage |
| POST | `/api/v1/exits/:id/handover` | handoverTo | exit:manage |
| POST | `/api/v1/exits/:id/revoke-access` | revokeAccess | exit:manage |
| POST | `/api/v1/exits/:id/close` | close | exit:manage |
| GET | `/api/v1/exits/:id/letters` | list | exit:manage |
| POST | `/api/v1/exits/:id/letters/:type` | issue | exit:manage |
| GET | `/api/v1/exits/:id/letters/:type/pdf` | pdf | exit:manage |
| GET | `/api/v1/exits/:id/settlement` | get | exit:manage |
| POST | `/api/v1/exits/:id/settlement` | generate | exit:manage |
| POST | `/api/v1/exits/:id/settlement/recalculate` | recalculate | exit:manage |
| POST | `/api/v1/exits/:id/settlement/lines` | addLine | exit:manage |
| PATCH | `/api/v1/exits/settlement-lines/:lineId` | updateLine | exit:manage |
| DELETE | `/api/v1/exits/settlement-lines/:lineId` | removeLine | exit:manage |
| POST | `/api/v1/exits/:id/settlement/approve` | approve | exit:manage |
| POST | `/api/v1/exits/:id/settlement/pay` | markPaid | exit:manage |

#### leave

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/employees/:employeeId/leave-balances` | list | leave-balances:read |
| POST | `/api/v1/employees/:employeeId/leave-balances` | create | leave-balances:create |
| PATCH | `/api/v1/employees/:employeeId/leave-balances/:balanceId` | update | leave-balances:update |
| POST | `/api/v1/leave-requests` | apply | leave-requests:apply |
| GET | `/api/v1/leave-requests` | list | leave-requests:read |
| GET | `/api/v1/leave-requests/me` | listMine | leave-requests:apply |
| GET | `/api/v1/leave-requests/pending-approvals` | pendingApprovals | leave-requests:approve |
| GET | `/api/v1/leave-requests/:id` | get | leave-requests:read |
| PATCH | `/api/v1/leave-requests/:id/cancel` | cancel | leave-requests:cancel |
| POST | `/api/v1/leave-requests/:id/approve` | approve | leave-requests:approve |
| POST | `/api/v1/leave-requests/:id/reject` | reject | leave-requests:approve |
| POST | `/api/v1/leave-requests/:id/send-back` | sendBack | leave-requests:approve |
| GET | `/api/v1/leave-types` | list | leave-types:read |
| GET | `/api/v1/leave-types/:id` | get | leave-types:read |
| POST | `/api/v1/leave-types` | create | leave-types:create |
| PATCH | `/api/v1/leave-types/:id` | update | leave-types:update |
| DELETE | `/api/v1/leave-types/:id` | remove | leave-types:delete |

#### my-team

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/my-team` | overview | teams:read |
| GET | `/api/v1/my-team/projects` | projects | projects:read |

#### notifications

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/notifications` | list | authenticated |
| GET | `/api/v1/notifications/unread-count` | unreadCount | authenticated |
| POST | `/api/v1/notifications/read-all` | markAllRead | authenticated |
| POST | `/api/v1/notifications/:id/read` | markRead | authenticated |

#### organization

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/departments` | list | departments:read |
| GET | `/api/v1/departments/:id` | get | departments:read |
| POST | `/api/v1/departments` | create | departments:create |
| PATCH | `/api/v1/departments/:id` | update | departments:update |
| DELETE | `/api/v1/departments/:id` | remove | departments:delete |
| GET | `/api/v1/designations` | list | designations:read |
| GET | `/api/v1/designations/:id` | get | designations:read |
| POST | `/api/v1/designations` | create | designations:create |
| PATCH | `/api/v1/designations/:id` | update | designations:update |
| DELETE | `/api/v1/designations/:id` | remove | designations:delete |
| GET | `/api/v1/shifts` | list | shifts:read |
| GET | `/api/v1/shifts/:id` | get | shifts:read |
| POST | `/api/v1/shifts` | create | shifts:create |
| PATCH | `/api/v1/shifts/:id` | update | shifts:update |
| DELETE | `/api/v1/shifts/:id` | remove | shifts:delete |
| GET | `/api/v1/teams` | list | teams:read |
| GET | `/api/v1/teams/:id` | get | teams:read |
| POST | `/api/v1/teams` | create | teams:create |
| PATCH | `/api/v1/teams/:id` | update | teams:update |
| GET | `/api/v1/teams/:teamId/members` | listMembers | teams:read |
| POST | `/api/v1/teams/:teamId/members` | addMember | teams:manage-members |
| DELETE | `/api/v1/teams/:teamId/members/:employeeId` | removeMember | teams:manage-members |

#### payroll

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/payroll/employees` | list | PAYROLL_READ |
| GET | `/api/v1/payroll/employees/:employeeId` | get | PAYROLL_READ |
| POST | `/api/v1/payroll/employees/:employeeId/salary` | assign | PAYROLL_MANAGE |
| POST | `/api/v1/payroll/employees/:employeeId/salary/end` | endSalary | PAYROLL_MANAGE |
| DELETE | `/api/v1/payroll/employees/:employeeId/salary/:salaryId` | removeSalary | PAYROLL_MANAGE |
| GET | `/api/v1/payroll/overview` | getOverview | PAYROLL_READ |
| GET | `/api/v1/payroll/analytics` | getAnalytics | PAYROLL_READ |
| GET | `/api/v1/payroll/runs` | list | PAYROLL_READ |
| GET | `/api/v1/payroll/runs/:id` | get | PAYROLL_READ |
| GET | `/api/v1/payroll/runs/:id/export` | export | PAYROLL_READ |
| GET | `/api/v1/payroll/runs/:id/items` | items | PAYROLL_READ |
| GET | `/api/v1/payroll/runs/:id/items/:itemId` | item | PAYROLL_READ |
| POST | `/api/v1/payroll/runs` | create | PAYROLL_PROCESS |
| PATCH | `/api/v1/payroll/runs/:id` | update | PAYROLL_PROCESS |
| DELETE | `/api/v1/payroll/runs/:id` | remove | PAYROLL_PROCESS |
| POST | `/api/v1/payroll/runs/:id/calculate` | calculate | PAYROLL_PROCESS |
| POST | `/api/v1/payroll/runs/:id/cancel` | cancel | PAYROLL_PROCESS |
| POST | `/api/v1/payroll/runs/:id/approve` | approve | PAYROLL_APPROVE |
| POST | `/api/v1/payroll/runs/:id/reopen` | reopen | PAYROLL_APPROVE |
| POST | `/api/v1/payroll/runs/:id/finalize` | finalize | PAYROLL_APPROVE |
| POST | `/api/v1/payroll/runs/:id/items/:itemId/hold` | hold | PAYROLL_PROCESS |
| POST | `/api/v1/payroll/runs/:id/items/:itemId/release` | release | PAYROLL_PROCESS |
| POST | `/api/v1/payroll/runs/:id/items/:itemId/adjustments` | addAdjustment | PAYROLL_PROCESS |
| DELETE | `/api/v1/payroll/runs/:id/items/:itemId/adjustments/:adjustmentId` | removeAdjustment | PAYROLL_PROCESS |
| POST | `/api/v1/payroll/runs/:id/payments/mark-paid` | markPaid | PAYROLL_APPROVE |
| POST | `/api/v1/payroll/runs/:id/payments/:paymentId/fail` | failPayment | PAYROLL_APPROVE |
| POST | `/api/v1/payroll/runs/:id/payslips/publish` | publishPayslips | PAYROLL_APPROVE |
| GET | `/api/v1/payroll/components` | listComponents | PAYROLL_READ |
| POST | `/api/v1/payroll/components` | createComponent | PAYROLL_MANAGE |
| PATCH | `/api/v1/payroll/components/:id` | updateComponent | PAYROLL_MANAGE |
| DELETE | `/api/v1/payroll/components/:id` | removeComponent | PAYROLL_MANAGE |
| GET | `/api/v1/payroll/salary-structures` | listStructures | PAYROLL_READ |
| GET | `/api/v1/payroll/salary-structures/:id` | getStructure | PAYROLL_READ |
| GET | `/api/v1/payroll/salary-structures/:id/preview` | previewStructure | PAYROLL_READ |
| POST | `/api/v1/payroll/salary-structures` | createStructure | PAYROLL_MANAGE |
| PATCH | `/api/v1/payroll/salary-structures/:id` | updateStructure | PAYROLL_MANAGE |
| DELETE | `/api/v1/payroll/salary-structures/:id` | removeStructure | PAYROLL_MANAGE |
| GET | `/api/v1/payroll/statutory-rules` | listRules | PAYROLL_READ |
| POST | `/api/v1/payroll/statutory-rules` | createRule | PAYROLL_MANAGE |
| PATCH | `/api/v1/payroll/statutory-rules/:id` | updateRule | PAYROLL_MANAGE |
| DELETE | `/api/v1/payroll/statutory-rules/:id` | removeRule | PAYROLL_MANAGE |
| POST | `/api/v1/payroll/professional-tax-rules` | createProfessionalTaxRule | PAYROLL_MANAGE |
| PATCH | `/api/v1/payroll/professional-tax-rules/:id` | updateProfessionalTaxRule | PAYROLL_MANAGE |
| DELETE | `/api/v1/payroll/professional-tax-rules/:id` | removeProfessionalTaxRule | PAYROLL_MANAGE |

#### payroll-reports

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/payroll/reports/types` | getTypes | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/summary` | getSummary | PAYROLL_REPORTS_READ_ALL_PERMISSION |
| GET | `/api/v1/payroll/reports/payroll-register` | payrollRegister | PAYROLL_REPORTS_READ_ALL_PERMISSION |
| GET | `/api/v1/payroll/reports/payslips` | payslips | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/payslips/:payrollItemId/pdf` | payslipPdfFile | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/employee-salary-summary` | employeeSalarySummary | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/department-payroll` | departmentPayroll | PAYROLL_REPORTS_READ_ALL_PERMISSION |
| GET | `/api/v1/payroll/reports/bank-transfer` | bankTransfer | PAYROLL_REPORTS_READ_ALL_PERMISSION |
| GET | `/api/v1/payroll/reports/pf` | pf | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/esi` | esi | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/professional-tax` | professionalTax | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/tds` | tds | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/ctc` | ctc | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/employee-loans` | employeeLoans | PAYROLL_REPORTS_READ_PERMISSION |
| GET | `/api/v1/payroll/reports/leave-lop` | leaveLop | PAYROLL_REPORTS_READ_PERMISSION |

#### policies

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/policies` | list | policies:read |
| GET | `/api/v1/policies/categories` | categories | policies:read |
| GET | `/api/v1/policies/:id/url` | url | policies:read |
| POST | `/api/v1/policies` | create | policies:manage |
| PATCH | `/api/v1/policies/:id` | update | policies:manage |
| DELETE | `/api/v1/policies/:id` | remove | policies:manage |

#### projects

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/projects/:projectId/members` | list | project-members:read |
| POST | `/api/v1/projects/:projectId/members` | add | project-members:manage |
| PATCH | `/api/v1/projects/:projectId/members/:memberId` | updateRole | project-members:manage |
| DELETE | `/api/v1/projects/:projectId/members/:memberId` | remove | project-members:manage |
| GET | `/api/v1/projects` | list | projects:read |
| GET | `/api/v1/projects/:id/summary` | summary | projects:read |
| GET | `/api/v1/projects/:id/sheet` | getSheet | projects:read |
| PUT | `/api/v1/projects/:id/sheet` | saveSheet | projects:read |
| GET | `/api/v1/projects/:id` | get | projects:read |
| POST | `/api/v1/projects` | create | projects:create |
| PATCH | `/api/v1/projects/:id` | update | projects:update |
| DELETE | `/api/v1/projects/:id` | remove | projects:delete |

#### rbac

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/permissions` | list | permissions:read |
| GET | `/api/v1/roles` | list | roles:read |
| GET | `/api/v1/roles/:id` | get | roles:read |
| POST | `/api/v1/roles` | create | roles:create |
| PATCH | `/api/v1/roles/:id` | update | roles:update |
| DELETE | `/api/v1/roles/:id` | remove | roles:delete |
| GET | `/api/v1/users/:userId/roles` | list | user-roles:assign |
| POST | `/api/v1/users/:userId/roles` | assign | user-roles:assign |
| DELETE | `/api/v1/users/:userId/roles/:roleId` | remove | user-roles:remove |

#### shift-assignments

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/shifts/:shiftId/roster` | roster | shifts:read |
| GET | `/api/v1/employees/:employeeId/shift-assignments` | history | shifts:read |
| POST | `/api/v1/employees/:employeeId/shift-assignments` | assign | shifts:update |
| DELETE | `/api/v1/shift-assignments/:id` | cancel | shifts:update |
| POST | `/api/v1/shift-assignments/bulk` | bulkAssign | shifts:update |
| GET | `/api/v1/shift-rotations` | listRotations | shifts:read |
| POST | `/api/v1/shift-rotations` | createRotation | shifts:update |
| PATCH | `/api/v1/shift-rotations/:id` | updateRotation | shifts:update |
| DELETE | `/api/v1/shift-rotations/:id` | removeRotation | shifts:update |
| POST | `/api/v1/shift-rotations/:id/apply` | applyRotation | shifts:update |
| GET | `/api/v1/shift-assignments/mine` | mySchedule | authenticated |
| GET | `/api/v1/shift-requests/shifts` | shifts | authenticated |
| GET | `/api/v1/shift-requests/colleagues` | colleagues | authenticated |
| GET | `/api/v1/shift-requests/mine` | myRequests | authenticated |
| GET | `/api/v1/shift-requests/approvals` | approvals | authenticated |
| POST | `/api/v1/shift-requests` | createRequest | authenticated |
| POST | `/api/v1/shift-requests/:id/partner` | respondToSwap | authenticated |
| POST | `/api/v1/shift-requests/:id/decision` | decide | authenticated |
| POST | `/api/v1/shift-requests/:id/cancel` | cancelRequest | authenticated |

#### sticky-notes

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/sticky-notes` | list | authenticated |
| POST | `/api/v1/sticky-notes` | create | authenticated |
| POST | `/api/v1/sticky-notes/import` | import | authenticated |
| PATCH | `/api/v1/sticky-notes/:id` | update | authenticated |
| DELETE | `/api/v1/sticky-notes/:id` | remove | authenticated |

#### tasks

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/tasks/:taskId/assignees` | list | task-assignees:read |
| POST | `/api/v1/tasks/:taskId/assignees` | add | task-assignees:manage |
| DELETE | `/api/v1/tasks/:taskId/assignees/:userId` | remove | task-assignees:manage |
| GET | `/api/v1/tasks/:taskId/attachments` | list | task-attachments:read |
| POST | `/api/v1/tasks/:taskId/attachments` | create | task-attachments:create |
| GET | `/api/v1/attachments/:attachmentId/download` | download | task-attachments:read |
| DELETE | `/api/v1/attachments/:attachmentId` | remove | task-attachments:delete |
| GET | `/api/v1/tasks/:taskId/comments` | list | task-comments:read |
| POST | `/api/v1/tasks/:taskId/comments` | create | task-comments:create |
| PATCH | `/api/v1/comments/:commentId` | update | task-comments:create |
| DELETE | `/api/v1/comments/:commentId` | remove | task-comments:create |
| GET | `/api/v1/boards/:boardId/tasks` | list | tasks:read |
| POST | `/api/v1/boards/:boardId/tasks` | create | tasks:create |
| GET | `/api/v1/tasks/:taskId` | get | tasks:read |
| PATCH | `/api/v1/tasks/:taskId` | update | tasks:update |
| DELETE | `/api/v1/tasks/:taskId` | remove | tasks:delete |
| PATCH | `/api/v1/tasks/:taskId/move` | move | tasks:update |
| PATCH | `/api/v1/tasks/:taskId/reorder` | reorder | tasks:update |

#### work-sessions

| Method | Route | Handler | Permission |
|---|---|---|---|
| GET | `/api/v1/attendance/:attendanceId/sessions` | list | work-sessions:read |
| POST | `/api/v1/attendance/:attendanceId/sessions` | start | work-sessions:manage |
| GET | `/api/v1/work-sessions/:sessionId` | get | work-sessions:read |
| PATCH | `/api/v1/work-sessions/:sessionId` | update | work-sessions:manage |
| POST | `/api/v1/work-sessions/:sessionId/end` | end | work-sessions:manage |

## Data model

`Role`, `Permission`, `User`, `UserRole`, `RolePermission`, `AuthSession`, `PasswordResetToken`, `Department`, `Designation`, `Shift`, `EmployeeShiftAssignment`, `ShiftRotation`, `ShiftRotationWeek`, `ShiftChangeRequest`, `Employee`, `Team`, `TeamMember`, `EmployeePersonalInfo`, `EmployeeEmergencyContact`, `EmployeeDocument`, `Attendance`, `WorkSession`, `Break`, `UserSession`, `PageVisit`, `LeaveType`, `LeaveBalance`, `LeaveWorkflow`, `LeaveWorkflowStep`, `LeaveRequest`, `LeaveApproval`, `Holiday`, `Event`, `EventAttendee`, `AuditLog`, `Project`, `ProjectSheet`, `ProjectMember`, `ProjectTarget`, `Board`, `BoardGroup`, `Task`, `TaskAssignee`, `TaskComment`, `TaskAttachment`, `SalaryComponent`, `SalaryStructure`, `SalaryStructureComponent`, `EmployeeSalary`, `EmployeeSalaryComponent`, `PayrollRun`, `PayrollItem`, `PayrollLine`, `PayrollLOP`, `PayrollAdjustment`, `StatutoryContribution`, `TaxDeclaration`, `TaxComputation`, `PayrollTds`, `ProfessionalTaxRule`, `PayrollStatutoryRule`, `Payslip`, `PayrollOvertime`, `PayrollPayment`, `AssetCategory`, `AssetLocation`, `AssetVendor`, `Asset`, `AssetAssignment`, `AssetMaintenance`, `AssetRequest`, `AssetDocument`, `ClientIndustry`, `Client`, `Invoice`, `InvoiceItem`, `Payment`, `PaymentAllocation`, `BillingSequence`, `ChatChannel`, `ChatMessage`, `ChatReadState`, `AuditFlag`, `AuditFlagEvent`, `StickyNote`, `PolicyDocument`, `Notification`, `ChecklistTemplate`, `ChecklistTemplateItem`, `EmployeeChecklist`, `EmployeeChecklistItem`, `EmployeeExit`, `FinalSettlement`, `FinalSettlementLine`, `ExitLetter`, `EmployeeBankDetail`, `BankDetailChangeRequest`

## Enums and status values (state machines to test)

- **EmploymentStatus**: ACTIVE, INACTIVE, TERMINATED, ON_LEAVE
- **EmploymentType**: FULL_TIME, PART_TIME, CONTRACT, INTERN
- **AttendanceStatus**: PRESENT, LATE, EARLY_CHECKOUT, ABSENT
- **AttendanceSource**: WEB, MOBILE, BIOMETRIC
- **HolidayType**: NATIONAL, PUBLIC, RESTRICTED, COMPANY
- **HalfDayType**: FIRST_HALF, SECOND_HALF
- **LeaveStatus**: PENDING, APPROVED, REJECTED, CANCELLED, SENT_BACK
- **UserSessionStatus**: ACTIVE, ENDED
- **ProjectStatus**: PLANNING, ACTIVE, ON_HOLD, COMPLETED, CANCELLED
- **Priority**: LOW, MEDIUM, HIGH, URGENT
- **ProjectMemberRole**: OWNER, MANAGER, MEMBER, VIEWER
- **ProjectTargetStatus**: IN_PROGRESS, AT_RISK, COMPLETED
- **PayrollRunStatus**: DRAFT, CALCULATED, APPROVED, FINALIZED, CANCELLED
- **PayrollItemStatus**: DRAFT, CALCULATED, HOLD, PAID, CANCELLED
- **SalaryComponentType**: EARNING, DEDUCTION, EMPLOYER_CONTRIBUTION, REIMBURSEMENT
- **SalaryCalculationType**: FIXED, PERCENTAGE_OF_BASIC, PERCENTAGE_OF_GROSS, PERCENTAGE_OF_COMPONENT, BALANCE, MANUAL
- **PayrollLineType**: EARNING, DEDUCTION, EMPLOYER_CONTRIBUTION, REIMBURSEMENT, STATUTORY, ADJUSTMENT
- **LOPCalculationMethod**: CALENDAR_DAYS, WORKING_DAYS, FIXED_30_DAYS
- **LOPSource**: ABSENCE, UNPAID_LEAVE, HALF_DAY, ATTENDANCE, MANUAL
- **StatutoryType**: PF, ESI, PROFESSIONAL_TAX, TDS, OTHER
- **ContributionSide**: EMPLOYEE, EMPLOYER
- **TaxRegime**: OLD, NEW
- **TaxDeclarationStatus**: DRAFT, SUBMITTED, VERIFIED, REJECTED
- **TaxComputationStatus**: DRAFT, CALCULATED, FINALIZED
- **PayrollAdjustmentType**: ARREAR, RECOVERY, BONUS, INCENTIVE, OVERTIME, REIMBURSEMENT, ADVANCE, LOAN, OTHER
- **PayrollAdjustmentStatus**: DRAFT, APPROVED, APPLIED, CANCELLED
- **PayslipStatus**: GENERATED, PUBLISHED, REGENERATED, CANCELLED
- **PayrollPaymentMethod**: BANK_TRANSFER, CHEQUE, CASH, UPI, OTHER
- **PayrollPaymentStatus**: PENDING, PROCESSING, PAID, FAILED, REVERSED
- **ShiftChangeType**: CHANGE, SWAP
- **ShiftChangeStatus**: PENDING_PARTNER, PENDING_APPROVAL, APPROVED, REJECTED, CANCELLED
- **AssetStatus**: IN_STOCK, ASSIGNED, UNDER_MAINTENANCE, RETIRED
- **AssetCondition**: NEW, GOOD, FAIR, POOR, DAMAGED
- **AssetMaintenanceStatus**: REPORTED, IN_PROGRESS, RESOLVED, CANCELLED
- **AssetRequestType**: NEW_ASSET, REPORT_ISSUE, REPLACEMENT, RETURN
- **AssetRequestStatus**: PENDING, APPROVED, REJECTED, CANCELLED
- **ClientStatus**: ACTIVE, INACTIVE
- **InvoiceStatus**: DRAFT, SENT, PARTIALLY_PAID, PAID, OVERDUE, CANCELLED
- **InvoicePaymentMethod**: BANK_TRANSFER, UPI, CHEQUE, CASH, OTHER
- **InvoicePaymentStatus**: PENDING, COMPLETED, FAILED, REVERSED
- **ChatChannelType**: COMPANY, PROJECT
- **AuditFlagType**: MISSING_CHECK_OUT, DUPLICATE_CHECK_IN, SHORT_WORK_SESSION, OVERLAPPING_SESSIONS, SESSION_WITHOUT_ATTENDANCE, ATTENDANCE_WITHOUT_SESSION, ATTENDANCE_CORRECTION, MANUAL_ATTENDANCE_CHANGE, INVALID_SESSION_DURATION, ACTIVITY_INCONSISTENCY
- **AuditFlagPriority**: HIGH, MEDIUM, LOW
- **AuditFlagStatus**: OPEN, UNDER_REVIEW, RESOLVED, DISMISSED
- **StickyNoteColor**: YELLOW, BLUE, GREEN, PURPLE, ORANGE
- **ChecklistType**: ONBOARDING, OFFBOARDING
- **ChecklistStatus**: IN_PROGRESS, COMPLETED, CANCELLED
- **ChecklistItemStatus**: PENDING, DONE, SKIPPED, BLOCKED
- **ChecklistItemKind**: MANUAL, AUTO
- **ExitType**: RESIGNATION, TERMINATION, RETIREMENT, END_OF_CONTRACT
- **ExitStatus**: SUBMITTED, MANAGER_APPROVED, REJECTED, WITHDRAWN, NOTICE_PERIOD, CLEARED, CLOSED
- **SettlementStatus**: DRAFT, APPROVED, PAID
- **SettlementLineType**: EARNING, DEDUCTION
- **ExitLetterType**: RELIEVING, EXPERIENCE
- **BankAccountType**: SAVINGS, CURRENT
- **BankChangeStatus**: PENDING, APPROVED, REJECTED, CANCELLED

## Background jobs (all `setInterval`, no cron library; disabled when `NODE_ENV=test`)

| Job | File | Interval | What it does |
|---|---|---|---|
| Leave escalation | `leave/leave-escalation.service.ts` | daily (90 s after boot) | reminders for pending requests due within a day or older than 2 days; escalation to Admin/Super Admin + employee notice once the first day arrives; never auto-decides |
| Document expiry | `notifications/document-expiry.service.ts` | daily | notifies about expiring employee documents |
| Exit automation | `exits/exit-automation.service.ts` | hourly | advances exit workflow items |
| Shift assignment applier | `shift-assignments/shift-assignments.service.ts` | hourly | activates future-dated shift assignments |
| Audit-flag scan | `audit-flags/audit-flag-scan.service.ts` | configurable minutes | scans for anomalies and raises flags |
| Birthday announcer | `chat/birthday-announcer.service.ts` | hourly | posts birthday messages |
| Holiday greeter | `chat/holiday-greeter.service.ts` | hourly | posts holiday greetings |

## Key business rules discovered (verified by reading the code)

- **Leave**: duration counts working days only (weekends and active *mandatory* holidays excluded; optional holidays count); half-day = 0.5; multi-day requests can take half-days at either edge; max span 366 days; balance row per (employee, leave type, calendar year); apply holds days (pending +, remaining -); approve moves pending->used; reject/cancel(pending)/send-back release; cancel(approved) returns used days.
- **Overdue**: a pending request is overdue when its first day (UTC date) <= today; escalation also covers requests pending > 2 days. Employees who have left are not chased.
- **Payroll**: pure-function engine (`payroll/engine`): LOP ledger by method, PF (EPF/EPS 8.33% capped at 15,000/EDLI 0.5%), ESI (0.75/3.25, ceiling on contractual gross, rounded up), Professional Tax slabs by state and frequency, income tax FY2025-26 new & old regimes with rebate, surcharge, cess, marginal relief; TDS spread over remaining months; absence covered by a **pending** leave is *held*, not charged as LOP.
- **Auth**: lock after 5 consecutive failures for 15 min; session lifetime from `JWT_EXPIRES_IN`; sign-up optionally restricted by `SIGNUP_ALLOWED_DOMAINS`.
- **Company timezone**: `COMPANY_TIMEZONE=Asia/Kolkata`.

## Third-party integrations

- **Supabase Storage** (employee documents, photos, assets, policies) via service-role key - `storage/supabase-storage.service.ts`.
- **SMTP** (nodemailer) for password reset / notices - disabled automatically when `SMTP_HOST` is empty.
- **Sentry** (`instrument.ts`).

## Frontend

52 route paths (incl. nested): login, forgot/reset password, dashboard, employees (list/new/:id), attendance (+team, reports, shifts), leave (+approvals), payroll (runs, runs/:id, components, employees, salary-structures, statutory-rules, reports), projects, my-team, teams, roles, calendar, chat, notifications, policies, assets, my-assets, invoice-billing (clients, invoices, payments, reports), onboarding, offboarding, exit, exit-tasks, audit-flags, company-setup, settings, spreadsheet, privacy, terms.
229 component files and 64 page files. Role/permission-based visibility is implemented in `components/layout/Sidebar.tsx` and `RouteGuards.tsx`.

## Existing automated tests found (before this audit)

- Server unit: 92 suites / 901 tests, all passing (mocked Prisma). Server e2e: 5 suites / 171 tests, real Postgres via a template database (payroll, payroll integrity, payslip PDF, policies, app) - skipped unless `PAYROLL_E2E_DATABASE_URL` is set.
- Client: 40 files / 256 tests - **6 failing before this audit** (Sidebar x4, TeamSection x2).

## Modules with NO automated tests at baseline

`assets` (34 endpoints), `rbac` (9), `analytics` (1), `audit` (2); `organization` only has `teams.service.spec`; `attendance`, `shift-assignments`, `projects`, `tasks`, `calendar` have service-level unit specs but no HTTP-level tests; `leave` had escalation + controller specs only - **no service spec for apply/approve/reject/cancel** (added in this audit).
