import 'dotenv/config';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * The main endpoints over HTTP against a real Postgres clone: for auth,
 * attendance, leave, payroll and assets, one success, one validation error and
 * the refusals (401 signed out, 403 without the permission). Followed by the
 * two access rules that matter most: an Admin cannot do what only a Super Admin
 * may, and an employee cannot read a colleague's data.
 */
const email = (who: string) => `${who}-main-${stamp}@e2e.test`;
const YEAR = 2031;
// 2031-03-03 is a Monday; no seeded holiday falls in that week.
const LEAVE_DAY = `${YEAR}-03-03`;

suite('Main endpoints and role access (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let boss: Agent;
  let admin: Agent;
  let ann: Agent;
  let ben: Agent;
  const emp: Record<string, any> = {};
  const user: Record<string, any> = {};
  let leaveType: any;

  const role = (name: string) =>
    prisma.role.findUniqueOrThrow({ where: { name } });

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    for (const [who, roleName] of [
      ['boss', 'Super Admin'],
      ['admin', 'Admin'],
      ['ann', 'Employee'],
      ['ben', 'Employee'],
    ]) {
      const made = await h.makeUser(email(who), roleName, {
        code: `${who}${stamp}`.toUpperCase(),
        first: who,
        joining: '2020-01-01',
      });
      emp[who] = made.employee;
      user[who] = made.user;
    }
    boss = await h.signIn(email('boss'));
    admin = await h.signIn(email('admin'));
    ann = await h.signIn(email('ann'));
    ben = await h.signIn(email('ben'));
    leaveType = await prisma.leaveType.create({
      data: {
        name: `Main ${stamp}`,
        code: `M${stamp}`,
        defaultDaysPerYear: 12,
      },
    });
    await prisma.leaveBalance.create({
      data: {
        employeeId: emp.ann.id,
        leaveTypeId: leaveType.id,
        year: YEAR,
        allocatedDays: 12,
        remainingDays: 12,
      },
    });
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('auth', () => {
    it('200: signs in and reports who is signed in', async () => {
      const me = await ann.get('/api/v1/auth/me').expect(200);
      expect(me.body).toMatchObject({
        employeeId: emp.ann.id,
        roles: ['Employee'],
        setupRequired: false,
      });
      expect(me.body.user.passwordHash).toBeUndefined();
    });

    it('400: refuses a sign-in without a usable email and password', async () => {
      h.resetThrottle();
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({ email: 'not-an-email' })
        .expect(400);
    });

    it('401: refuses a wrong password and a signed-out caller', async () => {
      h.resetThrottle();
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({ email: email('ann'), password: 'wrong-Passw0rd' })
        .expect(401);
      await h.anonymous().get('/api/v1/auth/me').expect(401);
    });
  });

  describe('attendance', () => {
    it('200: an employee checks in and sees the record', async () => {
      const created = await ann.post('/api/v1/attendance/check-in').expect(200);
      expect(created.body.employeeId).toBe(emp.ann.id);

      const mine = await ann.get('/api/v1/attendance').expect(200);
      expect(mine.body.items.map((row: any) => row.id)).toEqual([
        created.body.id,
      ]);
    });

    it('400: a manual entry needs an employee, a time and a reason', async () => {
      await boss.post('/api/v1/attendance/manual').send({}).expect(400);
    });

    it('401 signed out, 403 for an employee recording attendance by hand', async () => {
      await h.anonymous().post('/api/v1/attendance/check-in').expect(401);
      await ann.post('/api/v1/attendance/manual').send({}).expect(403);
    });
  });

  describe('leave', () => {
    const body = () => ({
      leaveTypeId: leaveType.id,
      startDate: LEAVE_DAY,
      endDate: LEAVE_DAY,
    });
    const balance = async () => {
      const row = await prisma.leaveBalance.findFirstOrThrow({
        where: { employeeId: emp.ann.id, leaveTypeId: leaveType.id },
      });
      return [row.usedDays, row.pendingDays, row.remainingDays].map(Number);
    };

    it('201 then 201: apply holds the day, approval spends it', async () => {
      const created = await ann
        .post('/api/v1/leave-requests')
        .send(body())
        .expect(201);
      await expect(balance()).resolves.toEqual([0, 1, 11]);

      await boss
        .post(`/api/v1/leave-requests/${created.body.id}/approve`)
        .send({})
        .expect(201);
      await expect(balance()).resolves.toEqual([1, 0, 11]);
    });

    it('400: a request without dates, or with a bad leave type id', async () => {
      await ann.post('/api/v1/leave-requests').send({}).expect(400);
      await ann
        .post('/api/v1/leave-requests')
        .send({ ...body(), leaveTypeId: 'nope' })
        .expect(400);
    });

    it('401 signed out, 403 for an employee approving', async () => {
      await h
        .anonymous()
        .post('/api/v1/leave-requests')
        .send(body())
        .expect(401);
      await ann
        .post(`/api/v1/leave-requests/${NIL}/approve`)
        .send({})
        .expect(403);
    });
  });

  describe('payroll', () => {
    const month = { payrollMonth: 3, payrollYear: YEAR };

    it('201: creates a draft run, which cannot be finalized yet (409)', async () => {
      const created = await boss
        .post('/api/v1/payroll/runs')
        .send(month)
        .expect(201);
      const id = created.body.id ?? created.body.run?.id;
      await boss
        .post(`/api/v1/payroll/runs/${id}/finalize`)
        .send({})
        .expect(409);
    });

    it('400: a month outside 1-12', async () => {
      await boss
        .post('/api/v1/payroll/runs')
        .send({ ...month, payrollMonth: 13 })
        .expect(400);
    });

    it('401 signed out, 403 for an employee', async () => {
      await h.anonymous().get('/api/v1/payroll/runs').expect(401);
      await ann.get('/api/v1/payroll/runs').expect(403);
      await ann.post('/api/v1/payroll/runs').send(month).expect(403);
    });
  });

  describe('assets', () => {
    let categoryId: string;

    beforeAll(async () => {
      categoryId = (
        await prisma.assetCategory.findFirstOrThrow({ where: { code: 'LAP' } })
      ).id;
    });

    it('201: registers an asset and its holder sees it', async () => {
      const asset = await boss
        .post('/api/v1/assets')
        .send({ name: `Main laptop ${stamp}`, categoryId })
        .expect(201);
      await boss
        .post(`/api/v1/assets/${asset.body.id}/assign`)
        .send({ employeeId: emp.ann.id })
        .expect(201);

      const mine = await ann.get('/api/v1/my-assets').expect(200);
      expect(JSON.stringify(mine.body)).toContain(asset.body.id);
      // A colleague's list does not include it.
      const theirs = await ben.get('/api/v1/my-assets').expect(200);
      expect(JSON.stringify(theirs.body)).not.toContain(asset.body.id);
    });

    it('400: an asset without a name', async () => {
      await boss.post('/api/v1/assets').send({ categoryId }).expect(400);
    });

    it('401 signed out, 403 for an employee', async () => {
      await h.anonymous().get('/api/v1/assets').expect(401);
      await ann.get('/api/v1/assets').expect(403);
    });
  });

  describe('an Admin cannot do what only a Super Admin may', () => {
    it('403: reading, creating, changing and deleting roles', async () => {
      const target = await role('Employee');
      await admin.get('/api/v1/roles').expect(403);
      await admin
        .post('/api/v1/roles')
        .send({ name: `Role ${stamp}` })
        .expect(403);
      await admin
        .patch(`/api/v1/roles/${target.id}`)
        .send({ description: 'changed' })
        .expect(403);
      await admin.delete(`/api/v1/roles/${target.id}`).expect(403);
      await expect(role('Employee')).resolves.toMatchObject({
        description: target.description,
      });
      await boss.get('/api/v1/roles').expect(200);
    });

    it('403: granting or removing the Super Admin role', async () => {
      const superAdmin = await role('Super Admin');
      for (const target of [user.admin.id, user.ann.id])
        await admin
          .post(`/api/v1/users/${target}/roles`)
          .send({ roleId: superAdmin.id })
          .expect(403);
      await admin
        .delete(`/api/v1/users/${user.boss.id}/roles/${superAdmin.id}`)
        .expect(403);
      await expect(
        prisma.userRole.count({
          where: {
            roleId: superAdmin.id,
            userId: user.boss.id,
            revokedAt: null,
          },
        }),
      ).resolves.toBe(1);
    });
  });

  describe('an employee cannot read a colleague’s data', () => {
    it.each([
      '',
      '/attendance',
      '/bank-details',
      '/calendar',
      '/checklists/ONBOARDING',
      '/documents',
      '/emergency-contacts',
      '/personal-info',
      '/projects',
      '/shift-assignments',
      '/team',
      '/timeline',
    ])('403 or 404 for /employees/:colleague%s', async (path) => {
      const res = await ann.get(`/api/v1/employees/${emp.ben.id}${path}`);
      expect([403, 404]).toContain(res.status);
    });

    it('403 or 404 for a colleague’s salary and everyone’s leave requests', async () => {
      for (const url of [
        `/api/v1/payroll/employees/${emp.ben.id}`,
        `/api/v1/leave-requests?employeeId=${emp.ben.id}`,
      ]) {
        const res = await ann.get(url);
        expect([403, 404]).toContain(res.status);
      }
    });

    // NOT ENFORCED TODAY: GET /employees/:employeeId/leave-balances needs only
    // `leave-balances:read`, which every Employee holds, and does not check
    // whose balances are asked for. `it.failing` records the intended rule
    // without changing behaviour; once it is enforced, Jest reports this test
    // and it should become a plain `it`.
    it.failing('403 or 404 for a colleague’s leave balances', async () => {
      const res = await ann.get(
        `/api/v1/employees/${emp.ben.id}/leave-balances`,
      );
      expect([403, 404]).toContain(res.status);
    });
  });
});
