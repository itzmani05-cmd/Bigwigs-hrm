// Re-shoots every annotated screenshot with scoped, visibility-checked call-outs.
import { open, visit, shot } from './shotlib.mjs';

const only = process.argv[2] || 'all';
const run = (name) => only === 'all' || only === name;
const tall = { width: 1440, height: 1500 };

const helpers = (page) => {
  const M = page.locator('main');
  return {
    M,
    T: (t) => M.getByText(t, { exact: true }),
    B: (n, exact = false) => M.getByRole('button', { name: n, exact }),
  };
};

// ---------------- Employee ----------------
if (run('emp')) {
  const { browser, page } = await open('rahul.verma@bigwigs-demo.test');
  const { M, T, B } = helpers(page);
  await visit(page, '/dashboard', 1500);
  await shot(page, 'emp-dashboard', [
    { n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr', chrome: true },
    { n: 2, loc: page.getByPlaceholder(/Search pages/), chrome: true },
    { n: 3, loc: page.getByRole('button', { name: 'Notifications' }), chrome: true },
    { n: 4, loc: page.getByRole('button', { name: /account menu/ }), chrome: true },
    { n: 5, loc: B('Check In', true) },
    { n: 6, loc: T('My Requests') },
    { n: 7, loc: T('Latest payslip') },
  ]);
  await page.getByRole('button', { name: /account menu/ }).click();
  await page.waitForTimeout(400);
  await shot(page, 'common-account-menu', [
    { n: 1, loc: page.getByRole('menuitem', { name: 'Profile' }), chrome: true },
    { n: 2, loc: page.getByRole('menuitem', { name: 'Logout' }), chrome: true },
  ]);
  await page.keyboard.press('Escape');

  await visit(page, '/attendance', 1000);
  await shot(page, 'emp-attendance', [
    { n: 1, loc: B('Check In', true) },
    { n: 2, loc: B('Check Out', true) },
    { n: 3, loc: B('Add Session') },
    { n: 4, loc: T('Attendance History') },
  ]);
  await B('Check In', true).click();
  await page.waitForTimeout(6000);
  await shot(page, 'emp-attendance-checked-in', [
    { n: 1, loc: B('Check Out', true) },
    { n: 2, loc: T("Today's Work Sessions") },
    { n: 3, loc: B('Add Session') },
  ]);
  await B('Add Session').click();
  await page.waitForTimeout(6500);
  await shot(page, 'emp-work-session', [
    { n: 1, loc: B('End Session') },
    { n: 2, loc: page.locator('main button[aria-label*="dit"], main button:has(svg.lucide-pencil)') },
  ]);
  await T('Attendance Report').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot(page, 'emp-attendance-report', [
    { n: 1, loc: T('Weekly') },
    { n: 2, loc: B('Download CSV') },
  ]);

  await page.setViewportSize({ width: 1440, height: 1200 });
  await visit(page, '/leave', 1000);
  await shot(page, 'emp-leave', [
    { n: 1, loc: T('Leave Balance') },
    { n: 2, loc: T('New Request') },
    { n: 3, loc: B('Submit Request') },
    { n: 4, loc: T('My Requests') },
  ]);
  await M.locator('select').first().selectOption({ label: 'Casual Leave' });
  await M.locator('input[type=date]').nth(0).fill('2026-12-10');
  await M.locator('input[type=date]').nth(1).fill('2026-12-11');
  await M.locator('textarea').fill('Family function');
  await page.waitForTimeout(600);
  await shot(page, 'emp-leave-form-filled', [
    { n: 1, loc: M.locator('select').first() },
    { n: 2, loc: M.locator('input[type=date]').nth(0) },
    { n: 3, loc: M.locator('input[type=date]').nth(1) },
    { n: 4, loc: M.getByText(/First day is a half day/) },
    { n: 5, loc: M.locator('textarea') },
    { n: 6, loc: B('Submit Request') },
  ]);

  await visit(page, '/projects', 1500);
  await shot(page, 'emp-project-board', [
    { n: 1, loc: T('Overview') },
    { n: 2, loc: B('My tasks') },
    { n: 3, loc: T('Chat') },
  ]);
  await visit(page, '/notifications', 800);
  await shot(page, 'emp-notifications', [
    { n: 1, loc: B('Mark all as read') },
    { n: 2, loc: B('Unread') },
  ]);
  await visit(page, '/chat', 800);
  await shot(page, 'emp-chat', [
    { n: 1, loc: page.getByPlaceholder(/message/i) },
    { n: 2, loc: page.getByRole('button', { name: 'Send message' }) },
  ]);
  await visit(page, '/my-assets', 800);
  await shot(page, 'emp-my-assets', [
    { n: 1, loc: B('Request Asset') },
    { n: 2, loc: T('My Assigned Assets') },
  ]);
  await browser.close();

  const a = await open('aarav.mehta@bigwigs-demo.test');
  const h = helpers(a.page);
  await visit(a.page, '/payroll', 1500);
  await shot(a.page, 'emp-payroll', [
    { n: 1, loc: h.M.getByText('Financial Year').first() },
    { n: 2, loc: h.T('Payslips') },
    { n: 3, loc: h.T('Salary Details') },
  ]);
  await a.page.getByRole('button', { name: /Actions for September 2026/ }).click();
  await a.page.waitForTimeout(500);
  await shot(a.page, 'emp-payslip-menu', [
    { n: 1, loc: a.page.getByRole('menuitem', { name: 'View' }) },
    { n: 2, loc: a.page.getByRole('menuitem', { name: /Download/ }) },
  ]);
  await a.browser.close();
}

// ---------------- HR ----------------
if (run('hr')) {
  let { browser, page } = await open('meenakshi.pillai@bigwigs-demo.test');
  let { M, T, B } = helpers(page);
  await visit(page, '/dashboard', 1500);
  await shot(page, 'hr-dashboard', [
    { n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr', chrome: true },
    { n: 2, loc: T('Pending approvals') },
    { n: 3, loc: T('Attendance Pulse') },
    { n: 4, loc: T("Today's Attendance") },
    { n: 5, loc: T('New Joiners') },
  ]);
  await visit(page, '/employees', 1500);
  await shot(page, 'hr-people', [
    { n: 1, loc: M.getByText('Add Employee').first() },
    { n: 2, loc: M.getByRole('tab', { name: /Teams/ }).or(T('Teams')) },
    { n: 3, loc: M.locator('select').first() },
    { n: 4, loc: M.locator('table tbody tr').first() },
  ]);
  await M.getByRole('button', { name: 'Row actions' }).nth(8).click();
  await page.waitForTimeout(500);
  await shot(page, 'hr-people-row-actions', [
    { n: 1, loc: page.getByText('View profile') },
    { n: 2, loc: page.getByText('Deactivate').first() },
  ]);
  await page.getByText('View profile').click();
  await page.waitForTimeout(3000);
  await shot(page, 'hr-employee-profile', [
    { n: 1, loc: T('Overview') }, { n: 2, loc: T('Profile') }, { n: 3, loc: T('Attendance') },
    { n: 4, loc: T('Leave') }, { n: 5, loc: T('Documents') }, { n: 6, loc: T('Onboarding') },
    { n: 7, loc: B('Edit details') },
  ]);
  await visit(page, '/leave/approvals', 1200);
  await shot(page, 'hr-leave-approvals', [
    { n: 1, loc: T('Pending') }, { n: 2, loc: T('All requests') },
    { n: 3, loc: B('Approve') }, { n: 4, loc: B('Reject') }, { n: 5, loc: B('Send back') },
  ]);
  await visit(page, '/payroll/runs', 1000);
  await B('Create Payroll Run').click();
  await page.waitForTimeout(900);
  await shot(page, 'hr-payroll-create-run', [
    { n: 1, loc: page.locator('[role=dialog] select, form select').nth(0) },
    { n: 2, loc: page.locator('[role=dialog] select, form select').nth(1) },
    { n: 3, loc: page.locator('[role=dialog] select, form select').nth(2) },
    { n: 4, loc: page.getByRole('button', { name: 'Create Run' }), chrome: true },
  ]);
  await visit(page, '/audit-flags', 1500);
  await shot(page, 'hr-audit-flags', [
    { n: 1, loc: B('Run Scan') }, { n: 2, loc: B('Export') }, { n: 3, loc: M.locator('table tbody tr').first() },
  ]);
  await visit(page, '/offboarding', 1200);
  await shot(page, 'hr-offboarding', [
    { n: 1, loc: T('Offboarding') }, { n: 2, loc: T('Onboarding') }, { n: 3, loc: M.locator('table tbody tr').first() },
  ]);
  await browser.close();

  ({ browser, page } = await open('meenakshi.pillai@bigwigs-demo.test', tall));
  ({ M, T, B } = helpers(page));
  await visit(page, '/employees/new', 800);
  await shot(page, 'hr-new-employee', [
    { n: 1, loc: M.getByText('Work Email').first() },
    { n: 2, loc: M.getByText(/^Password/).first() },
    { n: 3, loc: M.getByText('Employee Code').first() },
    { n: 4, loc: M.getByText(/^Role/).first() },
    { n: 5, loc: B('Create Employee') },
  ]);
  await visit(page, '/attendance/team', 1500);
  await shot(page, 'hr-team-attendance', [
    { n: 1, loc: B('Day', true) }, { n: 2, loc: B('Week', true) }, { n: 3, loc: B('Month', true) },
    { n: 4, loc: B('Download report') }, { n: 5, loc: B('Mark') },
  ]);
  await browser.close();
}

// ---------------- Project Manager ----------------
if (run('pm')) {
  const { browser, page } = await open('vikram.rao@bigwigs-demo.test', { width: 1440, height: 1100 });
  const { M, T, B } = helpers(page);
  await visit(page, '/dashboard', 2500);
  await shot(page, 'pm-dashboard', [
    { n: 1, loc: T('Active projects') }, { n: 2, loc: T('Open tasks') }, { n: 3, loc: T('Project Portfolio') },
    { n: 4, loc: T('Tasks Due Soon') }, { n: 5, loc: T('Pending Approvals') }, { n: 6, loc: T('Upcoming Leave') },
  ]);
  await visit(page, '/my-team', 1500);
  await shot(page, 'pm-my-team', [
    { n: 1, loc: T('Team members') }, { n: 2, loc: B('All', true) }, { n: 3, loc: M.locator('table tbody tr').first() },
  ]);
  await visit(page, '/projects', 2000);
  await shot(page, 'pm-project-board', [
    { n: 1, loc: B('Edit', true) }, { n: 2, loc: T('Overview') }, { n: 3, loc: T('Tasks') },
    { n: 4, loc: T('Members') }, { n: 5, loc: T('Chat') }, { n: 6, loc: B('Add task') },
    { n: 7, loc: M.getByText('Add Item').first() },
  ]);
  await T('Members').click();
  await page.waitForTimeout(2000);
  await shot(page, 'pm-project-members', [
    { n: 1, loc: B('Manage', true) }, { n: 2, loc: page.getByPlaceholder(/Search by name/) },
  ]);
  await visit(page, '/projects/new', 800);
  await M.locator('input').nth(0).fill('Customer Portal Revamp');
  await M.locator('input').nth(1).fill('CPR-01');
  await shot(page, 'pm-new-project', [
    { n: 1, loc: M.getByText('Project name').first() }, { n: 2, loc: M.getByText('Project code').first() },
    { n: 3, loc: M.getByText('Status', { exact: true }).first() }, { n: 4, loc: M.getByText('Priority', { exact: true }).first() },
    { n: 5, loc: B('Create project') },
  ]);
  await browser.close();
}

// ---------------- Admin ----------------
if (run('adm')) {
  const { browser, page } = await open('admin@bigwigs-demo.test', { width: 1440, height: 1100 });
  const { M, T, B } = helpers(page);
  await visit(page, '/dashboard', 2500);
  await shot(page, 'adm-dashboard', [
    { n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr', chrome: true },
    { n: 2, loc: T('Active employees') }, { n: 3, loc: T('Recent Activity') }, { n: 4, loc: T('Pending Approvals') },
  ]);
  await visit(page, '/invoice-billing', 2000);
  await shot(page, 'adm-billing-overview', [
    { n: 1, loc: M.getByText('Create Invoice').first() }, { n: 2, loc: T('Clients') }, { n: 3, loc: T('Invoices') },
    { n: 4, loc: T('Payments') }, { n: 5, loc: T('Reports') },
  ]);
  await visit(page, '/assets', 1500);
  await shot(page, 'adm-assets', [
    { n: 1, loc: B('Add Asset') }, { n: 2, loc: M.getByText(/^Requests/).first() }, { n: 3, loc: T('Setup') },
  ]);
  await browser.close();
}
