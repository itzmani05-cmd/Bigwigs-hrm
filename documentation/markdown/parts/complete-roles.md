# Roles and Permissions

## How access control works

BIGWIGS WORKOS controls access with **roles** and **permissions**.

1. A **permission** is one small right, written as *area:action*, for example `leave-requests:approve` or `attendance:read-all`.
2. A **role** is a named set of permissions, for example **HR**. The application delivers six roles: Super Admin, Admin, HR, Project Manager, Team Leader and Employee. The Super Admin can change them.
3. A person is given a role when the account is created, or later by someone who is allowed to assign roles.
4. The **server** checks the permission of every request. If a permission is missing, the request is refused with the message "Missing permission(s)". The **screens** also hide pages that a role cannot use, so that people only see what they are allowed to do.
5. Some limits are in addition to the role:
   - **Project role.** Inside one project a person is an Owner, Manager, Member or Viewer. This decides who can edit the project, manage members, create tasks or only read. A person with company-wide project access (the Admin role) does not need to be a member.
   - **Own records only.** Employees can see and change only their own personal information, bank details, documents, attendance, leave and payslips.
   - **No self-promotion.** Nobody can give a role that carries permissions they do not hold themselves. The Super Admin role can only be handed out by someone who already holds all of its permissions.
   - **Company Setup** is reserved for the Super Admin account.

## The four roles at a glance

| Role | What the role is for | Typical sidebar |
|---|---|---|
| **Admin** | Operations: people records, projects (all), attendance, leave, offboarding, assets, billing, policies, calendar. No payroll, no company set-up. | Dashboard, Attendance, My Assets, Projects, Chat, Team Attendance, People, Leave Approvals, Offboarding, Policies, Holidays & Events, Assets, Invoice & Billing, Audit Flags |
| **HR** | People operations: employees, attendance, leave, payroll, exits, policies, holidays, assets. No projects, no billing, no company set-up. | Dashboard, Attendance, Leave, My Assets, Chat, Team Attendance, People, Leave Approvals, Offboarding, Payroll, Policies, Holidays & Events, Assets, Audit Flags |
| **Project Manager** | Projects, project teams and tasks, plus leave approvals. Read-only people directory. | Dashboard, Attendance, Leave (balance only), My Assets, My Team, Projects, Chat, People, Leave Approvals, Policies, Holidays & Events |
| **Employee** | Own work: attendance, leave, projects and tasks, payslips, assets, chat. | Dashboard, Attendance, Leave, Payroll (payslips), My Assets, Projects, Chat, Policies, Holidays & Events |

The **Super Admin** (not one of the four user roles) has every permission. In addition to the Admin pages it sees **Company Setup** and **Payroll**. Its account is not linked to an employee record, so it has no personal Attendance, Leave or My Assets pages.

## Which pages each role can open

"Yes" means the page appears in the sidebar for the role in the standard installation. A "-" means the page is not shown, and typing its address shows "You don't have permission to view this page."

| Page | Super Admin | Admin | HR | Project Manager | Employee |
|---|---|---|---|---|---|
| Dashboard | Yes | Yes | Yes | Yes (project view) | Yes (personal view) |
| Attendance (own) | - | Yes | Yes | Yes | Yes |
| Leave (own) | - | - | Yes | Balance only | Yes |
| Payroll - own payslips | - | - | - | - | Yes |
| Payroll - company payroll | Yes | - | Yes | - | - |
| My Assets | - | Yes | Yes | Yes | Yes |
| My Team | - | - | - | Yes | - |
| Projects | Yes | Yes (all) | - | Yes (own) | Yes (own) |
| Chat | Yes | Yes | Yes | Yes | Yes |
| Team Attendance | Yes | Yes | Yes | - | - |
| People (directory) | Yes | Yes | Yes | Yes (read only) | - |
| Leave Approvals | Yes | Yes | Yes | Yes | - |
| Offboarding | Yes | Yes | Yes | - | - |
| Policies | Yes | Yes | Yes | Yes | Yes |
| Holidays & Events | Yes | Yes | Yes | Yes | Yes |
| Assets (register) | Yes | Yes | Yes | - | - |
| Invoice & Billing | Yes | Yes | - | - | - |
| Company Setup | Yes | - | - | - | - |
| Audit Flags | Yes | Yes | Yes | - | - |
| Profile & Settings | - (Logout only) | Yes | Yes | Yes (partly) | Yes |
| Onboarding (own checklist) | - | when open | when open | when open | when open |
| Exit tasks | when assigned | when assigned | when assigned | when assigned | when assigned |

## Detailed capability matrix

This table was generated from the permissions stored in the application database for each role. "Yes" means the role holds every permission listed for that row.

{{include:_matrix.md}}

> **Reading the table.** Several differences are deliberate. For example, only HR and the Super Admin hold payroll permissions, only Admin and the Super Admin handle billing, and only the Project Manager, Admin and Super Admin can create projects.

## Highlights of the differences

| Question | Admin | HR | Project Manager | Employee |
|---|---|---|---|---|
| Can create employees? | Yes (may give HR, Admin, PM, Team Leader and Employee roles) | Yes (may give Employee, Project Manager and Team Leader only) | No | No |
| Can see other people's salary? | No | Yes | No | No |
| Can run payroll? | No | Yes | No | No |
| Can see all projects? | Yes | No projects page | Only projects they belong to | Only projects they belong to |
| Can create projects and tasks? | Yes | No | Yes | Tasks: no. Can update tasks and comment. |
| Can approve leave? | Yes | Yes | Yes | No |
| Can apply for leave? | Not shown in the menu | Yes | No (default role) | Yes |
| Can correct attendance? | Yes | Yes | No | No |
| Can see company attendance? | Yes | Yes | Own project team only | Own only |
| Can edit roles and permissions? | No | No | No | No (Super Admin only) |
| Can manage billing? | Yes | No | No | No |

# Shared Workflows

## Leave request, approval and effect

1. The **Employee** (or HR) opens **Leave → New Request**, chooses the type and dates and submits. Days are held as **Pending**.
2. Approvers (**HR**, **Admin**, **Project Manager**) receive a notification. They open **Leave Approvals** and choose **Approve**, **Reject** or **Send back**.
3. The employee is notified. Approved days move to **Used**; rejected, sent-back or cancelled days return to the balance.
4. Approved leave appears on the company calendar. Attendance and payroll use it: **unpaid** leave and absences become **loss of pay** in the next payroll calculation.
5. If nobody decides before the first leave day, reminders and an escalation are sent to Admins. The application never approves or rejects by itself.

## Attendance, correction and payroll

1. The **Employee** checks in and out and logs work sessions.
2. The system marks the day **Present**, **Late**, **Early checkout** or **Absent** from the employee's shift, and runs automatic checks that create **audit flags**.
3. **HR or Admin** review flags and correct records (**Mark attendance**) before payroll is calculated.
4. **HR** creates and calculates the **Payroll Run**. Loss of pay comes from attendance and unpaid leave.
5. HR approves, finalises, marks payments paid and publishes payslips. The **Employee** sees the payslip on the **Payroll** page.

## From new joiner to leaver

1. **HR or Admin** adds the employee (**People → Add Employee**) and gives the first password.
2. HR starts the **onboarding checklist** on the employee's profile. The employee completes their steps under **Onboarding**.
3. HR allocates **leave balances** and adds the employee to **payroll** with a salary.
4. When the employee leaves, the employee submits a **resignation** (**Profile & Settings → Resignation**).
5. The manager and HR approve it (**Offboarding**). During the notice period HR completes handover, the full and final settlement, letters and exit tasks.
6. HR selects **Revoke access**. The employee can no longer sign in and the exit is closed.

## Project work

1. A **Project Manager** (or Admin) creates the project and adds members (**Members → Manage**).
2. The manager creates tasks, assigns people, sets priority and due date, and arranges columns.
3. **Employees** open their tasks, update details, comment and attach files.
4. The manager monitors **Overview** and the dashboard and reads **My Team** for attendance and hours.

# Known Limitations of the Current Version

These points were found while checking the application. They are listed so that nobody searches for a function that does not exist yet.

| Area | Limitation |
|---|---|
| Task status | The status of a task follows the column it sits in. The screen has no button or drag-and-drop to move an existing task to another column. |
| Audit log | Only the five latest entries are shown on the Admin Dashboard. There is no full audit-log screen. |
| Admin role | The default Admin role has no payroll, no Company Setup and no roles screen. An Admin can give roles only when creating an employee. |
| Project Manager role | The default role cannot apply for leave and has no personal information, emergency contact, bank details or documents tabs. |
| Payroll employees | HR and Admin have no personal payslip page in the default setup. |
| Tax declarations | The tax regime is shown in each employee's payroll detail. There is no separate tax declaration screen in the menu. |
| Chat | Attaching files in chat is shown as "coming soon". |
| Passwords | There is no change-password screen. Use **Forgot Password?** on the Login page. |
| Leave approvals | The pending list is not limited to the approver's own team. |

If your company needs any of these changed, ask the Super Admin (for permissions) or the application owner (for new functions).
