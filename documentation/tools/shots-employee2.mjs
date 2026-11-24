import { open, visit, shot, BASE } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const dump = async (page, n) => fs.writeFileSync(SP + 'x_' + n + '.txt', await page.evaluate(() => document.body.innerText));

{
  const { browser, page } = await open('rahul.verma@bigwigs-demo.test');
  await visit(page, '/leave');
  await page.locator('select').first().selectOption({ label: 'Casual Leave' });
  await page.locator('input[type=date]').nth(0).fill('2026-12-10');
  await page.locator('input[type=date]').nth(1).fill('2026-12-11');
  await page.locator('textarea').fill('Family function');
  await page.waitForTimeout(600);
  await shot(page, 'emp-leave-form-filled', [
    { n: 1, loc: page.locator('select').first() },
    { n: 2, loc: page.locator('input[type=date]').nth(0), },
    { n: 3, loc: page.locator('input[type=date]').nth(1) },
    { n: 4, loc: page.getByText('This is a half-day request') },
    { n: 5, loc: page.locator('textarea') },
    { n: 6, loc: page.getByRole('button', { name: 'Submit Request' }) },
  ]);
  await dump(page, 'leave_form');

  // task detail
  await visit(page, '/projects', 1500);
  await page.getByText('Production connector rollout').first().click().catch(()=>{});
  await page.waitForTimeout(1500);
  await shot(page, 'emp-task-detail');
  await dump(page, 'task_detail');
  await page.keyboard.press('Escape');

  for (const [tab, name] of [['Personal info','personal'],['Emergency contacts','emergency'],['Bank details','bank'],['My team','team'],['Documents','documents'],['My activity','activity'],['Resignation','resignation']]) {
    await visit(page, '/settings');
    await page.getByText(tab, { exact: true }).first().click(); await page.waitForTimeout(1500);
    await shot(page, 'emp-settings-' + name, name === 'personal' ? [
      { n: 1, loc: page.getByRole('button', { name: 'Upload photo' }) },
      { n: 2, loc: page.getByText('Personal info', { exact: true }).first() },
      { n: 3, loc: page.getByRole('button', { name: 'Edit' }).first() },
    ] : []);
    await dump(page, 'settings_' + name);
  }
  await visit(page, '/notifications');
  await shot(page, 'emp-notifications', [{ n: 1, loc: page.getByRole('button', { name: 'Mark all as read' }) }, { n: 2, loc: page.getByText('Unread', { exact: false }).first() }]);
  await visit(page, '/chat');
  await shot(page, 'emp-chat', [{ n: 1, loc: page.getByPlaceholder(/message/i) }, { n: 2, loc: page.getByRole('button', { name: 'Send message' }) }]);
  await visit(page, '/my-assets');
  await shot(page, 'emp-my-assets', [{ n: 1, loc: page.getByRole('button', { name: 'Request Asset' }) }, { n: 2, loc: page.getByText('My Assigned Assets') }]);
  await visit(page, '/calendar');
  await shot(page, 'emp-calendar');
  await visit(page, '/policies');
  await shot(page, 'emp-policies');
  await visit(page, '/attendance/shifts');
  await shot(page, 'emp-shifts'); await dump(page, 'shifts');
  await browser.close();
}
{
  const { browser, page } = await open('aarav.mehta@bigwigs-demo.test');
  await visit(page, '/dashboard', 1500);
  await shot(page, 'emp-dashboard-payslip', [{ n: 1, loc: page.getByText('Latest payslip').first() }]);
  await visit(page, '/payroll', 1500);
  await shot(page, 'emp-payroll', [
    { n: 1, loc: page.getByText('Financial Year').first() },
    { n: 2, loc: page.getByText('Payslips', { exact: true }).first() },
    { n: 3, loc: page.getByText('Salary Details', { exact: true }).first() },
  ]);
  await dump(page, 'payroll_list');
  await page.getByText('Salary Details', { exact: true }).first().click(); await page.waitForTimeout(1500);
  await shot(page, 'emp-payroll-salary'); await dump(page, 'payroll_salary');
  await page.getByText('Payslips', { exact: true }).first().click(); await page.waitForTimeout(1000);
  await page.getByRole('button', { name: /Actions for September 2026/ }).click(); await page.waitForTimeout(500);
  await shot(page, 'emp-payslip-menu', [{ n: 1, loc: page.getByRole('menuitem', { name: 'View' }) }, { n: 2, loc: page.getByRole('menuitem', { name: /Download/ }) }]);
  await page.getByRole('menuitem', { name: 'View' }).click(); await page.waitForTimeout(1800);
  await shot(page, 'emp-payslip-detail'); await dump(page, 'payslip_detail');
  await browser.close();
}
