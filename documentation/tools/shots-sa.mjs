import { open, visit, shot, OUT } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const dump = async (page, n) => fs.writeFileSync(SP + 'a_' + n + '.txt', await page.evaluate(() => (document.querySelector('[role=dialog]') || document.querySelector('main') || document.body).innerText));
const { browser, page } = await open('admin@company.com');
const T = (t, o = {}) => page.locator('main').getByText(t, { exact: true, ...o }).first();

await visit(page, '/dashboard', 2500);
await shot(page, 'sa-dashboard', [{ n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr' }]);
for (const s of ['departments','designations','shifts','leave','roles']) {
  await visit(page, '/company-setup?section=' + s, 1500); await shot(page, 'sa-setup-' + s); await dump(page, 'setup_' + s);
}
await visit(page, '/company-setup?section=departments', 1200);
await page.getByRole('button', { name: 'Add department' }).click(); await page.waitForTimeout(1000); await shot(page, 'sa-add-department'); await dump(page, 'add_department');
await page.getByRole('button', { name: 'Cancel' }).first().click().catch(()=>{});
await visit(page, '/company-setup?section=shifts', 1200);
await page.getByRole('button', { name: /Add shift/i }).click().catch(()=>{}); await page.waitForTimeout(1000); await shot(page, 'sa-add-shift'); await dump(page, 'add_shift');
await page.getByRole('button', { name: 'Cancel' }).first().click().catch(()=>{});
await visit(page, '/company-setup?section=leave', 1200);
await page.getByRole('button', { name: /Add leave/i }).click().catch(()=>{}); await page.waitForTimeout(1000); await shot(page, 'sa-add-leave-type'); await dump(page, 'add_leave');
await page.getByRole('button', { name: 'Cancel' }).first().click().catch(()=>{});
await visit(page, '/company-setup?section=roles', 1500);
await page.getByText('Assign roles', { exact: true }).first().click(); await page.waitForTimeout(1500); await shot(page, 'sa-assign-roles'); await dump(page, 'assign_roles');
await visit(page, '/company-setup?section=roles', 1500);
await page.getByRole('button', { name: 'New Role' }).click(); await page.waitForTimeout(1000); await shot(page, 'sa-new-role'); await dump(page, 'new_role');
await page.getByRole('button', { name: 'Cancel' }).first().click().catch(()=>{});
await visit(page, '/payroll', 1500); await shot(page, 'sa-payroll');
await visit(page, '/employees', 1500); await shot(page, 'sa-people');
await visit(page, '/employees/new', 800); await dump(page, 'sa_new_employee');
await browser.close();
