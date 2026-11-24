import { open, visit, shot, OUT } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const dump = async (page, n) => fs.writeFileSync(SP + 'h_' + n + '.txt', await page.evaluate(() => (document.querySelector('[role=dialog]') || document.querySelector('main') || document.body).innerText));
const { browser, page } = await open('meenakshi.pillai@bigwigs-demo.test');
const T = (t, o = {}) => page.locator('main').getByText(t, { exact: true, ...o }).first();
const B = (n) => page.getByRole('button', { name: n }).first();

await visit(page, '/employees', 1200);
await page.getByRole('button', { name: 'Row actions' }).nth(8).click(); await page.waitForTimeout(500);
await shot(page, 'hr-people-row-actions', [{ n: 1, loc: page.getByText('View profile') }, { n: 2, loc: page.getByRole('button', { name: /Deactivate/ }).or(page.getByText('Deactivate')) }]);
await page.getByText('View profile').click(); await page.waitForTimeout(3000);
await shot(page, 'hr-employee-profile', [
  { n: 1, loc: T('Overview') }, { n: 2, loc: T('Profile') }, { n: 3, loc: T('Attendance') }, { n: 4, loc: T('Leave') }, { n: 5, loc: T('Documents') }, { n: 6, loc: T('Onboarding') },
]);
await dump(page, 'profile_overview');
for (const tab of ['Profile','Attendance','Shifts','Team','Projects','Leave','Documents','Onboarding']) {
  await T(tab).click(); await page.waitForTimeout(1800);
  await shot(page, 'hr-employee-tab-' + tab.toLowerCase()); await dump(page, 'profile_' + tab.toLowerCase());
}

await visit(page, '/payroll/runs', 800);
await B('Create Payroll Run').click(); await page.waitForTimeout(900);
await shot(page, 'hr-payroll-create-run', [
  { n: 1, loc: page.locator('select').nth(0) }, { n: 2, loc: page.locator('select').nth(1) }, { n: 3, loc: page.locator('select').nth(2) }, { n: 4, loc: page.getByRole('button', { name: 'Create Run' }) },
]);
await dump(page, 'create_run');
await B('Cancel').click(); await page.waitForTimeout(500);
await page.locator('table').getByText('November 2026').first().click(); await page.waitForTimeout(3000);
await shot(page, 'hr-payroll-run-detail'); await dump(page, 'run_detail');
await page.screenshot({ path: OUT + '/hr-payroll-run-detail-full.png', fullPage: true });
await page.locator('table tbody tr').first().click().catch(()=>{}); await page.waitForTimeout(2000);
await shot(page, 'hr-payroll-item-drawer'); await dump(page, 'item_drawer');
await page.keyboard.press('Escape');

await visit(page, '/offboarding', 1200);
await shot(page, 'hr-offboarding', [{ n: 1, loc: T('Offboarding') }, { n: 2, loc: T('Onboarding') }]);
await page.locator('table tbody tr').first().click().catch(()=>{}); await page.waitForTimeout(2200);
await shot(page, 'hr-offboarding-detail'); await dump(page, 'offboarding_detail');
await page.screenshot({ path: OUT + '/hr-offboarding-detail-full.png', fullPage: true });
await visit(page, '/offboarding', 800);
await T('Onboarding').click(); await page.waitForTimeout(1500);
await shot(page, 'hr-onboarding'); await dump(page, 'onboarding_tab');

await visit(page, '/audit-flags', 1200);
await shot(page, 'hr-audit-flags', [{ n: 1, loc: B('Run Scan') }, { n: 2, loc: B('Export') }, { n: 3, loc: page.locator('table tbody tr').first() }]);
await page.locator('table tbody tr').first().click(); await page.waitForTimeout(1500);
await shot(page, 'hr-audit-flag-detail'); await dump(page, 'flag_detail');
await page.keyboard.press('Escape');

await visit(page, '/policies', 1000); await shot(page, 'hr-policies'); await dump(page, 'policies');
await visit(page, '/calendar', 1000); await shot(page, 'hr-calendar'); await dump(page, 'calendar');
await visit(page, '/attendance/shifts', 1000);
await T('Plan shifts').click(); await page.waitForTimeout(1500); await shot(page, 'hr-shift-plan'); await dump(page, 'shift_plan');
await visit(page, '/assets', 1000); await shot(page, 'hr-assets');
await visit(page, '/chat', 1000); await shot(page, 'hr-chat');
await visit(page, '/exit-tasks', 800);
await visit(page, '/leave', 1000); await shot(page, 'hr-own-leave');
await browser.close();
