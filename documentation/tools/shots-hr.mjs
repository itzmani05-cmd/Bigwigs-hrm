import { open, visit, shot, BASE } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const dump = async (page, n) => fs.writeFileSync(SP + 'h_' + n + '.txt', await page.evaluate(() => (document.querySelector('[role=dialog]') || document.querySelector('main') || document.body).innerText));
const { browser, page } = await open('meenakshi.pillai@bigwigs-demo.test');
const T = (t, o = {}) => page.locator('main').getByText(t, { exact: true, ...o }).first();
const B = (n) => page.getByRole('button', { name: n }).first();

await visit(page, '/dashboard', 1500);
await shot(page, 'hr-dashboard', [
  { n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr' },
  { n: 2, loc: T('Pending approvals') },
  { n: 3, loc: T('Attendance Pulse') },
  { n: 4, loc: T("Today's Attendance") },
  { n: 5, loc: T('New Joiners') },
]);
await dump(page, 'dashboard');

await visit(page, '/employees', 1200);
await shot(page, 'hr-people', [
  { n: 1, loc: B('Add Employee') },
  { n: 2, loc: T('Teams') },
  { n: 3, loc: page.locator('select').first() },
  { n: 4, loc: page.locator('table tbody tr').first() },
]);
await visit(page, '/employees/new', 800);
await shot(page, 'hr-new-employee', [
  { n: 1, loc: page.getByText('Work Email').first() },
  { n: 2, loc: page.getByText('Password', { exact: true }).first() },
  { n: 3, loc: page.getByText('Employee Code').first() },
  { n: 4, loc: page.getByText('Role', { exact: true }).first() },
  { n: 5, loc: page.getByRole('button', { name: /Create employee|Create/ }).last() },
], { full: true });
await dump(page, 'new_employee');

await visit(page, '/employees', 1200);
await page.locator('table tbody tr').first().click(); await page.waitForTimeout(2500);
await shot(page, 'hr-employee-profile', []); await dump(page, 'employee_profile');
const url = page.url(); console.log('profile url', url);
await page.screenshot({ path: 'C:/Users/welcome/Desktop/bigwigss/bigwigshrm/documentation/images/hr-employee-profile-full.png', fullPage: true });

await visit(page, '/attendance/team', 1200);
await shot(page, 'hr-team-attendance', [
  { n: 1, loc: T('Day') }, { n: 2, loc: T('Week') }, { n: 3, loc: T('Month') },
  { n: 4, loc: B('Download report') }, { n: 5, loc: B('Mark') },
]);
await B('Mark').click(); await page.waitForTimeout(1200);
await shot(page, 'hr-mark-attendance'); await dump(page, 'mark_attendance');
await page.keyboard.press('Escape');

await visit(page, '/leave/approvals', 1000);
await shot(page, 'hr-leave-approvals', [
  { n: 1, loc: T('Pending') }, { n: 2, loc: T('All requests') },
  { n: 3, loc: B('Approve') }, { n: 4, loc: B('Reject') }, { n: 5, loc: B('Send back') },
]);
await B('Send back').click(); await page.waitForTimeout(900);
await shot(page, 'hr-leave-sendback'); await dump(page, 'leave_sendback');
await page.keyboard.press('Escape');
await T('All requests').click(); await page.waitForTimeout(1500);
await shot(page, 'hr-leave-all-requests'); await dump(page, 'leave_all');

for (const [p, n] of [['/payroll','payroll-overview'],['/payroll/runs','payroll-runs'],['/payroll/employees','payroll-employees'],['/payroll/salary-structures','payroll-structures'],['/payroll/components','payroll-components'],['/payroll/statutory-rules','payroll-statutory'],['/payroll/reports','payroll-reports']]) {
  await visit(page, p, 1200); await shot(page, 'hr-' + n); await dump(page, n);
}
await visit(page, '/payroll/runs', 800);
await B('Create Payroll Run').click(); await page.waitForTimeout(900);
await shot(page, 'hr-payroll-create-run'); await dump(page, 'create_run');
await page.keyboard.press('Escape');
await page.getByText('November 2026').first().click(); await page.waitForTimeout(2500);
await shot(page, 'hr-payroll-run-detail'); await dump(page, 'run_detail');
await page.screenshot({ path: 'C:/Users/welcome/Desktop/bigwigss/bigwigshrm/documentation/images/hr-payroll-run-detail-full.png', fullPage: true });
await page.locator('table tbody tr').first().click().catch(()=>{}); await page.waitForTimeout(1800);
await shot(page, 'hr-payroll-item-drawer'); await dump(page, 'item_drawer');
await browser.close();
