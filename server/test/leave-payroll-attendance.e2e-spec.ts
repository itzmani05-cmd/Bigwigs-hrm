import 'dotenv/config';
import {
  Agent,
  Harness,
  bootstrap,
  stamp,
  standardStructureId,
  suite,
} from './helpers/payroll-harness';

/**
 * The leave -> attendance -> payroll chain, over HTTP against real Postgres:
 *
 *  1. payroll is run while a leave request that covers an ABSENT day is still
 *     undecided (the absence is held, not charged);
 *  2. the request is approved late / rejected late / approved as unpaid, and the
 *     run is recalculated;
 *  3. HR corrects the attendance of a day that retrospective leave now covers.
 *
 * September 2026: Mon 14 - Wed 16 are the three working days used here.
 */
const MONTH = { payrollMonth: 9, payrollYear: 2026 };
const D = ['2026-09-14', '2026-09-15', '2026-09-16'];
const YEAR = 2026;

suite('Leave, attendance and payroll together (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  const agents: Record<string, Agent> = {};
  const emp: Record<string, any> = {};
  let paidType: any;
  let unpaidType: any;
  let runId: string;

  const absent = (employeeId: string, key: string) =>
    prisma.attendance.create({
      data: {
        employeeId,
        attendanceDate: new Date(`${key}T00:00:00Z`),
        status: 'ABSENT',
      },
    });

  const applyLeave = (who: string, type: any, start: string, end: string) =>
    agents[who].post('/api/v1/leave-requests').send({
      leaveTypeId: type.id,
      startDate: start,
      endDate: end,
      reason: 'was unwell',
    });

  const item = async (who: string) => {
    const row = await prisma.payrollItem.findFirstOrThrow({
      where: { payrollRunId: runId, employeeId: emp[who].id },
      include: { lopEntries: true },
    });
    return {
      lopDays: Number(row.lopDays),
      absentDays: Number(row.absentDays),
      paidLeaveDays: Number(row.paidLeaveDays),
      unpaidLeaveDays: Number(row.unpaidLeaveDays),
      presentDays: Number(row.presentDays),
      lopAmount: Number(row.lopAmount),
      net: Number(row.netSalary),
      sources: row.lopEntries.map((l: any) => l.source).sort(),
    };
  };
  const recalc = async () => {
    const res = await admin
      .post(`/api/v1/payroll/runs/${runId}/calculate`)
      .expect(201);
    expect(res.body.skipped).toEqual([]);
  };

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    await h.makeUser(`adm-${stamp}@e2e.test`, 'Super Admin', {
      code: `AD${stamp}`.toUpperCase(),
      first: 'Ada',
      joining: '2020-01-01',
    });
    for (const n of ['base', 'dan', 'eve', 'fay', 'gus']) {
      ({ employee: emp[n] } = await h.makeUser(
        `${n}-${stamp}@e2e.test`,
        'Employee',
        {
          code: `${n.slice(0, 2).toUpperCase()}${stamp}`.toUpperCase(),
          first: n,
          state: 'Karnataka',
          joining: '2025-01-06',
        },
      ));
    }
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    for (const n of ['base', 'dan', 'eve', 'fay', 'gus'])
      agents[n] = await h.signIn(`${n}-${stamp}@e2e.test`);

    paidType = await prisma.leaveType.create({
      data: { name: 'Casual', code: `PL${stamp}`, defaultDaysPerYear: 12 },
    });
    unpaidType = await prisma.leaveType.create({
      data: {
        name: 'Unpaid',
        code: `UL${stamp}`,
        defaultDaysPerYear: 12,
        isPaid: false,
      },
    });
    for (const n of ['dan', 'eve', 'fay', 'gus'])
      for (const t of [paidType, unpaidType])
        await prisma.leaveBalance.create({
          data: {
            employeeId: emp[n].id,
            leaveTypeId: t.id,
            year: YEAR,
            allocatedDays: 10,
            remainingDays: 10,
          },
        });

    const structureId = await standardStructureId(admin);
    for (const n of ['base', 'dan', 'eve', 'fay', 'gus'])
      await admin
        .post(`/api/v1/payroll/employees/${emp[n].id}/salary`)
        .send({
          salaryStructureId: structureId,
          monthlyGross: 60000,
          effectiveFrom: '2026-04-01',
        })
        .expect(201);
    // Dan, Eve, Fay and Gus are absent the same three days; "base" is the control.
    for (const n of ['dan', 'eve', 'fay', 'gus'])
      for (const k of D) await absent(emp[n].id, k);
    for (const k of D)
      await prisma.attendance.create({
        data: {
          employeeId: emp.base.id,
          attendanceDate: new Date(`${k}T00:00:00Z`),
          checkInAt: new Date(`${k}T04:00:00Z`),
          checkOutAt: new Date(`${k}T12:30:00Z`),
          status: 'PRESENT',
          totalWorkMinutes: 510,
        },
      });
    const run = await admin
      .post('/api/v1/payroll/runs')
      .send({ ...MONTH, payDate: '2026-09-30' })
      .expect(201);
    runId = run.body.id ?? run.body.run?.id;
  }, 180_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  it('baseline: with no leave requests the three absences are charged as loss of pay', async () => {
    await recalc();
    const base = await item('base');
    const gus = await item('gus');
    expect(base.lopDays).toBe(0);
    expect(gus).toMatchObject({ lopDays: 3, absentDays: 3 });
    expect(gus.sources).toEqual(['ABSENCE', 'ABSENCE', 'ABSENCE']);
    expect(gus.net).toBeLessThan(base.net);
    expect(gus.lopAmount).toBeGreaterThan(0);
  });

  it('a pending leave request covering the absences holds them: no pay is cut yet', async () => {
    const dan = await applyLeave('dan', paidType, D[0], D[2]);
    expect(dan.status).toBe(201);
    const eve = await applyLeave('eve', paidType, D[0], D[2]).expect(201);
    const fay = await applyLeave('fay', unpaidType, D[0], D[2]).expect(201);
    Object.assign(emp.dan, { requestId: dan.body.id });
    Object.assign(emp.eve, { requestId: eve.body.id });
    Object.assign(emp.fay, { requestId: fay.body.id });
    await recalc();
    const base = await item('base');
    for (const n of ['dan', 'eve', 'fay']) {
      const it = await item(n);
      expect(it).toMatchObject({ lopDays: 0, absentDays: 0, lopAmount: 0 });
      expect(it.net).toBe(base.net);
    }
    // Gus (no request) is still charged, so the hold is per request, not global.
    expect((await item('gus')).lopDays).toBe(3);
  });

  it('LATE APPROVAL of a paid leave: still no loss of pay after recalculation; balance used = 3', async () => {
    await admin
      .post(`/api/v1/leave-requests/${emp.dan.requestId}/approve`)
      .send({})
      .expect(201);
    await recalc();
    const base = await item('base');
    const dan = await item('dan');
    expect(dan).toMatchObject({
      lopDays: 0,
      absentDays: 0,
      paidLeaveDays: 3,
      lopAmount: 0,
    });
    expect(dan.net).toBe(base.net);
    const bal = await prisma.leaveBalance.findFirstOrThrow({
      where: { employeeId: emp.dan.id, leaveTypeId: paidType.id, year: YEAR },
    });
    expect([
      Number(bal.usedDays),
      Number(bal.pendingDays),
      Number(bal.remainingDays),
    ]).toEqual([3, 0, 7]);
  });

  it('LATE REJECTION: the held days become real absences on the next calculation, exactly once', async () => {
    const before = await item('eve');
    expect(before.lopDays).toBe(0);
    await admin
      .post(`/api/v1/leave-requests/${emp.eve.requestId}/reject`)
      .send({ comments: 'no cover' })
      .expect(201);
    await recalc();
    const eve = await item('eve');
    const gus = await item('gus');
    expect(eve).toMatchObject({ lopDays: 3, absentDays: 3 });
    expect(eve.lopAmount).toBe(gus.lopAmount); // same pay as someone who never applied
    expect(eve.net).toBe(gus.net);
    const bal = await prisma.leaveBalance.findFirstOrThrow({
      where: { employeeId: emp.eve.id, leaveTypeId: paidType.id, year: YEAR },
    });
    expect([Number(bal.usedDays), Number(bal.pendingDays)]).toEqual([0, 0]);
    expect(Number(bal.remainingDays)).toBe(10);
  });

  it('LATE APPROVAL of UNPAID leave: charged once as unpaid leave, not twice (leave + absence)', async () => {
    await admin
      .post(`/api/v1/leave-requests/${emp.fay.requestId}/approve`)
      .send({})
      .expect(201);
    await recalc();
    const fay = await item('fay');
    const gus = await item('gus');
    expect(fay).toMatchObject({
      lopDays: 3,
      absentDays: 0,
      unpaidLeaveDays: 3,
    });
    expect(fay.sources).toEqual([
      'UNPAID_LEAVE',
      'UNPAID_LEAVE',
      'UNPAID_LEAVE',
    ]);
    expect(fay.lopAmount).toBe(gus.lopAmount); // 3 days either way, never 6
  });

  it('recalculating again with nothing changed gives identical figures (idempotent)', async () => {
    const names = ['base', 'dan', 'eve', 'fay', 'gus'];
    const before = await Promise.all(names.map(item));
    await recalc();
    await recalc();
    expect(await Promise.all(names.map(item))).toEqual(before);
    expect(
      await prisma.payrollItem.count({ where: { payrollRunId: runId } }),
    ).toBe(5);
  });

  describe('attendance correction after retrospective leave approval', () => {
    it('the attendance report no longer counts the approved-leave days as absent', async () => {
      const rep = await admin
        .get(
          `/api/v1/attendance/report?period=monthly&date=2026-09-15&employeeId=${emp.dan.id}`,
        )
        .expect(200);
      expect(rep.body.rows[0].absent).toBe(0);
      const gus = await admin
        .get(
          `/api/v1/attendance/report?period=monthly&date=2026-09-15&employeeId=${emp.gus.id}`,
        )
        .expect(200);
      expect(gus.body.rows[0].absent).toBe(3);
    });

    it('HR correcting a leave day to PRESENT does not double-pay or add loss of pay; leave still wins in payroll', async () => {
      const row = await prisma.attendance.findFirstOrThrow({
        where: {
          employeeId: emp.dan.id,
          attendanceDate: new Date(`${D[1]}T00:00:00Z`),
        },
      });
      await admin
        .patch(`/api/v1/attendance/${row.id}`)
        .send({
          checkInAt: `${D[1]}T09:00:00+05:30`,
          checkOutAt: `${D[1]}T18:00:00+05:30`,
          reason: 'actually worked, forgot to punch',
        })
        .expect(200);
      await recalc();
      const dan = await item('dan');
      const base = await item('base');
      expect(dan.lopDays).toBe(0);
      expect(dan.net).toBe(base.net);
      // The day is counted once - as leave - not as leave AND presence.
      expect(dan.paidLeaveDays + dan.presentDays).toBeLessThanOrEqual(3);
    });

    it('correcting a day to ABSENT after the leave was approved does not create loss of pay either', async () => {
      const row = await prisma.attendance.findFirstOrThrow({
        where: {
          employeeId: emp.dan.id,
          attendanceDate: new Date(`${D[1]}T00:00:00Z`),
        },
      });
      await admin
        .patch(`/api/v1/attendance/${row.id}`)
        .send({ status: 'ABSENT', reason: 'reverting my fix' })
        .expect(200);
      await recalc();
      expect((await item('dan')).lopDays).toBe(0);
    });

    it('cancelling the approved leave afterwards turns the absent days back into loss of pay', async () => {
      await agents.dan
        .patch(`/api/v1/leave-requests/${emp.dan.requestId}/cancel`)
        .send({})
        .expect(200);
      await recalc();
      const dan = await item('dan');
      expect(dan.lopDays).toBeGreaterThanOrEqual(2); // D[1] was reverted to ABSENT
      const bal = await prisma.leaveBalance.findFirstOrThrow({
        where: { employeeId: emp.dan.id, leaveTypeId: paidType.id, year: YEAR },
      });
      expect(Number(bal.usedDays)).toBe(0);
    });
  });
});
