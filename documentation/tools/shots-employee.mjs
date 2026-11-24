import { open, visit, shot, BASE } from './shotlib.mjs';

// ---- login (no session) ----
{
  const { browser, page } = await open(null);
  await page.goto(BASE + '/login'); await page.waitForTimeout(2500);
  await shot(page, 'common-login', [
    { n: 1, loc: page.locator('input[type=email]') },
    { n: 2, loc: page.locator('input[type=password]') },
    { n: 3, loc: page.getByText('Forgot Password?') },
    { n: 4, loc: page.getByRole('button', { name: 'Login' }) },
  ]);
  await page.goto(BASE + '/forgot-password'); await page.waitForTimeout(2000);
  await shot(page, 'common-forgot-password');
  await browser.close();
}

// ---- employee: Rahul ----
{
  const { browser, page } = await open('rahul.verma@bigwigs-demo.test');
  await visit(page, '/dashboard', 1500);
  await shot(page, 'emp-dashboard', [
    { n: 1, loc: page.locator('aside nav'), pad: 0, side: 'tr' },
    { n: 2, loc: page.getByPlaceholder('Search pages...') },
    { n: 3, loc: page.getByRole('button', { name: 'Notifications' }) },
    { n: 4, loc: page.getByRole('button', { name: /account menu/ }) },
    { n: 5, loc: page.getByRole('button', { name: 'Check In' }).first() },
    { n: 6, loc: page.getByText('My Requests').first() },
    { n: 7, loc: page.getByText('Latest payslip').first() },
  ]);
  await page.getByRole('button', { name: /account menu/ }).click(); await page.waitForTimeout(400);
  await shot(page, 'common-account-menu', [
    { n: 1, loc: page.getByRole('menuitem', { name: 'Profile' }) },
    { n: 2, loc: page.getByRole('menuitem', { name: 'Logout' }) },
  ]);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Sticky notes' }).first().click().catch(()=>{}); await page.waitForTimeout(500);
  await shot(page, 'common-sticky-notes');
  await page.keyboard.press('Escape');

  await visit(page, '/attendance', 1000);
  await shot(page, 'emp-attendance', [
    { n: 1, loc: page.getByRole('button', { name: 'Check In' }).first() },
    { n: 2, loc: page.getByRole('button', { name: 'Check Out' }).first() },
    { n: 3, loc: page.getByRole('button', { name: 'Add Session' }) },
    { n: 4, loc: page.getByText('Attendance History').first() },
  ]);
  await page.getByRole('button', { name: 'Check In' }).first().click(); await page.waitForTimeout(2500);
  await shot(page, 'emp-attendance-checked-in', [
    { n: 1, loc: page.getByRole('button', { name: 'Check Out' }).first() },
    { n: 2, loc: page.getByRole('button', { name: 'Add Session' }) },
  ]);
  await page.getByRole('button', { name: 'Add Session' }).click(); await page.waitForTimeout(800);
  await shot(page, 'emp-attendance-add-session');
  await page.keyboard.press('Escape');
  await page.getByText('Attendance Report').scrollIntoViewIfNeeded();
  await shot(page, 'emp-attendance-report', [
    { n: 1, loc: page.getByText('Weekly', { exact: true }) },
    { n: 2, loc: page.getByRole('button', { name: 'Download CSV' }) },
  ]);

  await visit(page, '/leave');
  await shot(page, 'emp-leave', [
    { n: 1, loc: page.getByText('Leave Balance').first() },
    { n: 2, loc: page.getByText('New Request').first() },
    { n: 3, loc: page.getByRole('button', { name: 'Submit Request' }) },
    { n: 4, loc: page.getByText('My Requests').first() },
  ]);

  await visit(page, '/projects', 1500);
  await shot(page, 'emp-project-board', [
    { n: 1, loc: page.getByText('Overview', { exact: true }).first() },
    { n: 2, loc: page.getByText('My tasks', { exact: true }) },
    { n: 3, loc: page.getByText('Chat', { exact: true }).first() },
  ]);
  await browser.close();
}
