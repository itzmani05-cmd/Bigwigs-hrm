import 'dotenv/config';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  standardStructureId,
  suite,
} from './helpers/payroll-harness';

/**
 * Employee offboarding over HTTP against real Postgres: resignation, the
 * manager -> HR approval chain, the notice period, the offboarding checklist
 * that gates access revocation (assets back, leave decided, hand-overs), the
 * access revocation itself (login, sessions, memberships) and the settlement.
 */
const iso = (offsetDays: number) =>
  new Date(Date.now() + offsetDays * 86_400_000).toISOString().slice(0, 10);

jest.setTimeout(60_000);

suite('Employee offboarding (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let hr: Agent;
  let mgr: Agent;
  let other: Agent;
  const emp: Record<string, any> = {};
  const user: Record<string, any> = {};
  const agents: Record<string, Agent> = {};
  let n = 0;
  let lap: any;
  let leaveType: any;

  /** Creates a fresh leaver reporting to `mgr`, returns their name key. */
  const newLeaver = async (): Promise<string> => {
    const key = `lv${n++}`;
    const made = await h.makeUser(`${key}-${stamp}@e2e.test`, 'Employee', {
      code: `${key}${stamp}`.toUpperCase(),
      first: key,
      joining: '2022-01-03',
    });
    emp[key] = made.employee;
    user[key] = made.user;
    await prisma.employee.update({
      where: { id: made.employee.id },
      data: { reportingManagerId: emp.mgr.id },
    });
    agents[key] = await h.signIn(`${key}-${stamp}@e2e.test`);
    return key;
  };
  const giveSalary = async (key: string) =>
    admin
      .post(`/api/v1/payroll/employees/${emp[key].id}/salary`)
      .send({
        salaryStructureId: await standardStructureId(admin),
        monthlyGross: 60000,
        effectiveFrom: '2022-01-03',
      })
      .expect(201);
  const submit = (key: string, extra: object = {}) =>
    agents[key].post('/api/v1/exits').send({
      reason: 'Moving to another city',
      requestedLastDay: iso(30),
      ...extra,
    });
  const rowOf = (id: string) =>
    prisma.employeeExit.findUniqueOrThrow({ where: { id } });

  /** Marks every open manual step done (as HR/admin) so access can be revoked. */
  const finishManualSteps = async () => {
    // Each step belongs to a role: HR, the reporting manager, IT, finance...
    for (const who of [admin, hr, mgr]) {
      const open = await who.get('/api/v1/exits/tasks').expect(200);
      for (const t of Object.values(open.body.tasks ?? {}).flat() as any[]) {
        if (t.kind === 'MANUAL')
          await who
            .patch(`/api/v1/exits/tasks/${t.itemId}`)
            .send({ status: 'DONE' })
            .expect((r) => expect([200, 201]).toContain(r.status));
      }
    }
  };

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    for (const [w, role] of [
      ['adm', 'Super Admin'],
      ['hr', 'HR'],
      ['mgr', 'Team Leader'],
      ['oth', 'Employee'],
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
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    mgr = await h.signIn(`mgr-${stamp}@e2e.test`);
    other = await h.signIn(`oth-${stamp}@e2e.test`);
    lap = await prisma.assetCategory.findFirstOrThrow({
      where: { code: 'LAP' },
    });
    leaveType = await prisma.leaveType.create({
      data: { name: 'Casual', code: `CX${stamp}`, defaultDaysPerYear: 12 },
    });
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('submitting', () => {
    it('anonymous 401; the HR-only list is 403 for employees', async () => {
      await h.anonymous().get('/api/v1/exits').expect(401);
      await h.anonymous().post('/api/v1/exits').send({}).expect(401);
      await other.get('/api/v1/exits').expect(403);
      await other.get(`/api/v1/exits/${NIL}/settlement`).expect(403);
      await hr.get('/api/v1/exits').expect(200);
    });

    it('validation: short reason, past/invalid last day; employees may only resign for themselves', async () => {
      const k = await newLeaver();
      await submit(k, { reason: 'x' }).expect(400);
      await submit(k, { requestedLastDay: iso(-3) }).expect(400);
      await submit(k, { requestedLastDay: 'later' }).expect(400);
      await submit(k, { type: 'TERMINATION' }).expect(403);
      await submit(k, { employeeId: emp.oth.id }).expect(403);
      await submit(k, { employeeId: 'zzz' }).expect(400);
      expect(
        await prisma.employeeExit.count({ where: { employeeId: emp[k].id } }),
      ).toBe(0);
      await h.signIn(`nobody-${stamp}@e2e.test`).catch(() => undefined);
    });

    it('a user without an employee profile cannot resign (400)', async () => {
      await h.makeUser(`noprofile-${stamp}@e2e.test`, 'Employee');
      const np = await h.signIn(`noprofile-${stamp}@e2e.test`);
      await np
        .post('/api/v1/exits')
        .send({ reason: 'I should not exist', requestedLastDay: iso(10) })
        .expect(400);
    });

    it('one open exit per employee; simultaneous submissions create one (409 for the rest)', async () => {
      const k = await newLeaver();
      const results = await Promise.all(
        Array.from({ length: 5 }, () => submit(k)),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        await prisma.employeeExit.count({ where: { employeeId: emp[k].id } }),
      ).toBe(1);
      await submit(k).expect(409);
    });

    it('HR can record an exit for someone else, including non-resignation types', async () => {
      const k = await newLeaver();
      const r = await hr
        .post('/api/v1/exits')
        .send({
          employeeId: emp[k].id,
          type: 'TERMINATION',
          reason: 'Policy breach',
          requestedLastDay: iso(5),
        })
        .expect(201);
      expect(r.body.type).toBe('TERMINATION');
      await hr
        .post('/api/v1/exits')
        .send({
          employeeId: NIL,
          reason: 'ghost exit',
          requestedLastDay: iso(5),
        })
        .expect(404);
    });

    it('visibility: own exit, manager, HR - but not an unrelated colleague', async () => {
      const k = await newLeaver();
      const e = (await submit(k).expect(201)).body;
      await agents[k].get(`/api/v1/exits/${e.id}`).expect(200);
      await mgr.get(`/api/v1/exits/${e.id}`).expect(200);
      await hr.get(`/api/v1/exits/${e.id}`).expect(200);
      await other.get(`/api/v1/exits/${e.id}`).expect(403);
      await hr.get(`/api/v1/exits/${NIL}`).expect(404);
      const mine = await agents[k].get('/api/v1/exits/mine').expect(200);
      expect(JSON.stringify(mine.body)).toContain(e.id);
      const team = await mgr.get('/api/v1/exits/team').expect(200);
      expect(JSON.stringify(team.body)).toContain(e.id);
      expect(
        JSON.stringify(
          (await other.get('/api/v1/exits/team').expect(200)).body,
        ),
      ).not.toContain(e.id);
    });
  });

  describe('approval chain', () => {
    it('only the reporting manager signs off first; HR can approve straight from SUBMITTED', async () => {
      const k = await newLeaver();
      const e = (await submit(k).expect(201)).body;
      await other.post(`/api/v1/exits/${e.id}/manager-approve`).expect(403);
      await agents[k].post(`/api/v1/exits/${e.id}/manager-approve`).expect(403); // not your own
      await mgr.post(`/api/v1/exits/${e.id}/manager-approve`).expect(201);
      await mgr.post(`/api/v1/exits/${e.id}/manager-approve`).expect(409);
      await mgr.post(`/api/v1/exits/${e.id}/approve`).send({}).expect(403); // approval is HR's
      const ok = await hr
        .post(`/api/v1/exits/${e.id}/approve`)
        .send({ lastWorkingDay: iso(20) })
        .expect(201);
      expect(ok.body.status).toBe('NOTICE_PERIOD');
      const row = await rowOf(e.id);
      expect(row.approvedLastDay.toISOString().slice(0, 10)).toBe(iso(20));
      // The employee's last day is set and an offboarding checklist exists.
      expect(
        (
          await prisma.employee.findUniqueOrThrow({ where: { id: emp[k].id } })
        ).exitDate
          .toISOString()
          .slice(0, 10),
      ).toBe(iso(20));
      await hr.get('/api/v1/exits/tasks').expect(200);
      await hr.post(`/api/v1/exits/${e.id}/approve`).send({}).expect(409);
    });

    it('approve validation: past last day, bad notice days; unknown id 404', async () => {
      const k = await newLeaver();
      const e = (await submit(k).expect(201)).body;
      await hr
        .post(`/api/v1/exits/${e.id}/approve`)
        .send({ lastWorkingDay: iso(-1) })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/approve`)
        .send({ noticeDays: -1 })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/approve`)
        .send({ noticeDays: 366 })
        .expect(400);
      await hr.post(`/api/v1/exits/${NIL}/approve`).send({}).expect(404);
      expect((await rowOf(e.id)).status).toBe('SUBMITTED');
    });

    it('CONCURRENCY: three simultaneous HR approvals and one rejection settle on one outcome', async () => {
      const k = await newLeaver();
      const e = (await submit(k).expect(201)).body;
      const results = await Promise.all([
        hr.post(`/api/v1/exits/${e.id}/approve`).send({}),
        admin.post(`/api/v1/exits/${e.id}/approve`).send({}),
        hr.post(`/api/v1/exits/${e.id}/reject`).send({ note: 'not now' }),
        hr.post(`/api/v1/exits/${e.id}/approve`).send({}),
      ]);
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(
        results.filter((r) => r.status === 200 || r.status === 201),
      ).toHaveLength(1);
      const status = (await rowOf(e.id)).status;
      const exitDate = (
        await prisma.employee.findUniqueOrThrow({ where: { id: emp[k].id } })
      ).exitDate;
      if (status === 'NOTICE_PERIOD') expect(exitDate).not.toBeNull();
      else expect(exitDate).toBeNull(); // a rejected exit never sets a last day
    });

    it('reject needs a note and is final; withdraw frees the employee and clears the last day', async () => {
      const k = await newLeaver();
      const e = (await submit(k).expect(201)).body;
      await hr
        .post(`/api/v1/exits/${e.id}/reject`)
        .send({ note: 'x' })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/reject`)
        .send({ note: 'Critical project phase' })
        .expect(201);
      await hr.post(`/api/v1/exits/${e.id}/approve`).send({}).expect(409);
      await agents[k].post(`/api/v1/exits/${e.id}/withdraw`).expect(409);
      // They can try again afterwards.
      const e2 = (await submit(k).expect(201)).body;
      await hr.post(`/api/v1/exits/${e2.id}/approve`).send({}).expect(201);
      await other.post(`/api/v1/exits/${e2.id}/withdraw`).expect(403);
      await agents[k].post(`/api/v1/exits/${e2.id}/withdraw`).expect(201);
      expect(
        (await prisma.employee.findUniqueOrThrow({ where: { id: emp[k].id } }))
          .exitDate,
      ).toBeNull();
      expect((await rowOf(e2.id)).status).toBe('WITHDRAWN');
    });
  });

  describe('revoking access (the integration that matters)', () => {
    it('is blocked until assets are back and leave is decided; then closes every door', async () => {
      const k = await newLeaver();
      const e = (await submit(k, { requestedLastDay: iso(15) }).expect(201))
        .body;
      await hr.post(`/api/v1/exits/${e.id}/approve`).send({}).expect(201);
      // Real business state: an issued laptop, a pending leave request, project + team membership.
      const asset = (
        await admin
          .post('/api/v1/assets')
          .send({ name: `Leaver laptop ${stamp}-${k}`, categoryId: lap.id })
          .expect(201)
      ).body;
      await admin
        .post(`/api/v1/assets/${asset.id}/assign`)
        .send({ employeeId: emp[k].id })
        .expect(201);
      const leaveDay = iso(40);
      const day = new Date(`${leaveDay}T00:00:00Z`);
      while ([0, 6].includes(day.getUTCDay()))
        day.setUTCDate(day.getUTCDate() + 1);
      const leaveKey = day.toISOString().slice(0, 10);
      await prisma.leaveBalance.create({
        data: {
          employeeId: emp[k].id,
          leaveTypeId: leaveType.id,
          year: day.getUTCFullYear(),
          allocatedDays: 5,
          remainingDays: 5,
        },
      });
      const leave = await agents[k]
        .post('/api/v1/leave-requests')
        .send({
          leaveTypeId: leaveType.id,
          startDate: leaveKey,
          endDate: leaveKey,
        })
        .expect(201);
      const proj = (
        await admin
          .post('/api/v1/projects')
          .send({
            name: `Leaver proj ${k}`,
            projectCode: `LP${k}${stamp}`.toUpperCase(),
          })
          .expect(201)
      ).body;
      await admin
        .post(`/api/v1/projects/${proj.id}/members`)
        .send({ employeeId: emp[k].id, role: 'MEMBER' })
        .expect(201);
      await finishManualSteps();

      await hr
        .post(`/api/v1/exits/${e.id}/revoke-access`)
        .send({ early: true })
        .expect(409); // blockers listed
      const blocked = await hr
        .post(`/api/v1/exits/${e.id}/revoke-access`)
        .send({ early: true });
      expect(JSON.stringify(blocked.body)).toMatch(/[Aa]ssets|leave/);
      expect(
        (await prisma.user.findUniqueOrThrow({ where: { id: user[k].id } }))
          .isActive,
      ).toBe(true);

      // Resolve the blockers through the real endpoints.
      await admin
        .post(`/api/v1/assets/${asset.id}/return`)
        .send({})
        .expect(201);
      await admin
        .post(`/api/v1/leave-requests/${leave.body.id}/reject`)
        .send({ comments: 'leaving' })
        .expect(201);
      await finishManualSteps();
      // The full-and-final settlement must be approved before access can go.
      await giveSalary(k);
      const gen = await hr.post(`/api/v1/exits/${e.id}/settlement`);
      expect([200, 201]).toContain(gen.status);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'Leave encashment', amount: 1000 })
        .expect(201);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/approve`)
        .expect((r) => expect([200, 201]).toContain(r.status));

      // Not yet the last working day: needs explicit confirmation.
      await hr.post(`/api/v1/exits/${e.id}/revoke-access`).send({}).expect(400);
      // Self-revocation is refused.
      const results = await Promise.all([
        hr.post(`/api/v1/exits/${e.id}/revoke-access`).send({ early: true }),
        admin.post(`/api/v1/exits/${e.id}/revoke-access`).send({ early: true }),
      ]);
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(
        results.filter((r) => r.status === 200 || r.status === 201),
      ).toHaveLength(1);

      expect((await rowOf(e.id)).status).toBe('CLEARED');
      expect(
        (await prisma.user.findUniqueOrThrow({ where: { id: user[k].id } }))
          .isActive,
      ).toBe(false);
      expect(
        (await prisma.employee.findUniqueOrThrow({ where: { id: emp[k].id } }))
          .employmentStatus,
      ).toBe('TERMINATED');
      expect(
        await prisma.authSession.count({
          where: { userId: user[k].id, revokedAt: null },
        }),
      ).toBe(0);
      expect(
        await prisma.projectMember.count({
          where: { employeeId: emp[k].id, isActive: true },
        }),
      ).toBe(0);
      // The leaver is locked out at once: their live cookie stops working and they cannot sign in.
      await agents[k].get('/api/v1/leave-requests/me').expect(401);
      await h
        .anonymous()
        .post('/api/v1/auth/login')
        .send({ email: `${k}-${stamp}@e2e.test`, password: 'Passw0rd!e2e' })
        .expect((r) => expect([401, 403]).toContain(r.status));
      // They can no longer be given an asset, and their exit can be closed only after the checklist.
      await admin
        .post(`/api/v1/assets/${asset.id}/assign`)
        .send({ employeeId: emp[k].id })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/revoke-access`)
        .send({ early: true })
        .expect(409);
    });

    it('revoking on an exit that was never approved, or an unknown one, is refused', async () => {
      const k = await newLeaver();
      const e = (await submit(k).expect(201)).body;
      await hr
        .post(`/api/v1/exits/${e.id}/revoke-access`)
        .send({ early: true })
        .expect(409);
      await hr.post(`/api/v1/exits/${NIL}/revoke-access`).send({}).expect(404);
      await other
        .post(`/api/v1/exits/${e.id}/revoke-access`)
        .send({})
        .expect(403);
      expect(
        (await prisma.user.findUniqueOrThrow({ where: { id: user[k].id } }))
          .isActive,
      ).toBe(true);
    });
  });

  describe('final settlement', () => {
    it('lines, totals and the draft -> approved -> paid lifecycle', async () => {
      const k = await newLeaver();
      const e = (await submit(k, { requestedLastDay: iso(10) }).expect(201))
        .body;
      await hr
        .get(`/api/v1/exits/${e.id}/settlement`)
        .expect((r) => expect([200, 404]).toContain(r.status));
      await hr.post(`/api/v1/exits/${e.id}/settlement`).expect(409); // exit not approved yet
      await hr.post(`/api/v1/exits/${e.id}/approve`).send({}).expect(201);
      await hr.post(`/api/v1/exits/${e.id}/settlement`).expect(400); // no salary on record: cannot be computed
      await giveSalary(k);
      const gen = await hr.post(`/api/v1/exits/${e.id}/settlement`);
      expect([200, 201]).toContain(gen.status);
      await hr.post(`/api/v1/exits/${e.id}/settlement`).expect(409); // only one per exit
      await other
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'Bonus', amount: 100 })
        .expect(403);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'B', amount: 100 })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'Bonus', amount: 0 })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'Bonus', amount: 12.345 })
        .expect(400);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'GIFT', label: 'Bonus', amount: 5 })
        .expect(400);
      const before = (
        await hr.get(`/api/v1/exits/${e.id}/settlement`).expect(200)
      ).body;
      const line = await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'DEDUCTION', label: 'Notice shortfall', amount: 250.5 })
        .expect(201);
      const after = (
        await hr.get(`/api/v1/exits/${e.id}/settlement`).expect(200)
      ).body;
      expect(after.netAmount).toBeCloseTo(before.netAmount - 250.5, 2);
      const lineId = line.body.lines[line.body.lines.length - 1].id; // the new line comes back inside the settlement
      const edited = await hr
        .patch(`/api/v1/exits/settlement-lines/${lineId}`)
        .send({ amount: 100 })
        .expect(200);
      expect(edited.body.netAmount).toBeCloseTo(before.netAmount - 100, 2);
      await hr
        .delete(`/api/v1/exits/settlement-lines/${lineId}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await hr.delete(`/api/v1/exits/settlement-lines/${lineId}`).expect(404);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'Leave encashment', amount: 1000 })
        .expect(201);
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/pay`)
        .send({ reference: 'UTR1234' })
        .expect(409); // not approved
      const approvals = await Promise.all([
        hr.post(`/api/v1/exits/${e.id}/settlement/approve`),
        admin.post(`/api/v1/exits/${e.id}/settlement/approve`),
      ]);
      expect(approvals.filter((r) => r.status >= 500)).toHaveLength(0);
      // Approved settlements are frozen.
      await hr
        .post(`/api/v1/exits/${e.id}/settlement/lines`)
        .send({ type: 'EARNING', label: 'Late add', amount: 5 })
        .expect(409);
      await hr.post(`/api/v1/exits/${e.id}/settlement/recalculate`).expect(409);
      const pays = await Promise.all([
        hr
          .post(`/api/v1/exits/${e.id}/settlement/pay`)
          .send({ reference: 'UTR-A' }),
        admin
          .post(`/api/v1/exits/${e.id}/settlement/pay`)
          .send({ reference: 'UTR-B' }),
      ]);
      expect(pays.filter((r) => r.status >= 500)).toHaveLength(0);
      expect(
        pays.filter((r) => r.status === 200 || r.status === 201),
      ).toHaveLength(1);
      const s = await prisma.finalSettlement.findFirstOrThrow({
        where: { exitId: e.id },
      });
      expect(s.status).toBe('PAID');
    });
  });
});
