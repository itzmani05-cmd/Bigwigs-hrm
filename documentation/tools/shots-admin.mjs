import { open, visit, shot, OUT } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const dump = async (page, n) => fs.writeFileSync(SP + 'a_' + n + '.txt', await page.evaluate(() => (document.querySelector('[role=dialog]') || document.querySelector('main') || document.body).innerText));
let { browser, page } = await open('admin@bigwigs-demo.test');
const T = (t, o = {}) => page.locator('main').getByText(t, { exact: true, ...o }).first();
const B = (n) => page.getByRole('button', { name: n }).first();

await visit(page, '/dashboard', 2500);
await shot(page, 'adm-dashboard', [{ n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr' }, { n: 2, loc: T('Active employees') }, { n: 3, loc: T('Recent Activity') }, { n: 4, loc: T('Pending Approvals') }]);
await dump(page, 'dashboard');
await page.screenshot({ path: OUT + '/adm-dashboard-full.png', fullPage: true });
await visit(page, '/employees/new', 800);
await page.locator('select').nth(2).focus().catch(()=>{});
await dump(page, 'new_employee_roles');
await visit(page, '/projects', 2000); await shot(page, 'adm-projects'); await dump(page, 'projects');
await visit(page, '/invoice-billing', 2000);
await shot(page, 'adm-billing-overview', [{ n: 1, loc: B('Create Invoice') }, { n: 2, loc: T('Clients') }, { n: 3, loc: T('Invoices') }, { n: 4, loc: T('Payments') }, { n: 5, loc: T('Reports') }]);
for (const [p, n] of [['/invoice-billing/clients','clients'],['/invoice-billing/invoices','invoices'],['/invoice-billing/payments','payments'],['/invoice-billing/reports','reports']]) { await visit(page, p, 1500); await shot(page, 'adm-billing-' + n); await dump(page, 'billing_' + n); }
await visit(page, '/invoice-billing/invoices', 1200);
await page.locator('table tbody tr').first().click().catch(()=>{}); await page.waitForTimeout(2000); await shot(page, 'adm-invoice-detail'); await dump(page, 'invoice_detail');
await visit(page, '/invoice-billing/invoices', 1200); await B('Create Invoice').click().catch(()=>{}); await page.waitForTimeout(1500); await shot(page, 'adm-invoice-form'); await dump(page, 'invoice_form');
await visit(page, '/assets', 1500);
await shot(page, 'adm-assets', [{ n: 1, loc: B('Add Asset') }, { n: 2, loc: T('Requests', { exact: false }) }, { n: 3, loc: T('Setup') }]);
await page.locator('table tbody tr').first().click().catch(()=>{}); await page.waitForTimeout(1500); await shot(page, 'adm-asset-detail'); await dump(page, 'asset_detail');
await visit(page, '/assets', 1000); await T('Setup').click(); await page.waitForTimeout(1500); await shot(page, 'adm-asset-setup'); await dump(page, 'asset_setup');
await visit(page, '/audit-flags', 1500); await shot(page, 'adm-audit-flags');
await visit(page, '/offboarding', 1200); await shot(page, 'adm-offboarding');
await visit(page, '/attendance/team', 1500); await shot(page, 'adm-team-attendance');
await visit(page, '/policies', 1000); await shot(page, 'adm-policies');
await visit(page, '/calendar', 1000); await shot(page, 'adm-calendar');
await visit(page, '/employees', 1500); await shot(page, 'adm-people');
await browser.close();

({ browser, page } = await open('admin@company.com'));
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
await page.getByRole('button', { name: 'Assign roles' }).click(); await page.waitForTimeout(1500); await shot(page, 'sa-assign-roles'); await dump(page, 'assign_roles');
await visit(page, '/company-setup?section=roles', 1500);
await page.getByRole('button', { name: 'New Role' }).click(); await page.waitForTimeout(1000); await shot(page, 'sa-new-role'); await dump(page, 'new_role');
await page.getByRole('button', { name: 'Cancel' }).first().click().catch(()=>{});
await visit(page, '/payroll', 1500); await shot(page, 'sa-payroll');
await visit(page, '/employees', 1500); await shot(page, 'sa-people');
await visit(page, '/employees/new', 800); await dump(page, 'sa_new_employee');
await browser.close();
