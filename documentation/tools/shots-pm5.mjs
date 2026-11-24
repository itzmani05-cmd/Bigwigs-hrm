import { open, visit, shot } from './shotlib.mjs';
import fs from 'node:fs';
const SP = 'D:/cargo_temp/claude/7e9ae3ee0c09ef8b/68a898d2-ad70-401c-b7b3-6f278ef536df/scratchpad/texts/';
const { browser, page } = await open('vikram.rao@bigwigs-demo.test');
await visit(page, '/leave', 1500); await shot(page, 'pm-leave', [{ n: 1, loc: page.getByText('Leave Balance').first() }]);
for (const [tab, n] of [['Personal info','personal'],['Emergency contacts','emergency'],['Documents','documents'],['Resignation','resignation']]) {
  await visit(page, '/settings', 800);
  await page.getByText(tab, { exact: true }).first().click(); await page.waitForTimeout(1800);
  if (n === 'personal') await shot(page, 'pm-settings');
  fs.writeFileSync(SP + 'p_set_' + n + '.txt', await page.evaluate(() => document.querySelector('main').innerText));
}
await browser.close();
