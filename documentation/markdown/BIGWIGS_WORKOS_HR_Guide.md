---
title: HR User Guide
subtitle: Employee records, attendance, leave, payroll and exit management
audience: HR
version: 1.0
date: 19 November 2026
type: guide
h1: chapter
---

# About This Guide

## Who this guide is for

This guide is for people who use BIGWIGS WORKOS as **HR**. It explains, step by step, how to do your work in the application. You do not need technical knowledge.

Only functions that exist in the application are described. They were checked against the running application and its permission settings on 19 November 2026. The screenshots come from a test installation with invented sample data.

## What you can and cannot do

**You can:**

- Add and manage employees, documents, bank detail approvals and onboarding checklists.
- Monitor and correct attendance, review audit flags and plan shifts.
- Approve leave and manage leave balances.
- Run payroll: salaries, structures, components, statutory rules, runs, payslips and reports.
- Handle resignations: approval, handover, settlement, letters and access removal.
- Publish policies and holidays, manage assets, and moderate chat.

**You cannot:**

- Open Projects or Invoice & Billing.
- Change departments, designations, shift definitions, leave types, roles or permissions (Company Setup is for the Super Admin).
- Give the roles HR, Admin or Super Admin.
- Create company events.

> **Note.** HR handles very sensitive information, such as salaries, bank accounts and identity documents. Keep it confidential.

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

# The HR Dashboard

## Reading the HR Dashboard

##### Purpose
See the state of the workforce today and the items that need an HR decision.

##### Required permissions
Role **HR**. The workforce dashboard appears for users who can view employees, departments, leave approvals or audit logs, and who are not shown the Project Manager or Team Leader view.

##### How to access
Select **Dashboard** in the sidebar. It opens after sign-in.

##### Steps
1. Read the five cards: **Active employees**, **Checked in**, **Late today**, **Absent today** and **Pending approvals** (leave requests to review).
2. In **Attendance Pulse** read the check-ins of the last 7 days. Use the shift filter (**All shifts**, **Early Shift**, **Flexi Shift**, **General**) to compare shifts.
3. In **Today's Attendance** read how many active employees have checked in and the split into **Present**, **Late**, **Early checkout**, **Absent** and **Not checked in**. Select **Team attendance** to open the full page.
4. Read **New Joiners** for the most recent people to join. Select **View all** to open the People page.
5. Read **Pending Approvals** and decide quickly with **Approve** or **Deny**, or select **View all**.

![HR Dashboard. (1) Sidebar, (2) Pending approvals, (3) Attendance Pulse, (4) Today's Attendance, (5) New Joiners.](../images/hr-dashboard.png)

##### Expected result
You see company-wide numbers for the current day.

##### Important rules and restrictions
- Numbers are for **active** employees only.
- The **Recent Activity** (audit log) panel is shown to Admin and Super Admin, not to HR.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Checked in" is zero early in the day | Employees have not checked in yet. Open **Team Attendance** later. |
| Pending approvals and the Leave Approvals page differ | Refresh the dashboard with the refresh button. |

# Employee Records and Onboarding

## Finding employees in the directory

##### Purpose
Look up any employee and open their record.

##### Required permissions
`employees:read` and `teams:read`.

##### How to access
Select **People** in the sidebar.

##### Steps
1. Use the tabs **People** and **Teams**.
2. Type in the search box (name, employee code or email) and use the filters **All Departments**, **All Designations** and **All Status** (Active, Inactive, On Leave, Terminated). Select **Reset** to clear them.
3. Read the columns: **Employee**, **Role**, **Department & Designation**, **Shift**, **Status**.
4. Select the three dots (**Row actions**) at the end of a row and choose **View profile**.

![People directory. (1) Add Employee, (2) Teams tab, (3) Department filter, (4) An employee row.](../images/hr-people.png)

![Row actions: View profile and Deactivate.](../images/hr-people-row-actions.png)

##### Expected result
The employee profile opens.

##### Important rules and restrictions
- HR sees all employees, including inactive ones.
- Treat everything in a profile as confidential.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot find a person | Remove filters with **Reset**. Check the spelling or search by employee code. |

## Adding a new employee

##### Purpose
Create the login, role and profile of a new joiner in one step.

##### Required permissions
`employees:create`. HR may give the roles **Employee**, **Team Leader** and **Project Manager**.

##### How to access
**People** → **Add Employee**.

##### Steps
1. Enter the **Work Email** (required) and a **Password** (required, at least 8 characters). Use the generate button to create a strong password.
2. Enter the **Employee Code** and **Joining Date** (both required).
3. Enter the **First Name** (required), **Last Name** and **Display Name**.
4. Choose the **Employment Type** (Full-time, Part-time, Contract, Intern), **Department**, **Designation** and **Shift**.
5. Choose the **Role** (required).
6. Select **Create Employee**.
7. **Write down or copy the password before leaving the page.** The page warns: "Share this password with the employee – it won't be shown again after saving."

![Add Employee form. (1) Work Email, (2) Password, (3) Employee Code, (4) Role, (5) Create Employee.](../images/hr-new-employee.png)

##### Expected result
"Employee created" appears. The person can sign in and appears in the directory.

##### Important rules and restrictions
- The password needs a letter and a number and must be 8 to 72 characters.
- The employee code and email must be unique.
- HR cannot give the roles **HR**, **Admin** or **Super Admin**. Those grants need a higher role.
- Share the password through a safe channel and ask the employee to change it using **Forgot Password?** on the Login page.
- Starting an onboarding checklist is a separate step (see below).

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "A user with this email already exists" | The email is already in use. Search the directory. |
| "You are not allowed to grant the … role" | Choose a role you may give, or ask an Admin. |
| A department or shift is missing | Departments, designations and shifts are created in **Company Setup** by the Super Admin. |

## Opening and reading an employee profile

##### Purpose
See everything the company holds about one person.

##### Required permissions
`employees:read` and the related read permissions (personal info, emergency contacts, bank details, documents, leave balances, attendance).

##### How to access
**People** → **Row actions** → **View profile**.

##### Steps
1. Read the header: name, designation, employee ID, status, role and employment type, with **Edit details** and **Deactivate**.
2. Read the three facts: **Department**, **Shift**, **Joined** (with tenure).
3. Open the tabs: **Overview** (attendance this month and a history of events), **Profile** (personal information, emergency contacts, bank details), **Attendance**, **Shifts**, **Team**, **Projects**, **Leave**, **Documents**, **Onboarding**.

![Employee profile. (1) Overview, (2) Profile, (3) Attendance, (4) Leave, (5) Documents, (6) Onboarding, (7) Edit details.](../images/hr-employee-profile.png)

##### Expected result
You can review the full record on one page.

##### Important rules and restrictions
- Bank account numbers are shown masked. Revealing a full number is part of the bank-change approval and is logged.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A tab is empty | The employee has not entered that information yet. |

## Editing employee details, deactivating and activating

##### Purpose
Keep employment details correct and switch off access for people who are no longer active.

##### Required permissions
`employees:update`, `employees:deactivate`, `employees:activate`.

##### How to access
Profile header: **Edit details** and **Deactivate** (or **Activate**). The same Activate/Deactivate action is in **Row actions** in the directory.

##### Steps
1. Select **Edit details**.
2. Change **First name**, **Last name**, **Display name**, **Department**, **Designation**, **Shift**, **Employment type** or **Exit date**, then save.
3. To switch an employee off select **Deactivate** and confirm. To switch back on select **Activate**.
4. For personal information select **Edit** in the **Profile** tab.

##### Expected result
The profile shows the new values. A deactivated person cannot sign in.

##### Important rules and restrictions
- Do not deactivate someone who is only on leave. Use the status filters instead.
- For resignations use the **Offboarding** workflow (see Exit Management), which also handles handover and access.
- Role changes are not available from this form. Roles are given at creation or by the Super Admin.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I deactivated by mistake | Select **Activate** on the same profile. |

## Starting an onboarding checklist

##### Purpose
Track the steps a new joiner must complete (documents, equipment, access).

##### Required permissions
`checklists:manage` to start, `checklists:update` to complete items, `checklists:read` to view.

##### How to access
Employee profile → **Onboarding** tab. The overview of all checklists is on **Offboarding** → **Onboarding** tab.

##### Steps
1. Open the new employee's profile and select the **Onboarding** tab.
2. Read "No onboarding checklist yet" and select **Start onboarding checklist**.
3. Complete, skip or block items as the work is done. Some items are checked automatically.
4. To see all checklists open **Offboarding** (the page is titled **Onboarding & Offboarding**) and select **Onboarding**. Filter by **All**, **In progress** or **Completed**.

![Onboarding tab of a profile.](../images/hr-employee-tab-onboarding.png)

##### Expected result
The new joiner sees **Onboarding** in their sidebar while the checklist is in progress. When the checklist is complete the item disappears.

##### Important rules and restrictions
- A checklist is started by HR. The employee cannot start it.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The Onboarding tab list is empty | A checklist starts from the employee's profile. Start one there. |

## Documents, emergency contacts and bank detail approvals

##### Purpose
Verify documents and approve bank changes so that payroll uses correct data.

##### Required permissions
`employee-documents:read`, `create`, `verify`, `delete`; `employee-bank-details:approve`.

##### How to access
Profile → **Documents**. Bank change requests appear as a **pending bank changes** panel at the top of **People**.

##### Steps
1. In **Documents** select **Add Document** to upload for the employee. Select **Verify** on a document after checking the original.
2. Use the delete icon to remove a wrong document.
3. In the pending bank changes panel on **People**, open a request, check the details, and approve or reject it. Add a decision note when rejecting.

![Documents tab with Add Document.](../images/hr-employee-tab-documents.png)

##### Expected result
Verified documents show as verified. An approved bank request replaces the old details and the employee is notified.

##### Important rules and restrictions
- Never approve a bank change until you have confirmed it with the employee if anything looks unusual.
- Approvals and reveals of account numbers are recorded.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A document type is wrong | Delete it and upload it again with the correct type. |

# Attendance Monitoring

## Viewing team attendance

##### Purpose
See who is present, late, on early checkout, absent or not yet checked in, for a day, week or month.

##### Required permissions
`attendance:read-all`.

##### How to access
Select **Team Attendance** in the sidebar.

##### Steps
1. Choose **Day**, **Week** or **Month** (1–3) and move with the previous and next arrows.
2. Read the counters: **Present**, **Late**, **Early checkout**, **Absent**.
3. Filter by department, shift and status. Select **Reset** to clear filters.
4. Read **Not checked in** to see active employees without a check-in today.
5. Select **Download report** to save the data.

![Team Attendance. (1–3) Day, Week, Month, (4) Download report, (5) Mark.](../images/hr-team-attendance.png)

##### Expected result
You see the attendance of every active employee for the chosen period.

##### Important rules and restrictions
- The report contains personal data. Share it only with people who need it.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Nobody is listed as checked in | It is before shift start, or employees have not checked in. |

## Correcting or marking attendance for an employee

##### Purpose
Fix a day when an employee forgot to check in or out, or had a system problem.

##### Required permissions
`attendance:correct`.

##### How to access
**Team Attendance** → **Mark** beside an employee under **Not checked in**.

##### Steps
1. Select **Mark** beside the employee.
2. In the **Mark Attendance** window enter the **Check-in time** and, if known, the **Check-out time (optional)**.
3. Choose a **Reason**: **Forgot to check in**, **Forgot to check out**, **System issue** or **Worked off-site**, and add a note.
4. Select **Mark attendance**.

![Mark Attendance window.](../images/hr-mark-attendance.png)

##### Expected result
The attendance record is created or updated, and the correction (who, when, why) is stored on the record.

##### Important rules and restrictions
- **Times cannot be in the future.**
- A reason is required. Corrections are visible in the audit trail and can create an **Attendance Correction** or **Manual Attendance Entry** flag for review.
- Corrections can change payroll (loss of pay). Make corrections **before** payroll is calculated.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Attendance times cannot be in the future" | Enter a time that has already passed. |
| The employee is not in the Not checked in list | The employee already has a record for the day. |

## Reviewing audit flags

##### Purpose
Find attendance and work-session records that look wrong, such as a missing check-out or overlapping sessions.

##### Required permissions
`audit-flags:read` to view, `audit-flags:manage` to review, assign, resolve, dismiss and scan.

##### How to access
Select **Audit Flags** in the sidebar (under **Administration**).

##### Steps
1. Read the header: when the last scan ran and the count of open flags and high-priority flags.
2. Filter by **flag type**, **priority**, **status** (Open, Under review, Resolved, Dismissed) and department.
3. Select **Run Scan** to check recent records now. The system also scans automatically. Use **Refresh** to reload and **Export** to save the list.
4. Select a flag to open its details. Read **Why was this flagged?**, the attendance details, related work sessions and the timeline.
5. Assign the flag, set it **Under review**, and finally **Resolve** (with a reason such as "Corrected attendance") or **Dismiss**.

![Audit Flags list. (1) Run Scan, (2) Export, (3) A flag.](../images/hr-audit-flags.png)

![Flag details with timeline.](../images/hr-audit-flag-detail.png)

##### Expected result
The flag moves to its new status and the timeline records who did what and when.

##### Important rules and restrictions
- Flag types include Missing Check-Out, Duplicate Check-In, Unusually Short Work Session, Overlapping Work Sessions, Session Outside Attendance Hours, Attendance Without Work Session, Attendance Correction, Manual Attendance Entry, Invalid Session Duration and Activity/Session Inconsistency.
- A flag is a prompt for review, not proof of wrongdoing. Speak to the employee before correcting.
- A resolved flag can be reopened.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| There are many open flags | Filter by **High** priority first. |

## Planning shifts and approving shift requests

##### Purpose
Assign shifts to many employees and answer shift change or swap requests.

##### Required permissions
`shifts:read`, `shifts:update`.

##### How to access
Select **Attendance** in the sidebar, then the **Shift planner** button at the top right. The tabs are **My shifts**, **Approvals** and **Plan shifts**.

##### Steps
1. Open **Plan shifts**. The heading is "Assign a shift to many people".
2. On the left tick the employees. Use the search box (name or code) and **Select shown** to tick everyone in the list. The counter shows "N selected".
3. On the right choose the **Shift**, the **From** date, an optional **Until** date and an optional **Reason**.
4. Select **Schedule for people**.
5. For a repeating pattern use **Weekly rotations** → **New rotation** and apply it to a group.
6. Open the **Approvals** tab to approve or reject shift-change and swap requests.

![Plan shifts.](../images/hr-shift-plan.png)

##### Expected result
The selected people get the shift for the period. Past days keep the shift on which they were worked.

##### Important rules and restrictions
- With an **Until** date the current shift resumes afterwards. People whose shift cannot be changed (for example an overlapping change that is already scheduled) are skipped and stay selected.
- New shifts (names and times) are created in **Company Setup** by the Super Admin. HR can only assign existing shifts.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The shift I need does not exist | Ask the Super Admin to add it in **Company Setup → Shifts & timings**. |

# Leave Management

## Approving, rejecting or sending back leave

##### Purpose
Decide leave requests so that balances, attendance and payroll stay correct.

##### Required permissions
`leave-requests:approve`, `leave-requests:read`.

##### How to access
Select **Leave Approvals** in the sidebar, or the **Pending Approvals** panel on the Dashboard.

##### Steps
1. Open **Leave Approvals**. The **Pending** tab shows one card per request with the employee, leave type, dates, days and reason.
2. Optionally type **Add a comment (optional)**. The employee sees it.
3. Select **Approve**, **Reject** or **Send back**.
4. Open **All requests** to see the complete history.

![Leave Approvals. (1) Pending, (2) All requests, (3) Approve, (4) Reject, (5) Send back.](../images/hr-leave-approvals.png)

![All requests history.](../images/hr-leave-all-requests.png)

##### Expected result
The card leaves the Pending list, the employee is notified, and balances are updated: approval moves days from Pending to Used, rejection and send back release the held days.

##### Important rules and restrictions
- Buttons act **immediately** with no confirmation window.
- **Send back** asks the employee to apply again. It does not approve the leave.
- Only **Pending** requests can be decided. If someone else decided first, you see "Only pending leave requests can be actioned".
- Requests that nobody decides are reminded and escalated to Admins when the first day arrives. They are never approved automatically.
- Approved leave appears on the company calendar and is taken into account by attendance and payroll (unpaid leave counts as loss of pay).

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Not enough leave balance for this request" | Check the balance on the employee's **Leave** tab and allocate leave if appropriate. |
| An employee needs to cancel an approved leave | Only the employee can cancel their own pending or approved request (**Leave → My Requests → Cancel**). Ask them to do it. |

## Allocating and adjusting leave balances

##### Purpose
Give each employee their yearly leave and correct balances.

##### Required permissions
`leave-balances:read`, `leave-balances:create`, `leave-balances:update`.

##### How to access
Employee profile → **Leave** tab.

##### Steps
1. Read the table: **Leave type**, **Year**, **Allocated**, **Carried fwd**, **Used**, **Pending**, **Remaining**.
2. Select **Allocate Leave**, choose the leave type and year, enter the **Allocated Days** and save.
3. Select the **Edit leave balance** icon on a row to adjust it.

![Leave tab of a profile.](../images/hr-employee-tab-leave.png)

##### Expected result
The employee sees the new balance on their Leave page.

##### Important rules and restrictions
- Leave types (name, days per year, paid or unpaid, half-day) are defined in **Company Setup → Leave policy** by the Super Admin.
- Write a clear reason in your own records for every manual adjustment.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The leave type is not offered | It does not exist or is inactive. Ask the Super Admin. |

# Payroll Management

## Understanding the Payroll area

##### Purpose
Run monthly payroll, keep salaries correct and produce reports.

##### Required permissions
`payroll:read`, `payroll:manage`, `payroll:process`, `payroll:approve`, `payroll-reports:read-all`. HR and Super Admin have these. **Admin does not.**

##### How to access
Select **Payroll** in the sidebar. A tab bar appears: **Overview**, **Payroll Runs**, **Employees**, **Salary Structures**, **Components**, **Statutory Rules**, **Reports**.

##### Steps
1. Open **Overview** to see the current run, **Employees in Payroll**, **Payroll This Month**, **Pending Payments**, the six-step **Payroll Timeline** (Preparation, Calculation, Approval, Finalization, Payment, Payslip), the six-month summary and the analytics for the month.
2. Use **Open November 2026 Run** (the current month) to jump into the current run.

![Payroll Overview.](../images/hr-payroll-overview.png)

##### Expected result
You see the payroll position for the month.

##### Important rules and restrictions
- Salary data is highly confidential. Do not share screens or exports.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Payroll is not in my sidebar | Your role does not have payroll permissions. |

## Setting up employees in payroll

##### Purpose
Make sure every paid employee has a salary structure and gross salary before a run.

##### Required permissions
`payroll:manage`.

##### How to access
**Payroll** → **Employees**.

##### Steps
1. Read the banner, for example "21 without a salary, so left out of payroll runs".
2. Filter by **Everyone**, **In payroll**, **Not in payroll**, status and department.
3. Select **Add Employee to Payroll**, choose the **Employee** and the **Salary structure**, enter the **Monthly gross** (and optionally the **Monthly CTC**), the **Effective from** date and an optional **Reason**, and select **Add to Payroll**.
4. Change a salary later with **Revise Salary**. History is kept.
5. Select **Export** to save the list.

![Payroll → Employees.](../images/hr-payroll-employees.png)

##### Expected result
The employee shows a structure (for example **Standard**) and a gross salary and is included in future runs.

##### Important rules and restrictions
- Employees **without a salary are skipped** by payroll runs.
- A salary revision keeps the old salary for earlier months.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| An employee is missing from the run | Check this page: they probably have no salary. |

## Salary structures, components and statutory rules

##### Purpose
Define how salary is split into earnings, deductions and statutory contributions.

##### Required permissions
`payroll:manage` (to change), `payroll:read` (to view).

##### How to access
**Payroll** → **Salary Structures**, **Components** and **Statutory Rules**.

##### Steps
1. **Components.** Review components by type (**Earning**, **Deduction**, **Employer contribution**, **Reimbursement**). Select **Add Component** to create one. Each row shows its calculation (for example percentage of gross), whether it is taxable and the PF, ESI, PT and TDS settings.
2. **Salary Structures.** Select **Create Salary Structure** to combine components with their rules and effective dates. The default structure is **Standard**.
3. **Statutory Rules.** Review PF, ESI, Professional Tax and TDS rules with thresholds, rates and effective dates. Select **Add Statutory Rule** to add or change one.

![Salary Structures.](../images/hr-payroll-structures.png)

![Components.](../images/hr-payroll-components.png)

![Statutory Rules.](../images/hr-payroll-statutory.png)

##### Expected result
New runs use the structures, components and rules that are active at the run month.

##### Important rules and restrictions
- Changing these settings affects **future calculations**. Finalised runs are locked and do not change.
- Rules must be correct under the law that applies to your company. Confirm changes with your accountant.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Tax looks wrong | Check the statutory rule dates and the employee's tax regime and declarations. |

## Running monthly payroll

##### Purpose
Calculate, approve, pay and publish the salary for one month.

##### Required permissions
`payroll:process` to create, calculate, adjust and cancel; `payroll:approve` to approve, finalize, mark paid and publish.

##### How to access
**Payroll** → **Payroll Runs**.

##### Steps
1. Select **Create Payroll Run**. Choose the **Month** and **Year**, the **Loss-of-pay basis** (**Calendar days**, **Working days** or **Fixed 30 days**), an optional **Pay date** and **Notes**. Select **Create Run**.
2. Open the run (select its row). Read the banner about employees without a salary.
3. Select **Calculate Payroll**. Read the totals: **Employees**, **Net Salary**, **Gross**, **Deductions**, **Employer Cost**.
4. Select an employee to open the detail drawer. Check **Attendance** (paid days, loss of pay), **Earnings**, **Deductions**, **Employer contributions** and the income tax computation. Use **+ Add** for bonuses, arrears or recoveries, or **Put salary on hold**.
5. After changes select **Recalculate**.
6. Select **Approve**, then **Finalize** (confirm). The run is now locked.
7. After the bank transfer select **Mark Payments Paid** (confirm).
8. Select **Publish Payslips** so employees can see them.
9. Use **Export** on the run to download its data.

![Create Payroll Run. (1) Month, (2) Year, (3) Loss-of-pay basis, (4) Create Run.](../images/hr-payroll-create-run.png)

![A payroll run in status Calculated.](../images/hr-payroll-run-detail.png)

![An employee's payroll detail.](../images/hr-payroll-item-drawer.png)

##### Expected result
Run status moves **Draft → Calculated → Approved → Finalized**. Payments show as paid and payslips as published. Employees receive a "Payslip published" notification.

##### Important rules and restrictions
- **One run per month.** Check attendance corrections and approved leave **before** you calculate.
- Pending leave requests that are decided after calculation require a **Recalculate** while the run is not finalised.
- **Finalize locks the run.** Locked runs cannot be deleted. Use **Cancel** only before finalisation.
- **Delete** is available only for runs in **Draft** or **Cancelled** status.
- Employees whose salary is on hold are excluded from payment until released.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "21 active employee(s) have no salary" | Add salaries under **Payroll → Employees**, then recalculate. |
| A wrong amount in a draft | Fix the cause (attendance, leave or salary), then **Recalculate**. |
| I cannot see Approve or Finalize | You do not have `payroll:approve`. |

## Payroll reports

##### Purpose
Produce registers, payslip reports, statutory filings and bank transfer files.

##### Required permissions
`payroll-reports:read-all`.

##### How to access
**Payroll** → **Reports**.

##### Steps
1. Choose the **month** and **year** at the top (the TDS report covers the financial year).
2. Find the report in the list and select **Generate**.
3. Available reports: **Payroll Register**, **Payslip Report**, **Employee Salary Summary**, **Department-wise Payroll**, **Bank Transfer File**, **PF Report**, **ESI Report**, **Professional Tax Report**, **TDS Report**, **Cost to Company Report**, **Employee Loan Report**, **Leave / LOP Report**.

![Payroll Reports.](../images/hr-payroll-reports.png)

##### Expected result
The report is generated and downloaded.

##### Important rules and restrictions
- The **Bank Transfer File** marks employees without approved bank details as **MISSING** and never changes payment status.
- Generating a report is recorded in the activity log.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A report is empty | Check that the selected month has a calculated run. |

# Exit Management

## Handling a resignation

##### Purpose
Run a leaver's notice period, handover, settlement and access removal in order.

##### Required permissions
`exit:manage`. Checklists: `checklists:read`, `checklists:update`.

##### How to access
Select **Offboarding** in the sidebar (page title **Onboarding & Offboarding**) → tab **Offboarding**.

##### Steps
1. Filter the list by **All**, **Awaiting manager**, **Awaiting HR**, **Notice period**, **Access revoked** or **Closed**.
2. Select a row. A side panel opens with the request: type, **Last working day**, **Reporting manager**, **Reason**, **Decision note**.
3. For a request that is awaiting a decision select **Approve** or **Reject** (add a note). If the manager is not available HR can approve directly.
4. In the **Notice period** the panel shows **Handover** (move what the person manages to someone who is staying) and **Full & final settlement** (select **Prepare settlement**). Letters (relieving letter, experience certificate) are generated once the settlement is approved.
5. Complete the exit checklist tasks.
6. When everything is cleared select **Revoke access** and confirm.

![Offboarding list. (1) Offboarding tab, (2) Onboarding tab, (3) An exit request.](../images/hr-offboarding.png)

![An exit awaiting a decision.](../images/hr-offboarding-detail.png)

![An exit in the notice period. Revoke access, Handover and Full & final settlement.](../images/hr-offboarding-notice.png)

##### Expected result
The status moves **Awaiting manager → Awaiting HR → Notice period → Access revoked → Closed**. After access is revoked the person can no longer sign in.

##### Important rules and restrictions
- An employee can have only one open exit at a time.
- Access can be revoked only after the required checklist steps are completed.
- Exit tasks assigned to you appear under **Exit tasks** in the sidebar when something is waiting for you.
- Deactivating an employee is not a substitute for the exit workflow.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Revoke access" does not work | A checklist step is not complete. Open the tasks and finish them. |
| I cannot generate a relieving letter | The settlement must be approved first. |

# Company Information and Communication

## Publishing policies

##### Purpose
Give every employee access to company policies.

##### Required permissions
`policies:manage` (HR and Admin); everyone has `policies:read`.

##### How to access
Select **Policies** in the sidebar.

##### Steps
1. Select **Upload policy**.
2. Enter the **Title** (for example "Leave policy 2026") and the **Category** (pick one or type your own), optionally add a **Description**, attach the file and save.
3. Use the filter by category. Edit, replace or delete a policy from its row.

![Policies page for HR.](../images/hr-policies.png)

##### Expected result
The policy is listed under its category for all employees.

##### Important rules and restrictions
- Upload the final approved version only. Replace a document when the policy changes.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Employees cannot see a policy | Check that the upload finished and the category filter is not hiding it. |

## Holidays and events

##### Purpose
Keep the company holiday list correct. It is used by leave and attendance.

##### Required permissions
`holidays:create`, `holidays:update`, `holidays:delete`. (Company **events** are created by Admin.)

##### How to access
Select **Holidays & Events**.

##### Steps
1. Select **Add Holiday**.
2. Enter the **name** and **date**, choose the **type** (**National**, **Public**, **Restricted** or **Company**), tick the optional-holiday box if employees may choose to take it, add an optional description, and save.
3. Select a holiday on the calendar to edit or delete it.

![Holidays & Events for HR.](../images/hr-calendar.png)

##### Expected result
The holiday appears on every employee's calendar. Leave requests no longer count that day.

##### Important rules and restrictions
- Changing a holiday affects leave calculations for requests made afterwards.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| An employee was charged leave for a holiday | The holiday was added after the request. Review the request. |

## Asset register and asset requests

##### Purpose
Keep track of company equipment and answer employee requests.

##### Required permissions
`assets:*`, `asset-setup:manage` and `asset-requests:review` (HR and Admin).

##### How to access
Select **Assets** in the sidebar.

##### Steps
1. Read the summary: **Total Assets**, **Assigned**, **In Stock**, **Under Maintenance**.
2. Use the tabs **All Assets**, **Assigned**, **In Stock**, **Maintenance**, **Retired**, **Requests**, **Setup**.
3. Select **Add Asset** to register a new item.
4. Open an asset to **assign** it to an employee, **Mark as Returned**, **Send for Repair** or **Retire Asset**.
5. In **Requests** approve or reject employee requests.
6. In **Setup** manage categories, locations and vendors.

![Asset register.](../images/hr-assets.png)

##### Expected result
The asset history shows each assignment and repair.

##### Important rules and restrictions
- An asset that has history cannot be deleted; retire it instead.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| An asset is assigned to the wrong person | Mark it as returned and assign it again. |

## Chat and notifications for HR

##### Purpose
Communicate with employees and receive HR-related notifications.

##### Required permissions
`chat:read`, `chat:post`, `chat:moderate`.

##### How to access
**Chat** in the sidebar and the bell in the top bar.

##### Steps
1. Use **Chat → # company** for company-wide messages and announcements.
2. As moderator you can delete any message that breaks company rules.
3. Watch the bell for leave requests, bank detail changes, exit submissions, asset requests, document expiry and mentions.

![Company chat for HR.](../images/hr-chat.png)

##### Expected result
Messages are visible to the whole company.

##### Important rules and restrictions
- Do not post personal or salary information in chat.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A request notification is missing | Open the related page directly from the sidebar. |

# Your Own Attendance, Leave and What HR Cannot Do

## Your personal tools

HR staff are employees too. You can check in and out, add work sessions, apply for leave and keep your profile exactly as described in the **Employee Guide**. Your sidebar shows **Attendance**, **Leave** and **My Assets** under **My work**. HR does **not** have a "My payslips" page in the default setup; ask the Super Admin if you need one.

![Your own Leave page.](../images/hr-own-leave.png)

## What HR cannot do

| Area | Result for HR |
|---|---|
| Projects and tasks | Not available in the sidebar. |
| Invoice & Billing | Not available. |
| Company Setup (departments, designations, shifts, leave types, roles) | Not available. Ask the Super Admin. |
| Give the roles HR, Admin or Super Admin | Not allowed. |
| Create company events | Not available (holidays only). |
| Recent activity (audit log) panel | Not available. |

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
