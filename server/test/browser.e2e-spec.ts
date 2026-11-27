import 'dotenv/config';
import { ChildProcess, spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { AddressInfo } from 'net';
import {
  Harness,
  PASSWORD,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Browser end-to-end tests: a real Chromium drives the real React client
 * (Vite dev server) against the real API on a throwaway local database.
 *
 * Covers login (bad / empty / good), route guards, a leave request travelling
 * from the employee's browser to HR's approval click, chat, and stored XSS:
 * hostile text saved through the API must show up as inert text in the page.
 *
 * Needs the client dependencies installed (client/node_modules) and a Playwright
 * Chromium build. Screenshots of failures go to testing/results/browser/.
 */
jest.setTimeout(240_000);

const CLIENT_DIR = path.resolve(__dirname, '../../client');
const SHOTS = path.resolve(__dirname, '../../testing/results/browser');
const WEB_PORT = 5199;
const WEB = `http://127.0.0.1:${WEB_PORT}`;
const XSS =
  '<img src=x onerror="window.__xss=(window.__xss||0)+1"><script>window.__xss=99</script>';

suite('Browser end-to-end (Chromium + real client + real API)', () => {
  let h: Harness;
  let prisma: any;
  let vite: ChildProcess | undefined;
  let browser: any;
  let apiPort = 0;
  const emp: Record<string, any> = {};

  const newContext = async () => {
    const ctx = await browser.newContext({
      viewport: { width: 1366, height: 900 },
    });
    const page = await ctx.newPage();
    const dialogs: string[] = [];
    page.on('dialog', (d: any) => {
      dialogs.push(d.message());
      void d.dismiss();
    });
    return { ctx, page, dialogs };
  };
  const login = async (page: any, who: string, password = PASSWORD) => {
    await page.goto(`${WEB}/login`);
    await page.getByLabel('Email').fill(`${who}-${stamp}@e2e.test`);
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
  };
  const shot = async (page: any, name: string) => {
    fs.mkdirSync(SHOTS, { recursive: true });
    await page
      .screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true })
      .catch(() => undefined);
  };

  beforeAll(async () => {
    process.env.CLIENT_URL = WEB; // exactly as production is configured: the CSRF origin guard trusts only this
    h = await bootstrap({ resetThrottleOnSignIn: true, corsOrigins: [WEB] });
    prisma = h.prisma;
    await h.app.listen(0, '127.0.0.1');
    apiPort = (h.app.getHttpServer().address() as AddressInfo).port;

    const joined = { joining: '2020-01-01' };
    for (const [w, role] of [
      ['hr', 'Super Admin'],
      ['ann', 'Employee'],
      ['ben', 'Employee'],
    ] as const) {
      const made = await h.makeUser(`${w}-${stamp}@e2e.test`, role, {
        code: `${w}${stamp}`.toUpperCase(),
        first: w,
        ...joined,
      });
      emp[w] = made.employee;
    }

    // The client, pointed at this API only. VITE_API_URL is the one knob that decides where it talks.
    vite = spawn(
      process.platform === 'win32' ? 'npx.cmd' : 'npx',
      [
        'vite',
        '--port',
        String(WEB_PORT),
        '--host',
        '127.0.0.1',
        '--strictPort',
      ],
      {
        cwd: CLIENT_DIR,
        env: {
          ...process.env,
          VITE_API_URL: `http://127.0.0.1:${apiPort}/api/v1`,
          VITE_SENTRY_DSN: '',
        },
        shell: process.platform === 'win32',
      },
    );
    let log = '';
    vite.stdout?.on('data', (d) => (log += d));
    vite.stderr?.on('data', (d) => (log += d));
    for (let i = 0; i < 120; i++) {
      if (/Local:|ready in/i.test(log)) break;
      await new Promise((r) => setTimeout(r, 500));
    }
    expect(log).toMatch(/Local:|ready in/i);

    const { chromium } = await import(
      path.join(CLIENT_DIR, 'node_modules/playwright-core/index.mjs')
    );
    browser = await chromium.launch();
  }, 180_000);

  afterAll(async () => {
    await browser?.close().catch(() => undefined);
    if (vite?.pid) {
      if (process.platform === 'win32')
        spawn('taskkill', ['/pid', String(vite.pid), '/T', '/F']);
      else vite.kill('SIGTERM');
    }
    await h?.close();
  }, 60_000);

  it('login: empty form, wrong password, then success lands on the dashboard', async () => {
    const { ctx, page } = await newContext();
    try {
      await page.goto(`${WEB}/login`);
      await page.getByRole('button', { name: 'Login' }).click();
      await page.getByText('Email is required').waitFor({ timeout: 10_000 });
      await page.getByText('Password is required').waitFor();

      await login(page, 'ann', 'Wrong-Password-1!');
      await page.waitForTimeout(1500);
      expect(page.url()).toContain('/login');
      expect(
        await page
          .getByText(/invalid|incorrect|wrong/i)
          .first()
          .isVisible(),
      ).toBe(true);

      await login(page, 'ann');
      await page.waitForURL(/\/dashboard|\/onboarding|\/leave|\/my/, {
        timeout: 20_000,
      });
      expect(page.url()).not.toContain('/login');
    } catch (e) {
      await shot(page, 'login-failure');
      throw e;
    } finally {
      await ctx.close();
    }
  });

  it('route guards: anonymous visitors are sent to /login; an employee gets no payroll admin screen', async () => {
    const anon = await newContext();
    await anon.page.goto(`${WEB}/payroll/runs`);
    await anon.page.waitForURL(/\/login/, { timeout: 15_000 });
    await anon.ctx.close();

    const { ctx, page } = await newContext();
    try {
      await login(page, 'ann');
      await page.waitForURL((u: URL) => !u.pathname.startsWith('/login'), {
        timeout: 20_000,
      });
      await page.goto(`${WEB}/payroll/runs`);
      await page.waitForTimeout(2500);
      // Whatever the client shows, the API refused: no run data may be on screen.
      const html = await page.content();
      expect(html).not.toMatch(/Create (payroll )?run/i);
      const runs = await prisma.payrollRun.count();
      expect(runs).toBe(0);
    } catch (e) {
      await shot(page, 'guard-failure');
      throw e;
    } finally {
      await ctx.close();
    }
  });

  it('leave: a request made by the employee is approved by HR in the browser; balance and status follow', async () => {
    const lt = await prisma.leaveType.create({
      data: { name: 'Casual', code: `BR${stamp}`, defaultDaysPerYear: 12 },
    });
    const day = new Date('2031-03-04T00:00:00Z'); // a Tuesday
    await prisma.leaveBalance.create({
      data: {
        employeeId: emp.ann.id,
        leaveTypeId: lt.id,
        year: 2031,
        allocatedDays: 5,
        remainingDays: 5,
      },
    });
    const annApi = await h.signIn(`ann-${stamp}@e2e.test`);
    const created = await annApi
      .post('/api/v1/leave-requests')
      .send({
        leaveTypeId: lt.id,
        startDate: day.toISOString().slice(0, 10),
        endDate: day.toISOString().slice(0, 10),
        reason: 'Browser test',
      })
      .expect(201);

    const { ctx, page } = await newContext();
    try {
      await login(page, 'hr');
      await page.waitForURL((u: URL) => !u.pathname.startsWith('/login'), {
        timeout: 20_000,
      });
      await page.goto(`${WEB}/leave/approvals`);
      await page
        .getByRole('button', { name: 'Approve' })
        .first()
        .click({ timeout: 20_000 });
      await page.waitForTimeout(2000);
      const row = await prisma.leaveRequest.findUniqueOrThrow({
        where: { id: created.body.id },
      });
      expect(row.status).toBe('APPROVED');
      const bal = await prisma.leaveBalance.findFirstOrThrow({
        where: { employeeId: emp.ann.id, leaveTypeId: lt.id, year: 2031 },
      });
      expect(Number(bal.usedDays)).toBe(1);
      expect(Number(bal.remainingDays)).toBe(4);
    } catch (e) {
      await shot(page, 'leave-failure');
      throw e;
    } finally {
      await ctx.close();
    }
  });

  it('STORED XSS: hostile chat text, names and notes render as inert text and never execute', async () => {
    const ann = await h.signIn(`ann-${stamp}@e2e.test`);
    const company = (await ann.get('/api/v1/chat/channels/company').expect(200))
      .body;
    await ann
      .post(`/api/v1/chat/channels/${company.id}/messages`)
      .send({ body: `hello ${XSS}` })
      .expect(201);
    // Other user-controlled text that is shown to colleagues.
    await prisma.employee.update({
      where: { id: emp.ann.id },
      data: { displayName: `Ann ${XSS}` },
    });

    const { ctx, page, dialogs } = await newContext();
    try {
      await login(page, 'ben');
      await page.waitForURL((u: URL) => !u.pathname.startsWith('/login'), {
        timeout: 20_000,
      });
      for (const route of [
        '/chat',
        '/employees',
        '/my-team',
        '/notifications',
      ]) {
        await page.goto(`${WEB}${route}`);
        await page.waitForTimeout(2500);
        expect(
          await page.evaluate(() => (window as any).__xss),
        ).toBeUndefined();
      }
      await page.goto(`${WEB}/chat`);
      await page
        .getByText('hello', { exact: false })
        .first()
        .waitFor({ timeout: 15_000 });
      const text = await page.locator('body').innerText();
      expect(text).toContain('<img src=x'); // visible as literal text
      expect(await page.locator('img[src="x"]').count()).toBe(0); // no injected element
      expect(await page.evaluate(() => (window as any).__xss)).toBeUndefined();
      expect(dialogs).toEqual([]);
    } catch (e) {
      await shot(page, 'xss-failure');
      throw e;
    } finally {
      await ctx.close();
    }
  });

  it('chat: a message typed in one browser appears in the other without a reload', async () => {
    const a = await newContext();
    const b = await newContext();
    try {
      await login(a.page, 'ann');
      await a.page.waitForURL((u: URL) => !u.pathname.startsWith('/login'), {
        timeout: 20_000,
      });
      await login(b.page, 'ben');
      await b.page.waitForURL((u: URL) => !u.pathname.startsWith('/login'), {
        timeout: 20_000,
      });
      await a.page.goto(`${WEB}/chat`);
      await b.page.goto(`${WEB}/chat`);
      await b.page.waitForTimeout(2500);
      const text = `live message ${stamp}`;
      await a.page.getByRole('textbox').first().fill(text);
      await a.page.getByRole('button', { name: 'Send message' }).click();
      await b.page.getByText(text).waitFor({ timeout: 20_000 });
    } catch (e) {
      await shot(a.page, 'chat-a-failure');
      await shot(b.page, 'chat-b-failure');
      throw e;
    } finally {
      await a.ctx.close();
      await b.ctx.close();
    }
  });

  it('a deactivated user is bounced to the login page on the next action', async () => {
    const { ctx, page } = await newContext();
    try {
      await login(page, 'ben');
      await page.waitForURL((u: URL) => !u.pathname.startsWith('/login'), {
        timeout: 20_000,
      });
      const admin = await h.signIn(`hr-${stamp}@e2e.test`);
      await admin
        .patch(`/api/v1/employees/${emp.ben.id}/deactivate`)
        .expect(200);
      await page.goto(`${WEB}/leave`);
      await page.waitForURL(/\/login/, { timeout: 20_000 });
    } catch (e) {
      await shot(page, 'deactivated-failure');
      throw e;
    } finally {
      await ctx.close();
    }
  });
});
