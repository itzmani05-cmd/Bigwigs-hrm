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
 * Shift management over HTTP against real Postgres: shift CRUD and its
 * derived "overnight" flag, assignments with history (a temporary change
 * resumes the normal shift), cancelling, bulk and rotation planning, and the
 * change / swap request workflow with its approval rules and races.
 */
const today = toDateKey(new Date(), getCompanyTimeZone());
const day = (n: number) => addDaysToDateKey(today, n);

suite('Shift management (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let hr: Agent;
  let ann: Agent;
  let ben: Agent;
  let cat: Agent;
  const emp: Record<string, any> = {};
  const shift: Record<string, any> = {};
  let n = 0;

  const mkShift = (extra: object = {}) =>
    admin.post('/api/v1/shifts').send({
      name: `Sh${stamp}${n}`,
      code: `SC${stamp}${n++}`,
      startTime: '09:00',
      endTime: '18:00',
      ...extra,
    });
  const assignmentsOf = (employeeId: string) =>
    prisma.employeeShiftAssignment.findMany({
      where: { employeeId },
      orderBy: { effectiveFrom: 'asc' },
    });
  const key = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : null);
  const reset = async (employeeId: string) => {
    await prisma.shiftChangeRequest.deleteMany({
      where: { OR: [{ requesterId: employeeId }, { partnerId: employeeId }] },
    });
    await prisma.employeeShiftAssignment.deleteMany({ where: { employeeId } });
    await prisma.employee.update({
      where: { id: employeeId },
      data: { shiftId: null },
    });
  };

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    await h.makeUser(`adm-${stamp}@e2e.test`, 'Super Admin', {
      code: `AD${stamp}`.toUpperCase(),
      first: 'Ada',
      ...joined,
    });
    await h.makeUser(`hr-${stamp}@e2e.test`, 'HR', {
      code: `HR${stamp}`.toUpperCase(),
      first: 'Hira',
      ...joined,
    });
    for (const w of ['ann', 'ben', 'cat'])
      ({ employee: emp[w] } = await h.makeUser(
        `${w}-${stamp}@e2e.test`,
        'Employee',
        { code: `${w.slice(0, 2)}${stamp}`.toUpperCase(), first: w, ...joined },
      ));
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    ann = await h.signIn(`ann-${stamp}@e2e.test`);
    ben = await h.signIn(`ben-${stamp}@e2e.test`);
    cat = await h.signIn(`cat-${stamp}@e2e.test`);
    for (const k of ['day', 'night', 'eve'])
      shift[k] = (
        await mkShift(
          k === 'night'
            ? { startTime: '22:00', endTime: '06:00' }
            : k === 'eve'
              ? { startTime: '14:00', endTime: '22:00' }
              : {},
        ).expect(201)
      ).body;
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  describe('shift definitions', () => {
    it('anonymous 401; an employee cannot create, update or delete shifts (403)', async () => {
      await h.anonymous().get('/api/v1/shifts').expect(401);
      await ann
        .post('/api/v1/shifts')
        .send({ name: 'x1', code: 'x1', startTime: '09:00', endTime: '10:00' })
        .expect(403);
      await ann
        .patch(`/api/v1/shifts/${shift.day.id}`)
        .send({ name: 'zz' })
        .expect(403);
      await ann.delete(`/api/v1/shifts/${shift.day.id}`).expect(403);
    });

    it('rejects malformed times, equal times, short names and bad numbers (400)', async () => {
      const bad = [
        { startTime: '9:00' },
        { startTime: '24:00' },
        { endTime: '12:60' },
        { endTime: 'noon' },
        { startTime: '09:00', endTime: '09:00' },
        { name: 'a' },
        { code: '' },
        { lateGraceMinutes: -1 },
        { lateGraceMinutes: 1.5 },
        { breakDurationMinutes: '30' },
        { isOvernight: 'yes' },
      ];
      for (const extra of bad) await mkShift(extra).expect(400);
    });

    it('overnight is derived from the times, whatever the client sends', async () => {
      const night = await mkShift({
        startTime: '22:00',
        endTime: '06:00',
        isOvernight: false,
      }).expect(201);
      expect(night.body.isOvernight).toBe(true);
      const dayShift = await mkShift({
        startTime: '09:00',
        endTime: '18:00',
        isOvernight: true,
      }).expect(201);
      expect(dayShift.body.isOvernight).toBe(false);
      // Editing only one end flips it correctly.
      const edited = await admin
        .patch(`/api/v1/shifts/${dayShift.body.id}`)
        .send({ endTime: '08:00' })
        .expect(200);
      expect(edited.body.isOvernight).toBe(true);
      await admin
        .patch(`/api/v1/shifts/${dayShift.body.id}`)
        .send({ startTime: '08:00' })
        .expect(400); // start == end
    });

    it('a duplicate code is a 409 (also on update); a name-only edit keeps the code valid', async () => {
      await mkShift({ code: shift.day.code }).expect(409);
      const other = await mkShift().expect(201);
      await admin
        .patch(`/api/v1/shifts/${other.body.id}`)
        .send({ code: shift.day.code })
        .expect(409);
      await admin
        .patch(`/api/v1/shifts/${other.body.id}`)
        .send({ name: 'Renamed', code: other.body.code })
        .expect(200);
    });

    it('CONCURRENCY: six simultaneous creates with one code produce one shift and no 500', async () => {
      const code = `RACE${stamp}`;
      const results = await Promise.all(
        Array.from({ length: 6 }, (_, i) =>
          admin.post('/api/v1/shifts').send({
            name: `Race ${i}`,
            code,
            startTime: '09:00',
            endTime: '17:00',
          }),
        ),
      );
      expect(results.map((r) => r.status).filter((s) => s >= 500)).toEqual([]);
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(await prisma.shift.count({ where: { code } })).toBe(1);
    });

    it('unknown shift is 404 on get/update/delete; malformed id is 400', async () => {
      await admin.get(`/api/v1/shifts/${NIL}`).expect(404);
      await admin
        .patch(`/api/v1/shifts/${NIL}`)
        .send({ name: 'qq' })
        .expect(404);
      await admin.delete(`/api/v1/shifts/${NIL}`).expect(404);
      await admin.get('/api/v1/shifts/abc').expect(400);
    });

    it('a shift in use cannot be deleted (409); an unused one can', async () => {
      await reset(emp.ann.id);
      await admin
        .post(`/api/v1/employees/${emp.ann.id}/shift-assignments`)
        .send({ shiftId: shift.eve.id, effectiveFrom: day(0) })
        .expect(201);
      await admin.delete(`/api/v1/shifts/${shift.eve.id}`).expect(409);
      const spare = await mkShift().expect(201);
      await admin.delete(`/api/v1/shifts/${spare.body.id}`).expect((r) => {
        expect([200, 204]).toContain(r.status);
      });
      await admin.get(`/api/v1/shifts/${spare.body.id}`).expect(404);
      await reset(emp.ann.id);
    });
  });

  describe('assignments', () => {
    const assign = (agent: Agent, who: string, body: object) =>
      agent
        .post(`/api/v1/employees/${emp[who].id}/shift-assignments`)
        .send(body);

    beforeEach(async () => {
      for (const w of ['ann', 'ben', 'cat']) await reset(emp[w].id);
    });

    it('only HR/admin may assign (employee 403); validation and lookups', async () => {
      await assign(ann, 'ben', {
        shiftId: shift.day.id,
        effectiveFrom: day(5),
      }).expect(403);
      await assign(hr, 'ben', {
        shiftId: shift.day.id,
        effectiveFrom: day(-1),
      }).expect(400);
      await assign(hr, 'ben', {
        shiftId: shift.day.id,
        effectiveFrom: 'soon',
      }).expect(400);
      await assign(hr, 'ben', { shiftId: 'x', effectiveFrom: day(5) }).expect(
        400,
      );
      await assign(hr, 'ben', { shiftId: NIL, effectiveFrom: day(5) }).expect(
        404,
      );
      await h
        .anonymous()
        .post(`/api/v1/employees/${NIL}/shift-assignments`)
        .send({})
        .expect(401);
      await admin
        .post(`/api/v1/employees/${NIL}/shift-assignments`)
        .send({ shiftId: shift.day.id, effectiveFrom: day(5) })
        .expect(404);
      expect(await assignmentsOf(emp.ben.id)).toHaveLength(0);
    });

    it('an inactive shift cannot be assigned', async () => {
      const off = (await mkShift().expect(201)).body;
      await admin
        .patch(`/api/v1/shifts/${off.id}`)
        .send({ isActive: false })
        .expect(200);
      await assign(hr, 'ben', {
        shiftId: off.id,
        effectiveFrom: day(5),
      }).expect(400);
    });

    it('assigning from today updates the cached employee shift and writes an audit entry', async () => {
      const audits = () =>
        prisma.auditLog.count({
          where: { action: 'SHIFT_ASSIGNED', entityId: emp.ann.id },
        });
      const before = await audits();
      await assign(hr, 'ann', {
        shiftId: shift.day.id,
        effectiveFrom: day(0),
      }).expect(201);
      const e = await prisma.employee.findUniqueOrThrow({
        where: { id: emp.ann.id },
      });
      expect(e.shiftId).toBe(shift.day.id);
      expect((await audits()) - before).toBe(1);
    });

    it('a temporary change in the middle of a long assignment splits it and resumes the normal shift', async () => {
      await assign(hr, 'ann', {
        shiftId: shift.day.id,
        effectiveFrom: day(10),
      }).expect(201);
      await assign(hr, 'ann', {
        shiftId: shift.night.id,
        effectiveFrom: day(12),
        effectiveTo: day(14),
        reason: 'cover',
      }).expect(201);
      const rows = await assignmentsOf(emp.ann.id);
      expect(
        rows.map((r: any) => [
          r.shiftId,
          key(r.effectiveFrom),
          key(r.effectiveTo),
        ]),
      ).toEqual([
        [shift.day.id, day(10), day(11)],
        [shift.night.id, day(12), day(14)],
        [shift.day.id, day(15), null],
      ]);
      expect(rows[2].reason).toMatch(/Resumes/);
      // No day is covered twice.
      for (let i = 1; i < rows.length; i++)
        expect(
          key(rows[i - 1].effectiveTo)! < key(rows[i].effectiveFrom)!,
        ).toBe(true);
    });

    it('assigning the same shift again, or overwriting a future change, never leaves gaps or overlaps', async () => {
      await assign(hr, 'ann', {
        shiftId: shift.day.id,
        effectiveFrom: day(10),
      }).expect(201);
      await assign(hr, 'ann', {
        shiftId: shift.eve.id,
        effectiveFrom: day(20),
      }).expect(201);
      // An open-ended change would swallow the scheduled day(20) change: refused, not silently deleted.
      await assign(hr, 'ann', {
        shiftId: shift.night.id,
        effectiveFrom: day(15),
      }).expect(409);
      await assign(hr, 'ann', {
        shiftId: shift.night.id,
        effectiveFrom: day(15),
        effectiveTo: day(17),
      }).expect(201);
      const rows = await assignmentsOf(emp.ann.id);
      for (let i = 1; i < rows.length; i++) {
        expect(rows[i - 1].effectiveTo).not.toBeNull();
        expect(
          new Date(rows[i - 1].effectiveTo).getTime() <
            new Date(rows[i].effectiveFrom).getTime(),
        ).toBe(true);
      }
      expect(rows[rows.length - 1].effectiveTo).toBeNull();
    });

    it('effectiveTo before effectiveFrom is refused', async () => {
      const r = await assign(hr, 'ben', {
        shiftId: shift.day.id,
        effectiveFrom: day(10),
        effectiveTo: day(5),
      });
      expect([400, 409]).toContain(r.status);
      expect(await assignmentsOf(emp.ben.id)).toHaveLength(0);
    });

    it('CONCURRENCY: eight simultaneous overlapping assignments never produce a 500 or overlapping rows', async () => {
      const shifts = [shift.day, shift.night, shift.eve];
      const results = await Promise.all(
        Array.from({ length: 8 }, (_, i) =>
          assign(hr, 'cat', {
            shiftId: shifts[i % 3].id,
            effectiveFrom: day(30 + (i % 4)),
            effectiveTo: day(40 + i),
          }),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      const rows = await assignmentsOf(emp.cat.id);
      for (let i = 1; i < rows.length; i++) {
        const prevEnd = rows[i - 1].effectiveTo;
        if (prevEnd)
          expect(
            new Date(prevEnd).getTime() <
              new Date(rows[i].effectiveFrom).getTime(),
          ).toBe(true);
        else expect(rows[i - 1].effectiveTo).not.toBeNull();
      }
    });

    it('history shows status and cancel-ability; roster lists who works the shift on a day', async () => {
      await assign(hr, 'ben', {
        shiftId: shift.eve.id,
        effectiveFrom: day(8),
      }).expect(201);
      const hist = await hr
        .get(`/api/v1/employees/${emp.ben.id}/shift-assignments`)
        .expect(200);
      expect(hist.body[0]).toMatchObject({
        status: 'UPCOMING',
        canCancel: true,
      });
      const roster = await hr
        .get(`/api/v1/shifts/${shift.eve.id}/roster?date=${day(9)}`)
        .expect(200);
      expect(roster.body.employeeIds).toContain(emp.ben.id);
      const before = await hr
        .get(`/api/v1/shifts/${shift.eve.id}/roster?date=${day(7)}`)
        .expect(200);
      expect(before.body.employeeIds).not.toContain(emp.ben.id);
      await hr
        .get(`/api/v1/shifts/${shift.eve.id}/roster?date=junk`)
        .expect(400);
      await ann
        .get(`/api/v1/employees/${emp.ben.id}/shift-assignments`)
        .expect(403);
    });

    it('cancelling an upcoming change closes the gap; a started change cannot be cancelled (409)', async () => {
      await assign(hr, 'ann', {
        shiftId: shift.day.id,
        effectiveFrom: day(0),
      }).expect(201);
      const temp = await assign(hr, 'ann', {
        shiftId: shift.night.id,
        effectiveFrom: day(6),
        effectiveTo: day(8),
      }).expect(201);
      await hr.delete(`/api/v1/shift-assignments/${temp.body.id}`).expect(200);
      const rows = await assignmentsOf(emp.ann.id);
      expect(
        rows.map((r: any) => [
          r.shiftId,
          key(r.effectiveFrom),
          key(r.effectiveTo),
        ]),
      ).toEqual([[shift.day.id, day(0), null]]);
      await hr.delete(`/api/v1/shift-assignments/${rows[0].id}`).expect(409);
      await hr.delete(`/api/v1/shift-assignments/${NIL}`).expect(404);
      await ann.delete(`/api/v1/shift-assignments/${rows[0].id}`).expect(403);
    });

    it('bulk assign reports each employee on its own and keeps the good ones', async () => {
      const res = await hr
        .post('/api/v1/shift-assignments/bulk')
        .send({
          employeeIds: [emp.ann.id, NIL, emp.ben.id],
          shiftId: shift.eve.id,
          effectiveFrom: day(3),
        })
        .expect(200);
      const by = Object.fromEntries(
        res.body.results.map((r: any) => [r.employeeId, r]),
      );
      expect(by[emp.ann.id].ok).toBe(true);
      expect(by[emp.ben.id].ok).toBe(true);
      expect(by[NIL].ok).toBe(false);
      await hr
        .post('/api/v1/shift-assignments/bulk')
        .send({ employeeIds: [], shiftId: shift.eve.id, effectiveFrom: day(3) })
        .expect(400);
      await ann
        .post('/api/v1/shift-assignments/bulk')
        .send({
          employeeIds: [emp.ben.id],
          shiftId: shift.eve.id,
          effectiveFrom: day(3),
        })
        .expect(403);
    });

    it('"my schedule" returns only the caller\'s own upcoming shifts', async () => {
      await assign(hr, 'ann', {
        shiftId: shift.eve.id,
        effectiveFrom: day(4),
      }).expect(201);
      await assign(hr, 'ben', {
        shiftId: shift.night.id,
        effectiveFrom: day(4),
      }).expect(201);
      const mine = await ann.get('/api/v1/shift-assignments/mine').expect(200);
      expect(mine.body.map((r: any) => r.shift.id)).toEqual([shift.eve.id]);
    });
  });

  describe('rotations', () => {
    beforeEach(async () => {
      for (const w of ['ann', 'ben', 'cat']) await reset(emp[w].id);
    });

    it('validates shifts and names, refuses duplicates, applies a schedule and merges equal weeks', async () => {
      await ann.get('/api/v1/shift-rotations').expect(403);
      await hr
        .post('/api/v1/shift-rotations')
        .send({ name: 'x', shiftIds: [] })
        .expect(400);
      await hr
        .post('/api/v1/shift-rotations')
        .send({ name: 'x', shiftIds: [NIL] })
        .expect(400);
      const name = `Rot ${stamp}`;
      const rot = await hr
        .post('/api/v1/shift-rotations')
        .send({ name, shiftIds: [shift.day.id, shift.day.id, shift.night.id] })
        .expect(201);
      await hr
        .post('/api/v1/shift-rotations')
        .send({ name, shiftIds: [shift.day.id] })
        .expect(409);

      // 2031-03-03 is a Monday; rotations are laid out from the start date.
      const applied = await hr
        .post(`/api/v1/shift-rotations/${rot.body.id}/apply`)
        .send({ employeeIds: [emp.ann.id, NIL], startDate: day(14), weeks: 3 })
        .expect(200);
      expect(
        applied.body.results.find((r: any) => r.employeeId === emp.ann.id).ok,
      ).toBe(true);
      expect(
        applied.body.results.find((r: any) => r.employeeId === NIL).ok,
      ).toBe(false);
      const rows = await assignmentsOf(emp.ann.id);
      // weeks 1+2 share a shift -> one assignment, week 3 is the night shift.
      expect(rows.filter((r: any) => r.shiftId === shift.day.id)).toHaveLength(
        1,
      );
      expect(
        rows.filter((r: any) => r.shiftId === shift.night.id),
      ).toHaveLength(1);
      await hr
        .post(`/api/v1/shift-rotations/${rot.body.id}/apply`)
        .send({ employeeIds: [emp.ann.id], startDate: day(14), weeks: 0 })
        .expect(400);
      await hr
        .post(`/api/v1/shift-rotations/${rot.body.id}/apply`)
        .send({ employeeIds: [emp.ann.id], startDate: day(14), weeks: 53 })
        .expect(400);

      await hr
        .patch(`/api/v1/shift-rotations/${rot.body.id}`)
        .send({ isActive: false })
        .expect(200);
      await hr
        .post(`/api/v1/shift-rotations/${rot.body.id}/apply`)
        .send({ employeeIds: [emp.ben.id], startDate: day(14), weeks: 1 })
        .expect(400);
      await hr.delete(`/api/v1/shift-rotations/${rot.body.id}`).expect(200);
      await hr.delete(`/api/v1/shift-rotations/${rot.body.id}`).expect(404);
    });
  });

  describe('change and swap requests', () => {
    const request = (agent: Agent, body: object) =>
      agent.post('/api/v1/shift-requests').send(body);

    beforeEach(async () => {
      for (const w of ['ann', 'ben', 'cat']) await reset(emp[w].id);
      await admin
        .post(`/api/v1/employees/${emp.ann.id}/shift-assignments`)
        .send({ shiftId: shift.day.id, effectiveFrom: day(0) })
        .expect(201);
      await admin
        .post(`/api/v1/employees/${emp.ben.id}/shift-assignments`)
        .send({ shiftId: shift.eve.id, effectiveFrom: day(0) })
        .expect(201);
    });

    it('validation: past start, missing shift, inactive shift, swap rules', async () => {
      await request(ann, {
        type: 'CHANGE',
        shiftId: shift.eve.id,
        effectiveFrom: day(-1),
      }).expect(400);
      await request(ann, { type: 'CHANGE', effectiveFrom: day(5) }).expect(400);
      await request(ann, {
        type: 'CHANGE',
        shiftId: shift.eve.id,
        effectiveFrom: day(5),
        effectiveTo: day(2),
      }).expect(400);
      await request(ann, { type: 'WHATEVER', effectiveFrom: day(5) }).expect(
        400,
      );
      await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: emp.ben.id,
        effectiveFrom: day(5),
      }).expect(400); // no end
      await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: emp.ann.id,
        effectiveFrom: day(5),
        effectiveTo: day(6),
      }).expect(400); // self
      await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: NIL,
        effectiveFrom: day(5),
        effectiveTo: day(6),
      }).expect(400);
      await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: emp.ben.id,
        effectiveFrom: day(5),
        effectiveTo: day(60),
      }).expect(400); // too long
      await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: emp.cat.id,
        effectiveFrom: day(5),
        effectiveTo: day(6),
      }).expect(409); // cat has no shift
      await h.anonymous().post('/api/v1/shift-requests').send({}).expect(401);
    });

    it('CHANGE: an approver (not the requester) approves and the schedule really changes', async () => {
      const r = await request(ann, {
        type: 'CHANGE',
        shiftId: shift.night.id,
        effectiveFrom: day(5),
        effectiveTo: day(7),
        reason: 'study',
      }).expect(201);
      expect(r.body.status).toBe('PENDING_APPROVAL');
      // Not decided yet -> no schedule change.
      expect(await assignmentsOf(emp.ann.id)).toHaveLength(1);
      await ann
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: true })
        .expect(403);
      await ben
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: true })
        .expect(403);
      const queue = await hr
        .get('/api/v1/shift-requests/approvals')
        .expect(200);
      expect(queue.body.map((x: any) => x.id)).toContain(r.body.id);
      await hr
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: true, note: 'ok' })
        .expect(200);
      const rows = await assignmentsOf(emp.ann.id);
      expect(rows.map((x: any) => x.shiftId)).toEqual([
        shift.day.id,
        shift.night.id,
        shift.day.id,
      ]);
      // Deciding again is refused, and cancel after approval too.
      await hr
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: false })
        .expect(409);
      await ann.post(`/api/v1/shift-requests/${r.body.id}/cancel`).expect(409);
    });

    it('a rejected request changes nothing; a requester cancels only their own request', async () => {
      const r = await request(ann, {
        type: 'CHANGE',
        shiftId: shift.night.id,
        effectiveFrom: day(5),
      }).expect(201);
      await ben.post(`/api/v1/shift-requests/${r.body.id}/cancel`).expect(403);
      await hr
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: false })
        .expect(200);
      expect(await assignmentsOf(emp.ann.id)).toHaveLength(1);
      const r2 = await request(ann, {
        type: 'CHANGE',
        shiftId: shift.night.id,
        effectiveFrom: day(5),
      }).expect(201);
      await ann.post(`/api/v1/shift-requests/${r2.body.id}/cancel`).expect(200);
      await hr
        .post(`/api/v1/shift-requests/${r2.body.id}/decision`)
        .send({ approve: true })
        .expect(409);
      expect(await assignmentsOf(emp.ann.id)).toHaveLength(1);
      await hr
        .post(`/api/v1/shift-requests/${NIL}/decision`)
        .send({ approve: true })
        .expect(404);
      await hr
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({})
        .expect(400);
    });

    it('SWAP: needs the partner first; only the partner can answer; approval swaps both schedules together', async () => {
      const r = await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: emp.ben.id,
        effectiveFrom: day(5),
        effectiveTo: day(6),
      }).expect(201);
      expect(r.body.status).toBe('PENDING_PARTNER');
      await hr
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: true })
        .expect(409);
      await cat
        .post(`/api/v1/shift-requests/${r.body.id}/partner`)
        .send({ accept: true })
        .expect(403);
      await ann
        .post(`/api/v1/shift-requests/${r.body.id}/partner`)
        .send({ accept: true })
        .expect(403);
      await ben
        .post(`/api/v1/shift-requests/${r.body.id}/partner`)
        .send({ accept: true })
        .expect(200);
      await ben
        .post(`/api/v1/shift-requests/${r.body.id}/partner`)
        .send({ accept: true })
        .expect(409);
      await hr
        .post(`/api/v1/shift-requests/${r.body.id}/decision`)
        .send({ approve: true })
        .expect(200);
      const a = await assignmentsOf(emp.ann.id);
      const b = await assignmentsOf(emp.ben.id);
      expect(a.find((x: any) => key(x.effectiveFrom) === day(5)).shiftId).toBe(
        shift.eve.id,
      );
      expect(b.find((x: any) => key(x.effectiveFrom) === day(5)).shiftId).toBe(
        shift.day.id,
      );
      // Everyone is back on their normal shift after the swap.
      expect(a[a.length - 1].shiftId).toBe(shift.day.id);
      expect(b[b.length - 1].shiftId).toBe(shift.eve.id);
    });

    it('a partner who declines ends the request', async () => {
      const r = await request(ann, {
        type: 'SWAP',
        partnerEmployeeId: emp.ben.id,
        effectiveFrom: day(5),
        effectiveTo: day(6),
      }).expect(201);
      const res = await ben
        .post(`/api/v1/shift-requests/${r.body.id}/partner`)
        .send({ accept: false })
        .expect(200);
      expect(res.body.status).toBe('REJECTED');
      expect(await assignmentsOf(emp.ann.id)).toHaveLength(1);
    });

    it('CONCURRENCY: approve racing reject leaves the request status consistent with the schedule', async () => {
      const r = await request(ann, {
        type: 'CHANGE',
        shiftId: shift.night.id,
        effectiveFrom: day(5),
        effectiveTo: day(6),
      }).expect(201);
      const results = await Promise.all([
        hr
          .post(`/api/v1/shift-requests/${r.body.id}/decision`)
          .send({ approve: true }),
        admin
          .post(`/api/v1/shift-requests/${r.body.id}/decision`)
          .send({ approve: false }),
        hr
          .post(`/api/v1/shift-requests/${r.body.id}/decision`)
          .send({ approve: true }),
      ]);
      expect(results.filter((x) => x.status >= 500).map((x) => x.body)).toEqual(
        [],
      );
      expect(results.filter((x) => x.status === 200)).toHaveLength(1);
      const row = await prisma.shiftChangeRequest.findUniqueOrThrow({
        where: { id: r.body.id },
      });
      const changed = (await assignmentsOf(emp.ann.id)).some(
        (x: any) => x.shiftId === shift.night.id,
      );
      expect(row.status === 'APPROVED').toBe(changed);
    });
  });
});
