---
title: Admin User Guide
subtitle: Operations, oversight and administration
audience: Admin and Super Admin
version: 1.0
date: 19 November 2026
type: guide
h1: chapter
---

# About This Guide

## Who this guide is for

This guide is for people who use BIGWIGS WORKOS as an **Admin** (and, where marked, the **Super Admin**). It explains, step by step, how to do your work in the application. You do not need technical knowledge.

Only functions that exist in the application are described. They were checked against the running application and its permission settings on 19 November 2026. The screenshots come from a test installation with invented sample data.

## What you can and cannot do

**You can:**

- Manage employees, teams and employee records, and give roles when you add a person.
- Oversee all projects and tasks.
- Monitor attendance, correct records and review audit flags.
- Oversee leave approvals and receive escalations.
- Manage invoices, clients and payments, assets, policies, holidays and events.
- Read the latest activity on the Dashboard.

**You cannot:**

- Open Payroll, Company Setup, or the roles and permissions screens (these belong to the Super Admin).
- Give the Super Admin role.
- Use a personal Leave page (it is not shown to Admin and Super Admin accounts).

> **Note.** The chapter **Super Admin-Only Functions** documents Company Setup, roles and permissions, and payroll. It is for the Super Admin account. A standard Admin cannot open those pages.

## How every procedure is written

Every procedure has the same seven parts, so that you always know where to look:

| Part | What it tells you |
|---|---|
| **Purpose** | Why you would do this. |
| **Required permissions** | The permission or role the function needs. If you do not see the function, you probably do not hold the permission. |
| **How to access** | Where to find it in the menu. |
| **Steps** | What to click and type, in order. |
| **Expected result** | What you should see when it worked. |
| **Important rules and restrictions** | Limits you must respect. |
| **Common problems and solutions** | What to do when something goes wrong. |

Orange numbered boxes on a screenshot match the numbers in the caption. **Bold** text is a label that you see on the screen.

## Getting help

If something does not work as described, first read the *Common problems and solutions* part of the procedure. Then contact your manager or HR. They can contact the system administrator.

# Getting Started

This chapter is the same for every role. It explains how to sign in, how to find your way around, and the small tools that appear on every page.

## Signing in and out

##### Purpose
Sign in securely to BIGWIGS WORKOS so that you see the pages and tools that belong to your role.

##### Required permissions
None. Every person who has an active account can sign in. What you see after signing in depends on your role.

##### How to access
Open the web address of BIGWIGS WORKOS that your company gave you. The **Login** page opens automatically if you are not signed in.

##### Steps
1. Type your **work email** in the **Email** box (1).
2. Type your **password** in the **Password** box (2). Select the eye icon at the end of the box if you want to see what you typed.
3. Select **Login** (4) or press **Enter**.
4. The **Dashboard** opens. The Dashboard is the first page for every role.

![The Login page. (1) Email, (2) Password, (3) Forgot Password link, (4) Login button.](../images/common-login.png)

##### Expected result
You are taken to your Dashboard. Your name appears at the top right of the screen.

##### Important rules and restrictions
- Your account is created for you by HR or an Admin. You cannot create your own account.
- After **5 wrong passwords** in a row the account is locked for **15 minutes**. The page shows "Too many failed sign-in attempts. Try again in N minutes."
- A sign-in lasts for a limited time (24 hours unless your company has changed it). After that you must sign in again.
- A deactivated account cannot sign in. Ask HR if you think this is a mistake.
- Never share your password. Nobody from HR, IT or BIGWIGS will ask for it.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Invalid email or password" | Check for typing mistakes and for Caps Lock. Use the eye icon to see the password. If it still fails, use **Forgot Password?** |
| "Too many failed sign-in attempts" | Wait for the number of minutes shown, then try again. Or reset your password, which also removes the lock. |
| The page keeps returning to Login | Your sign-in has expired. Sign in again. |

## Resetting a forgotten password

##### Purpose
Choose a new password when you have forgotten the old one.

##### Required permissions
None.

##### How to access
On the Login page, select **Forgot Password?** (3).

##### Steps
1. Type your work email and submit the form.
2. Open the email you receive and select the reset link. The link works for **30 minutes** and only once.
3. Type a new password and confirm it.
4. Sign in with the new password.

##### Expected result
You can sign in with the new password. Any lock caused by earlier wrong attempts is removed.

##### Important rules and restrictions
- A new password must be **8 to 72 characters** long and contain **at least one letter and one number**.
- If the link has expired or was already used, the page says "Invalid or expired reset token". Request a new link.
- There is no "change password" screen inside the application. Use **Forgot Password?** whenever you want to change your password.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The email does not arrive | Check the spam folder, wait a few minutes, then request the link again. Make sure you typed your work email correctly. |
| "Invalid or expired reset token" | Request a new reset link and use it within 30 minutes. |

![The Forgot Password page.](../images/common-forgot-password.png)

## Finding your way around the screen

The screen has two fixed parts: the **sidebar** on the left and the **top bar** across the top.

- The **sidebar** is a narrow strip of icons. Hold the mouse over an icon to see its name. Icons are grouped by purpose: your own work, shared work, people management and company tools. You only see the pages your role is allowed to open.
- On a phone or a small window the sidebar is hidden. Select the menu button at the top left to open it.
- The **top bar** has the page path, the **search box**, the **theme button**, **sticky notes**, the **notification bell** and your **account menu**.

![The top bar and sidebar on the Employee Dashboard. (1) Sidebar, (2) Search, (3) Notifications, (4) Account menu, (5) Check In, (6) My Requests, (7) Latest payslip.](../images/emp-dashboard.png)

##### Important rules and restrictions
- If you type a page address that your role cannot open, the page says **"You don't have permission to view this page."** This is normal and no data is changed.
- Some sidebar items appear only when they are needed. For example **Onboarding** appears only while you have an open new-joiner checklist, and **Exit tasks** appears only when someone's exit has a step waiting for you.

## Search, notifications, sticky notes and account menu

##### Purpose
Quick tools that are available on every page.

##### Required permissions
None for search, theme and sticky notes. Notifications show only the events that concern you.

##### Steps
1. **Search pages.** Select the search box or press **Ctrl + K**. Type the name of a page and choose it. Only pages you can open are listed.
2. **Notifications.** Select the bell. A red number shows how many are unread. In the list you can choose **Mark all as read**, turn the notification sound on or off, or choose **View all** to open the full **Notifications** page with **All** and **Unread** tabs.
3. **Sticky notes.** Select the note icon. Choose **New note** to write a private reminder. Notes belong to you only.
4. **Theme.** Select the moon or sun icon to switch between light and dark appearance.
5. **Account menu.** Select your name. Choose **Profile** to open your profile and settings, or **Logout** to sign out.

![The account menu. (1) Profile, (2) Logout.](../images/common-account-menu.png)

##### Expected result
Search takes you directly to the page. Notifications are marked as read. Logout returns you to the Login page.

##### Important rules and restrictions
- Always choose **Logout** when you use a shared or public computer.
- The **Profile** menu item appears only for accounts that are linked to an employee record. The Super Admin account has no employee record, so it shows only **Logout**.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I do not get notification sounds | Open the bell and check that the sound is switched on. Your browser may also block sound until you click on the page. |
| A notification says it is about something I cannot open | The notification only tells you about an event. Open the related page from the sidebar. If it is missing, your role does not include it. |

![Sticky notes.](../images/common-sticky-notes.png)

## What notifications you may receive

Notifications are created by the application. Depending on your role you may see:

- Leave requested, approved, rejected, sent back, reminded or escalated.
- Task assigned to you, or a new comment on your task.
- Payslip published.
- Bank detail change requested or decided.
- Asset requested or decided.
- Resignation submitted or decided, and exit tasks due or overdue.
- Document verified or about to expire.
- A mention in chat.

Notifications are information only. You do not have to answer them, but they are the fastest way to notice a request that is waiting for you.

# About the Admin Role

BIGWIGS WORKOS has two administrator levels. This guide is written for the **Admin** role. Where a function belongs only to the higher **Super Admin** account, it is placed in its own chapter, **Super Admin-Only Functions**, and marked clearly. The Admin role cannot open those pages unless the Super Admin changes its permissions.

| Level | Purpose | Permissions in a new installation |
|---|---|---|
| **Super Admin** | Owner of the system. Company set-up, roles and permissions, payroll and everything else. | All 142 permissions |
| **Admin** | Day-to-day operations of people, projects, attendance, leave, billing and assets. | 129 of 142 permissions |

The 13 permissions that the Admin role does not have are the ones for **roles** (view, create, update, delete), the **permission catalogue**, **payroll** (read, manage, process, approve), **payroll reports** (own and all) and **tax declarations** (submit, verify).

> **Note.** Roles can be changed by the Super Admin. This guide describes the roles as delivered with the application. If your company has changed a role, the pages you see may differ.

# The Admin Dashboard

## Reading the Admin Dashboard

##### Purpose
Get a company-wide view of attendance, approvals and recent system activity.

##### Required permissions
Role **Admin**. The panels use `employees:read`, `attendance:read-all`, `leave-requests:approve` and `audit-logs:read`.

##### How to access
Select **Dashboard** in the sidebar.

##### Steps
1. Read the five cards: **Active employees**, **Checked in**, **Late today**, **Absent today**, **Pending approvals**.
2. Read **Attendance Pulse** (last 7 days, with a shift filter) and **Today's Attendance** (Present, Late, Early checkout, Absent, Not checked in).
3. Read **Recent Activity**. It lists the latest actions across the workspace, such as "Leave sent back" or "Payroll report generated", with the person and time. Select **View all** to open **Audit Flags**.
4. Read **Pending Approvals** and use **Approve** or **Deny**, or **View all**.

![Admin Dashboard. (1) Sidebar, (2) Active employees, (3) Recent Activity, (4) Pending Approvals.](../images/adm-dashboard.png)

##### Expected result
You see live company numbers and the five most recent actions.

##### Important rules and restrictions
- The Recent Activity panel shows the **latest five** audit-log entries. This version of the application has **no separate screen for the full audit log**.
- The Admin's sidebar has **no Payroll** and **no Company Setup**. See the chapter on what Admin cannot do.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Recent Activity is empty | No actions were recorded yet. |

# Employee and User Management

## Managing the employee directory

##### Purpose
Create, find and maintain employee accounts and records.

##### Required permissions
`employees:read`, `create`, `update`, `activate`, `deactivate`; personal-info, emergency-contact, bank-detail and document permissions.

##### How to access
Select **People** in the sidebar.

##### Steps
1. Use the tabs **People** and **Teams**, the search box and the filters (**All Departments**, **All Designations**, **All Status**).
2. Select **Row actions** → **View profile** to open a record. Use **Edit details**, **Deactivate** or **Activate** as needed.
3. In a profile use the tabs **Overview**, **Profile**, **Attendance**, **Shifts**, **Team**, **Projects**, **Leave**, **Documents** and **Onboarding**.

![People directory.](../images/adm-people.png)

##### Expected result
The record shows the changes. A deactivated account cannot sign in.

##### Important rules and restrictions
- Admin has the same record-management functions as HR. The detailed screens are described in the **HR Guide**, chapter *Employee Records and Onboarding*.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot find a person | Press **Reset** on the filters and search by employee code. |

## Adding a new employee and choosing a role

##### Purpose
Create the account of a new person and give them the correct role from the start.

##### Required permissions
`employees:create` and `user-roles:assign`.

##### How to access
**People** → **Add Employee**.

##### Steps
1. Enter the **Work Email**, **Password**, **Employee Code**, **Joining Date** and **First Name** (all required). Add the optional **Last Name**, **Display Name**, **Employment Type**, **Department**, **Designation** and **Shift**.
2. Choose the **Role**. An Admin may choose **Admin**, **Employee**, **HR**, **Project Manager** and **Team Leader**.
3. Select **Create Employee**.
4. Copy the password and give it to the employee through a safe channel. It is **not shown again**.

![Add Employee as Admin. The Role list includes Admin and HR.](../images/hr-new-employee.png)

##### Expected result
"Employee created". The person can sign in.

##### Important rules and restrictions
- The **Super Admin** role cannot be given by an Admin. It can only be given by someone who already holds every permission of that role.
- Nobody can give a role that carries permissions they do not have themselves. This prevents a person raising their own power.
- This form is the only place where an Admin gives a role. There is no screen for an Admin to change the role of an existing user; ask the Super Admin (see *Roles and permissions*).
- Giving the **Admin** or **HR** role is a serious decision. Confirm it in writing with your management.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "You are not allowed to grant the 'Super Admin' role" | Only the Super Admin can do this. |
| A department or designation is missing | Ask the Super Admin to add it in **Company Setup**. |

## Managing teams

##### Purpose
Group people into teams with a leader.

##### Required permissions
`teams:read`, `create`, `update`, `delete`, `manage-members`.

##### How to access
**People** → **Teams** tab.

##### Steps
1. Select **New team**. Enter the name and code, choose the department and the **team leader**, and select **Create team**.
2. Open a team to add or remove members, change the leader or select **Save changes**.
3. Use **Deactivate** on a team that is no longer used.

##### Expected result
The team appears with its leader and member count. Members see it under **Profile & Settings → My team**.

##### Important rules and restrictions
- A person can belong to more than one team.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot change a team | You may not have the team permissions. Ask the Super Admin. |

## Approving bank changes, verifying documents and handling onboarding

##### Purpose
Complete the HR-style tasks that Admin is also allowed to do.

##### Required permissions
`employee-bank-details:approve`, `employee-documents:verify`, `checklists:manage`, `exit:manage`.

##### How to access
**People** (bank changes panel), employee profile → **Documents** and **Onboarding**, and **Offboarding** in the sidebar.

##### Steps
Follow the same steps as in the **HR Guide**: *Documents, emergency contacts and bank detail approvals*, *Starting an onboarding checklist* and *Handling a resignation*.

![The Offboarding page as seen by an Admin.](../images/adm-offboarding.png)

##### Expected result
Requests are decided and recorded.

##### Important rules and restrictions
- Approving bank detail changes is sensitive. Confirm unusual requests with the employee.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Revoke access" does not work | A required exit checklist step is not complete. |

# Organization Structure

## Departments, designations and shifts

##### Purpose
Understand how the organisation is structured and who maintains it.

##### Required permissions
Admin holds `departments:*`, `designations:*` and `shifts:*` permissions, but the application opens the **Company Setup** page only for the **Super Admin**. In the standard installation an Admin therefore **uses** departments, designations and shifts but does not edit them.

##### How to access
Departments, designations and shifts appear as drop-down lists and filters in **People**, **Add Employee**, **Team Attendance** and the employee profile.

##### Steps
1. Use the filters on **People** and **Team Attendance** to work with one department or shift.
2. Choose a department, designation and shift when you add or edit an employee.
3. To add or change an item, ask the Super Admin. See the chapter *Super Admin-Only Functions*.

##### Expected result
You can assign every employee to the right department, designation and shift.

##### Important rules and restrictions
- Do not ask employees to put several departments in one field. Request a new department from the Super Admin instead.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The department list is incomplete | The Super Admin must add it. |

# Project and Task Oversight

## Seeing and managing every project

##### Purpose
Oversee all projects of the company, whether or not you are a member.

##### Required permissions
`projects:read-all`, `projects:create`, `update`, `delete`, `project-members:manage`, `board-groups:manage`, `tasks:*`, `task-assignees:manage`, `task-comments:moderate`, `task-attachments:delete`.

##### How to access
Select **Projects** in the sidebar.

##### Steps
1. Choose a project in the **Workspace** list. As Admin the list contains **every** project.
2. Use the tabs **Overview**, **Tasks**, **Sheet**, **Chat** and **Members**.
3. Use **Edit** to change project details and **Members → Manage** to change members and project roles (Owner, Manager, Member, Viewer).
4. Use **Manage workspace** to open, edit, archive or delete projects.
5. On **Tasks** you can create, assign, edit and delete tasks, and add or reorder columns.

![Project board as seen by an Admin.](../images/adm-projects.png)

##### Expected result
You can read and manage any project.

##### Important rules and restrictions
- Having `projects:read-all` removes the need to be a project member. Use this power only for oversight and support.
- Deleting a project removes its tasks, comments and attachments and cannot be undone.
- The task **status** follows the column. The current screen has no control to move an existing task between columns.
- The detailed steps are the same as in the **Project Manager Guide**.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I want a project to leave my list | Archive it in **Manage workspace**. |

# Attendance, Leave and Payroll Oversight

## Monitoring and correcting attendance

##### Purpose
Check attendance for all staff and fix errors.

##### Required permissions
`attendance:read-all`, `attendance:correct`, `audit-flags:read`, `audit-flags:manage`.

##### How to access
**Team Attendance** and **Audit Flags** in the sidebar.

##### Steps
1. Open **Team Attendance**. Choose **Day**, **Week** or **Month**, filter, and select **Download report** if needed.
2. Select **Mark** beside a person under **Not checked in** to enter a missed check-in. Choose a reason and select **Mark attendance**. Times cannot be in the future.
3. Open **Audit Flags**, use **Run Scan**, and review, assign, resolve or dismiss each flag.

![Team Attendance for an Admin.](../images/adm-team-attendance.png)

![Audit Flags for an Admin.](../images/adm-audit-flags.png)

##### Expected result
Attendance and flags are up to date.

##### Important rules and restrictions
- The Admin has its own **Attendance** page for personal check-in and check-out. The Admin sidebar does not include a personal **Leave** page.
- The detailed steps and rules are the same as in the **HR Guide**, chapter *Attendance Monitoring*.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I do not see the Leave page | A personal Leave page is not shown to Admin and Super Admin accounts. |

## Overseeing leave

##### Purpose
Make sure leave requests are decided, and receive escalations.

##### Required permissions
`leave-requests:approve`, `leave-requests:read`, `leave-balances:*`.

##### How to access
**Leave Approvals** in the sidebar and the Dashboard.

##### Steps
1. Open **Leave Approvals**. Use **Approve**, **Reject** or **Send back**, with an optional comment.
2. Open **All requests** for the history.
3. Watch your notifications. When a request is still undecided on the first leave day, the application sends a **leave escalated** notification to Admins and Super Admins and informs the employee. It never decides by itself.

![Leave Approvals.](../images/hr-leave-approvals.png)

##### Expected result
No request stays undecided.

##### Important rules and restrictions
- Buttons act immediately without a confirmation window.
- Leave balances are changed on the employee's profile (**Leave** tab → **Allocate Leave**).

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Only pending leave requests can be actioned" | Someone has already decided it. |

## Payroll oversight

##### Purpose
Explain what the Admin role can and cannot do in payroll.

##### Required permissions
The default Admin role has **no payroll permission** (`payroll:*` and `payroll-reports:*` are not granted).

##### How to access
The **Payroll** item does not appear in the Admin sidebar. If an Admin opens a payroll address directly the page says **"You don't have permission to view this page."**

##### Steps
1. For payroll questions ask **HR** or the **Super Admin**. They run payroll, approve it and publish payslips.
2. If your company wants an Admin to see payroll, the Super Admin must add payroll permissions to the Admin role (see *Editing roles*).

##### Expected result
Payroll data stays with the people who need it.

##### Important rules and restrictions
- This restriction is by design. Do not ask HR to share payroll screens.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I need a payroll figure | Ask HR to prepare a report for you. |

# Reports and System Administration

## Invoice and billing

##### Purpose
Manage clients, invoices and payments. This module is for company finance and is available to the Super Admin and Admin only.

##### Required permissions
`clients:*`, `client-industries:manage`, `invoices:read|create|update|delete|send|cancel`, `payments:read|create|update|delete`, `billing-reports:read`.

##### How to access
Select **Invoice & Billing** in the sidebar. Tabs: **Overview**, **Clients**, **Invoices**, **Payments**, **Reports**.

##### Steps
1. **Overview.** Read **Invoiced This Month**, **Received This Month**, **Outstanding**, **Overdue**, the revenue trend and **Due in the Next 30 Days**.
2. **Clients.** Select **Add Client**, fill in the client's details and select **Add Client**.
3. **Invoices.** Select **Create Invoice**. Choose the **Client**, **Invoice Date** and **Due Date**. In **Line Items** choose **Add Line** and enter the description, optional project, quantity, rate, discount and GST. Select **Save as Draft** or **Save & Send**.
4. **Payments.** Select **Record Payment** and choose the client, invoice, method (Bank Transfer, UPI, Cheque, Cash, Other) and amount.
5. **Reports.** Choose the report (**Revenue by client**, **Revenue by project**, **Revenue trend**, **Receivables aging**), the period and filters, and use **Export CSV**.

![Invoice & Billing overview. (1) Create Invoice, (2) Clients, (3) Invoices, (4) Payments, (5) Reports.](../images/adm-billing-overview.png)

![Invoices list.](../images/adm-billing-invoices.png)

![Create Invoice window.](../images/adm-invoice-form.png)

![Payments list.](../images/adm-billing-payments.png)

##### Expected result
An invoice moves from **Draft** to **Sent**, then **Partially Paid** or **Paid**, or becomes **Overdue**.

##### Important rules and restrictions
- Only draft invoices can be deleted. Issued invoices are cancelled, not deleted.
- A client that has invoices or payments cannot be deleted.
- Recording, editing, clearing, failing or reversing payments is logged.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot find Invoice & Billing | It is shown only to roles with billing permissions. |

## Asset management

##### Purpose
Register, assign and maintain company equipment.

##### Required permissions
`assets:*`, `asset-setup:manage`, `asset-requests:review`.

##### How to access
Select **Assets** in the sidebar.

##### Steps
Follow the steps in the **HR Guide**, section *Asset register and asset requests*. In short: **Add Asset**, open an asset to assign or return it, send it for repair or retire it, answer requests under **Requests**, and manage categories, locations and vendors under **Setup**.

![Asset register. (1) Add Asset, (2) Requests tab, (3) Setup tab.](../images/adm-assets.png)

![Asset details with Mark as Returned, Send for Repair and Retire Asset.](../images/adm-asset-detail.png)

##### Expected result
Each asset shows its status and history.

##### Important rules and restrictions
- Assets with history cannot be deleted. Retire them.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| An asset is stuck "Under Maintenance" | Open it and resolve the repair. |

## Holidays, events and policies

##### Purpose
Publish the company calendar and policies.

##### Required permissions
`holidays:*`, `events:*`, `policies:manage`.

##### How to access
**Holidays & Events** and **Policies** in the sidebar.

##### Steps
1. On **Holidays & Events** select **Add Holiday** or **Add Event**. Select an item on the calendar to edit or delete it.
2. On **Policies** select **Upload policy**, enter the title and category and attach the file.

![Holidays & Events for an Admin (Add Holiday and Add Event).](../images/adm-calendar.png)

![Policies for an Admin.](../images/adm-policies.png)

##### Expected result
Everyone sees the new items.

##### Important rules and restrictions
- Events can be managed by Admin. HR can manage holidays only.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| An event shows for the wrong day | Edit it and save again. |

## Chat moderation and notifications

##### Purpose
Keep communication orderly.

##### Required permissions
`chat:read`, `chat:post`, `chat:moderate`.

##### How to access
**Chat** and the notification bell.

##### Steps
1. Read and post in **# company**. As moderator, delete a message that breaks the rules.
2. Check the bell for escalations, approvals and system messages.

##### Expected result
The channel stays professional.

##### Important rules and restrictions
- Moderation is logged. Use it only for rule violations.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I deleted a message by mistake | The message cannot be restored. Ask the author to post it again. |

# Super Admin-Only Functions

> **Who can use this chapter.** The pages and actions below are available only to the **Super Admin** (or to a user whose role was extended by the Super Admin). A user with the standard **Admin** role sees "You don't have permission to view this page." when opening them.

## Company Setup: departments, designations, shifts and leave policy

##### Purpose
Create the building blocks that the rest of the application uses.

##### Required permissions
Role **Super Admin**. The page is shown to the Super Admin account. Other users with `roles:read` see only the *Roles & permissions* section.

##### How to access
Select **Company Setup** in the sidebar (under **Administration**).

##### Steps
1. Choose a section on the left: **Departments**, **Designations**, **Shifts & timings**, **Leave policy**, **Roles & permissions**. Each shows a count.
2. **Departments.** Select **Add department**. Enter the **Name**, a short unique **Code** (for example ENG) and an optional **Description**. Select **Add department**.
3. **Designations.** Select **Add designation** and enter the job title and code.
4. **Shifts & timings.** Select **Add shift**. Enter the **Name**, **Code**, **Starts at**, **Ends at**, **Break (minutes)** and **Late grace (minutes)**. Tick **Overnight shift** if it ends the next day (for example 22:00 to 06:00).
5. **Leave policy.** Select **Add leave type**. Enter the **Name**, **Code**, **Days per year** and a description. Tick **Paid leave** (unpaid leave counts as loss of pay in payroll), **Allow half-day** and **Requires attachment** (for example a medical certificate).
6. Use the edit and active controls on each row to change an item or switch it off.

![Company Setup: Departments.](../images/sa-setup-departments.png)

![Add department.](../images/sa-add-department.png)

![Shifts & timings.](../images/sa-setup-shifts.png)

![Add shift.](../images/sa-add-shift.png)

![Leave policy.](../images/sa-setup-leave.png)

![Add leave type.](../images/sa-add-leave-type.png)

##### Expected result
New items are available immediately in lists and forms. The leave policy page states the total, for example "Each employee gets 38 paid days a year across 4 active leave types".

##### Important rules and restrictions
- Codes must be unique.
- Check that a department, designation or leave type is not in use before you switch it off.
- A new leave type does not give anyone balance by itself. HR must allocate days on each employee's **Leave** tab.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Code already exists" | Use a different code. |

## Roles and permissions

##### Purpose
Control exactly what each role can see and do.

##### Required permissions
`roles:read`, `roles:create`, `roles:update`, `roles:delete`, `permissions:read` (Super Admin).

##### How to access
**Company Setup** → **Roles & permissions**. The old address /roles also leads here.

##### Steps
1. Read the role list: **Admin**, **Employee**, **HR**, **Project Manager**, **Super Admin**, **Team Leader**, each with its number of permissions.
2. Select a role to see its **Name**, **Active** setting, **Description** and the permission list grouped by module (for example **Attendance**: check-in, check-out, correct, read, read-all).
3. To change a role select **Edit**, tick or untick permissions (use **Filter modules or actions** to find one), and save. "Role saved" appears.
4. To create a role select **New Role**, enter the name and description, choose permissions and save.
5. To remove a role select the trash icon and confirm. This cannot be undone.

![Roles & permissions. The Admin role is selected.](../images/sa-setup-roles.png)

![New Role.](../images/sa-new-role.png)

##### Expected result
The change applies to every user with that role the next time their permissions are read.

##### Important rules and restrictions
- A role change affects **all** people who hold the role. Test with one person first.
- Removing a permission also hides the related page in the sidebar. For example, `payroll-reports:read-all` shows the Payroll admin tabs.
- Some pages are fixed by role name and not only by permission: **Company Setup** is for the Super Admin, and the project manager and team leader views are chosen by role name.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A user cannot see a page after I changed a role | Ask the user to refresh or sign in again. |

## Assigning roles to users

##### Purpose
Give or take a role from a specific employee's account.

##### Required permissions
`user-roles:assign`, `user-roles:remove` and the screen needs `roles:read` (Super Admin).

##### How to access
**Company Setup** → **Roles & permissions** → **Assign roles**.

##### Steps
1. Select an employee in **Select an employee…**.
2. The page shows the roles the person holds. Assign a new role or remove one.
3. "Role assigned" or "Role removed" confirms the action.

![Assign roles.](../images/sa-assign-roles.png)

##### Expected result
The person's menu and permissions change.

##### Important rules and restrictions
- You cannot give a role that carries permissions you do not hold yourself.
- You cannot grant yourself more power than you have. The **Super Admin** role can be handed out only by someone who holds every permission it carries.
- Keep at least one Super Admin account that you can use.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "You cannot grant a role that carries permissions you do not hold yourself" | Ask a Super Admin to do it. |

## Payroll (Super Admin)

##### Purpose
Run and approve payroll when no HR person is available, and oversee it.

##### Required permissions
`payroll:read|manage|process|approve`, `payroll-reports:read-all` (Super Admin and HR).

##### How to access
**Payroll** in the sidebar (people section).

##### Steps
The pages and steps are the same as in the **HR Guide**, chapter *Payroll Management*: **Overview**, **Payroll Runs**, **Employees**, **Salary Structures**, **Components**, **Statutory Rules** and **Reports**.

![Payroll for the Super Admin.](../images/sa-payroll.png)

##### Expected result
Payroll runs move from **Draft** to **Finalized** and payslips are published.

##### Important rules and restrictions
- Finalised runs are locked. Cancel is possible only before finalisation.
- The Super Admin account has no employee record, so it has no personal payslip page.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "21 active employee(s) have no salary" | Add salaries under **Payroll → Employees**. |

## Differences in the Super Admin's own screen

- The Super Admin account is not linked to an employee record, so the sidebar has **no Attendance, Leave or My Assets** pages and the account menu has only **Logout**.
- The Super Admin sees **Company Setup** and **Payroll**; an Admin sees neither.

![Super Admin Dashboard and sidebar.](../images/sa-dashboard.png)

# What an Admin Cannot Do

| Area | Result for an Admin |
|---|---|
| Company Setup (departments, designations, shifts, leave types) | Page not available. |
| Roles and permissions (view or edit roles, Assign roles screen) | Page not available. |
| Payroll and payroll reports | Not available. |
| Give the Super Admin role | Not allowed. |
| Personal Leave page | Not shown. |
| Full audit-log screen | Not available; only the five latest entries on the Dashboard. |

# Glossary

| Term | Meaning |
|---|---|
| **Admin** | A role for day-to-day operations: people, projects, attendance, leave, billing and assets. It does not include company set-up, roles or payroll in the standard installation. |
| **Super Admin** | The owner-level role with all permissions, including Company Setup, roles and payroll. |
| **Attendance** | The daily record of check-in and check-out and the status (Present, Late, Early checkout, Absent). |
| **Audit flag** | An automatic or manual marker on an attendance or work-session record that needs review. |
| **Audit log** | The list of actions recorded by the system (who did what and when). |
| **Check-in / Check-out** | Buttons that record the start and end of your working day. |
| **CSV** | A simple spreadsheet file that can be opened in Excel. |
| **Dashboard** | The first page after sign-in. It differs by role. |
| **Deactivate** | Switch off an employee's account so that they cannot sign in. |
| **Designation** | A job title, for example Software Engineer. |
| **Employee code** | A unique ID given to each employee, for example EMP001. |
| **Escalation** | A notification sent to Admins when a leave request is still undecided on its first day. |
| **Exit / Offboarding** | The process that follows a resignation: approval, notice period, handover, settlement and access removal. |
| **Finalize** | The payroll step that locks a run so that it cannot be changed. |
| **Gross salary** | Total earnings before deductions. |
| **Half day** | Leave that counts as 0.5 day. |
| **LOP (Loss of pay)** | A day that is unpaid, for example unpaid leave or absence. |
| **Net salary** | Gross salary minus deductions. This is the amount paid to the employee. |
| **Notice period** | The time between the approved resignation and the last working day. |
| **Onboarding checklist** | The list of steps a new joiner must complete. |
| **Pending** | Waiting for a decision. |
| **Permission** | A single right, such as "approve leave". Roles are collections of permissions. |
| **Payslip** | The monthly salary statement for an employee. |
| **Project role** | Owner, Manager, Member or Viewer inside one project. It is separate from the system role. |
| **Role** | A named set of permissions, such as HR or Employee. |
| **Sent back** | A leave decision that asks the employee to apply again. |
| **Shift** | The working hours assigned to an employee, with a late-grace time. |
| **Statutory rules** | Legal payroll rules such as PF, ESI, Professional Tax and TDS. |
| **Sticky note** | A private reminder that only you can see. |
| **Task** | A unit of work on a project board. |
| **Work session** | A block of working time started with **Add Session** and ended with **End Session**. |
| **Workspace** | The list of projects shown on the left of the Projects page. |
