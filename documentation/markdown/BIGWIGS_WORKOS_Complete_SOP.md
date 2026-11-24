---
title: Complete Standard Operating Procedures
subtitle: All roles: Admin, HR, Project Manager and Employee
audience: All roles
version: 1.0
date: 19 November 2026
type: sop
h1: part
---

# About This Document

## Purpose and scope

This **Complete Standard Operating Procedure (SOP)** describes how the four user roles of BIGWIGS WORKOS use the application: **Admin**, **HR**, **Project Manager** and **Employee**. It combines the four role guides in one book and adds the information that is shared by all roles.

Only functions that exist in the application are described. Everything in this book was checked against the running application, its screens and its permission settings on **19 November 2026**. Screenshots were taken from a test installation that uses invented sample data. No real employee data, passwords or company secrets are shown.

## How the book is organised

| Part | Content | Read it if you are |
|---|---|---|
| Part 1 | Roles and permissions, shared workflows, known limitations | Anyone, especially managers and auditors |
| Part 2 | Getting started (sign-in and screen tour) | Anyone |
| Part 3 | Employee procedures | An employee, or checking what employees can do |
| Part 4 | Project Manager procedures | A project manager |
| Part 5 | HR procedures | An HR officer |
| Part 6 | Admin procedures, including Super Admin-only functions | An administrator |
| Part 7 | Glossary | Anyone |

Every procedure uses the same pattern: **Purpose**, **Required permissions**, **How to access**, **Steps**, **Expected result**, **Important rules and restrictions**, **Common problems and solutions**.

## How a screenshot is annotated

Orange numbered boxes mark the buttons and areas that the steps refer to. The legend is in the caption under the picture.

## Conventions

- **Bold** text is a label you see on the screen, for example **Check In**.
- A name in `code style` is the technical name of a permission, for example `leave-requests:approve`.
- The word "Super Admin" always means the top administrator account. "Admin" is the standard administrator role.
- The **Team Leader** role also exists in the application. It is outside the scope of this book.

# Roles, Permissions and Workflows

## Roles and Permissions

### How access control works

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

### The four roles at a glance

| Role | What the role is for | Typical sidebar |
|---|---|---|
| **Admin** | Operations: people records, projects (all), attendance, leave, offboarding, assets, billing, policies, calendar. No payroll, no company set-up. | Dashboard, Attendance, My Assets, Projects, Chat, Team Attendance, People, Leave Approvals, Offboarding, Policies, Holidays & Events, Assets, Invoice & Billing, Audit Flags |
| **HR** | People operations: employees, attendance, leave, payroll, exits, policies, holidays, assets. No projects, no billing, no company set-up. | Dashboard, Attendance, Leave, My Assets, Chat, Team Attendance, People, Leave Approvals, Offboarding, Payroll, Policies, Holidays & Events, Assets, Audit Flags |
| **Project Manager** | Projects, project teams and tasks, plus leave approvals. Read-only people directory. | Dashboard, Attendance, Leave (balance only), My Assets, My Team, Projects, Chat, People, Leave Approvals, Policies, Holidays & Events |
| **Employee** | Own work: attendance, leave, projects and tasks, payslips, assets, chat. | Dashboard, Attendance, Leave, Payroll (payslips), My Assets, Projects, Chat, Policies, Holidays & Events |

The **Super Admin** (not one of the four user roles) has every permission. In addition to the Admin pages it sees **Company Setup** and **Payroll**. Its account is not linked to an employee record, so it has no personal Attendance, Leave or My Assets pages.

### Which pages each role can open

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

### Detailed capability matrix

This table was generated from the permissions stored in the application database for each role. "Yes" means the role holds every permission listed for that row.

| Capability | Super Admin | Admin | HR | Project Manager | Employee |
|---|---|---|---|---|---|
| **PEOPLE** | | | | | |
| View the employee directory | Yes | Yes | Yes | Yes | - |
| Create employees | Yes | Yes | Yes | - | - |
| Edit employee details | Yes | Yes | Yes | - | - |
| Activate / deactivate employees | Yes | Yes | Yes | - | - |
| View and edit own personal information | Yes | Yes | Yes | - | Yes |
| Request a change of own bank details | Yes | Yes | Yes | - | Yes |
| Approve bank detail changes | Yes | Yes | Yes | - | - |
| Verify employee documents | Yes | Yes | Yes | - | - |
| Give roles HR / Admin (user-roles) | Yes | Yes | - | - | - |
| Create, edit and delete roles | Yes | - | - | - | - |
| Create and manage teams | Yes | Yes | - | - | - |
| Edit team members | Yes | Yes | - | Yes | - |
| Departments and designations (change) | Yes | Yes | - | - | - |
| **ATTENDANCE AND SHIFTS** | | | | | |
| Check in and check out | Yes | Yes | Yes | Yes | Yes |
| View all employees' attendance | Yes | Yes | Yes | - | - |
| Correct / mark attendance | Yes | Yes | Yes | - | - |
| Manage work sessions (own) | Yes | Yes | Yes | Yes | Yes |
| Review audit flags | Yes | Yes | Yes | - | - |
| Plan shifts / assign shifts | Yes | Yes | Yes | - | - |
| Create and delete shift definitions | Yes | Yes | - | - | - |
| **LEAVE** | | | | | |
| Apply for own leave | Yes | Yes | Yes | - | Yes |
| Approve, reject or send back leave | Yes | Yes | Yes | Yes | - |
| Allocate and adjust leave balances | Yes | Yes | Yes | - | - |
| Create leave types | Yes | Yes | Yes | - | - |
| **PAYROLL** | | | | | |
| View own payslips | Yes | - | Yes | - | Yes |
| View all payroll | Yes | - | Yes | - | - |
| Manage salaries, structures and rules | Yes | - | Yes | - | - |
| Create and calculate payroll runs | Yes | - | Yes | - | - |
| Approve, finalise, pay and publish payroll | Yes | - | Yes | - | - |
| **PROJECTS AND TASKS** | | | | | |
| See projects they belong to | Yes | Yes | - | Yes | Yes |
| See every project (without membership) | Yes | Yes | - | - | - |
| Create projects | Yes | Yes | - | Yes | - |
| Delete projects | Yes | Yes | - | Yes | - |
| Manage project members | Yes | Yes | - | Yes | - |
| Create tasks | Yes | Yes | - | Yes | - |
| Update tasks, comment, attach files | Yes | Yes | - | Yes | Yes |
| Assign task assignees | Yes | Yes | - | Yes | - |
| Manage board columns | Yes | Yes | - | Yes | - |
| Delete tasks | Yes | Yes | - | Yes | - |
| **COMPANY TOOLS** | | | | | |
| Exit: submit own resignation | Yes | Yes | Yes | Yes | Yes |
| Exit: approve and offboard others | Yes | Yes | Yes | - | - |
| Onboarding checklists (start and manage) | Yes | Yes | Yes | - | - |
| Read chat and post messages | Yes | Yes | Yes | Yes | Yes |
| Delete other people's chat messages | Yes | Yes | Yes | - | - |
| Read policies | Yes | Yes | Yes | Yes | Yes |
| Upload and manage policies | Yes | Yes | Yes | - | - |
| Manage holidays | Yes | Yes | Yes | - | - |
| Manage company events | Yes | Yes | - | - | - |
| Asset register (manage) | Yes | Yes | Yes | - | - |
| My Assets (own assets and requests) | Yes | Yes | Yes | Yes | Yes |
| Invoice & Billing | Yes | Yes | - | - | - |
| View recent activity (audit log) | Yes | Yes | - | - | - |

> **Reading the table.** Several differences are deliberate. For example, only HR and the Super Admin hold payroll permissions, only Admin and the Super Admin handle billing, and only the Project Manager, Admin and Super Admin can create projects.

### Highlights of the differences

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

## Shared Workflows

### Leave request, approval and effect

1. The **Employee** (or HR) opens **Leave → New Request**, chooses the type and dates and submits. Days are held as **Pending**.
2. Approvers (**HR**, **Admin**, **Project Manager**) receive a notification. They open **Leave Approvals** and choose **Approve**, **Reject** or **Send back**.
3. The employee is notified. Approved days move to **Used**; rejected, sent-back or cancelled days return to the balance.
4. Approved leave appears on the company calendar. Attendance and payroll use it: **unpaid** leave and absences become **loss of pay** in the next payroll calculation.
5. If nobody decides before the first leave day, reminders and an escalation are sent to Admins. The application never approves or rejects by itself.

### Attendance, correction and payroll

1. The **Employee** checks in and out and logs work sessions.
2. The system marks the day **Present**, **Late**, **Early checkout** or **Absent** from the employee's shift, and runs automatic checks that create **audit flags**.
3. **HR or Admin** review flags and correct records (**Mark attendance**) before payroll is calculated.
4. **HR** creates and calculates the **Payroll Run**. Loss of pay comes from attendance and unpaid leave.
5. HR approves, finalises, marks payments paid and publishes payslips. The **Employee** sees the payslip on the **Payroll** page.

### From new joiner to leaver

1. **HR or Admin** adds the employee (**People → Add Employee**) and gives the first password.
2. HR starts the **onboarding checklist** on the employee's profile. The employee completes their steps under **Onboarding**.
3. HR allocates **leave balances** and adds the employee to **payroll** with a salary.
4. When the employee leaves, the employee submits a **resignation** (**Profile & Settings → Resignation**).
5. The manager and HR approve it (**Offboarding**). During the notice period HR completes handover, the full and final settlement, letters and exit tasks.
6. HR selects **Revoke access**. The employee can no longer sign in and the exit is closed.

### Project work

1. A **Project Manager** (or Admin) creates the project and adds members (**Members → Manage**).
2. The manager creates tasks, assigns people, sets priority and due date, and arranges columns.
3. **Employees** open their tasks, update details, comment and attach files.
4. The manager monitors **Overview** and the dashboard and reads **My Team** for attendance and hours.

## Known Limitations of the Current Version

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

# Getting Started


This chapter is the same for every role. It explains how to sign in, how to find your way around, and the small tools that appear on every page.

### Signing in and out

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

### Resetting a forgotten password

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

### Finding your way around the screen

The screen has two fixed parts: the **sidebar** on the left and the **top bar** across the top.

- The **sidebar** is a narrow strip of icons. Hold the mouse over an icon to see its name. Icons are grouped by purpose: your own work, shared work, people management and company tools. You only see the pages your role is allowed to open.
- On a phone or a small window the sidebar is hidden. Select the menu button at the top left to open it.
- The **top bar** has the page path, the **search box**, the **theme button**, **sticky notes**, the **notification bell** and your **account menu**.

![The top bar and sidebar on the Employee Dashboard. (1) Sidebar, (2) Search, (3) Notifications, (4) Account menu, (5) Check In, (6) My Requests, (7) Latest payslip.](../images/emp-dashboard.png)

##### Important rules and restrictions
- If you type a page address that your role cannot open, the page says **"You don't have permission to view this page."** This is normal and no data is changed.
- Some sidebar items appear only when they are needed. For example **Onboarding** appears only while you have an open new-joiner checklist, and **Exit tasks** appears only when someone's exit has a step waiting for you.

### Search, notifications, sticky notes and account menu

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

### What notifications you may receive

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

# Employee Procedures

## Your Dashboard

### Reading the Employee Dashboard

##### Purpose
See your month at a glance and do the most common daily actions (check in, check out, follow a leave request) from one page.

##### Required permissions
Standard Employee role. The Dashboard needs no extra permission.

##### How to access
Select **Dashboard** in the sidebar (the first icon). It also opens right after you sign in.

##### Steps
1. Read the four cards at the top: **Present Days**, **Absent Days**, **Late Arrivals** and **Total Worked**. All four are for the current month.
2. Use **Today's Attendance** to **Check In** or **Check Out** (see the Attendance chapter).
3. Read **My Requests** to see your leave requests and their status. Select **Cancel** next to a request to withdraw it.
4. Read **Latest payslip** for your most recent published salary slip. It says "No payslips yet" until HR publishes one.
5. Read **Upcoming Holidays** for the next company holidays. Select **View All** to open the full calendar.
6. Select **Updated just now** (the refresh button) to reload the numbers.

![Employee Dashboard. (1) Sidebar, (5) Check In, (6) My Requests, (7) Latest payslip.](../images/emp-dashboard.png)

##### Expected result
The cards show your own data only. No other employee's information is shown.

##### Important rules and restrictions
- The Dashboard is read-only except for Check In, Check Out and Cancel.
- Numbers are for the **current calendar month** and use the company time zone.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Cards show zero although I worked | Attendance counts only days where you checked in. Open **Attendance** and check your history. Ask HR to correct a missing day. |
| Latest payslip is empty | A payslip appears only after HR has published the month's payroll. |

## My Profile and Settings

### Opening and understanding your profile

##### Purpose
Keep your personal details, emergency contacts, bank account and documents up to date so that HR and Payroll have correct information.

##### Required permissions
Employee role: personal information (view and update), emergency contacts (view, add, change, delete), bank details (view and request a change), employee documents (view and upload).

##### How to access
Select your name at the top right, then **Profile**. The page is called **Profile & Settings**.

##### Steps
1. Look at the tabs under your photo: **Personal info**, **Emergency contacts**, **Bank details**, **My team**, **Documents**, **My activity** and **Resignation**.
2. Select a tab to open it.
3. To change your photo, select the camera button on the photo, choose a PNG, JPEG or WebP picture of up to 1 MB, move and zoom the picture inside the square, and save.

![Profile & Settings with the Personal info tab. (1) Upload photo, (2) Tabs, (3) Edit.](../images/emp-settings-personal.png)

##### Expected result
The new photo appears on your profile and next to your name.

##### Important rules and restrictions
- Photos must be PNG, JPEG or WebP and not larger than 1 MB.
- Your name, employee code, department, designation and shift are set by HR. You cannot change them here.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The photo is refused | Check the file type and size. Reduce a large picture before uploading. |
| I need to change my department or designation | Ask HR. Those fields are managed by HR. |

### Updating personal information

##### Purpose
Record your date of birth, contact details, address and identifiers.

##### Required permissions
`employee-personal-info:update` (granted to every Employee).

##### How to access
**Profile & Settings** → **Personal info**.

##### Steps
1. Select **Edit**.
2. Fill in or change the fields you need: **Date of Birth**, **Gender**, **Marital Status**, **Personal Email**, **Phone**, **Alternate Phone**, **PAN**, **Address Line 1**, **Address Line 2**, **City**, **State**, **Country**, **Postal Code**.
3. Save the form.

##### Expected result
The saved values are shown on the page. HR sees the same record.

##### Important rules and restrictions
- Enter only information you are willing to share with HR. Your PAN is needed for the tax information shown in Payroll.
- Do not enter another person's details in your own record.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Save does not work | Read the red message under the field. Correct it and save again. |

### Managing emergency contacts

##### Purpose
Tell the company whom to call in an emergency.

##### Required permissions
`employee-emergency-contacts:read`, `create`, `update`, `delete` (granted to every Employee).

##### How to access
**Profile & Settings** → **Emergency contacts**.

##### Steps
1. Select **Add Contact** to add a person. Enter the name, relationship and phone number and save.
2. Select **Edit** beside a contact to change it.
3. Delete a contact you no longer need.

##### Expected result
The contact list shows each person with relationship and phone number, for example "Father · +91 …".

##### Important rules and restrictions
- Keep at least one working phone number. HR can see these contacts.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot see Add Contact | Your account may not be linked to an employee record. Contact HR. |

### Adding or changing bank details

##### Purpose
Tell Payroll the account into which your salary must be paid.

##### Required permissions
`employee-bank-details:read` and `employee-bank-details:update` (granted to every Employee). Approval is done by HR and Admin.

##### How to access
**Profile & Settings** → **Bank details**.

##### Steps
1. Select **Add details** (or **Edit** if details already exist).
2. Enter the **Account holder name**, **Bank name**, optional **Branch**, **Account number** (9 to 18 digits), **Confirm account number**, **IFSC** (for example HDFC0001234) and the **Account type** (Savings or Current).
3. Submit the request. The two account numbers must match.
4. Wait for HR. You can use **Cancel request** while the request is still waiting.

##### Expected result
The request is sent to HR for review. You receive a notification when it is approved or rejected.

##### Important rules and restrictions
- Changes are **reviewed by HR before they take effect**. Until then payroll uses the old details.
- Account numbers are stored in encrypted form and shown masked on screen.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The payroll page says "No bank details on file yet" | Add them here and wait for approval. |
| My request was rejected | Read the decision note, correct the details and submit again. |

### Uploading and viewing documents

##### Purpose
Keep identity, compliance and other employee documents on your record.

##### Required permissions
`employee-documents:read` and `employee-documents:create`. Only HR or an Admin can **verify** a document.

##### How to access
**Profile & Settings** → **Documents**.

##### Steps
1. Select **Add Document**.
2. Choose the **Document type**, attach the file and save.
3. HR may mark the document as **verified**.
4. To remove a document you uploaded by mistake, use the delete icon. This works only while the document is **not yet verified**.

##### Expected result
The document is listed on your record.

##### Important rules and restrictions
- Files are stored privately and are shown through short-lived secure links.
- Once a document is verified, only HR or an Admin can delete it.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Upload fails | Check the file type and size, then try again. Large scans may need to be compressed. |

### My team and my activity

##### Purpose
See the team you belong to and your own recent sign-in sessions.

##### Required permissions
Employee role (view).

##### How to access
**Profile & Settings** → **My team** or **My activity**.

##### Steps
- **My team** lists each team you belong to, its department, the team leader and the members.
- **My activity** shows whether you are currently active (**Presence**) and a list of your recent sessions with the time you were active and the last page you used.

##### Expected result
You see your teams and your own sessions only.

##### Important rules and restrictions
- Activity information is collected by the application for attendance quality checks. It is shown to you here so that it is transparent.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| My team is empty | You have not been added to a team yet. Ask your manager or HR. |

## Attendance

### Checking in and checking out

##### Purpose
Record the start and end of your working day. Your attendance, late marks and worked hours come from these two actions.

##### Required permissions
`attendance:check-in`, `attendance:check-out` and `attendance:read`.

##### How to access
Select **Attendance** in the sidebar, or use the **Check In** button on the Dashboard.

##### Steps
1. At the start of your day select **Check In** (1). The time is recorded and the status shows **Present** or **Late**.
2. Work as usual.
3. At the end of your day select **Check Out** (2).

![Attendance page before checking in. (1) Check In, (2) Check Out, (3) Add Session, (4) Attendance History.](../images/emp-attendance.png)

![After checking in the Check Out button becomes active. (1) Check Out, (2) Today's Work Sessions, (3) Add Session.](../images/emp-attendance-checked-in.png)

##### Expected result
A message "Checked in" appears. The circle shows your check-in time and the status "Checked in". After check-out it shows your total working time.

##### Important rules and restrictions
- You can check in **once per day**. A second attempt shows "You have already checked in today".
- You must check in before you can check out. After checking out you cannot check out again that day.
- Your status (**Present**, **Late**, **Early checkout** or **Absent**) is decided from your assigned **shift**, including its late grace time.
- You cannot create or edit past attendance yourself. If you forgot to check in or out, ask HR to correct it.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Check In is greyed out | You have already checked in today, or your account is not linked to an employee record. |
| I forgot to check out | Tell HR. HR can correct the record with a reason, and the correction is logged. |
| I was marked Late | Late is calculated from your shift start plus the grace time. If the shift is wrong for you, ask HR to change your shift. |

### Logging work sessions (your timesheet)

##### Purpose
Record the blocks of time you actually work during the day. Sessions add up to your **Total Working Time** and are checked against your attendance.

##### Required permissions
`work-sessions:read` and `work-sessions:manage` (granted to every Employee).

##### How to access
**Attendance** → **Today's Work Sessions**.

##### Steps
1. After checking in, select **Add Session**. A session starts at the current time and is shown as **Active now**.
2. When you stop working, for example for a long break, select **End Session**.
3. To correct a session, select the pencil icon beside it.
4. Start a new session when you resume work.

![An active work session. (1) End Session, (2) Edit (pencil icon). Add Session is greyed out while a session is active.](../images/emp-work-session.png)

##### Expected result
The session list shows each block with its start and end time and the time worked.

##### Important rules and restrictions
- Only **one session can be active at a time**.
- Sessions belong to a day of attendance. Add sessions only after you have checked in.
- The company runs automatic checks. For example, a session that overlaps another one, or a day with attendance but no work session, may be flagged for HR review.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Add Session is disabled | A session is already active. End it first. |
| I forgot to end a session | Use the pencil icon to correct the end time, or ask HR. |

### Viewing your attendance history and report

##### Purpose
Check your own days, hours and statuses, and download them if needed.

##### Required permissions
`attendance:read`.

##### How to access
**Attendance** → scroll to **Attendance History** and **Attendance Report**.

##### Steps
1. In **Attendance History** use the status filter (**All statuses**, **Present**, **Late**, **Early checkout**, **Absent**) and the month arrows to change the month.
2. In **Attendance Report** choose **Daily**, **Weekly** or **Monthly**. The calendar beside the table colours each day.
3. Select **Download CSV** to save the report as a spreadsheet file.

![Attendance Report. (1) Weekly view, (2) Download CSV.](../images/emp-attendance-report.png)

##### Expected result
You see your records for the period you chose. The CSV file contains the same rows.

##### Important rules and restrictions
- You can see only your own attendance.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A day is missing | You did not check in that day, or it was a weekend or holiday. Ask HR if you believe it is wrong. |

### Asking for a shift change or swap

##### Purpose
Request a different shift for a period, or swap shifts with a colleague.

##### Required permissions
Standard Employee role (shift planner "My shifts" page).

##### How to access
**Attendance** → **Shift planner**.

##### Steps
1. Open the **My shifts** tab to see your current and upcoming shifts.
2. Select **Request a change** to ask for another shift, or **Swap with a colleague** to propose an exchange.
3. Follow the form and submit it.
4. Track the result under **My requests**. The **Approvals** tab shows swap requests that colleagues have asked **you** to accept.

![Shift planner for an Employee.](../images/emp-shifts.png)

##### Expected result
The request appears under **My requests** until it is decided.

##### Important rules and restrictions
- A shift change is not final until it is approved.
- Only HR can plan shifts for many people at once. The **Plan shifts** tab is not shown to Employees.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "No shift assigned" | HR has not scheduled a shift for you yet. Ask HR. |

## Leave

### Checking your leave balance

##### Purpose
Know how many days of each leave type you have left.

##### Required permissions
`leave-balances:read` and `leave-types:read`.

##### How to access
Select **Leave** in the sidebar.

##### Steps
1. Open the **Leave** page.
2. Read the **Leave Balance** cards. Each card shows the leave type, the year, the days left and three numbers: **Total**, **Used** and **Pending**.

![The Leave page. (1) Leave Balance, (2) New Request, (3) Submit Request, (4) My Requests.](../images/emp-leave.png)

##### Expected result
The balance card shows, for example, "11 of 12 days left".

##### Important rules and restrictions
- Pending days are held for requests that are waiting for a decision. They return to your balance if the request is rejected, sent back or cancelled.
- Which leave types you see depends on what HR has allocated to you.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A leave type is missing | HR has not allocated that type to you. Ask HR. |

### Applying for leave

##### Purpose
Ask for time off and send the request to your approvers.

##### Required permissions
`leave-requests:apply`.

##### How to access
**Leave** → **New Request**.

##### Steps
1. Choose the **Leave Type** (1).
2. Choose the **Start Date** (2) and **End Date** (3).
3. For one day only, tick **This is a half-day request** (4) if you need half a day, and choose first half or second half.
4. For several days, you may tick **First day is a half day** or **Last day is a half day** to count 0.5 day at either end.
5. Type a **Reason** (5). It is required and can be up to 500 characters.
6. Select **Submit Request** (6). Use **Reset** to clear the form.

![A filled leave request form. (1) Leave Type, (2) Start Date, (3) End Date, (4) Half-day options, (5) Reason, (6) Submit Request.](../images/emp-leave-form-filled.png)

##### Expected result
"Leave request submitted" appears. The request shows in **My Requests** with the status **Pending** and the days are held in your balance. Approvers receive a notification.

##### Important rules and restrictions
- Saturdays, Sundays and company holidays are not counted as leave days.
- The end date cannot be before the start date, and one request can cover at most 366 days.
- You cannot apply if the balance is not enough ("Not enough leave balance for this request").
- You cannot apply for dates that overlap another pending or approved request of yours.
- A half day must fall on a working day. A single half day must start and end on the same date.
- If nobody decides before your first leave day, the application sends reminders and escalates to Admins. **It never approves or rejects a request automatically.**

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Not enough leave balance" | Choose fewer days, a different leave type, or ask HR to review your balance. |
| "You already have a pending or approved leave request that overlaps these dates" | Cancel the earlier request first, or choose other dates. |
| "The selected dates fall on weekends or holidays" | Choose working days. |

### Tracking, cancelling and re-applying

##### Purpose
Follow what happened to a request and withdraw it if your plans change.

##### Required permissions
`leave-requests:apply` to view your own requests, `leave-requests:cancel` to cancel.

##### How to access
**Leave** → **My Requests**, or **My Requests** on the Dashboard.

##### Steps
1. Read the status badge on each request: **Pending**, **Approved**, **Rejected**, **Sent back** or **Cancelled**.
2. To withdraw a request select **Cancel**. It is available for requests that are **Pending** or **Approved**.
3. If a request is **Sent back**, the approver wants a change. Submit a new request with the corrections.

##### Expected result
A cancelled request returns its days to your balance.

##### Important rules and restrictions
- You can cancel only your **own** requests, and only while they are pending or approved.
- **Sent back** releases the held days. It does not become approved. You must apply again.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The Cancel button is missing | The request is already Rejected, Sent back or Cancelled. |
| My request is still Pending near the start date | Contact your manager or HR. The system only reminds approvers. |

## Projects and Tasks

### Opening a project and reading the task board

##### Purpose
See the projects you belong to and the tasks that belong to them.

##### Required permissions
`projects:read`, `tasks:read`, `board-groups:read`, `project-members:read`. You also need to be a **member of the project**.

##### How to access
Select **Projects** in the sidebar. The first project you belong to opens. A **Workspace** list on the left lets you switch to your other projects.

##### Steps
1. Select a project in the **Workspace** list.
2. Use the tabs: **Overview** (progress and team), **Tasks** (the task board), **Sheet** (a shared spreadsheet for the project), **Chat** (project conversation) and **Members** (the project team).
3. On **Tasks**, tasks are grouped in columns such as **To Do**, **In Progress**, **Review** and **Done**. Use the **priority** filter, or select **My tasks** to see only tasks assigned to you. Select **Reset** to clear filters.

![A project task board. (1) Overview, (2) My tasks, (3) Chat.](../images/emp-project-board.png)

##### Expected result
You see a table of tasks with **Task name**, **Assignee**, **Status**, **Priority**, **Due date** and a **Timeline** bar.

##### Important rules and restrictions
- You see only projects you are a member of.
- Employees cannot create or delete tasks, add columns, or change project members. Those actions belong to the Project Manager.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I do not see a project I work on | You have not been added as a member. Ask the Project Manager to add you. |
| "You are not a member of this project" | Same as above. |

### Opening a task and updating it

##### Purpose
Update the details of a task you are working on and keep your team informed.

##### Required permissions
`tasks:update`, `task-comments:create`, `task-attachments:create` (Employee role). You must be a project member who is not a read-only **Viewer**.

##### How to access
On the **Tasks** tab, select the task name.

##### Steps
1. Change the **Description** by typing in the box. It saves when you click outside the box.
2. Change the **Priority** (Low, Medium, High, Urgent) or the **Due date** if the task allows it.
3. Write a note under **Comments** and send it. You can edit or delete your own comments.
4. Select **Upload file** to attach a file (maximum 1 MB per file).
5. Close the window when you are done.

![A task window with description, comments, attachments, priority, due date and assignees.](../images/emp-task-detail.png)

##### Expected result
Your changes are saved immediately. Teammates see your comment. People involved with the task may receive a "Task commented" notification.

##### Important rules and restrictions
- **Status.** The status of a task (To Do, In Progress, Review, Done) is shown in the task list and follows the column the task sits in. In the current version of the application there is no button for an employee to move a task to another column. Tell your Project Manager in a comment or in the project chat when your work is ready for review.
- You cannot add or remove assignees, and you cannot delete tasks.
- Viewers have read-only access.
- Attachments are limited to 1 MB each.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Viewers have read-only access to this project" | Ask the Project Manager to change your project role. |
| An attachment is refused | The file is too large or the type is not allowed. Compress it or use another format. |

### Using the project chat

##### Purpose
Discuss project work with the project team in one place.

##### Required permissions
`chat:read` and `chat:post`, plus project membership.

##### How to access
Open the project and select the **Chat** tab.

##### Steps
1. Type your message in the box at the bottom.
2. Select **Send**.

##### Expected result
Your message appears for all project members.

##### Important rules and restrictions
- You can edit your own messages. Only moderators (HR and Admin) can delete other people's messages.
- File attachment in chat is shown as "coming soon" and is not available yet.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot send a message | Check that the message is not empty and that you are still a member of the project. |

## Payroll and Payslips

### Viewing and downloading payslips

##### Purpose
Read your monthly salary details and keep a copy of your payslip.

##### Required permissions
`payroll-reports:read` (your own reports only).

##### How to access
Select **Payroll** in the sidebar.

##### Steps
1. Choose a **Financial Year** (for example **Apr 2026 – Mar 2027**).
2. Stay on the **Payslips** tab. The **Payslip History** table lists each published month with **Pay date**, **Gross salary**, **Deductions**, **Net salary** and **Status** (**Paid** or **Pending**).
3. Use the **All Status** filter if needed.
4. Select the actions button on a row (**Actions for <month>**) and choose **View** to see the payslip or **Download PDF** to save it.

![Payroll page. (1) Financial Year, (2) Payslips, (3) Salary Details.](../images/emp-payroll.png)

![The row menu offers View and Download PDF.](../images/emp-payslip-menu.png)

![A payslip opened with View.](../images/emp-payslip-detail.png)

##### Expected result
A payslip window opens, or a PDF file is downloaded.

##### Important rules and restrictions
- Only payslips that HR has **published** are visible.
- You can see only your own payroll. You cannot see anyone else's salary.
- Keep payslips private. They contain bank and tax information.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "No payslips found for this financial year" | Choose another financial year, or wait until payroll is published. |
| Download fails | Try again after a few seconds. If it keeps failing, tell HR. |

### Understanding your salary breakup

##### Purpose
Understand how your net salary is made up.

##### Required permissions
`payroll-reports:read`.

##### How to access
**Payroll** → **Salary Details**.

##### Steps
1. Open **Salary Details**.
2. Read **Earnings** (for example Basic Salary, House Rent Allowance, Conveyance Allowance, Special Allowance), **Deductions** (for example Provident Fund, Professional Tax, TDS) and **Employer Contributions**.
3. Read **Net Salary** at the bottom. Below it, **Bank Information** and **Tax Information** (PAN) are shown.

![Salary Details tab.](../images/emp-payroll-salary.png)

##### Expected result
The breakup is based on your **latest processed payslip**, and the month is named above the table.

##### Important rules and restrictions
- Net salary = earnings minus deductions. Employer contributions are paid by the company and are not deducted from you.
- If **Bank Information** says "No bank details on file yet", add them under **Profile & Settings → Bank details**.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| My salary looks wrong | Check **Loss of pay** days in your attendance and leave. Then ask HR for an explanation. |

## Communication and Company Information

### Company chat

##### Purpose
Read company announcements and talk to colleagues in the company-wide channel.

##### Required permissions
`chat:read`, `chat:post`.

##### How to access
Select **Chat** in the sidebar. A small dot on the icon means there are unread messages.

##### Steps
1. Open **Chat**. The channel **# company** is for everyone.
2. Type in the **Message** box and select **Send**.

![The company chat channel.](../images/emp-chat.png)

##### Expected result
Your message is shown to everyone in the company channel.

##### Important rules and restrictions
- The company channel is visible to the whole company. Do not post private information.
- Project conversations are inside each project (**Chat** tab).

##### Common problems and solutions
| Problem | What to do |
|---|---|
| New messages do not appear | Refresh the page. Check your internet connection. |

### Notifications

##### Purpose
Follow updates about your requests, tasks, payslips and other events.

##### Required permissions
None (you receive only your own notifications).

##### How to access
Select the bell, or open the **Notifications** page.

##### Steps
1. Open the list. Select **Unread** to see only new items.
2. Select an item to read it, or select **Mark all as read**.

![The Notifications page. (1) Mark all as read, (2) Unread tab.](../images/emp-notifications.png)

##### Expected result
The red unread number goes down as you read items.

##### Important rules and restrictions
- Notifications cannot be deleted by you. They stay for your records.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I expected a notification and did not get one | Open the related page directly. Notifications are created only when the related event happens. |

### Holidays, events and company policies

##### Purpose
Plan your leave around holidays and read the company rules.

##### Required permissions
`holidays:read`, `events:read`, `calendar:read`, `policies:read`.

##### How to access
Select **Holidays & Events** or **Policies** in the sidebar.

##### Steps
1. On **Holidays & Events** use the month calendar. Holidays, company events, birthdays and your team's approved leave are shown. Select an item for details.
2. On **Policies** open any document to read or download it. The page says "No policies yet" until HR publishes one.

![Holidays & Events calendar.](../images/emp-calendar.png)

![Company Policies (empty until HR uploads documents).](../images/emp-policies.png)

##### Expected result
You see the dates and documents the company has published.

##### Important rules and restrictions
- You can read but not change holidays, events or policies.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Policies is empty | HR has not published a document yet. |

### My Assets

##### Purpose
See the company equipment issued to you, and ask for new equipment or report a problem.

##### Required permissions
`my-assets:read`, `my-assets:request`.

##### How to access
Select **My Assets** in the sidebar.

##### Steps
1. Read **My Assigned Assets**, which lists each asset with category, assigned date and status.
2. Select **Request Asset** to ask for a new item. Use the quick actions to report an issue, request a replacement or start a return.
3. Follow your requests under the **Requests** and **History** tabs.

![My Assets page. (1) Request Asset, (2) My Assigned Assets.](../images/emp-my-assets.png)

##### Expected result
Your request goes to HR or Admin for review. You are notified of their decision.

##### Important rules and restrictions
- Assets are company property for official work only. Report damage immediately and return assets when you leave.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| My asset is not listed | Contact HR or IT with the asset tag. |

## Onboarding and Resignation

### Completing your onboarding checklist

##### Purpose
Complete the steps for a new joiner, such as documents, equipment and access.

##### Required permissions
`checklists:read`.

##### How to access
The **Onboarding** item appears in the sidebar only while your checklist is **in progress**.

##### Steps
1. Open **Onboarding**.
2. Work through each step. Some steps are checked automatically by the application and some are completed by HR.

##### Expected result
When all items are done the checklist is completed and the sidebar item disappears.

##### Important rules and restrictions
- HR starts your checklist. You cannot start it yourself.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I do not see Onboarding | No checklist is open for you. Ask HR if you expect one. |

### Submitting a resignation

##### Purpose
Formally tell the company that you are leaving.

##### Required permissions
`exit:submit` (granted to every Employee).

##### How to access
**Profile & Settings** → **Resignation**.

##### Steps
1. Write your **Reason**.
2. Enter the **Requested last working day**. The standard notice period is 30 days. HR confirms the final date.
3. Select **Submit resignation**.
4. Follow the status on the same page. You can withdraw the resignation while it is still open.

![The Resignation tab.](../images/emp-settings-resignation.png)

##### Expected result
Your manager and HR are notified. The request moves through **Awaiting manager**, **Awaiting HR** and **Notice period**.

##### Important rules and restrictions
- You can have only one open resignation at a time. A rejected or withdrawn resignation can be followed by a new one.
- During your notice period you may be given **Exit tasks** (handover steps). They appear under **Exit tasks** in the sidebar.
- Access to the application is switched off after HR completes the exit checklist and revokes access.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I submitted by mistake | Withdraw the resignation from the same page and tell your manager. |

## Personal Settings and Help

### Your personal settings

##### Purpose
Adjust the way the application looks and sounds for you.

##### Required permissions
None.

##### How to access
Use the top bar.

##### Steps
- **Theme.** Select the moon or sun icon for dark or light mode.
- **Notification sound.** Open the bell and use the sound switch.
- **Sticky notes.** Select the note icon to keep private reminders.
- **Profile photo and details.** See the chapter My Profile and Settings.

##### Expected result
Your choices are remembered on the device you use.

##### Important rules and restrictions
- Theme and sound are stored on your device, so you may need to set them again on another computer.
- To change your password use **Forgot Password?** on the Login page.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| My settings reset | You are using another browser or a private window. Set them again. |

### Frequently asked questions

| Question | Answer |
|---|---|
| Can I see other employees' attendance or salary? | No. Employees can see only their own information. |
| Why can't I see Payroll for the team, Offboarding or Company Setup? | These pages belong to HR, Admin and Super Admin roles. |
| Who approves my leave? | People with the leave approval permission: HR, Admin and Project Managers can see the pending list. |
| Can I edit past attendance? | No. Ask HR for a correction. |
| Who do I contact when something does not work? | Your manager or HR first. They can contact the system administrator. |

# Project Manager Procedures

## Project Manager Dashboard and My Team

### Reading the Project Manager Dashboard

##### Purpose
See the health of the projects you manage, the work that is due, your team's leave and the approvals waiting for you.

##### Required permissions
Role **Project Manager**. The Project Manager Dashboard is shown to users whose role is Project Manager and who do not also hold HR, Admin or Super Admin.

##### How to access
Select **Dashboard** in the sidebar. It opens after sign-in.

##### Steps
1. Read the four cards: **Active projects** (with how many need attention), **Open tasks** (with how many are overdue), **Tasks due this week** and **Team working today**.
2. In **Project Portfolio** read one row per project. Each row shows **Project health** (for example **At Risk** or **Completed**), a short reason (for example "Behind schedule by 44%"), **Task progress**, **Deadline** and the **Team** avatars. Select a project to open it. Select **View all** to open the projects page.
3. Read **Upcoming Leave** to see who is away in the next two weeks, with a link to **Approvals**.
4. Read **Tasks Due Soon**. It lists open tasks due in the next 30 days, overdue ones first.
5. Read **Pending Approvals** and use **Approve** or **Deny** on a request, or **View all** to open the full approvals page.
6. Read **Team insights** for the attendance trend and hours logged this week.

![Project Manager Dashboard. (1) Active projects, (2) Open tasks, (3) Project Portfolio, (4) Tasks Due Soon, (5) Pending Approvals, (6) Upcoming Leave.](../images/pm-dashboard.png)

##### Expected result
The cards and tables show only the projects and people connected to you.

##### Important rules and restrictions
- Project Managers do **not** see the company-wide workforce dashboard that HR and Admin see. Your view is project focused.
- If you also hold the HR, Admin or Super Admin role, you see the company dashboard instead.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A project is missing from Project Portfolio | You are not a member of it. Ask the project owner or an Admin to add you. |
| Numbers look old | Select **Updated just now** (refresh). |

### Using My Team

##### Purpose
Check availability, attendance and hours of everyone working on your projects.

##### Required permissions
Role **Project Manager** (or Team Leader). `employees:read` and `attendance:read` are part of the role.

##### How to access
Select **My Team** in the sidebar.

##### Steps
1. Read the summary: **Team members**, **Working today**, **On leave** and **Avg attendance** (last 30 days).
2. Filter the table with **All**, **Working**, **On leave**, **Absent** or **Not checked in**.
3. Read each row: **Today** status, **This week**, **Projects**, **Hours**, **Attendance** and **On time** percentages.
4. Select a person to open a side panel with today's status, the week day by day, hours logged this week, the last 30 days, active projects and the next planned leave.

![My Team. (1) Summary, (2) Filter chips, (3) Team table.](../images/pm-my-team.png)

![A team member's panel.](../images/pm-my-team-member.png)

##### Expected result
You see who is working today and how reliable attendance has been.

##### Important rules and restrictions
- My Team lists people connected to **your projects** and people who report to you. It is not the full company directory.
- Use this information to support your team. HR remains responsible for attendance corrections and leave balances.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Everyone shows "Not Checked In" | It is early in the day or people have not checked in yet. |
| A teammate is missing | They are not a member of any project you belong to. Add them to the project. |

## Creating and Managing Projects

### Creating a project

##### Purpose
Set up a new project so that its team, tasks and chat are kept in one place.

##### Required permissions
`projects:create`. The Project Manager role has it. Employees do not.

##### How to access
In **Projects**, select the **+** button in the **Workspace** panel, or open the page **Projects → New project**.

##### Steps
1. Type the **Project name** and a **Project code**. Both are required.
2. Optionally write a **Description**.
3. Choose the **Status**: **PLANNING**, **ACTIVE**, **ON HOLD**, **COMPLETED** or **CANCELLED**.
4. Choose the **Priority**: **LOW**, **MEDIUM**, **HIGH** or **URGENT**.
5. Optionally choose a **Start date** and an **End date**.
6. Select **Create project**.

![New project form. (1) Project name, (2) Project code, (3) Status, (4) Priority, (5) Create project.](../images/pm-new-project.png)

##### Expected result
The project is created. You become its **Owner** and the board is ready for tasks.

##### Important rules and restrictions
- The **project code must be unique**. Choose a different code if the system says the code is already used.
- The end date cannot be before the start date.
- Only people who are members can see the project.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Project code already in use" style error | Use a different short code, for example CPR-02. |
| I cannot see the New project option | Your role does not include `projects:create`. Ask an Admin. |

### Editing a project and managing your workspace

##### Purpose
Change project details such as name, status, priority and dates.

##### Required permissions
`projects:update` and a project role of **Owner** or **Manager** in that project.

##### How to access
Open the project and select **Edit** (top right). To work with several projects choose **Manage workspace** at the bottom of the **Workspace** panel.

##### Steps
1. Select **Edit**.
2. Change the name, code, description, status, priority or dates.
3. Select **Save changes**.
4. In **Manage workspace** you can open, edit, archive or delete your projects. Projects are listed under **Active** and **Archived**.

![Edit Project window.](../images/pm-edit-project.png)

##### Expected result
The project overview shows the new values.

##### Important rules and restrictions
- Only a project **Owner** can **delete** a project. Deleting also removes its tasks, comments and attachments and cannot be undone.
- Use status **COMPLETED** or **CANCELLED**, or archive the project, if you only want it out of the way.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Managers or owners only" style message | Your project role is Member or Viewer. Ask the Owner to change it. |

### Adding employees to a project and managing roles

##### Purpose
Give the right people access to the project and decide what each person may do.

##### Required permissions
`project-members:manage` and a project role of **Owner** or **Manager**.

##### How to access
Open the project → **Members** tab → **Manage**.

##### Steps
1. Read the team list. The chips **All**, **Owner**, **Manager** and **Member** count each role. Use the search box to find a person.
2. Select **Manage**. The **Manage members** window opens.
3. Select **Add member** and choose an employee.
4. For each person choose the project role: **Owner**, **Manager**, **Member** or **Viewer**.
5. Remove people who should no longer have access.
6. Select **Done**.

![Project team. (1) Manage, (2) Search.](../images/pm-project-members.png)

![Manage members window with role choices.](../images/pm-manage-members.png)

##### Expected result
New members see the project in their **Workspace** list and receive its tasks.

##### Important rules and restrictions
- **Owner** and **Manager** can change members, edit the project and manage columns.
- **Member** can create and update tasks and comments, depending on the system role.
- **Viewer** can only read.
- A person can be added only once. The Project Manager system role does not by itself give access to every project: you need to be a member, unless an Admin gives you company-wide project access.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot find an employee in the list | The person has no active employee record. Ask HR. |
| An employee says they cannot open the project | Check that they are in the Members list and active. |

## Tasks

### Creating a task

##### Purpose
Break project work into tasks that people can pick up.

##### Required permissions
`tasks:create` and a project role that can write (not Viewer).

##### How to access
Open the project → **Tasks** tab.

##### Steps
1. Select **Add task** (top of the board), or select **Add Item** at the bottom of a column and type the title.
2. In the **New task** window type a **Title**. Optionally write a **Description**.
3. Choose the **Priority** (Low, Medium, High, Urgent) and the **Column** (for example To Do).
4. Optionally choose a **Due date**.
5. Select **Create task**.

![The project Tasks tab. (1) Edit, (2) Overview, (3) Tasks, (4) Members, (5) Chat, (6) Add task, (7) Add Item.](../images/pm-project-board.png)

![New task window.](../images/pm-add-task.png)

##### Expected result
The task appears in the chosen column with its priority and due date.

##### Important rules and restrictions
- The column you choose decides the **status** of the task: To Do, In Progress, Review or Done.
- Employees cannot create tasks. Only roles with `tasks:create` can.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Create task does nothing | The title is empty. Type a title. |

### Assigning a task and setting priority and deadline

##### Purpose
Make clear who is responsible, how important the task is and when it is due.

##### Required permissions
`task-assignees:manage` for assignees, `tasks:update` for priority and due date.

##### How to access
On the **Tasks** tab select the task name to open it.

##### Steps
1. In the right-hand side of the task window find **Assignees**. Select **Add assignee…** and pick a project member. Repeat for more people.
2. Remove an assignee with the remove button next to the name.
3. Choose the **Priority** buttons (**LOW**, **MEDIUM**, **HIGH**, **URGENT**).
4. Set the **Due date**.
5. Edit the **Description** if needed. It saves when you click outside the box.

![A task window. Assignees, priority and due date are on the right.](../images/pm-task-detail.png)

##### Expected result
The task shows the assignee's avatar in the list. The assignee receives a "Task assigned to you" notification.

##### Important rules and restrictions
- Assignees must be **members of the project**. Add the person as a project member first.
- A task can have several assignees.
- Overdue tasks are highlighted on your dashboard.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The person is not in the assignee list | They are not a member of this project. Add them in **Members → Manage**. |

### Managing task status and columns

##### Purpose
Keep the board clear so everyone sees what is waiting, in progress, in review and done.

##### Required permissions
`board-groups:manage` and a project role of **Owner** or **Manager**.

##### How to access
**Tasks** tab. Each column has small buttons on its heading.

##### Steps
1. To add a column select **Add column** at the end of the board.
2. Use **Rename group** to rename a column.
3. Use **Move group up** and **Move group down** to change the order.
4. Use **Delete group** to remove a column that is no longer needed.

##### Expected result
The board shows the new column order and names.

##### Important rules and restrictions
- Task **status** is shown in the list and follows the column. In the current version of the application the screen has **no control to move an existing task from one column to another**. To start a task in the right status, create it in that column with **Add Item** or choose the **Column** in the **New task** window.
- Deleting a column is a serious action. Check the tasks in it first.
- The default columns are **To Do**, **In Progress**, **Review** and **Done**.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I need a task to move to Review | Agree with the team to create a new task in the Review column, or contact your administrator, because the board in this version does not offer a move control. |

### Reviewing work updates, comments and files

##### Purpose
See what your team has done and respond to their updates.

##### Required permissions
`task-comments:read`, `task-comments:create`, `task-comments:moderate`, `task-attachments:read`, `task-attachments:create`, `task-attachments:delete`.

##### How to access
Open a task from the **Tasks** tab.

##### Steps
1. Read **Comments**, which show the author, time and text.
2. Type your reply and send it.
3. As a project manager you can edit or delete any comment (moderation) and remove any attachment.
4. Read **Attachments** and download files (maximum 1 MB per file). Use **Upload file** to add one.
5. To delete a task, select the trash icon at the top of the task window and confirm. This also removes its comments and attachments.

##### Expected result
The comment thread shows the conversation. Deleted items disappear.

##### Important rules and restrictions
- Deleting a task needs a project role of Owner or Manager and cannot be undone.
- Use comments rather than private messages so the history stays with the task.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| A comment is inappropriate | Edit or delete it as moderator, and speak to the person. |

## Monitoring Progress

### Reading the project overview

##### Purpose
See how a project is progressing compared with its plan.

##### Required permissions
`projects:read`, project membership.

##### How to access
Open the project → **Overview** tab.

##### Steps
1. Read the top figures: **Complete** (percent), **Open tasks**, **Overdue** and **Team**.
2. Read **Progress**, which compares **Tasks done** with **Time used** and says whether the project is ahead of or **behind** schedule.
3. Read **Tasks by status** and **By priority**.
4. Read **Team** to see tasks per person (done out of assigned). Select **Manage** to change members.
5. Read **Timeline** (start, deadline, days left, last task done) and **About** (description, status, priority, owner).

![Project Overview.](../images/pm-project-overview.png)

##### Expected result
You can tell at a glance whether the project is on track.

##### Important rules and restrictions
- Percentages are calculated from the tasks on the board. Keep tasks up to date so the numbers are meaningful.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Progress shows "Behind" | Compare the deadline with open and overdue tasks and re-plan with the team. |

### Using the project Sheet and project Chat

##### Purpose
Share a spreadsheet and hold conversations with the project team.

##### Required permissions
Project membership. Editing the **Sheet** needs a project role of Owner, Manager or Member. `chat:read` and `chat:post` for chat.

##### How to access
Open the project → **Sheet** or **Chat** tab.

##### Steps
1. **Sheet.** A shared spreadsheet opens. It is "Shared with everyone on this project". You can open an .xlsx file or download the sheet as .xlsx.
2. **Chat.** Type in the box at the bottom and select **Send**.

![Project Chat.](../images/pm-project-chat.png)

##### Expected result
Members see your messages and sheet changes.

##### Important rules and restrictions
- Only project members can read the project chat.
- A new unsaved sheet shows "Not saved yet" until you save it.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| The Sheet is slow to open | Wait a few seconds; it loads on first use. |

## Team, People and Leave Approvals

### Viewing the people directory and teams

##### Purpose
Find colleagues and see how teams are arranged.

##### Required permissions
`employees:read`, `teams:read`. `teams:update` and `teams:manage-members` allow changes to team members.

##### How to access
Select **People** in the sidebar. Use the **People** and **Teams** tabs.

##### Steps
1. On **People** use the search box and the **All Departments**, **All Designations** and **All Status** filters.
2. On **Teams** read each team with its leader and member count.

![People directory for a Project Manager.](../images/pm-people.png)

##### Expected result
You see the directory. You do not see **Add Employee**.

##### Important rules and restrictions
- Project Managers can read employee information but cannot create or edit employees.
- Salary, bank, personal and document details of others are not available to you.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I need an employee added | Ask HR or an Admin. |

### Approving or rejecting leave requests

##### Purpose
Decide leave requests quickly so employees can plan.

##### Required permissions
`leave-requests:approve` (Project Manager role).

##### How to access
Select **Leave Approvals** in the sidebar, or use **Pending Approvals** on the Dashboard.

##### Steps
1. Open **Leave Approvals**. The **Pending** tab shows request cards. **All requests** shows history.
2. Read the employee, leave type, dates, number of days and reason.
3. Optionally type a comment in **Add a comment (optional)**.
4. Select **Approve**, **Reject** or **Send back**.

![Leave Approvals. Each card has Approve, Reject and Send back.](../images/pm-leave-approvals.png)

##### Expected result
The card disappears from Pending. The employee receives a notification. For an approval the days move from **Pending** to **Used**.

##### Important rules and restrictions
- The buttons act **immediately**. There is no extra confirmation screen, so read the request before you select.
- **Send back** means the employee must apply again. The held days are released.
- The list is not limited to your own team. It shows pending requests for approvers. Agree with HR who decides which requests. When one person decides, the request leaves everyone's list.
- Only requests that are still **Pending** can be decided.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| "Only pending leave requests can be actioned" | Someone else already decided it. Refresh the page. |
| "Not enough leave balance" | The balance changed after the request. Ask HR to review. |

## Your Own Attendance, Leave and Profile

### Using your personal tools

##### Purpose
A Project Manager is also an employee. You check in and out, log work sessions, see your leave balance, use company assets and submit a resignation if you leave. The default Project Manager role gives you fewer personal self-service pages than the Employee role. This section lists exactly what is available.

##### Required permissions
`attendance:read`, `attendance:check-in`, `attendance:check-out`, `work-sessions:manage`, `leave-balances:read`, `my-assets:read`, `my-assets:request`, `exit:submit`.

##### How to access
Use **Attendance**, **Leave**, **My Assets** in the sidebar and **Profile & Settings** (account menu → **Profile**).

##### Steps
1. **Attendance.** Select **Check In** at the start of your day and **Check Out** at the end. Use **Add Session** and **End Session** for work sessions. See the **Employee Guide**, chapter *Attendance*, for the full steps.
2. **Leave.** Open **Leave** to read your **Leave Balance** cards. In the default role the page shows balances only.
3. **My Assets.** Read your assigned assets and use **Request Asset** for new equipment.
4. **Profile & Settings.** You can use **Upload photo**, **My team**, **My activity** and **Resignation**.

![Your own Attendance page.](../images/pm-attendance.png)

![Your Leave page shows balances only.](../images/pm-leave.png)

##### Expected result
Your own attendance and work sessions are recorded.

##### Important rules and restrictions
- **Applying for leave is not available** to the default Project Manager role. The **New Request** form and **My Requests** list do not appear because the role does not include `leave-requests:apply`. Ask HR to record your leave, or ask the Super Admin to add the permission to the role.
- The **Personal info**, **Emergency contacts** and **Documents** tabs in Profile & Settings are empty, and there is **no Bank details** tab, because the role has no permission for them. HR maintains these records for you.
- Project Managers do **not** have the **Payroll** page in the default setup. Ask HR for payslips.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| I cannot apply for leave | The Project Manager role does not include leave application. Contact HR. |
| My personal info tab is empty | The role has no personal-information permission. Contact HR. |
| I do not see Payroll | The Project Manager role has no payroll permission. Ask HR. |

### Chat, notifications, holidays and policies

##### Purpose
Communicate with the company and stay informed.

##### Required permissions
`chat:read`, `chat:post`, `holidays:read`, `events:read`, `calendar:read`, `policies:read`.

##### How to access
**Chat**, **Holidays & Events**, **Policies** in the sidebar; the bell in the top bar.

##### Steps
1. Use **Chat** for company-wide messages. Project chat is inside each project.
2. Use **Holidays & Events** to plan deadlines around holidays.
3. Use **Policies** to read company policies.

##### Expected result
You see company messages, dates and documents.

##### Important rules and restrictions
- Project Managers cannot delete other people's chat messages. Moderation is done by HR and Admin.

##### Common problems and solutions
| Problem | What to do |
|---|---|
| Policies is empty | HR has not published a policy yet. |

## What a Project Manager Cannot Do

The following pages and actions are **not** part of the default Project Manager role. If you open them directly you see "You don't have permission to view this page."

| Area | Result for a Project Manager |
|---|---|
| Team Attendance (company-wide) | Not available. Use **My Team** for your project team. |
| Employee records (create, edit, deactivate) | Not available. Read-only directory. |
| Payroll and payslips | Not available. |
| Offboarding, Audit Flags, Assets register, Invoice & Billing | Not available. |
| Company Setup (departments, shifts, leave policy, roles) | Not available. |
| Deleting other people's chat messages | Not available. |
| Applying for leave (the New Request form) | Not available in the default role. |
| Personal information, emergency contacts, bank details and documents tabs | Empty or missing. HR maintains them. |

# HR Procedures

## The HR Dashboard

### Reading the HR Dashboard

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

## Employee Records and Onboarding

### Finding employees in the directory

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

### Adding a new employee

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

### Opening and reading an employee profile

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

### Editing employee details, deactivating and activating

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

### Starting an onboarding checklist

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

### Documents, emergency contacts and bank detail approvals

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

## Attendance Monitoring

### Viewing team attendance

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

### Correcting or marking attendance for an employee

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

### Reviewing audit flags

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

### Planning shifts and approving shift requests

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

## Leave Management

### Approving, rejecting or sending back leave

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

### Allocating and adjusting leave balances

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

## Payroll Management

### Understanding the Payroll area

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

### Setting up employees in payroll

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

### Salary structures, components and statutory rules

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

### Running monthly payroll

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

### Payroll reports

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

## Exit Management

### Handling a resignation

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

## Company Information and Communication

### Publishing policies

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

### Holidays and events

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

### Asset register and asset requests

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

### Chat and notifications for HR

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

## Your Own Attendance, Leave and What HR Cannot Do

### Your personal tools

HR staff are employees too. You can check in and out, add work sessions, apply for leave and keep your profile exactly as described in the **Employee Guide**. Your sidebar shows **Attendance**, **Leave** and **My Assets** under **My work**. HR does **not** have a "My payslips" page in the default setup; ask the Super Admin if you need one.

![Your own Leave page.](../images/hr-own-leave.png)

### What HR cannot do

| Area | Result for HR |
|---|---|
| Projects and tasks | Not available in the sidebar. |
| Invoice & Billing | Not available. |
| Company Setup (departments, designations, shifts, leave types, roles) | Not available. Ask the Super Admin. |
| Give the roles HR, Admin or Super Admin | Not allowed. |
| Create company events | Not available (holidays only). |
| Recent activity (audit log) panel | Not available. |

# Admin Procedures

## About the Admin Role

BIGWIGS WORKOS has two administrator levels. This guide is written for the **Admin** role. Where a function belongs only to the higher **Super Admin** account, it is placed in its own chapter, **Super Admin-Only Functions**, and marked clearly. The Admin role cannot open those pages unless the Super Admin changes its permissions.

| Level | Purpose | Permissions in a new installation |
|---|---|---|
| **Super Admin** | Owner of the system. Company set-up, roles and permissions, payroll and everything else. | All 142 permissions |
| **Admin** | Day-to-day operations of people, projects, attendance, leave, billing and assets. | 129 of 142 permissions |

The 13 permissions that the Admin role does not have are the ones for **roles** (view, create, update, delete), the **permission catalogue**, **payroll** (read, manage, process, approve), **payroll reports** (own and all) and **tax declarations** (submit, verify).

> **Note.** Roles can be changed by the Super Admin. This guide describes the roles as delivered with the application. If your company has changed a role, the pages you see may differ.

## The Admin Dashboard

### Reading the Admin Dashboard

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

## Employee and User Management

### Managing the employee directory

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

### Adding a new employee and choosing a role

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

### Managing teams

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

### Approving bank changes, verifying documents and handling onboarding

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

## Organization Structure

### Departments, designations and shifts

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

## Project and Task Oversight

### Seeing and managing every project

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

## Attendance, Leave and Payroll Oversight

### Monitoring and correcting attendance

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

### Overseeing leave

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

### Payroll oversight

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

## Reports and System Administration

### Invoice and billing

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

### Asset management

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

### Holidays, events and policies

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

### Chat moderation and notifications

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

## Super Admin-Only Functions

> **Who can use this chapter.** The pages and actions below are available only to the **Super Admin** (or to a user whose role was extended by the Super Admin). A user with the standard **Admin** role sees "You don't have permission to view this page." when opening them.

### Company Setup: departments, designations, shifts and leave policy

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

### Roles and permissions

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

### Assigning roles to users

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

### Payroll (Super Admin)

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

### Differences in the Super Admin's own screen

- The Super Admin account is not linked to an employee record, so the sidebar has **no Attendance, Leave or My Assets** pages and the account menu has only **Logout**.
- The Super Admin sees **Company Setup** and **Payroll**; an Admin sees neither.

![Super Admin Dashboard and sidebar.](../images/sa-dashboard.png)

## What an Admin Cannot Do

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
