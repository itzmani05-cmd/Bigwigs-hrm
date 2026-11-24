# Your Dashboard

## Reading the Employee Dashboard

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

# My Profile and Settings

## Opening and understanding your profile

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

## Updating personal information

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

## Managing emergency contacts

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

## Adding or changing bank details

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

## Uploading and viewing documents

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

## My team and my activity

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

# Attendance

## Checking in and checking out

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

## Logging work sessions (your timesheet)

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

## Viewing your attendance history and report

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

## Asking for a shift change or swap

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

# Leave

## Checking your leave balance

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

## Applying for leave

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

## Tracking, cancelling and re-applying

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

# Projects and Tasks

## Opening a project and reading the task board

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

## Opening a task and updating it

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

## Using the project chat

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

# Payroll and Payslips

## Viewing and downloading payslips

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

## Understanding your salary breakup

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

# Communication and Company Information

## Company chat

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

## Notifications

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

## Holidays, events and company policies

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

## My Assets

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

# Onboarding and Resignation

## Completing your onboarding checklist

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

## Submitting a resignation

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

# Personal Settings and Help

## Your personal settings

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

## Frequently asked questions

| Question | Answer |
|---|---|
| Can I see other employees' attendance or salary? | No. Employees can see only their own information. |
| Why can't I see Payroll for the team, Offboarding or Company Setup? | These pages belong to HR, Admin and Super Admin roles. |
| Who approves my leave? | People with the leave approval permission: HR, Admin and Project Managers can see the pending list. |
| Can I edit past attendance? | No. Ask HR for a correction. |
| Who do I contact when something does not work? | Your manager or HR first. They can contact the system administrator. |
