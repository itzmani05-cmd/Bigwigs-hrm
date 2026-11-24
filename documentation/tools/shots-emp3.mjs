import { open, visit, shot } from './shotlib.mjs';
const { browser, page } = await open('rahul.verma@bigwigs-demo.test');
await visit(page, '/attendance', 2000);
await shot(page, 'emp-attendance-checked-in', [
  { n: 1, loc: page.getByRole('button', { name: 'Check Out' }).first() },
  { n: 2, loc: page.getByText("Today's Work Sessions") },
  { n: 3, loc: page.getByRole('button', { name: 'End Session' }) },
]);
await shot(page, 'emp-work-session', [
  { n: 1, loc: page.getByRole('button', { name: 'End Session' }) },
  { n: 2, loc: page.getByRole('button', { name: /Add Session/ }) },
]);
await browser.close();
