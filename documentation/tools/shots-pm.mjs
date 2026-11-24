import { open, visit, shot, OUT } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const dump = async (page, n) => fs.writeFileSync(SP + 'p_' + n + '.txt', await page.evaluate(() => (document.querySelector('[role=dialog]') || document.querySelector('main') || document.body).innerText));
const { browser, page } = await open('vikram.rao@bigwigs-demo.test');
const T = (t, o = {}) => page.locator('main').getByText(t, { exact: true, ...o }).first();
const B = (n) => page.getByRole('button', { name: n }).first();

await visit(page, '/dashboard', 2500);
await shot(page, 'pm-dashboard', [
  { n: 1, loc: T('Active projects') }, { n: 2, loc: T('Open tasks') }, { n: 3, loc: T('Project Portfolio') },
  { n: 4, loc: T('Tasks Due Soon') }, { n: 5, loc: T('Pending Approvals') }, { n: 6, loc: T('Upcoming Leave') },
]);
await page.screenshot({ path: OUT + '/pm-dashboard-full.png', fullPage: true });
await visit(page, '/my-team', 1500);
await shot(page, 'pm-my-team', [{ n: 1, loc: T('Team members') }, { n: 2, loc: T('All') }, { n: 3, loc: page.locator('table tbody tr').first() }]);
await page.locator('table tbody tr').first().click().catch(()=>{}); await page.waitForTimeout(1500); await shot(page, 'pm-my-team-member'); await dump(page, 'team_member');

await visit(page, '/projects', 2000);
console.log('projects url', page.url());
await shot(page, 'pm-project-board', [
  { n: 1, loc: B('Edit') }, { n: 2, loc: T('Overview') }, { n: 3, loc: T('Tasks') }, { n: 4, loc: T('Members') }, { n: 5, loc: T('Chat') },
  { n: 6, loc: B('Add task') }, { n: 7, loc: page.getByText('Add Item').first() },
]);
await page.locator('aside').screenshot({ path: OUT + '/pm-sidebar.png' }).catch(()=>{});
await B('Add task').click(); await page.waitForTimeout(1200);
await shot(page, 'pm-add-task', []); await dump(page, 'add_task');
await B('Cancel').click().catch(async()=>{ await page.keyboard.press('Escape'); }); await page.waitForTimeout(500);
await page.getByText('Student progress dashboard').first().click(); await page.waitForTimeout(1800);
await shot(page, 'pm-task-detail'); await dump(page, 'task_detail');
await page.keyboard.press('Escape'); await page.waitForTimeout(400);
await T('Overview').click(); await page.waitForTimeout(2000); await shot(page, 'pm-project-overview'); await dump(page, 'overview');
await page.screenshot({ path: OUT + '/pm-project-overview-full.png', fullPage: true });
await T('Members').click(); await page.waitForTimeout(2000); await shot(page, 'pm-project-members'); await dump(page, 'members');
await T('Chat').click(); await page.waitForTimeout(2000); await shot(page, 'pm-project-chat'); await dump(page, 'chat');
await T('Sheet').click(); await page.waitForTimeout(3000); await shot(page, 'pm-project-sheet'); await dump(page, 'sheet');
await T('Tasks').click(); await page.waitForTimeout(1500); await shot(page, 'pm-project-tasks'); await dump(page, 'tasks');
await B('Edit').click(); await page.waitForTimeout(1200); await shot(page, 'pm-edit-project'); await dump(page, 'edit_project');
await page.keyboard.press('Escape');

await visit(page, '/projects/new', 800);
await page.getByLabel(/Project name/).fill('Customer Portal Revamp').catch(()=>{});
await page.getByLabel(/Project code/).fill('CPR-01').catch(()=>{});
await shot(page, 'pm-new-project', [{ n: 1, loc: page.getByText('Project name').first() }, { n: 2, loc: page.getByText('Project code').first() }, { n: 3, loc: page.getByText('Status', { exact: true }).first() }, { n: 4, loc: page.getByText('Priority', { exact: true }).first() }, { n: 5, loc: page.getByRole('button', { name: 'Create project' }) }]);
await visit(page, '/leave/approvals', 1000);
await shot(page, 'pm-leave-approvals');
await visit(page, '/employees', 1500); await shot(page, 'pm-people');
await visit(page, '/attendance', 1500); await shot(page, 'pm-attendance');
await browser.close();
