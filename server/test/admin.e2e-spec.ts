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
 * Administration over HTTP against real Postgres: roles and permissions (and
 * what changing them does to people who are signed in right now), role
 * assignment and privilege-escalation limits, the audit log, audit flags and
 * workforce analytics.
 */
jest.setTimeout(60_000);

suite('Admin: roles, audit, analytics (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let root: Agent; // Super Admin
  let admin: Agent; // Admin (no payroll or role-management permissions by design)
  let hr: Agent;
  let eve: Agent;
  const emp: Record<string, any> = {};
  const user: Record<string, any> = {};
  let n = 0;
  const roleByName = (name: string) =>
    prisma.role.findUniqueOrThrow({ where: { name } });
  const permId = async (key: string) => {
    const [module, action] = key.split(':');
    return (
      await prisma.permission.findFirstOrThrow({ where: { module, action } })
    ).id as string;
  };
  const mkRole = async (
    agent: Agent,
    keys: string[],
    name = `QA role ${stamp}${n++}`,
  ) =>
    agent
      .post('/api/v1/roles')
      .send({ name, permissionIds: await Promise.all(keys.map(permId)) });

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    for (const [w, role] of [
      ['root', 'Super Admin'],
      ['adm', 'Admin'],
      ['hr', 'HR'],
      ['eve', 'Employee'],
    ] as const) {
      const made = await h.makeUser(`${w}-${stamp}@e2e.test`, role, {
        code: `${w}${stamp}`.toUpperCase(),
        first: w,
        ...joined,
      });
      emp[w] = made.employee;
      user[w] = made.user;
    }
    root = await h.signIn(`root-${stamp}@e2e.test`);
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    eve = await h.signIn(`eve-${stamp}@e2e.test`);
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('roles and permissions', () => {
    it('anonymous 401; only Super Admin manages roles; Admin / HR / Employee are refused', async () => {
      await h.anonymous().get('/api/v1/roles').expect(401);
      for (const who of [admin, hr, eve]) {
        await who.get('/api/v1/roles').expect(403);
        await who.get('/api/v1/permissions').expect(403);
        await who.post('/api/v1/roles').send({ name: 'Sneaky' }).expect(403);
        await who.delete(`/api/v1/roles/${NIL}`).expect(403);
      }
      const all = await root.get('/api/v1/permissions').expect(200);
      expect(all.body.length).toBeGreaterThan(100);
    });

    it('create: validation, duplicate name 409, permission ids must exist (and a bad id creates nothing)', async () => {
      await root.post('/api/v1/roles').send({ name: 'x' }).expect(400);
      await root
        .post('/api/v1/roles')
        .send({ name: 'Valid name', permissionIds: ['nope'] })
        .expect(400);
      const before = await prisma.role.count();
      const bad = await root
        .post('/api/v1/roles')
        .send({ name: `Ghost ${stamp}`, permissionIds: [NIL] });
      expect(bad.status).toBeLessThan(500);
      expect(await prisma.role.count()).toBe(before); // all or nothing
      const r = await mkRole(
        root,
        ['leave-requests:read'],
        `Dup ${stamp}`,
      ).then((x) => x.status);
      expect(r).toBe(201);
      await mkRole(root, [], `Dup ${stamp}`).then((x) =>
        expect(x.status).toBe(409),
      );
    });

    it('a failed update never strips the role of its permissions (all-or-nothing)', async () => {
      const role = await mkRole(root, [
        'leave-requests:read',
        'attendance:read',
      ]).then((x) => x.body);
      const before = await prisma.rolePermission.count({
        where: { roleId: role.id },
      });
      expect(before).toBe(2);
      await root
        .patch(`/api/v1/roles/${role.id}`)
        .send({ permissionIds: [NIL] })
        .then((x) => expect(x.status).toBeLessThan(500));
      expect(
        await prisma.rolePermission.count({ where: { roleId: role.id } }),
      ).toBe(before);
      const other = await mkRole(root, []).then((x) => x.body);
      await root
        .patch(`/api/v1/roles/${role.id}`)
        .send({ name: other.name, permissionIds: [await permId('tasks:read')] })
        .expect(409);
      expect(
        await prisma.rolePermission.count({ where: { roleId: role.id } }),
      ).toBe(before);
    });

    it('changing a role takes effect for people who are signed in right now', async () => {
      const role = await mkRole(root, ['leave-requests:read']).then(
        (x) => x.body,
      );
      const made = await h.makeUser(
        `liveuser-${n}-${stamp}@e2e.test`,
        'Employee',
        {
          code: `LU${n++}${stamp}`.toUpperCase(),
          first: 'Live',
          joining: '2020-01-01',
        },
      );
      const live = await h.signIn(made.user.email);
      await root
        .post(`/api/v1/users/${made.user.id}/roles`)
        .send({ roleId: role.id })
        .expect(201);
      await live.get('/api/v1/audit-logs').expect(403);
      await root
        .patch(`/api/v1/roles/${role.id}`)
        .send({ permissionIds: [await permId('audit-logs:read')] })
        .expect(200);
      await live.get('/api/v1/audit-logs').expect(200); // gained at once
      await root
        .patch(`/api/v1/roles/${role.id}`)
        .send({ permissionIds: [await permId('leave-requests:read')] })
        .expect(200);
      await live.get('/api/v1/audit-logs').expect(403); // lost at once
      await root
        .delete(`/api/v1/users/${made.user.id}/roles/${role.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await root
        .delete(`/api/v1/users/${made.user.id}/roles/${role.id}`)
        .expect(404);
    });

    it('a deactivated role grants nothing', async () => {
      const role = await mkRole(root, ['audit-logs:read']).then((x) => x.body);
      const made = await h.makeUser(
        `inactive-${n}-${stamp}@e2e.test`,
        'Employee',
        {
          code: `IR${n++}${stamp}`.toUpperCase(),
          first: 'Ina',
          joining: '2020-01-01',
        },
      );
      const live = await h.signIn(made.user.email);
      await root
        .post(`/api/v1/users/${made.user.id}/roles`)
        .send({ roleId: role.id })
        .expect(201);
      await live.get('/api/v1/audit-logs').expect(200);
      await root
        .patch(`/api/v1/roles/${role.id}`)
        .send({ isActive: false })
        .expect(200);
      await live.get('/api/v1/audit-logs').expect(403);
    });

    it('deleting a role removes the access it gave; the Super Admin role cannot be deleted while it is the only one holding power', async () => {
      const role = await mkRole(root, ['audit-logs:read']).then((x) => x.body);
      const made = await h.makeUser(`del-${n}-${stamp}@e2e.test`, 'Employee', {
        code: `DR${n++}${stamp}`.toUpperCase(),
        first: 'Del',
        joining: '2020-01-01',
      });
      const live = await h.signIn(made.user.email);
      await root
        .post(`/api/v1/users/${made.user.id}/roles`)
        .send({ roleId: role.id })
        .expect(201);
      await live.get('/api/v1/audit-logs').expect(200);
      const del = await root.delete(`/api/v1/roles/${role.id}`);
      expect(del.status).toBeLessThan(500);
      if (del.status < 300) await live.get('/api/v1/audit-logs').expect(403);
      const sa = await roleByName('Super Admin');
      const guard = await root.delete(`/api/v1/roles/${sa.id}`);
      expect(guard.status).toBeGreaterThanOrEqual(400); // deleting every administrator's role must be refused
      expect(await prisma.role.count({ where: { name: 'Super Admin' } })).toBe(
        1,
      );
      await root.get('/api/v1/roles').expect(200);
    });
  });

  describe('role assignment and privilege escalation', () => {
    it('a user cannot be given a role twice (409) and unknown ids are 404; employees and HR cannot assign (403)', async () => {
      const emple = await roleByName('Employee');
      await root
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: emple.id })
        .expect(409);
      await root
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: NIL })
        .expect(404);
      await root
        .post(`/api/v1/users/${NIL}/roles`)
        .send({ roleId: emple.id })
        .expect(404);
      await root
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: 'zzz' })
        .expect(400);
      await eve
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: emple.id })
        .expect(403);
      await hr
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: emple.id })
        .expect(403);
    });

    it('CONCURRENCY: simultaneous identical assignments grant the role once', async () => {
      const role = await mkRole(root, ['tasks:read']).then((x) => x.body);
      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          root
            .post(`/api/v1/users/${user.eve.id}/roles`)
            .send({ roleId: role.id }),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        await prisma.userRole.count({
          where: { userId: user.eve.id, roleId: role.id, revokedAt: null },
        }),
      ).toBe(1);
      await root
        .delete(`/api/v1/users/${user.eve.id}/roles/${role.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('PRIVILEGE ESCALATION: nobody can grant themselves, or hand anyone, a role holding power they lack', async () => {
      // Admin deliberately has no payroll permissions; Super Admin and HR roles do.
      expect(await admin.get('/api/v1/audit-logs').then((r) => r.status)).toBe(
        200,
      );
      await admin.get('/api/v1/payroll/runs').expect(403);
      const superAdmin = await roleByName('Super Admin');
      const hrRole = await roleByName('HR');
      const attempts = [
        [user.adm.id, superAdmin.id], // self -> Super Admin
        [user.eve.id, superAdmin.id], // someone else -> Super Admin
        [user.adm.id, hrRole.id], // self -> HR (carries payroll:*)
      ];
      for (const [target, roleId] of attempts) {
        const res = await admin
          .post(`/api/v1/users/${target}/roles`)
          .send({ roleId });
        await prisma.userRole.deleteMany({ where: { userId: target, roleId } }); // clean up before asserting
        expect([target === user.adm.id ? 'self' : 'other', res.status]).toEqual(
          [expect.any(String), 403],
        );
      }
      await admin.get('/api/v1/payroll/runs').expect(403); // still no payroll access
      // Normal administration still works: an Admin can give an ordinary role to someone else.
      const tl = await roleByName('Team Leader');
      await admin
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: tl.id })
        .expect(201);
      await prisma.userRole.deleteMany({
        where: { userId: user.eve.id, roleId: tl.id },
      });
      // Super Admin may grant anything.
      await root
        .post(`/api/v1/users/${user.eve.id}/roles`)
        .send({ roleId: hrRole.id })
        .expect(201);
      await prisma.userRole.deleteMany({
        where: { userId: user.eve.id, roleId: hrRole.id },
      });
    });

    it('role changes are audited', async () => {
      const role = await mkRole(root, ['tasks:read']).then((x) => x.body);
      await root
        .post(`/api/v1/users/${user.hr.id}/roles`)
        .send({ roleId: role.id })
        .expect(201);
      await root
        .delete(`/api/v1/users/${user.hr.id}/roles/${role.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      const actions = (
        await prisma.auditLog.findMany({ where: { entityId: user.hr.id } })
      ).map((a: any) => a.action);
      expect(actions).toEqual(
        expect.arrayContaining(['ROLE_ASSIGNED', 'ROLE_REMOVED']),
      );
    });
  });

  describe('audit log', () => {
    it('Admin and Super Admin read it; HR and employees are refused', async () => {
      await admin.get('/api/v1/audit-logs').expect(200);
      await root.get('/api/v1/audit-logs').expect(200);
      await hr.get('/api/v1/audit-logs').expect(403);
      await eve.get('/api/v1/audit-logs').expect(403);
    });

    it('pagination bounds, bad ids, unknown id', async () => {
      const page = await root
        .get('/api/v1/audit-logs?limit=2&page=1')
        .expect(200);
      expect(page.body.length ?? page.body.items?.length).toBeLessThanOrEqual(
        2,
      );
      await root.get('/api/v1/audit-logs?limit=0').expect(400);
      await root
        .get('/api/v1/audit-logs?limit=101')
        .expect((r) => expect([200, 400]).toContain(r.status));
      await root.get('/api/v1/audit-logs?page=-1').expect(400);
      await root.get('/api/v1/audit-logs/not-a-uuid').expect(400);
      const missing = await root.get(`/api/v1/audit-logs/${NIL}`);
      expect(missing.status).toBe(404); // not a 200 with an empty body
    });

    it('never records passwords, hashes or tokens', async () => {
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({ email: `eve-${stamp}@e2e.test`, password: 'Passw0rd!e2e' });
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({
          email: `eve-${stamp}@e2e.test`,
          password: 'Wrong-Password-1!',
        });
      const rows = await prisma.auditLog.findMany({
        take: 500,
        orderBy: { createdAt: 'desc' },
      });
      const blob = JSON.stringify(rows);
      expect(blob).not.toContain('Passw0rd!e2e');
      expect(blob).not.toContain('Wrong-Password-1!');
      expect(blob).not.toMatch(/\$2[aby]\$\d\d\$/);
      expect(blob).not.toMatch(/eyJ[A-Za-z0-9_-]{20,}\./); // no JWTs
    });

    it('audit rows cannot be altered through the API (no write routes)', async () => {
      const any = await prisma.auditLog.findFirstOrThrow();
      for (const m of ['patch', 'put', 'delete'] as const)
        await (root as any)
          [m](`/api/v1/audit-logs/${any.id}`)
          .send({})
          .expect(404);
    });
  });

  describe('audit flags', () => {
    let flag: any;
    beforeAll(async () => {
      flag = await prisma.auditFlag.create({
        data: {
          type: 'MISSING_CHECK_OUT',
          priority: 'HIGH',
          fingerprint: `qa-${stamp}`,
          employeeId: emp.eve.id,
          attendanceDate: new Date('2026-11-02T00:00:00Z'),
          reason: 'No check-out recorded',
          detectedAt: new Date(),
        },
      });
    });

    it('HR/Admin read and manage; employees are refused', async () => {
      for (const p of [
        '/audit-flags',
        '/audit-flags/summary',
        '/audit-flags/filters',
      ]) {
        await hr.get(`/api/v1${p}`).expect(200);
        await eve.get(`/api/v1${p}`).expect(403);
      }
      await eve
        .post(`/api/v1/audit-flags/${flag.id}/dismiss`)
        .send({ reason: 'x' })
        .expect(403);
      await eve.post('/api/v1/audit-flags/scan').expect(403);
      await h.anonymous().get('/api/v1/audit-flags').expect(401);
    });

    it('lifecycle: under review -> resolve (high priority needs a note) -> closed flags cannot be reassigned -> reopen', async () => {
      await hr
        .patch(`/api/v1/audit-flags/${flag.id}/status`)
        .send({ status: 'UNDER_REVIEW' })
        .expect(200);
      await hr
        .patch(`/api/v1/audit-flags/${flag.id}/status`)
        .send({ status: 'UNDER_REVIEW' })
        .expect(409);
      await hr
        .patch(`/api/v1/audit-flags/${flag.id}/status`)
        .send({ status: 'DONE' })
        .expect(400);
      await hr
        .post(`/api/v1/audit-flags/${flag.id}/resolve`)
        .send({ resolutionType: 'Corrected' })
        .expect(400); // HIGH needs a note
      await hr
        .post(`/api/v1/audit-flags/${flag.id}/assign`)
        .send({ assigneeUserId: user.eve.id })
        .expect(400); // the assignee must be able to manage flags
      await hr
        .post(`/api/v1/audit-flags/${flag.id}/assign`)
        .send({ assigneeUserId: NIL })
        .expect(400);
      const results = await Promise.all([
        hr
          .post(`/api/v1/audit-flags/${flag.id}/resolve`)
          .send({ resolutionType: 'Corrected', note: 'Fixed the punch' }),
        admin
          .post(`/api/v1/audit-flags/${flag.id}/dismiss`)
          .send({ reason: 'Duplicate', note: 'dup' }),
      ]);
      expect(results.filter((r) => r.status >= 500)).toHaveLength(0);
      expect(
        results.filter((r) => r.status === 200 || r.status === 201),
      ).toHaveLength(1);
      await hr
        .post(`/api/v1/audit-flags/${flag.id}/assign`)
        .send({ assigneeUserId: user.hr.id })
        .expect(409);
      const events = await prisma.auditFlagEvent.count({
        where: { flagId: flag.id },
      });
      expect(events).toBeGreaterThanOrEqual(2);
      await hr
        .patch(`/api/v1/audit-flags/${flag.id}/status`)
        .send({ status: 'OPEN' })
        .expect(200);
      const reopened = await prisma.auditFlag.findUniqueOrThrow({
        where: { id: flag.id },
      });
      expect([
        reopened.status,
        reopened.resolvedAt,
        reopened.dismissedAt,
      ]).toEqual(['OPEN', null, null]);
      await hr.get(`/api/v1/audit-flags/${NIL}`).expect(404);
      await hr.get('/api/v1/audit-flags?status=NOPE').expect(400);
      await hr.get('/api/v1/audit-flags?priority=URGENT').expect(400);
    });
  });

  describe('workforce analytics', () => {
    it('needs employees:read; months is bounded; figures agree with the database', async () => {
      await h.anonymous().get('/api/v1/analytics/headcount').expect(401);
      await eve.get('/api/v1/analytics/headcount').expect(403);
      await hr.get('/api/v1/analytics/headcount?months=0').expect(400);
      await hr.get('/api/v1/analytics/headcount?months=abc').expect(400);
      await hr.get('/api/v1/analytics/headcount?months=1000').expect(400);
      const res = await hr
        .get('/api/v1/analytics/headcount?months=6')
        .expect(200);
      expect(res.body.trend).toHaveLength(6);
      const working = await prisma.employee.count({
        where: { employmentStatus: { not: 'TERMINATED' } },
      });
      // People serving their notice are still on the payroll and at their desks.
      expect(res.body.summary.headcount).toBe(working);
      expect(
        res.body.byStatus.reduce((a: number, r: any) => a + r.value, 0),
      ).toBe(res.body.summary.headcount);
      expect(
        res.body.byDepartment.reduce((a: number, r: any) => a + r.value, 0),
      ).toBe(res.body.summary.headcount);
    });

    it('an employee serving notice (exit date in the future) is still counted until the last day', async () => {
      const made = await h.makeUser(`notice-${stamp}@e2e.test`, 'Employee', {
        code: `NT${stamp}`.toUpperCase(),
        first: 'Notice',
        joining: '2022-01-03',
      });
      const before = (await hr.get('/api/v1/analytics/headcount').expect(200))
        .body.summary.headcount;
      await prisma.employee.update({
        where: { id: made.employee.id },
        data: { exitDate: new Date(Date.now() + 20 * 86_400_000) },
      });
      const after = (await hr.get('/api/v1/analytics/headcount').expect(200))
        .body.summary.headcount;
      expect(after).toBe(before);
    });
  });
});
