import 'dotenv/config';
import {
  addDaysToDateKey,
  getCompanyTimeZone,
  toDateKey,
} from '../src/common/timezone.util';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Attendance, end to end over HTTP against a real Postgres clone: check-in/out
 * rules and races, manual entry and correction, shift-aware LATE / EARLY_CHECKOUT,
 * access control, reports, and the interplay with retrospective leave approval.
 *
 * "now" is the real clock (the harness cannot freeze Postgres or Node), so shifts
 * are built relative to the current time in the company timezone.
 */
const TZ = getCompanyTimeZone();
const todayKey = () => toDateKey(new Date(), TZ);
/** HH:mm in the company timezone, `minutes` from now (clamped to the same calendar day). */
const hhmm = (minutes: number) => {
  const t = new Date(Date.now() + minutes * 60_000);
  if (toDateKey(t, TZ) !== todayKey()) return minutes < 0 ? '00:00' : '23:59';
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(t);
};
const minutesIntoDay = () => {
  const [h, m] = hhmm(0).split(':').map(Number);
  return h * 60 + m;
};

suite('Attendance (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let hr: Agent;
  let alice: Agent;
  let bob: Agent;
  let carol: Agent;
  let nobody: Agent;
  const emp: Record<string, any> = {};
  let code = 0;

  const newShift = (start: string, end: string, grace = 0) =>
    admin
      .post('/api/v1/shifts')
      .send({
        name: `S${stamp}${code}`,
        code: `S${stamp}${code++}`,
        startTime: start,
        endTime: end,
        lateGraceMinutes: grace,
      })
      .expect(201)
      .then((r) => r.body);

  const assignToday = (employeeId: string, shiftId: string) =>
    admin
      .post(`/api/v1/employees/${employeeId}/shift-assignments`)
      .send({ shiftId, effectiveFrom: todayKey() })
      .expect(201);

  const clearAttendance = async (employeeId: string) => {
    await prisma.workSession.deleteMany({ where: { employeeId } });
    await prisma.attendance.deleteMany({ where: { employeeId } });
  };
  const rows = (employeeId: string) =>
    prisma.attendance.findMany({ where: { employeeId } });

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    await h.makeUser(`adm-${stamp}@e2e.test`, 'Super Admin', {
      code: `AD${stamp}`,
      first: 'Ada',
      ...joined,
    });
    ({ employee: emp.hr } = await h.makeUser(`hr-${stamp}@e2e.test`, 'HR', {
      code: `HR${stamp}`,
      first: 'Hira',
      ...joined,
    }));
    for (const n of ['alice', 'bob', 'carol'])
      ({ employee: emp[n] } = await h.makeUser(
        `${n}-${stamp}@e2e.test`,
        'Employee',
        { code: `${n.slice(0, 2).toUpperCase()}${stamp}`, first: n, ...joined },
      ));
    await h.makeUser(`nobody-${stamp}@e2e.test`, 'Employee'); // no employee profile
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    alice = await h.signIn(`alice-${stamp}@e2e.test`);
    bob = await h.signIn(`bob-${stamp}@e2e.test`);
    carol = await h.signIn(`carol-${stamp}@e2e.test`);
    nobody = await h.signIn(`nobody-${stamp}@e2e.test`);
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('access control', () => {
    it('anonymous callers get 401 on every attendance route', async () => {
      for (const [m, p] of [
        ['get', '/attendance'],
        ['get', '/attendance/report?period=daily'],
        ['post', '/attendance/check-in'],
        ['post', '/attendance/check-out'],
        ['post', '/attendance/manual'],
        ['patch', `/attendance/${NIL}`],
      ] as const)
        await (h.anonymous() as any)[m](`/api/v1${p}`).send({}).expect(401);
    });

    it('an employee cannot record or correct attendance for anyone (403), HR can', async () => {
      const body = {
        employeeId: emp.bob.id,
        checkInAt: new Date(Date.now() - 3600_000).toISOString(),
        reason: 'forgot',
      };
      await alice.post('/api/v1/attendance/manual').send(body).expect(403);
      await alice
        .patch(`/api/v1/attendance/${NIL}`)
        .send({ reason: 'abc' })
        .expect(403);
      expect(await rows(emp.bob.id)).toHaveLength(0);
      await hr.post('/api/v1/attendance/manual').send(body).expect(201);
      await clearAttendance(emp.bob.id);
    });

    it('a user without an employee profile cannot check in (403)', async () => {
      await nobody.post('/api/v1/attendance/check-in').expect(403);
      await nobody.get('/api/v1/attendance').expect(403);
    });

    it("an employee cannot read a colleague's records, by list, by employee route, or by id", async () => {
      await clearAttendance(emp.bob.id);
      await bob.post('/api/v1/attendance/check-in').expect(200);
      const bobRow = (await rows(emp.bob.id))[0];
      await alice
        .get(`/api/v1/attendance?employeeId=${emp.bob.id}`)
        .expect(403);
      await alice.get(`/api/v1/employees/${emp.bob.id}/attendance`).expect(403);
      await alice.get(`/api/v1/attendance/${bobRow.id}`).expect(403);
      // The unfiltered list contains only the caller's own rows.
      await clearAttendance(emp.alice.id);
      await alice.post('/api/v1/attendance/check-in').expect(200);
      const mine = await alice.get('/api/v1/attendance').expect(200);
      expect(mine.body.items.map((r: any) => r.employeeId)).toEqual([
        emp.alice.id,
      ]);
      // HR sees everybody.
      const all = await hr.get('/api/v1/attendance?limit=100').expect(200);
      expect(new Set(all.body.items.map((r: any) => r.employeeId))).toEqual(
        new Set([emp.alice.id, emp.bob.id]),
      );
      await clearAttendance(emp.bob.id);
      await clearAttendance(emp.alice.id);
    });
  });

  describe('check-in / check-out', () => {
    beforeEach(async () => {
      for (const e of [emp.alice, emp.bob, emp.carol])
        await clearAttendance(e.id);
    });

    it('check-out before check-in is refused (400) and creates nothing', async () => {
      await alice.post('/api/v1/attendance/check-out').expect(400);
      expect(await rows(emp.alice.id)).toHaveLength(0);
    });

    it('check in, double check-in (409), check out, double check-out (409)', async () => {
      const first = await alice.post('/api/v1/attendance/check-in').expect(200);
      expect(first.body.checkInAt).toBeTruthy();
      expect(first.body.checkOutAt).toBeNull();
      await alice.post('/api/v1/attendance/check-in').expect(409);
      const out = await alice.post('/api/v1/attendance/check-out').expect(200);
      expect(out.body.checkOutAt).toBeTruthy();
      await alice.post('/api/v1/attendance/check-out').expect(409);
      expect(await rows(emp.alice.id)).toHaveLength(1);
    });

    it('record is dated in the company timezone, not UTC', async () => {
      await alice.post('/api/v1/attendance/check-in').expect(200);
      const [row] = await rows(emp.alice.id);
      expect(row.attendanceDate.toISOString().slice(0, 10)).toBe(todayKey());
    });

    it('CONCURRENCY: 8 simultaneous check-ins leave exactly one row and one success', async () => {
      const results = await Promise.all(
        Array.from({ length: 8 }, () =>
          carol.post('/api/v1/attendance/check-in'),
        ),
      );
      const codes = results.map((r) => r.status).sort();
      expect(codes.filter((c) => c === 200)).toHaveLength(1);
      expect(codes.filter((c) => c === 409)).toHaveLength(7);
      expect(await rows(emp.carol.id)).toHaveLength(1);
    });

    it('CONCURRENCY: 6 simultaneous check-outs close the day once', async () => {
      await carol.post('/api/v1/attendance/check-in').expect(200);
      const results = await Promise.all(
        Array.from({ length: 6 }, () =>
          carol.post('/api/v1/attendance/check-out'),
        ),
      );
      const codes = results.map((r) => r.status);
      expect(codes.filter((c) => c === 200).length).toBeGreaterThanOrEqual(1);
      expect(codes.every((c) => c === 200 || c === 409)).toBe(true);
      const [row] = await rows(emp.carol.id);
      expect(row.checkOutAt).not.toBeNull();
    });

    it('CONCURRENCY: check-in racing on a day that already has an ABSENT row (no check-in) succeeds once', async () => {
      await prisma.attendance.create({
        data: {
          employeeId: emp.carol.id,
          attendanceDate: new Date(`${todayKey()}T00:00:00Z`),
          status: 'ABSENT',
        },
      });
      const results = await Promise.all(
        Array.from({ length: 6 }, () =>
          carol.post('/api/v1/attendance/check-in'),
        ),
      );
      expect(results.filter((r) => r.status === 200)).toHaveLength(1);
      expect(await rows(emp.carol.id)).toHaveLength(1);
    });

    it('check-in on a day that is marked ABSENT turns it into a worked day', async () => {
      await prisma.attendance.create({
        data: {
          employeeId: emp.alice.id,
          attendanceDate: new Date(`${todayKey()}T00:00:00Z`),
          status: 'ABSENT',
        },
      });
      const res = await alice.post('/api/v1/attendance/check-in').expect(200);
      expect(res.body.status).not.toBe('ABSENT');
      expect(await rows(emp.alice.id)).toHaveLength(1);
    });

    it('check-out closes a running work session and totals its minutes', async () => {
      await alice.post('/api/v1/attendance/check-in').expect(200);
      const [row] = await rows(emp.alice.id);
      const started = await alice
        .post(`/api/v1/attendance/${row.id}/sessions`)
        .expect(201);
      // Backdate the session so a measurable duration is recorded.
      await prisma.workSession.update({
        where: { id: started.body.id },
        data: { startedAt: new Date(Date.now() - 90 * 60_000) },
      });
      const out = await alice.post('/api/v1/attendance/check-out').expect(200);
      const ws = await prisma.workSession.findUniqueOrThrow({
        where: { id: started.body.id },
      });
      expect(ws.endedAt).not.toBeNull();
      expect(ws.activeEmployeeId).toBeNull();
      expect(ws.durationMinutes).toBeGreaterThanOrEqual(89);
      expect(out.body.totalWorkMinutes).toBe(ws.durationMinutes);
      // The employee is free to start a session again the next day (no stuck "active" lock).
      expect(
        await prisma.workSession.count({
          where: { employeeId: emp.alice.id, endedAt: null },
        }),
      ).toBe(0);
    });

    it('a second work session while one is running is refused (409) and races leave one', async () => {
      await alice.post('/api/v1/attendance/check-in').expect(200);
      const [row] = await rows(emp.alice.id);
      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          alice.post(`/api/v1/attendance/${row.id}/sessions`),
        ),
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        results.filter((r) => r.status !== 201).every((r) => r.status === 409),
      ).toBe(true);
      await alice.post('/api/v1/attendance/check-out').expect(200);
    });
  });

  describe('shift-aware status', () => {
    beforeEach(async () => {
      for (const e of [emp.alice, emp.bob, emp.carol])
        await clearAttendance(e.id);
    });

    it('checking in after shift start + grace is LATE with minutes; inside grace is PRESENT', async () => {
      if (minutesIntoDay() < 130)
        return console.warn('skipped: too close to midnight for this case');
      const late = await newShift(hhmm(-120), hhmm(+300), 10);
      await assignToday(emp.alice.id, late.id);
      const res = await alice.post('/api/v1/attendance/check-in').expect(200);
      expect(res.body.status).toBe('LATE');
      expect(res.body.lateMinutes).toBeGreaterThanOrEqual(119);
      expect(res.body.lateMinutes).toBeLessThanOrEqual(122);
      expect(res.body.shiftId).toBe(late.id);

      const grace = await newShift(hhmm(-5), hhmm(+300), 15);
      await assignToday(emp.bob.id, grace.id);
      const ok = await bob.post('/api/v1/attendance/check-in').expect(200);
      expect(ok.body.status).toBe('PRESENT');
      expect(ok.body.lateMinutes).toBe(0);
    });

    it('leaving before shift end is EARLY_CHECKOUT; leaving after is PRESENT; LATE is kept', async () => {
      if (minutesIntoDay() < 130)
        return console.warn('skipped: too close to midnight for this case');
      const open = await newShift(hhmm(-60), hhmm(+240), 90);
      await assignToday(emp.alice.id, open.id);
      await alice.post('/api/v1/attendance/check-in').expect(200);
      const early = await alice
        .post('/api/v1/attendance/check-out')
        .expect(200);
      expect(early.body.status).toBe('EARLY_CHECKOUT');

      const done = await newShift(hhmm(-200), hhmm(-100), 30);
      await assignToday(emp.bob.id, done.id);
      await bob.post('/api/v1/attendance/check-in').expect(200); // late, shift already over
      const out = await bob.post('/api/v1/attendance/check-out').expect(200);
      expect(out.body.status).toBe('LATE');
    });

    it('the day is snapshotted with the shift it was recorded under; changing the shift later does not move it', async () => {
      const a = await newShift('00:00', '23:59', 0);
      await assignToday(emp.carol.id, a.id);
      await carol.post('/api/v1/attendance/check-in').expect(200);
      const b = await newShift('01:00', '02:00', 0);
      await admin
        .post(`/api/v1/employees/${emp.carol.id}/shift-assignments`)
        .send({ shiftId: b.id, effectiveFrom: addDaysToDateKey(todayKey(), 1) })
        .expect(201);
      const [row] = await rows(emp.carol.id);
      expect(row.shiftId).toBe(a.id);
      const byShift = await hr
        .get(`/api/v1/attendance?shiftId=${a.id}`)
        .expect(200);
      expect(byShift.body.total).toBe(1);
      const other = await hr
        .get(`/api/v1/attendance?shiftId=${b.id}`)
        .expect(200);
      expect(other.body.total).toBe(0);
    });
  });

  describe('manual entry (forgot to check in)', () => {
    const day = (n: number) => addDaysToDateKey(todayKey(), -n);
    const at = (key: string, hm: string) =>
      new Date(`${key}T${hm}:00+05:30`).toISOString();

    beforeEach(async () => {
      await clearAttendance(emp.alice.id);
    });

    const post = (agent: Agent, extra: object) =>
      agent.post('/api/v1/attendance/manual').send({
        employeeId: emp.alice.id,
        checkInAt: at(day(3), '09:00'),
        reason: 'Forgot to punch',
        ...extra,
      });

    it('validation: bad uuid, bad date, short reason, missing fields are 400', async () => {
      await post(hr, { employeeId: 'nope' }).expect(400);
      await post(hr, { checkInAt: 'yesterday' }).expect(400);
      await post(hr, { reason: 'ab' }).expect(400);
      await hr.post('/api/v1/attendance/manual').send({}).expect(400);
      expect(await rows(emp.alice.id)).toHaveLength(0);
    });

    it('404 for an unknown employee; future times and check-out <= check-in are 400', async () => {
      await post(hr, { employeeId: NIL }).expect(404);
      await post(hr, {
        checkInAt: new Date(Date.now() + 3600_000).toISOString(),
      }).expect(400);
      await post(hr, { checkOutAt: at(day(3), '09:00') }).expect(400);
      await post(hr, { checkOutAt: at(day(3), '08:00') }).expect(400);
      expect(await rows(emp.alice.id)).toHaveLength(0);
    });

    it('creates the day, derives minutes, records who and why, and writes an audit entry', async () => {
      const res = await post(hr, { checkOutAt: at(day(3), '18:00') }).expect(
        201,
      );
      expect(res.body.totalWorkMinutes).toBe(540);
      expect(res.body.correctionReason).toBe('Forgot to punch');
      expect(res.body.attendanceDate.slice(0, 10)).toBe(day(3));
      const hrUser = await prisma.user.findFirstOrThrow({
        where: { email: `hr-${stamp}@e2e.test` },
      });
      expect(res.body.correctedBy).toBe(hrUser.id);
      expect(
        await prisma.auditLog.count({
          where: { action: 'ATTENDANCE_MARKED', entityId: res.body.id },
        }),
      ).toBe(1);
    });

    it('a second manual entry for the same day is a 409, never a duplicate row', async () => {
      await post(hr, {}).expect(201);
      await post(hr, {}).expect(409);
      expect(await rows(emp.alice.id)).toHaveLength(1);
    });

    it('CONCURRENCY: 5 simultaneous manual entries for one day create one row', async () => {
      const results = await Promise.all(
        Array.from({ length: 5 }, () => post(hr, {})),
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        results.filter((r) => r.status !== 201).every((r) => r.status === 409),
      ).toBe(true);
      expect(await rows(emp.alice.id)).toHaveLength(1);
    });

    it('a real check-in today after a manual entry for another day still works', async () => {
      await post(hr, {}).expect(201);
      await alice.post('/api/v1/attendance/check-in').expect(200);
      expect(await rows(emp.alice.id)).toHaveLength(2);
    });
  });

  describe('correction', () => {
    const day = (n: number) => addDaysToDateKey(todayKey(), -n);
    const at = (key: string, hm: string) =>
      new Date(`${key}T${hm}:00+05:30`).toISOString();
    let rec: any;

    beforeEach(async () => {
      await clearAttendance(emp.bob.id);
      rec = (
        await hr
          .post('/api/v1/attendance/manual')
          .send({
            employeeId: emp.bob.id,
            checkInAt: at(day(4), '09:00'),
            checkOutAt: at(day(4), '17:00'),
            reason: 'initial',
          })
          .expect(201)
      ).body;
    });

    it('404 unknown id, 400 malformed id, 400 missing reason, 403 for an employee', async () => {
      await hr
        .patch(`/api/v1/attendance/${NIL}`)
        .send({ reason: 'abc' })
        .expect(404);
      await hr
        .patch('/api/v1/attendance/not-a-uuid')
        .send({ reason: 'abc' })
        .expect(400);
      await hr.patch(`/api/v1/attendance/${rec.id}`).send({}).expect(400);
      await bob
        .patch(`/api/v1/attendance/${rec.id}`)
        .send({ reason: 'abc' })
        .expect(403);
    });

    it('PATCH and POST /correct are equivalent; minutes are recomputed and an audit row holds before/after', async () => {
      const res = await hr
        .patch(`/api/v1/attendance/${rec.id}`)
        .send({ checkOutAt: at(day(4), '19:00'), reason: 'worked late' })
        .expect(200);
      expect(res.body.totalWorkMinutes).toBe(600);
      const res2 = await hr
        .post(`/api/v1/attendance/${rec.id}/correct`)
        .send({ checkOutAt: at(day(4), '18:00'), reason: 'again' })
        .expect(201);
      expect(res2.body.totalWorkMinutes).toBe(540);
      const logs = await prisma.auditLog.findMany({
        where: { action: 'ATTENDANCE_CORRECTED', entityId: rec.id },
      });
      expect(logs).toHaveLength(2);
      expect(logs[0].metadata.before).toBeDefined();
      expect(logs[0].metadata.after).toBeDefined();
    });

    it('rejects check-out before check-in and future times without changing the row', async () => {
      await hr
        .patch(`/api/v1/attendance/${rec.id}`)
        .send({ checkOutAt: at(day(4), '08:00'), reason: 'bad' })
        .expect(400);
      await hr
        .patch(`/api/v1/attendance/${rec.id}`)
        .send({
          checkOutAt: new Date(Date.now() + 86_400_000).toISOString(),
          reason: 'bad',
        })
        .expect(400);
      const after = await prisma.attendance.findUniqueOrThrow({
        where: { id: rec.id },
      });
      expect(after.checkOutAt.toISOString()).toBe(rec.checkOutAt);
    });

    it('an explicit status wins; a status-only correction keeps the times', async () => {
      const res = await hr
        .patch(`/api/v1/attendance/${rec.id}`)
        .send({ status: 'ABSENT', reason: 'was not here' })
        .expect(200);
      expect(res.body.status).toBe('ABSENT');
      expect(res.body.checkInAt).toBe(rec.checkInAt);
    });

    it('setting a check-out on an ABSENT/no-check-in row needs a check-in (400)', async () => {
      const absent = await prisma.attendance.create({
        data: {
          employeeId: emp.bob.id,
          attendanceDate: new Date(`${day(9)}T00:00:00Z`),
          status: 'ABSENT',
        },
      });
      await hr
        .patch(`/api/v1/attendance/${absent.id}`)
        .send({ checkOutAt: at(day(9), '17:00'), reason: 'oops' })
        .expect(400);
      const fixed = await hr
        .patch(`/api/v1/attendance/${absent.id}`)
        .send({
          checkInAt: at(day(9), '09:00'),
          checkOutAt: at(day(9), '17:00'),
          reason: 'was present',
        })
        .expect(200);
      expect(fixed.body.status).not.toBe('ABSENT');
      expect(fixed.body.totalWorkMinutes).toBe(480);
    });

    it('correcting a check-out closes a work session the employee left running', async () => {
      const open = await prisma.workSession.create({
        data: {
          attendanceId: rec.id,
          employeeId: emp.bob.id,
          startedAt: new Date(at(day(4), '09:30')),
          activeEmployeeId: emp.bob.id,
        },
      });
      await hr
        .patch(`/api/v1/attendance/${rec.id}`)
        .send({ checkOutAt: at(day(4), '17:30'), reason: 'close it' })
        .expect(200);
      const ws = await prisma.workSession.findUniqueOrThrow({
        where: { id: open.id },
      });
      expect(ws.endedAt).not.toBeNull();
      expect(ws.activeEmployeeId).toBeNull();
      expect(ws.durationMinutes).toBe(480);
    });
  });

  describe('listing, filters and reports', () => {
    const day = (n: number) => addDaysToDateKey(todayKey(), -n);
    beforeAll(async () => {
      for (const e of [emp.alice, emp.bob, emp.carol])
        await clearAttendance(e.id);
      const mk = (e: any, n: number, status: string, late = 0, work = 480) =>
        prisma.attendance.create({
          data: {
            employeeId: e.id,
            attendanceDate: new Date(`${day(n)}T00:00:00Z`),
            checkInAt: new Date(`${day(n)}T04:00:00Z`),
            status,
            lateMinutes: late,
            totalWorkMinutes: work,
          },
        });
      await mk(emp.alice, 20, 'PRESENT');
      await mk(emp.alice, 21, 'LATE', 30, 450);
      await mk(emp.bob, 20, 'ABSENT', 0, 0);
      await mk(emp.bob, 21, 'EARLY_CHECKOUT', 0, 300);
    });

    it('filters by status, employee and date range; pagination is consistent', async () => {
      const late = await hr.get('/api/v1/attendance?status=LATE').expect(200);
      expect(late.body.total).toBe(1);
      const byEmp = await hr
        .get(`/api/v1/employees/${emp.bob.id}/attendance`)
        .expect(200);
      expect(byEmp.body.total).toBe(2);
      const range = await hr
        .get(`/api/v1/attendance?fromDate=${day(21)}&toDate=${day(21)}`)
        .expect(200);
      expect(range.body.total).toBe(2);
      const p1 = await hr.get('/api/v1/attendance?limit=1&page=1').expect(200);
      const p2 = await hr.get('/api/v1/attendance?limit=1&page=2').expect(200);
      expect(p1.body.items).toHaveLength(1);
      expect(p1.body.items[0].id).not.toBe(p2.body.items[0].id);
      expect(p1.body.total).toBe(4);
    });

    it('search by name finds the employee, and an inverted range is simply empty', async () => {
      const s = await hr.get('/api/v1/attendance?search=alice').expect(200);
      expect(
        s.body.items.every((r: any) => r.employeeId === emp.alice.id),
      ).toBe(true);
      expect(s.body.total).toBe(2);
      const inv = await hr
        .get(`/api/v1/attendance?fromDate=${day(10)}&toDate=${day(30)}`)
        .expect(200);
      expect(inv.body.total).toBe(0);
    });

    it('bad query values are 400, not 500', async () => {
      await hr.get('/api/v1/attendance?status=BOGUS').expect(400);
      await hr.get('/api/v1/attendance?fromDate=garbage').expect(400);
      await hr.get('/api/v1/attendance?employeeId=zzz').expect(400);
      await hr.get('/api/v1/attendance?limit=-1').expect(400);
      await hr.get('/api/v1/attendance?page=0').expect(400);
      await hr.get('/api/v1/attendance/report').expect(400);
      await hr.get('/api/v1/attendance/report?period=yearly').expect(400);
      await hr.get('/api/v1/attendance/daily-summary').expect(400);
    });

    it('daily report totals agree with the rows; weekly and monthly ranges are Mon-Sun / calendar month', async () => {
      const d = await hr
        .get(`/api/v1/attendance/report?period=daily&date=${day(21)}`)
        .expect(200);
      expect(d.body.totals.late).toBe(1);
      expect(d.body.totals.earlyCheckout).toBe(1);
      expect(d.body.totals.workMinutes).toBe(750);
      const w = await hr
        .get(`/api/v1/attendance/report?period=weekly&date=2026-11-12`)
        .expect(200);
      expect(w.body.fromDate).toBe('2026-11-09');
      expect(w.body.toDate).toBe('2026-11-15');
      const m = await hr
        .get(`/api/v1/attendance/report?period=monthly&date=2028-02-10`)
        .expect(200);
      expect(m.body.fromDate).toBe('2028-02-01');
      expect(m.body.toDate).toBe('2028-02-29'); // leap year
    });

    it('an employee report contains only their own row even when asking for everyone', async () => {
      const r = await alice
        .get(`/api/v1/attendance/report?period=monthly&date=${day(20)}`)
        .expect(200);
      expect(r.body.rows.every((x: any) => x.employeeId === emp.alice.id)).toBe(
        true,
      );
      await alice
        .get(
          `/api/v1/attendance/report?period=monthly&employeeId=${emp.bob.id}`,
        )
        .expect(403);
    });

    it('daily-summary counts check-ins, late and absent per day', async () => {
      const s = await hr
        .get(
          `/api/v1/attendance/daily-summary?fromDate=${day(21)}&toDate=${day(20)}`,
        )
        .expect(200);
      const d21 = s.body.days.find((x: any) => x.date === day(21));
      const d20 = s.body.days.find((x: any) => x.date === day(20));
      expect(d21).toMatchObject({ checkedIn: 2, late: 1, absent: 0 });
      expect(d20.absent).toBe(1);
    });
  });
});
