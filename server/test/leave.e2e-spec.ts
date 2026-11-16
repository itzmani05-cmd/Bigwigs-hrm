import 'dotenv/config';
import {
  Agent,
  Harness,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Leave management, end to end: the real app over HTTP against a real
 * Postgres clone (see helpers/payroll-harness.ts for how to run it).
 *
 * Covers the rules that only a real database can prove: concurrent requests
 * racing for the same balance row, overlap, state transitions, and the
 * "nobody answered before the leave date" lifecycle (overdue flag, reminders,
 * escalation, no duplicate notices, balances after a late decision).
 */
// 2031-03-03 is a Monday; 03..07 are five consecutive working days.
const DAY = (n: number) => `2031-03-${String(n).padStart(2, '0')}`;
const YEAR = 2031;

suite('Leave (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let alice: Agent;
  let bob: Agent;
  let aliceEmp: any;
  let bobEmp: any;
  let aliceUser: any;
  let casual: any;

  const balanceOf = (employeeId: string) =>
    prisma.leaveBalance
      .findUniqueOrThrow({
        where: {
          employeeId_leaveTypeId_year: {
            employeeId,
            leaveTypeId: casual.id,
            year: YEAR,
          },
        },
      })
      .then((b: any) => ({
        used: Number(b.usedDays),
        pending: Number(b.pendingDays),
        remaining: Number(b.remainingDays),
      }));

  const setBalance = (employeeId: string, remaining: number) =>
    prisma.leaveBalance.upsert({
      where: {
        employeeId_leaveTypeId_year: {
          employeeId,
          leaveTypeId: casual.id,
          year: YEAR,
        },
      },
      create: {
        employeeId,
        leaveTypeId: casual.id,
        year: YEAR,
        allocatedDays: remaining,
        remainingDays: remaining,
      },
      update: {
        allocatedDays: remaining,
        remainingDays: remaining,
        usedDays: 0,
        pendingDays: 0,
      },
    });

  /** Removes only the requests (and their approvals) this spec created for one employee. */
  const clearRequests = async (employeeId: string) => {
    await prisma.leaveApproval.deleteMany({
      where: { leaveRequest: { employeeId } },
    });
    await prisma.leaveRequest.deleteMany({ where: { employeeId } });
  };

  const apply = (agent: Agent, start: string, end = start, extra = {}) =>
    agent.post('/api/v1/leave-requests').send({
      leaveTypeId: casual.id,
      startDate: start,
      endDate: end,
      ...extra,
    });

  beforeAll(async () => {
    h = await bootstrap();
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    await h.makeUser(`hr-${stamp}@e2e.test`, 'Super Admin', {
      code: `HR${stamp}`,
      first: 'Hira',
      ...joined,
    });
    ({ user: aliceUser, employee: aliceEmp } = await h.makeUser(
      `alice-${stamp}@e2e.test`,
      'Employee',
      { code: `AL${stamp}`, first: 'Alice', ...joined },
    ));
    ({ employee: bobEmp } = await h.makeUser(
      `bob-${stamp}@e2e.test`,
      'Employee',
      { code: `BO${stamp}`, first: 'Bob', ...joined },
    ));
    admin = await h.signIn(`hr-${stamp}@e2e.test`);
    alice = await h.signIn(`alice-${stamp}@e2e.test`);
    bob = await h.signIn(`bob-${stamp}@e2e.test`);
    casual = await prisma.leaveType.create({
      data: { name: 'Casual', code: `CL${stamp}`, defaultDaysPerYear: 12 },
    });
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('access control', () => {
    it('rejects unauthenticated callers', async () => {
      await h.anonymous().get('/api/v1/leave-requests/me').expect(401);
      await h.anonymous().post('/api/v1/leave-requests').send({}).expect(401);
    });

    it('an employee cannot approve, list everyone, or see the approvals queue', async () => {
      await setBalance(aliceEmp.id, 5);
      const created = await apply(alice, DAY(3)).expect(201);
      await alice
        .post(`/api/v1/leave-requests/${created.body.id}/approve`)
        .send({})
        .expect(403);
      await alice.get('/api/v1/leave-requests/pending-approvals').expect(403);
      await alice
        .post(`/api/v1/leave-requests/${created.body.id}/reject`)
        .send({})
        .expect(403);
      // The request is untouched.
      const row = await prisma.leaveRequest.findUniqueOrThrow({
        where: { id: created.body.id },
      });
      expect(row.status).toBe('PENDING');
      await clearRequests(aliceEmp.id);
    });

    it('CSRF: a decision posted from a foreign Origin as a plain HTML form is refused', async () => {
      // A cross-site <form method=post> is a "simple request": no CORS preflight, and in production the
      // auth cookie is SameSite=None, so the browser attaches it. Only the server can refuse it.
      await setBalance(aliceEmp.id, 5);
      const created = await apply(alice, DAY(3)).expect(201);
      const res = await admin
        .post(`/api/v1/leave-requests/${created.body.id}/approve`)
        .set('Origin', 'https://evil.example')
        .type('form')
        .send({ comments: 'approved by csrf' });
      const row = await prisma.leaveRequest.findUniqueOrThrow({
        where: { id: created.body.id },
      });
      expect({ status: res.status, leave: row.status }).toEqual({
        status: 403,
        leave: 'PENDING',
      });
      await clearRequests(aliceEmp.id);
    });

    it('requests with no Origin (API clients) or the app own origin are still accepted', async () => {
      await setBalance(aliceEmp.id, 5);
      const created = await apply(alice, DAY(3)).expect(201);
      await admin
        .post(`/api/v1/leave-requests/${created.body.id}/approve`)
        .set(
          'Origin',
          (process.env.CLIENT_URL ?? 'http://localhost:5173')
            .split(',')[0]
            .trim()
            .replace(/\/$/, ''),
        )
        .send({})
        .expect(201);
      await clearRequests(aliceEmp.id);
    });

    it("an employee cannot cancel a colleague's request", async () => {
      await setBalance(aliceEmp.id, 5);
      const created = await apply(alice, DAY(4)).expect(201);
      await bob
        .patch(`/api/v1/leave-requests/${created.body.id}/cancel`)
        .expect(400);
      await clearRequests(aliceEmp.id);
    });
  });

  describe('validation', () => {
    it.each([
      ['no body', {}],
      ['not a uuid', { leaveTypeId: 'x', startDate: DAY(3), endDate: DAY(3) }],
      [
        'bad date',
        { leaveTypeId: 'x', startDate: 'tomorrow', endDate: DAY(3) },
      ],
    ])('400 for %s', async (_name, body) => {
      await alice.post('/api/v1/leave-requests').send(body).expect(400);
    });

    it('400 for unknown fields (mass assignment is stripped or refused, never applied)', async () => {
      await setBalance(aliceEmp.id, 5);
      const res = await apply(alice, DAY(3), DAY(3), {
        status: 'APPROVED',
        employeeId: bobEmp.id,
      });
      if (res.status === 201) {
        expect(res.body.status).toBe('PENDING');
        expect(res.body.employeeId).toBe(aliceEmp.id);
      } else expect(res.status).toBe(400);
      await clearRequests(aliceEmp.id);
      await setBalance(aliceEmp.id, 5);
    });

    it('404 for an unknown leave type, 400 for a weekend-only request and for end < start', async () => {
      await setBalance(aliceEmp.id, 5);
      await alice
        .post('/api/v1/leave-requests')
        .send({
          leaveTypeId: '00000000-0000-4000-8000-000000000000',
          startDate: DAY(3),
          endDate: DAY(3),
        })
        .expect(404);
      await apply(alice, DAY(8), DAY(9)).expect(400); // Sat-Sun
      await apply(alice, DAY(5), DAY(4)).expect(400);
    });

    it('400 when the balance is too small, including the half-day boundary', async () => {
      await setBalance(aliceEmp.id, 0.5);
      await apply(alice, DAY(3)).expect(400);
      await apply(alice, DAY(3), DAY(3), {
        isHalfDay: true,
        halfDayType: 'FIRST_HALF',
      }).expect(201);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 0.5,
        remaining: 0,
      });
      await clearRequests(aliceEmp.id);
    });
  });

  describe('concurrency (real row locks)', () => {
    it('five simultaneous applications for a 2-day balance: exactly two succeed', async () => {
      await clearRequests(aliceEmp.id);
      await setBalance(aliceEmp.id, 2);
      const results = await Promise.all(
        [3, 4, 5, 6, 7].map((d) => apply(alice, DAY(d))),
      );
      const ok = results.filter((r) => r.status === 201).length;
      expect(ok).toBe(2);
      expect(results.filter((r) => r.status === 400)).toHaveLength(3);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 2,
        remaining: 0,
      });
      expect(
        await prisma.leaveRequest.count({ where: { employeeId: aliceEmp.id } }),
      ).toBe(2);
      await clearRequests(aliceEmp.id);
    });

    it('two approvers approving at once: one wins, balance moves once, one approval row', async () => {
      await setBalance(aliceEmp.id, 5);
      const created = await apply(alice, DAY(3), DAY(4)).expect(201);
      const id = created.body.id;
      const results = await Promise.all([
        admin.post(`/api/v1/leave-requests/${id}/approve`).send({}),
        admin.post(`/api/v1/leave-requests/${id}/approve`).send({}),
        admin.post(`/api/v1/leave-requests/${id}/approve`).send({}),
      ]);
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(results.filter((r) => r.status === 400)).toHaveLength(2);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 2,
        pending: 0,
        remaining: 3,
      });
      expect(
        await prisma.leaveApproval.count({ where: { leaveRequestId: id } }),
      ).toBe(1);
      await clearRequests(aliceEmp.id);
    });

    it('approve racing reject racing cancel: days are conserved whoever wins', async () => {
      for (let round = 0; round < 3; round++) {
        await clearRequests(aliceEmp.id);
        await setBalance(aliceEmp.id, 5);
        const created = await apply(alice, DAY(3), DAY(4)).expect(201);
        const id = created.body.id;
        await Promise.all([
          admin.post(`/api/v1/leave-requests/${id}/approve`).send({}),
          admin.post(`/api/v1/leave-requests/${id}/reject`).send({}),
          alice.patch(`/api/v1/leave-requests/${id}/cancel`),
        ]);
        const b = await balanceOf(aliceEmp.id);
        expect(b.pending).toBe(0);
        expect(b.used + b.remaining).toBe(5);
        const row = await prisma.leaveRequest.findUniqueOrThrow({
          where: { id },
        });
        expect(b.used).toBe(row.status === 'APPROVED' ? 2 : 0);
      }
      await clearRequests(aliceEmp.id);
    });
  });

  describe('overlap', () => {
    it('refuses the same or overlapping dates while pending or approved', async () => {
      await clearRequests(aliceEmp.id);
      await setBalance(aliceEmp.id, 10);
      const first = await apply(alice, DAY(3), DAY(5)).expect(201);
      await apply(alice, DAY(3)).expect(400);
      await apply(alice, DAY(5), DAY(6)).expect(400);
      await admin
        .post(`/api/v1/leave-requests/${first.body.id}/approve`)
        .send({})
        .expect(201);
      await apply(alice, DAY(4)).expect(400);
      await apply(alice, DAY(6)).expect(201); // adjacent day is fine
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 3,
        pending: 1,
        remaining: 6,
      });
      await clearRequests(aliceEmp.id);
    });

    it('allows the dates again after cancellation or rejection', async () => {
      await setBalance(aliceEmp.id, 10);
      const a = await apply(alice, DAY(3)).expect(201);
      await alice
        .patch(`/api/v1/leave-requests/${a.body.id}/cancel`)
        .expect(200);
      const b = await apply(alice, DAY(3)).expect(201);
      await admin
        .post(`/api/v1/leave-requests/${b.body.id}/reject`)
        .send({})
        .expect(201);
      await apply(alice, DAY(3)).expect(201);
      await clearRequests(aliceEmp.id);
    });

    it('two employees may take the same days off', async () => {
      await setBalance(aliceEmp.id, 5);
      await setBalance(bobEmp.id, 5);
      await apply(alice, DAY(3)).expect(201);
      await apply(bob, DAY(3)).expect(201);
      await clearRequests(aliceEmp.id);
      await clearRequests(bobEmp.id);
    });

    it('a morning and an afternoon half-day on one date are both accepted', async () => {
      await setBalance(aliceEmp.id, 5);
      await apply(alice, DAY(3), DAY(3), {
        isHalfDay: true,
        halfDayType: 'FIRST_HALF',
      }).expect(201);
      await apply(alice, DAY(3), DAY(3), {
        isHalfDay: true,
        halfDayType: 'SECOND_HALF',
      }).expect(201);
      await apply(alice, DAY(3), DAY(3), {
        isHalfDay: true,
        halfDayType: 'FIRST_HALF',
      }).expect(400);
      await clearRequests(aliceEmp.id);
    });
  });

  describe('state transitions and balances', () => {
    it('apply → approve → cancel returns every day', async () => {
      await setBalance(aliceEmp.id, 5);
      const r = await apply(alice, DAY(3), DAY(5)).expect(201);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 3,
        remaining: 2,
      });
      await admin
        .post(`/api/v1/leave-requests/${r.body.id}/approve`)
        .send({ comments: 'enjoy' })
        .expect(201);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 3,
        pending: 0,
        remaining: 2,
      });
      await alice
        .patch(`/api/v1/leave-requests/${r.body.id}/cancel`)
        .expect(200);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 0,
        remaining: 5,
      });
      await clearRequests(aliceEmp.id);
    });

    it('terminal states cannot be re-opened or re-decided', async () => {
      await setBalance(aliceEmp.id, 5);
      const r = await apply(alice, DAY(3)).expect(201);
      await admin
        .post(`/api/v1/leave-requests/${r.body.id}/reject`)
        .send({})
        .expect(201);
      await admin
        .post(`/api/v1/leave-requests/${r.body.id}/approve`)
        .send({})
        .expect(400);
      await alice
        .patch(`/api/v1/leave-requests/${r.body.id}/cancel`)
        .expect(400);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 0,
        remaining: 5,
      });
      await clearRequests(aliceEmp.id);
    });

    it('send-back releases the held days and frees the dates to re-apply', async () => {
      await setBalance(aliceEmp.id, 5);
      const r = await apply(alice, DAY(3)).expect(201);
      await admin
        .post(`/api/v1/leave-requests/${r.body.id}/send-back`)
        .send({ comments: 'add reason' })
        .expect(201);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 0,
        remaining: 5,
      });
      await apply(alice, DAY(3)).expect(201);
      await clearRequests(aliceEmp.id);
    });

    it('records the decision in the audit log', async () => {
      await setBalance(aliceEmp.id, 5);
      const r = await apply(alice, DAY(3)).expect(201);
      await admin
        .post(`/api/v1/leave-requests/${r.body.id}/approve`)
        .send({})
        .expect(201);
      const actions = (
        await prisma.auditLog.findMany({ where: { entityId: r.body.id } })
      ).map((a: any) => a.action);
      expect(actions).toEqual(
        expect.arrayContaining(['LEAVE_REQUESTED', 'LEAVE_APPROVED']),
      );
      await clearRequests(aliceEmp.id);
    });
  });

  describe('nobody answers before the leave date (the "21 November" lifecycle)', () => {
    let esc: any;
    const NOW = new Date('2031-03-05T09:00:00Z');
    const countFor = (userId: string, type: string, entityId: string) =>
      prisma.notification.count({ where: { userId, type, entityId } });

    beforeAll(async () => {
      const { LeaveEscalationService } =
        await import('../src/leave/leave-escalation.service.js');
      esc = h.app.get(LeaveEscalationService);
    });

    const stalePending = async (startKey: string) => {
      await setBalance(aliceEmp.id, 5);
      const row = await prisma.leaveRequest.create({
        data: {
          employeeId: aliceEmp.id,
          leaveTypeId: casual.id,
          startDate: new Date(`${startKey}T00:00:00Z`),
          endDate: new Date(`${startKey}T00:00:00Z`),
          durationDays: 1,
          appliedAt: new Date('2031-02-20T00:00:00Z'),
        },
      });
      await prisma.leaveBalance.updateMany({
        where: { employeeId: aliceEmp.id, leaveTypeId: casual.id, year: YEAR },
        data: { pendingDays: 1, remainingDays: 4 },
      });
      return row;
    };

    it('is flagged overdue once the date passes; reminders then escalation; employee told; no duplicates', async () => {
      await clearRequests(aliceEmp.id);
      // pending-approvals uses the real clock, so this request starts in the real past;
      // the escalation job below is given a fixed "now" after it.
      const row = await stalePending('2026-11-02');

      const queue = await admin
        .get('/api/v1/leave-requests/pending-approvals')
        .expect(200);
      expect(queue.body.find((r: any) => r.id === row.id).isOverdue).toBe(true);

      const hrUser = await prisma.user.findFirstOrThrow({
        where: { email: `hr-${stamp}@e2e.test` },
      });
      expect(await esc.check(NOW)).toBeGreaterThanOrEqual(1);
      // Admin escalated, employee told, nothing decided automatically.
      expect(await countFor(hrUser.id, 'LEAVE_ESCALATED', row.id)).toBe(1);
      expect(await countFor(aliceUser.id, 'LEAVE_OVERDUE', row.id)).toBe(1);
      const still = await prisma.leaveRequest.findUniqueOrThrow({
        where: { id: row.id },
      });
      expect(still.status).toBe('PENDING');

      // Running the job again (next day, or a second instance) sends nothing new.
      await esc.check(NOW);
      await esc.check(new Date(NOW.getTime() + 24 * 3600 * 1000));
      expect(await countFor(hrUser.id, 'LEAVE_ESCALATED', row.id)).toBe(1);
      expect(await countFor(aliceUser.id, 'LEAVE_OVERDUE', row.id)).toBe(1);
      await prisma.notification.deleteMany({ where: { entityId: row.id } });
    });

    it('before the date it only reminds approvers, never the employee or escalation', async () => {
      await clearRequests(aliceEmp.id);
      const row = await stalePending(DAY(6));
      await esc.check(NOW);
      const hrUser = await prisma.user.findFirstOrThrow({
        where: { email: `hr-${stamp}@e2e.test` },
      });
      expect(await countFor(hrUser.id, 'LEAVE_REMINDER', row.id)).toBe(1);
      expect(await countFor(hrUser.id, 'LEAVE_ESCALATED', row.id)).toBe(0);
      expect(await countFor(aliceUser.id, 'LEAVE_OVERDUE', row.id)).toBe(0);
      await prisma.notification.deleteMany({ where: { entityId: row.id } });
    });

    it('late approval: days are used, balance consistent', async () => {
      await clearRequests(aliceEmp.id);
      const row = await stalePending(DAY(3));
      await admin
        .post(`/api/v1/leave-requests/${row.id}/approve`)
        .send({ comments: 'approved late' })
        .expect(201);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 1,
        pending: 0,
        remaining: 4,
      });
      // A decided request is never chased again.
      await prisma.notification.deleteMany({ where: { entityId: row.id } });
      await esc.check(NOW);
      expect(
        await prisma.notification.count({
          where: {
            entityId: row.id,
            type: {
              in: ['LEAVE_ESCALATED', 'LEAVE_OVERDUE', 'LEAVE_REMINDER'],
            },
          },
        }),
      ).toBe(0);
    });

    it('late rejection: held days go back, request ends REJECTED (payroll then treats the absence as LOP)', async () => {
      await clearRequests(aliceEmp.id);
      const row = await stalePending(DAY(3));
      await admin
        .post(`/api/v1/leave-requests/${row.id}/reject`)
        .send({ comments: 'no cover' })
        .expect(201);
      expect(await balanceOf(aliceEmp.id)).toEqual({
        used: 0,
        pending: 0,
        remaining: 5,
      });
      const after = await prisma.leaveRequest.findUniqueOrThrow({
        where: { id: row.id },
      });
      expect(after.status).toBe('REJECTED');
    });

    it('does not chase requests of employees who have already left', async () => {
      await clearRequests(aliceEmp.id);
      const row = await stalePending(DAY(3));
      await prisma.employee.update({
        where: { id: aliceEmp.id },
        data: { employmentStatus: 'TERMINATED' },
      });
      try {
        await esc.check(NOW);
        expect(
          await prisma.notification.count({ where: { entityId: row.id } }),
        ).toBe(0);
      } finally {
        await prisma.employee.update({
          where: { id: aliceEmp.id },
          data: { employmentStatus: 'ACTIVE' },
        });
        await clearRequests(aliceEmp.id);
      }
    });
  });
});
