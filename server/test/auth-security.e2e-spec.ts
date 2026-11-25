import 'dotenv/config';
import * as fs from 'fs';
import * as path from 'path';
import * as jwt from 'jsonwebtoken';
import {
  Agent,
  Harness,
  NIL,
  PASSWORD,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Authentication, session handling and access control, end to end against a
 * real Postgres clone (see helpers/payroll-harness.ts). Nothing here touches a
 * shared database or sends mail.
 *
 * The anonymous sweep walks EVERY route discovered in the controllers
 * (testing/tools/endpoints.json, produced by extract-endpoints.js) and checks
 * that an unauthenticated caller is turned away.
 */
suite('Auth & access control (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let throttler: any;
  let employee: Agent;
  let employeeUser: any;
  const email = (n: string) => `${n}-${stamp}@e2e.test`;

  /** The app-wide limit is 100/min and auth routes 5/min; start each group fresh. */
  const resetThrottle = () => throttler.storage.clear();
  const login = (e: string, p = PASSWORD) =>
    h.anonymous().post('/api/v1/auth/login').send({ email: e, password: p });
  const cookieOf = (res: any): string =>
    (res.headers['set-cookie'] as string[] | string)
      .toString()
      .match(/access_token=([^;]+)/)![1];

  beforeAll(async () => {
    h = await bootstrap();
    prisma = h.prisma;
    const { ThrottlerStorage } = await import('@nestjs/throttler');
    throttler = h.app.get(ThrottlerStorage, { strict: false });
    ({ user: employeeUser } = await h.makeUser(email('emp'), 'Employee', {
      code: `EM${stamp}`,
      first: 'Emma',
      joining: '2020-01-01',
    }));
    await h.makeUser(email('admin'), 'Super Admin');
    employee = await h.signIn(email('emp'));
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('login', () => {
    beforeEach(resetThrottle);

    it('succeeds with correct credentials and never returns the password hash', async () => {
      const res = await login(email('emp')).expect(200);
      expect(JSON.stringify(res.body)).not.toMatch(/passwordHash|\$2[aby]\$/);
      expect(res.headers['set-cookie'].toString()).toMatch(/HttpOnly/i);
    });

    it('gives the same answer for a wrong password and an unknown email (no user enumeration)', async () => {
      const wrong = await login(email('emp'), 'Wrong-pass-1').expect(401);
      const unknown = await login(email('nobody'), 'Wrong-pass-1').expect(401);
      expect(wrong.body.message).toBe(unknown.body.message);
    });

    it('REGRESSION: signing in twice within the same second works and issues distinct sessions', async () => {
      // Double-clicking "Sign in", a retry, or a second device must not be a 409.
      const [a, b, c] = await Promise.all([
        login(email('emp')),
        login(email('emp')),
        login(email('emp')),
      ]);
      expect([a.status, b.status, c.status]).toEqual([200, 200, 200]);
      const tokens = new Set([cookieOf(a), cookieOf(b), cookieOf(c)]);
      expect(tokens.size).toBe(3);
    });

    it('is case-insensitive on the email', async () => {
      await login(email('emp').toUpperCase()).expect(200);
    });

    it.each([
      ['empty body', {}],
      ['empty strings', { email: '', password: '' }],
      ['malformed email', { email: 'not-an-email', password: PASSWORD }],
      ['missing password', { email: 'a@b.co' }],
      ['non-string types', { email: 123, password: { $ne: null } }],
    ])('400 for %s', async (_n, body) => {
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send(body as any)
        .expect(400);
    });

    it('SQL / NoSQL style payloads are just invalid credentials', async () => {
      const res = await login("' OR '1'='1", "' OR '1'='1");
      expect([400, 401]).toContain(res.status);
    });

    it('a deactivated user cannot sign in, and an existing session stops working', async () => {
      await h.makeUser(email('gone'), 'Employee');
      const agent = await h.signIn(email('gone'));
      await agent.get('/api/v1/auth/me').expect(200);
      await prisma.user.update({
        where: { email: email('gone') },
        data: { isActive: false },
      });
      await login(email('gone')).expect(401);
      await agent.get('/api/v1/auth/me').expect(401);
    });

    it('a locked account answers 429 even with the right password', async () => {
      await h.makeUser(email('locked'), 'Employee');
      await prisma.user.update({
        where: { email: email('locked') },
        data: { lockedUntil: new Date(Date.now() + 10 * 60_000) },
      });
      const res = await login(email('locked')).expect(429);
      expect(res.body.message).toMatch(/Try again in/);
    });

    it('five wrong passwords lock the account, and the lock expires', async () => {
      await h.makeUser(email('brute'), 'Employee');
      for (let i = 0; i < 5; i++)
        await login(email('brute'), 'Nope-nope-1').expect(401);
      const row = await prisma.user.findUniqueOrThrow({
        where: { email: email('brute') },
      });
      expect(row.lockedUntil).not.toBeNull();
      resetThrottle();
      await login(email('brute')).expect(429);
      await prisma.user.update({
        where: { email: email('brute') },
        data: { lockedUntil: new Date(Date.now() - 1000) },
      });
      resetThrottle();
      await login(email('brute')).expect(200);
    });

    it('rate limits sign-in attempts per client (the 6th within a minute is refused)', async () => {
      resetThrottle();
      const codes: number[] = [];
      for (let i = 0; i < 7; i++)
        codes.push((await login(email('nobody'), 'Wrong-pass-1')).status);
      expect(codes.slice(0, 5).every((c) => c === 401)).toBe(true);
      expect(codes.slice(5).every((c) => c === 429)).toBe(true);
    });
  });

  describe('registration', () => {
    beforeEach(resetThrottle);

    it.each([
      ['too short', 'Ab1'],
      ['no digit', 'Abcdefghijk'],
      ['no letter', '1234567890123'],
    ])('rejects a weak password: %s', async (_n, password) => {
      await h
        .anonymous()
        .post('/api/v1/auth/register')
        .send({ email: email('weak'), fullName: 'Weak', password })
        .expect(400);
    });

    it('registers, trims and lower-cases, starts no session, and cannot sign in until approved', async () => {
      const mixed = ` New.${stamp}@E2E.test `;
      const res = await h
        .anonymous()
        .post('/api/v1/auth/register')
        .send({ email: mixed, fullName: '  New Person ', password: PASSWORD })
        .expect(201);
      expect(res.body.user.email).toBe(`new.${stamp}@e2e.test`);
      expect(res.body.user.fullName).toBe('New Person');
      expect(JSON.stringify(res.body)).not.toMatch(/passwordHash/);
      expect(res.body.pendingApproval).toBe(true);
      expect(res.headers['set-cookie']).toBeUndefined();
      // A self-registered account holds no role, so it is refused at sign in.
      await login(`new.${stamp}@e2e.test`).expect(403);
    });

    it('409 for a duplicate email, in any letter case', async () => {
      await h
        .anonymous()
        .post('/api/v1/auth/register')
        .send({
          email: email('emp').toUpperCase(),
          fullName: 'Dup',
          password: PASSWORD,
        })
        .expect(409);
    });
  });

  describe('JWT and session validation', () => {
    const secret = process.env.JWT_SECRET!;
    const me = (token: string) =>
      h
        .anonymous()
        .get('/api/v1/auth/me')
        .set('Cookie', `access_token=${token}`);
    const payload = () => ({ sub: employeeUser.id, email: email('emp') });

    beforeEach(resetThrottle);

    it('rejects a missing, malformed, tampered, unsigned, wrongly-signed or expired token', async () => {
      await h.anonymous().get('/api/v1/auth/me').expect(401);
      await me('garbage').expect(401);
      const good = jwt.sign(payload(), secret, { expiresIn: 600 });
      const [a, , c] = good.split('.');
      const tampered = `${a}.${Buffer.from(JSON.stringify({ sub: NIL, email: 'x@y.z' })).toString('base64url')}.${c}`;
      await me(tampered).expect(401);
      await me(
        jwt.sign(payload(), 'not-the-secret', { expiresIn: 600 }),
      ).expect(401);
      await me(jwt.sign(payload(), '', { algorithm: 'none' } as any)).expect(
        401,
      );
      await me(jwt.sign(payload(), secret, { expiresIn: -10 })).expect(401);
    });

    it('rejects a perfectly signed token that was never issued as a session', async () => {
      await me(jwt.sign(payload(), secret, { expiresIn: 600 })).expect(401);
    });

    it('logout revokes the session: the same token is refused afterwards', async () => {
      const res = await login(email('emp')).expect(200);
      const token = cookieOf(res);
      await me(token).expect(200);
      await h
        .anonymous()
        .post('/api/v1/auth/logout')
        .set('Cookie', `access_token=${token}`)
        .expect(200);
      await me(token).expect(401);
    });

    it('an expired session row is refused even though the JWT itself is still valid', async () => {
      const res = await login(email('emp')).expect(200);
      const token = cookieOf(res);
      await prisma.authSession.updateMany({
        where: { userId: employeeUser.id },
        data: { expiresAt: new Date(Date.now() - 1000) },
      });
      await me(token).expect(401);
    });
  });

  describe('authorization', () => {
    beforeAll(async () => {
      // Earlier groups deliberately expire and revoke this user's sessions.
      resetThrottle();
      employee = await h.signIn(email('emp'));
    });

    it('an employee is refused every admin-only area', async () => {
      const wrong: string[] = [];
      for (const url of [
        '/api/v1/roles',
        '/api/v1/audit-logs',
        '/api/v1/payroll/runs',
        '/api/v1/payroll/reports/payroll-register',
        '/api/v1/leave-requests/pending-approvals',
        '/api/v1/audit-flags',
        '/api/v1/analytics/headcount',
      ]) {
        const res = await employee.get(url);
        if (res.status !== 403) wrong.push(`GET ${url} -> ${res.status}`);
      }
      expect(wrong).toEqual([]);
    });

    it("an employee cannot read or change a colleague's record (IDOR)", async () => {
      const { employee: other } = await h.makeUser(email('other'), 'Employee', {
        code: `OT${stamp}`,
        first: 'Otto',
        joining: '2020-01-01',
      });
      for (const url of [
        `/api/v1/employees/${other.id}/team`,
        `/api/v1/employees/${other.id}/projects`,
        `/api/v1/employees/${other.id}/timeline`,
        `/api/v1/employees/${other.id}/bank-details`,
      ]) {
        const res = await employee.get(url);
        expect([403, 404]).toContain(res.status);
      }
      const res = await employee
        .patch(`/api/v1/employees/${other.id}`)
        .send({ firstName: 'Hacked' });
      expect([403, 404]).toContain(res.status);
      const row = await prisma.employee.findUniqueOrThrow({
        where: { id: other.id },
      });
      expect(row.firstName).toBe('Otto');
    });

    it('cannot grant itself a role (privilege escalation) by any role endpoint', async () => {
      const role = await prisma.role.findUniqueOrThrow({
        where: { name: 'Super Admin' },
      });
      const attempts = [
        employee
          .post(`/api/v1/users/${employeeUser.id}/roles`)
          .send({ roleId: role.id }),
        employee.patch(`/api/v1/roles/${role.id}`).send({ isActive: false }),
        employee
          .post('/api/v1/roles')
          .send({ name: 'Evil', permissionKeys: ['*'] }),
      ];
      for (const r of await Promise.all(attempts))
        expect([403, 404]).toContain(r.status);
      const held = await prisma.userRole.count({
        where: {
          userId: employeeUser.id,
          role: { name: 'Super Admin' },
          revokedAt: null,
        },
      });
      expect(held).toBe(0);
    });
  });

  describe('every route turns anonymous callers away', () => {
    const endpoints = JSON.parse(
      fs.readFileSync(
        path.resolve(__dirname, '../../testing/tools/endpoints.json'),
        'utf8',
      ),
    ) as Array<{ method: string; route: string; auth: string }>;
    // Intentionally public routes; everything else must answer 401.
    const PUBLIC = new Set([
      'GET /api/v1',
      // The sign-up form lists the roles a new person may ask for.
      'GET /api/v1/auth/signup-roles',
      'POST /api/v1/auth/register',
      'POST /api/v1/auth/login',
      'POST /api/v1/auth/forgot-password',
      'POST /api/v1/auth/reset-password',
    ]);

    it(`all ${endpoints.length} discovered routes`, async () => {
      const failures: string[] = [];
      let sent = 0;
      for (const e of endpoints) {
        const key = `${e.method} ${e.route.replace(/\/$/, '')}`;
        if (PUBLIC.has(key)) continue;
        if (sent++ % 80 === 0) resetThrottle();
        const url = e.route.replace(/:[A-Za-z]+/g, NIL);
        const res = await (h.anonymous() as any)[e.method.toLowerCase()](url);
        if (res.status !== 401) failures.push(`${key} -> ${res.status}`);
      }
      expect(failures).toEqual([]);
    }, 300_000);
  });

  describe('response hygiene', () => {
    it('test safety: the booted app has no SMTP transport, whatever .env contains', async () => {
      const { MailService } = await import('../src/auth/mail.service.js');
      const mail = h.app.get(MailService);
      // Reaching into a private method is the point: it is what would send real mail.
      expect(mail['getTransporter']()).toBeNull();
      expect(process.env.SMTP_HOST).toBe('');
    });

    it('errors do not leak stack traces or SQL', async () => {
      const res = await employee.get('/api/v1/leave-requests/not-a-uuid');
      expect(res.status).toBeGreaterThanOrEqual(400);
      expect(JSON.stringify(res.body)).not.toMatch(
        /at .*\.ts|prisma|SELECT |node_modules/i,
      );
    });
  });
});
