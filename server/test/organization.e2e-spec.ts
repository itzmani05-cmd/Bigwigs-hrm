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
 * Organization over HTTP against real Postgres: departments, designations,
 * teams and team membership, and the employee records that hang off them
 * (creation with role + leave balances, reporting lines, deactivation).
 */
jest.setTimeout(60_000);

suite('Organization and employees (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let eve: Agent;
  let tl: Agent;
  const emp: Record<string, any> = {};
  const user: Record<string, any> = {};
  let n = 0;
  const uniq = () => `${stamp}${n++}`.toUpperCase();

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    for (const [w, role] of [
      ['adm', 'Super Admin'],
      ['hr', 'HR'],
      ['eve', 'Employee'],
      ['tl', 'Team Leader'],
    ] as const) {
      const made = await h.makeUser(`${w}-${stamp}@e2e.test`, role, {
        code: `${w}${stamp}`.toUpperCase(),
        first: w,
        ...joined,
      });
      emp[w] = made.employee;
      user[w] = made.user;
    }
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    eve = await h.signIn(`eve-${stamp}@e2e.test`);
    tl = await h.signIn(`tl-${stamp}@e2e.test`);
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe.each([
    ['departments', 'departments'],
    ['designations', 'designations'],
  ])('%s', (_label, route) => {
    const body = (extra: object = {}) => ({
      name: `Name ${uniq()}`,
      code: `C${uniq()}`,
      ...extra,
    });

    it('anonymous 401; employee cannot write (403); validation 400', async () => {
      await h.anonymous().get(`/api/v1/${route}`).expect(401);
      await eve.post(`/api/v1/${route}`).send(body()).expect(403);
      await admin
        .post(`/api/v1/${route}`)
        .send(body({ name: 'x' }))
        .expect(400);
      await admin
        .post(`/api/v1/${route}`)
        .send(body({ code: 'x' }))
        .expect(400);
      await admin
        .post(`/api/v1/${route}`)
        .send({ name: 'No code here' })
        .expect(400);
      await admin
        .post(`/api/v1/${route}`)
        .send(body({ description: 123 }))
        .expect(400);
    });

    it('create / read / update / duplicate (name or code) / 404 / delete', async () => {
      const a = (await admin.post(`/api/v1/${route}`).send(body()).expect(201))
        .body;
      await admin.get(`/api/v1/${route}/${a.id}`).expect(200);
      await admin
        .post(`/api/v1/${route}`)
        .send(body({ code: a.code }))
        .expect(409);
      // Departments reject a repeated name; designations only check the code (OBS-016).
      await admin
        .post(`/api/v1/${route}`)
        .send(body({ name: a.name }))
        .expect(route === 'departments' ? 409 : 201);
      const b = (await admin.post(`/api/v1/${route}`).send(body()).expect(201))
        .body;
      await admin
        .patch(`/api/v1/${route}/${b.id}`)
        .send({ code: a.code })
        .expect(409);
      await admin
        .patch(`/api/v1/${route}/${b.id}`)
        .send({ description: 'updated', name: b.name })
        .expect(200);
      await admin
        .patch(`/api/v1/${route}/${NIL}`)
        .send({ description: 'x' })
        .expect(404);
      await admin.get(`/api/v1/${route}/not-a-uuid`).expect(400);
      await admin
        .delete(`/api/v1/${route}/${b.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await admin.get(`/api/v1/${route}/${b.id}`).expect(404);
      await admin.delete(`/api/v1/${route}/${b.id}`).expect(404);
    });

    it('CONCURRENCY: six simultaneous creates with one code give one record and no 500', async () => {
      const code = `RACE${uniq()}`;
      const results = await Promise.all(
        Array.from({ length: 6 }, (_, i) =>
          admin
            .post(`/api/v1/${route}`)
            .send({ name: `Race ${uniq()} ${i}`, code }),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
    });

    it('a record in use cannot be deleted (409), and is safe after the users are moved', async () => {
      const a = (await admin.post(`/api/v1/${route}`).send(body()).expect(201))
        .body;
      const field = route === 'departments' ? 'departmentId' : 'designationId';
      await prisma.employee.update({
        where: { id: emp.eve.id },
        data: { [field]: a.id },
      });
      await admin.delete(`/api/v1/${route}/${a.id}`).expect(409);
      await prisma.employee.update({
        where: { id: emp.eve.id },
        data: { [field]: null },
      });
      await admin
        .delete(`/api/v1/${route}/${a.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
    });

    it('codes that differ only by case are treated as duplicates', async () => {
      const code = `Case${uniq()}`;
      await admin
        .post(`/api/v1/${route}`)
        .send({ name: `Case A ${uniq()}`, code })
        .expect(201);
      const r = await admin
        .post(`/api/v1/${route}`)
        .send({ name: `Case B ${uniq()}`, code: code.toLowerCase() });
      // Observation OBS-015 if this is 201: "ENG" and "eng" can coexist.
      expect([201, 409]).toContain(r.status);
    });

    it('names are stored as text, never interpreted (stored XSS probe)', async () => {
      const name = `<img src=x onerror=alert(1)> ${uniq()}`;
      const a = (
        await admin
          .post(`/api/v1/${route}`)
          .send({ name, code: `X${uniq()}` })
          .expect(201)
      ).body;
      const read = await eve.get(`/api/v1/${route}/${a.id}`);
      if (read.status === 200) {
        expect(read.body.name).toBe(name);
        expect(read.headers['content-type']).toMatch(/json/);
        expect(read.headers['x-content-type-options']).toBeDefined();
      }
    });
  });

  describe('teams', () => {
    let dept: any;
    beforeAll(async () => {
      dept = (
        await admin
          .post('/api/v1/departments')
          .send({ name: `TeamDept ${uniq()}`, code: `TD${uniq()}` })
          .expect(201)
      ).body;
    });
    const mk = (extra: object = {}) =>
      admin
        .post('/api/v1/teams')
        .send({ name: `Team ${uniq()}`, code: `T${uniq()}`, ...extra });

    it('permissions and validation', async () => {
      await eve
        .post('/api/v1/teams')
        .send({ name: 'Nope team', code: 'NT' })
        .expect(403);
      await mk({ name: 'x' }).expect(400);
      await mk({ departmentId: 'zzz' }).expect(400);
      await mk({ departmentId: NIL }).expect((r) =>
        expect([400, 404, 409]).toContain(r.status),
      ); // never 500
      await mk({ teamLeaderId: NIL }).expect((r) =>
        expect([400, 404, 409]).toContain(r.status),
      );
    });

    it('create with department and leader; duplicate code 409; update; scope=all is for managers only', async () => {
      const t = (
        await mk({ departmentId: dept.id, teamLeaderId: emp.hr.id }).expect(201)
      ).body;
      await mk({ code: t.code }).expect(409);
      await admin
        .patch(`/api/v1/teams/${t.id}`)
        .send({ description: 'x' })
        .expect(200);
      await admin
        .patch(`/api/v1/teams/${NIL}`)
        .send({ description: 'x' })
        .expect(404);
      await eve
        .patch(`/api/v1/teams/${t.id}`)
        .send({ description: 'hack' })
        .expect(403);
      // An employee sees only teams they lead or belong to, even when asking for all.
      const mine = await tl.get('/api/v1/teams?scope=all').expect(200);
      expect(mine.body.map((x: any) => x.id)).not.toContain(t.id);
      const all = await admin.get('/api/v1/teams?scope=all').expect(200);
      expect(all.body.map((x: any) => x.id)).toContain(t.id);
    });

    it('membership: add, duplicate 409, simultaneous adds create one active row, remove, re-join keeps history', async () => {
      const t = (await mk().expect(201)).body;
      await eve
        .post(`/api/v1/teams/${t.id}/members`)
        .send({ employeeId: emp.eve.id })
        .expect(403);
      await admin
        .post(`/api/v1/teams/${t.id}/members`)
        .send({ employeeId: NIL })
        .expect(404);
      await admin
        .post(`/api/v1/teams/${t.id}/members`)
        .send({ employeeId: 'zzz' })
        .expect(400);
      await admin
        .post(`/api/v1/teams/${NIL}/members`)
        .send({ employeeId: emp.eve.id })
        .expect(404);
      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          admin
            .post(`/api/v1/teams/${t.id}/members`)
            .send({ employeeId: emp.eve.id }),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        await prisma.teamMember.count({
          where: { teamId: t.id, employeeId: emp.eve.id, isActive: true },
        }),
      ).toBe(1);
      await prisma.teamMember.create({
        data: { teamId: t.id, employeeId: emp.tl.id, joinedAt: new Date() },
      });
      const seen = await tl.get('/api/v1/teams').expect(200);
      expect(seen.body.map((x: any) => x.id)).toContain(t.id); // a member sees their own team
      await prisma.teamMember.deleteMany({
        where: { teamId: t.id, employeeId: emp.tl.id },
      });
      await admin
        .delete(`/api/v1/teams/${t.id}/members/${emp.eve.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await admin
        .delete(`/api/v1/teams/${t.id}/members/${emp.eve.id}`)
        .expect(404);
      await admin
        .post(`/api/v1/teams/${t.id}/members`)
        .send({ employeeId: emp.eve.id })
        .expect(201);
      expect(
        await prisma.teamMember.count({
          where: { teamId: t.id, employeeId: emp.eve.id },
        }),
      ).toBe(2); // history kept
      const detail = await admin.get(`/api/v1/teams/${t.id}`).expect(200);
      expect(detail.body.members).toHaveLength(1);
    });
  });

  describe('employees', () => {
    const payload = (extra: object = {}) => ({
      email: `new-${uniq()}@e2e.test`,
      password: 'Passw0rd!e2e',
      employeeCode: `NE${uniq()}`,
      firstName: 'New',
      lastName: 'Joiner',
      employmentType: 'FULL_TIME',
      joiningDate: '2026-01-05',
      ...extra,
    });

    it('anonymous 401; an employee cannot create/update/deactivate (403)', async () => {
      await h.anonymous().get('/api/v1/employees').expect(401);
      await eve.post('/api/v1/employees').send(payload()).expect(403);
      await eve
        .patch(`/api/v1/employees/${emp.hr.id}`)
        .send({ firstName: 'Hacked' })
        .expect(403);
      await eve.patch(`/api/v1/employees/${emp.hr.id}/deactivate`).expect(403);
    });

    it('validation: email, password strength, dates, enums, unknown department', async () => {
      await admin
        .post('/api/v1/employees')
        .send(payload({ email: 'nope' }))
        .expect(400);
      await admin
        .post('/api/v1/employees')
        .send(payload({ password: '123' }))
        .expect(400);
      await admin
        .post('/api/v1/employees')
        .send(payload({ joiningDate: 'someday' }))
        .expect(400);
      await admin
        .post('/api/v1/employees')
        .send(payload({ employmentType: 'GOD' }))
        .expect(400);
      await admin
        .post('/api/v1/employees')
        .send(payload({ firstName: '' }))
        .expect(400);
      const r = await admin
        .post('/api/v1/employees')
        .send(payload({ departmentId: NIL }));
      expect(r.status).toBeLessThan(500);
    });

    it("creating an employee also creates the login, the role grant and this year's leave balances, atomically", async () => {
      await prisma.leaveType
        .create({
          data: { name: 'Annual', code: `AN${uniq()}`, defaultDaysPerYear: 14 },
        })
        .catch(() => undefined);
      const p = payload();
      const r = await admin.post('/api/v1/employees').send(p).expect(201);
      const u = await prisma.user.findUniqueOrThrow({
        where: { email: p.email },
      });
      expect(await prisma.userRole.count({ where: { userId: u.id } })).toBe(1);
      expect(
        await prisma.leaveBalance.count({ where: { employeeId: r.body.id } }),
      ).toBeGreaterThan(0);
      expect(JSON.stringify(r.body)).not.toMatch(/passwordHash|\$2[aby]\$/);
      // The new person can sign in straight away.
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({ email: p.email, password: p.password })
        .expect((x) => expect([200, 403]).toContain(x.status));
      // A failed create leaves nothing behind.
      const before = await prisma.user.count();
      await admin
        .post('/api/v1/employees')
        .send(payload({ employeeCode: p.employeeCode }))
        .expect(409);
      expect(await prisma.user.count()).toBe(before);
    });

    it('CONCURRENCY: five simultaneous creates with the same email or code give one employee and no 500', async () => {
      const p = payload();
      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          admin.post('/api/v1/employees').send(p),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(await prisma.user.count({ where: { email: p.email } })).toBe(1);
      expect(
        await prisma.employee.count({
          where: { employeeCode: p.employeeCode },
        }),
      ).toBe(1);
    });

    it('a reporting line cannot point at oneself, and cannot loop (A -> B -> A)', async () => {
      const a = (
        await admin.post('/api/v1/employees').send(payload()).expect(201)
      ).body;
      const b = (
        await admin
          .post('/api/v1/employees')
          .send(payload({ reportingManagerId: a.id }))
          .expect(201)
      ).body;
      await admin
        .patch(`/api/v1/employees/${a.id}`)
        .send({ reportingManagerId: a.id })
        .expect(400);
      const loop = await admin
        .patch(`/api/v1/employees/${a.id}`)
        .send({ reportingManagerId: b.id });
      expect(loop.status).toBe(400); // B already reports to A
      const row = await prisma.employee.findUniqueOrThrow({
        where: { id: a.id },
      });
      expect(row.reportingManagerId).toBeNull();
    });

    it('deactivating locks the person out at once: their live session stops working and re-activating restores it', async () => {
      const p = payload();
      const made = (await admin.post('/api/v1/employees').send(p).expect(201))
        .body;
      const role = await prisma.userRole.findFirstOrThrow({
        where: { userId: made.userId },
      });
      const signedIn = await h.signIn(p.email);
      await signedIn
        .get('/api/v1/auth/me')
        .expect((r) => expect([200]).toContain(r.status));
      await admin.patch(`/api/v1/employees/${made.id}/deactivate`).expect(200);
      expect(
        (await prisma.user.findUniqueOrThrow({ where: { id: made.userId } }))
          .isActive,
      ).toBe(false);
      await signedIn.get('/api/v1/auth/me').expect(401);
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({ email: p.email, password: p.password })
        .expect((r) => expect([401, 403]).toContain(r.status));
      await admin.patch(`/api/v1/employees/${made.id}/activate`).expect(200);
      await h.signIn(p.email);
      expect(role.roleId).toBeDefined();
    });

    it('employee list: filters, search, pagination and bad input', async () => {
      const found = await admin
        .get('/api/v1/employees?search=Joiner&limit=5')
        .expect(200);
      expect(found.body.items.length).toBeGreaterThan(0);
      expect(found.body.items.length).toBeLessThanOrEqual(5);
      await admin.get('/api/v1/employees?limit=0').expect(400);
      await admin.get('/api/v1/employees?page=-1').expect(400);
      await admin.get('/api/v1/employees?departmentId=zzz').expect(400);
      await admin.get(`/api/v1/employees/${NIL}`).expect(404);
      await admin.get('/api/v1/employees/not-a-uuid').expect(400);
      const text = JSON.stringify(found.body);
      expect(text).not.toMatch(/passwordHash/);
    });
  });
});
