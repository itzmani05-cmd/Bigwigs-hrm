import { BadRequestException, ConflictException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { AttendanceService } from './attendance.service';

describe('AttendanceService', () => {
  const employeeFindUnique = jest.fn();
  const attendanceFindUnique = jest.fn();
  const attendanceCreate = jest.fn();
  const attendanceUpdate = jest.fn();
  const attendanceFindMany = jest.fn();
  const attendanceCount = jest.fn();
  const attendanceGroupBy = jest.fn();
  const workSessionFindMany = jest.fn();
  const workSessionUpdate = jest.fn();
  const transaction = jest.fn((arg: unknown) =>
    typeof arg === 'function'
      ? (arg as (tx: unknown) => unknown)(prisma)
      : Promise.all(arg as Promise<unknown>[]),
  );

  const prisma = {
    employee: { findUnique: employeeFindUnique },
    attendance: {
      findUnique: attendanceFindUnique,
      create: attendanceCreate,
      update: attendanceUpdate,
      findMany: attendanceFindMany,
      count: attendanceCount,
      groupBy: attendanceGroupBy,
    },
    workSession: { findMany: workSessionFindMany, update: workSessionUpdate },
    leaveRequest: { findMany: jest.fn().mockResolvedValue([]) },
    $transaction: transaction,
  } as any;

  const access = {
    requireEmployeeId: jest.fn().mockResolvedValue('emp-1'),
    assertOwnOrElevated: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: true }),
  } as any;

  // Stands in for the shift-assignment lookup: the shift an employee has is
  // whatever the test put on the mocked employee row.
  const shiftFromEmployee = async () =>
    ((await employeeFindUnique()) as { shift?: unknown } | undefined)?.shift ??
    null;
  const shifts = { shiftOn: jest.fn() } as any;

  let service: AttendanceService;
  const originalTimeZone = process.env.COMPANY_TIMEZONE;

  beforeEach(() => {
    jest.clearAllMocks();
    // clearAllMocks keeps return values, so one test's rows would feed the next.
    for (const mock of [
      employeeFindUnique,
      attendanceFindUnique,
      attendanceCreate,
      attendanceUpdate,
      attendanceFindMany,
      attendanceCount,
      attendanceGroupBy,
      workSessionFindMany,
      workSessionUpdate,
    ]) {
      mock.mockReset();
    }
    access.requireEmployeeId.mockResolvedValue('emp-1');
    // Set before every test: clearAllMocks keeps a test's own override.
    shifts.shiftOn.mockImplementation(shiftFromEmployee);
    process.env.COMPANY_TIMEZONE = 'UTC';
    service = new AttendanceService(prisma, access, shifts);
  });

  // Restores the clock even when a test fails before doing it itself.
  afterEach(() => {
    jest.useRealTimers();
  });

  afterAll(() => {
    process.env.COMPANY_TIMEZONE = originalTimeZone;
  });

  describe('checkIn', () => {
    it('creates a new attendance record marked PRESENT when there is no shift', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: null });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-1', status: 'PRESENT' });

      await service.checkIn('user-1');

      expect(attendanceCreate).toHaveBeenCalledTimes(1);
      const data = attendanceCreate.mock.calls[0][0].data;
      expect(data.employeeId).toBe('emp-1');
      expect(data.status).toBe('PRESENT');
      expect(data.lateMinutes).toBe(0);
      expect(data.checkInAt).toBeInstanceOf(Date);
    });

    it('rejects a second check-in on the same day', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: null });
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        checkInAt: new Date(),
      });

      await expect(service.checkIn('user-1')).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(attendanceCreate).not.toHaveBeenCalled();
      expect(attendanceUpdate).not.toHaveBeenCalled();
    });

    it('converts a concurrent duplicate check-in (DB unique violation) into a ConflictException', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: null });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
          code: 'P2002',
          clientVersion: '7.10.0',
        }),
      );

      await expect(service.checkIn('user-1')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('marks LATE and computes lateMinutes against the shift start + grace period', async () => {
      jest.useFakeTimers().setSystemTime(new Date('2026-03-05T10:30:00.000Z'));
      employeeFindUnique.mockResolvedValue({
        id: 'emp-1',
        shift: {
          startTime: new Date('1970-01-01T09:00:00.000Z'),
          endTime: new Date('1970-01-01T18:00:00.000Z'),
          lateGraceMinutes: 10,
        },
      });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-1', status: 'LATE' });

      await service.checkIn('user-1');

      const data = attendanceCreate.mock.calls[0][0].data;
      expect(data.status).toBe('LATE');
      expect(data.lateMinutes).toBe(90);
      jest.useRealTimers();
    });
  });

  describe('overnight shift (22:00-06:00)', () => {
    const night = {
      startTime: new Date('1970-01-01T22:00:00.000Z'),
      endTime: new Date('1970-01-01T06:00:00.000Z'),
      lateGraceMinutes: 10,
      isOvernight: true,
    };

    it('check-in at 22:05 belongs to that calendar day and is on time', async () => {
      jest.useFakeTimers().setSystemTime(new Date('2026-03-05T22:05:00.000Z'));
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: night });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-1' });

      await service.checkIn('user-1');

      const data = attendanceCreate.mock.calls[0][0].data;
      expect(data.attendanceDate.toISOString()).toBe(
        '2026-03-05T00:00:00.000Z',
      );
      expect(data.status).toBe('PRESENT');
      jest.useRealTimers();
    });

    it('check-out at 06:10 finds the record of the previous day and is not early', async () => {
      jest.useFakeTimers().setSystemTime(new Date('2026-03-06T06:10:00.000Z'));
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: night });
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        checkInAt: new Date('2026-03-05T22:00:00.000Z'),
        checkOutAt: null,
        status: 'PRESENT',
      });
      workSessionFindMany.mockResolvedValue([]);
      attendanceUpdate.mockResolvedValue({ id: 'att-1' });

      await service.checkOut('user-1');

      const where = attendanceFindUnique.mock.calls[0][0].where;
      expect(where.employeeId_attendanceDate.attendanceDate.toISOString()).toBe(
        '2026-03-05T00:00:00.000Z',
      );
      expect(attendanceUpdate.mock.calls[0][0].data.status).toBe('PRESENT');
      jest.useRealTimers();
    });

    it('check-out at 05:00 is an early checkout', async () => {
      jest.useFakeTimers().setSystemTime(new Date('2026-03-06T05:00:00.000Z'));
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: night });
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        checkInAt: new Date('2026-03-05T22:00:00.000Z'),
        checkOutAt: null,
        status: 'PRESENT',
      });
      workSessionFindMany.mockResolvedValue([]);
      attendanceUpdate.mockResolvedValue({ id: 'att-1' });

      await service.checkOut('user-1');

      expect(attendanceUpdate.mock.calls[0][0].data.status).toBe(
        'EARLY_CHECKOUT',
      );
      jest.useRealTimers();
    });
  });

  describe('checkOut', () => {
    it('rejects checking out without a check-in', async () => {
      attendanceFindUnique.mockResolvedValue(null);
      await expect(service.checkOut('user-1')).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('rejects a second check-out on the same day', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        checkInAt: new Date('2026-03-05T09:00:00.000Z'),
        checkOutAt: new Date('2026-03-05T18:00:00.000Z'),
      });
      await expect(service.checkOut('user-1')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('closes any active work session and sums durations into totalWorkMinutes', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: null });
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        checkInAt: new Date('2026-03-05T09:00:00.000Z'),
        checkOutAt: null,
        status: 'PRESENT',
      });
      workSessionFindMany
        .mockResolvedValueOnce([
          { id: 'ws-1', startedAt: new Date('2026-03-05T09:00:00.000Z') },
        ])
        .mockResolvedValueOnce([{ durationMinutes: 60 }]);
      attendanceUpdate.mockResolvedValue({ id: 'att-1', totalWorkMinutes: 60 });

      await service.checkOut('user-1');

      expect(workSessionUpdate).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: 'ws-1' } }),
      );
      expect(
        workSessionUpdate.mock.calls[0][0].data.activeEmployeeId,
      ).toBeNull();
      const data = attendanceUpdate.mock.calls[0][0].data;
      expect(data.totalWorkMinutes).toBe(60);
      expect(data.status).toBe('PRESENT');
      expect(data.checkOutAt).toBeInstanceOf(Date);
    });

    describe('work session closing', () => {
      const NOW = new Date('2026-03-05T18:00:00.000Z');

      beforeEach(() => {
        jest.useFakeTimers({ now: NOW });
        employeeFindUnique.mockResolvedValue({ id: 'emp-1', shift: null });
        attendanceFindUnique.mockResolvedValue({
          id: 'att-1',
          checkInAt: new Date('2026-03-05T09:00:00.000Z'),
          checkOutAt: null,
          status: 'PRESENT',
        });
        attendanceUpdate.mockResolvedValue({ id: 'att-1' });
      });

      it('closes a normal session with endedAt after startedAt', async () => {
        workSessionFindMany
          .mockResolvedValueOnce([
            { id: 'ws-1', startedAt: new Date('2026-03-05T17:00:00.000Z') },
          ])
          .mockResolvedValueOnce([{ durationMinutes: 60 }]);

        await service.checkOut('user-1');

        const data = workSessionUpdate.mock.calls[0][0].data;
        expect(data.endedAt).toEqual(NOW);
        expect(data.durationMinutes).toBe(60);
      });

      it('closes a session whose start equals the check-out instant as zero minutes', async () => {
        workSessionFindMany
          .mockResolvedValueOnce([{ id: 'ws-1', startedAt: NOW }])
          .mockResolvedValueOnce([{ durationMinutes: 0 }]);

        await service.checkOut('user-1');

        const data = workSessionUpdate.mock.calls[0][0].data;
        expect(data.endedAt).toEqual(NOW);
        expect(data.durationMinutes).toBe(0);
        expect(attendanceUpdate).toHaveBeenCalled();
      });

      it('rejects a future-start session without writing anything', async () => {
        workSessionFindMany.mockResolvedValueOnce([
          { id: 'ws-1', startedAt: new Date('2026-03-05T18:00:01.000Z') },
        ]);

        await expect(service.checkOut('user-1')).rejects.toBeInstanceOf(
          BadRequestException,
        );
        expect(workSessionUpdate).not.toHaveBeenCalled();
        expect(attendanceUpdate).not.toHaveBeenCalled();
      });

      it('closes every open session', async () => {
        workSessionFindMany
          .mockResolvedValueOnce([
            { id: 'ws-1', startedAt: new Date('2026-03-05T16:00:00.000Z') },
            { id: 'ws-2', startedAt: new Date('2026-03-05T17:00:00.000Z') },
          ])
          .mockResolvedValueOnce([{ durationMinutes: 180 }]);

        await service.checkOut('user-1');

        expect(workSessionUpdate).toHaveBeenCalledTimes(2);
        expect(attendanceUpdate.mock.calls[0][0].data.totalWorkMinutes).toBe(
          180,
        );
      });

      it('does not partially close sessions when one of several is invalid', async () => {
        workSessionFindMany.mockResolvedValueOnce([
          { id: 'ws-ok', startedAt: new Date('2026-03-05T16:00:00.000Z') },
          { id: 'ws-bad', startedAt: new Date('2026-03-06T09:00:00.000Z') },
        ]);

        await expect(service.checkOut('user-1')).rejects.toBeInstanceOf(
          BadRequestException,
        );
        expect(workSessionUpdate).not.toHaveBeenCalled();
        expect(attendanceUpdate).not.toHaveBeenCalled();
      });

      it('leaves already-ended sessions alone (only open ones are queried)', async () => {
        workSessionFindMany
          .mockResolvedValueOnce([])
          .mockResolvedValueOnce([{ durationMinutes: 120 }]);

        await service.checkOut('user-1');

        expect(workSessionFindMany.mock.calls[0][0].where).toEqual({
          attendanceId: 'att-1',
          endedAt: null,
        });
        expect(workSessionUpdate).not.toHaveBeenCalled();
        expect(attendanceUpdate.mock.calls[0][0].data.totalWorkMinutes).toBe(
          120,
        );
      });

      it('rejects a session with an invalid start date', async () => {
        workSessionFindMany.mockResolvedValueOnce([
          { id: 'ws-1', startedAt: new Date('not-a-date') },
        ]);

        await expect(service.checkOut('user-1')).rejects.toBeInstanceOf(
          BadRequestException,
        );
        expect(workSessionUpdate).not.toHaveBeenCalled();
      });

      it('propagates a database failure and never updates attendance', async () => {
        workSessionFindMany.mockResolvedValueOnce([
          { id: 'ws-1', startedAt: new Date('2026-03-05T16:00:00.000Z') },
        ]);
        workSessionUpdate.mockRejectedValueOnce(new Error('db down'));

        await expect(service.checkOut('user-1')).rejects.toThrow('db down');
        expect(attendanceUpdate).not.toHaveBeenCalled();
      });
    });
  });

  describe('markForEmployee', () => {
    const shift = {
      startTime: new Date('1970-01-01T09:00:00.000Z'),
      endTime: new Date('1970-01-01T18:00:00.000Z'),
      lateGraceMinutes: 10,
    };

    it('creates a record for the employee, deriving LATE from the shift', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-2', shift });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-2' });

      await service.markForEmployee(
        {
          employeeId: 'emp-2',
          checkInAt: '2026-03-05T09:30:00.000Z',
          checkOutAt: '2026-03-05T18:30:00.000Z',
          reason: 'Forgot to check in',
        },
        'hr-user',
      );

      const data = attendanceCreate.mock.calls[0][0].data;
      expect(data.employeeId).toBe('emp-2');
      expect(data.attendanceDate).toEqual(new Date('2026-03-05T00:00:00.000Z'));
      expect(data.status).toBe('LATE');
      expect(data.lateMinutes).toBe(30);
      expect(data.totalWorkMinutes).toBe(540);
      expect(data.correctedBy).toBe('hr-user');
    });

    it('marks EARLY_CHECKOUT when checked out before the shift end', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-2', shift });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-2' });

      await service.markForEmployee(
        {
          employeeId: 'emp-2',
          checkInAt: '2026-03-05T09:00:00.000Z',
          checkOutAt: '2026-03-05T16:00:00.000Z',
          reason: 'Forgot to check in',
        },
        'hr-user',
      );

      expect(attendanceCreate.mock.calls[0][0].data.status).toBe(
        'EARLY_CHECKOUT',
      );
    });

    it('rejects when the employee already checked in that day', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-2', shift: null });
      attendanceFindUnique.mockResolvedValue({
        id: 'att-2',
        checkInAt: new Date('2026-03-05T09:00:00.000Z'),
      });

      await expect(
        service.markForEmployee(
          {
            employeeId: 'emp-2',
            checkInAt: '2026-03-05T09:00:00.000Z',
            reason: 'Forgot to check in',
          },
          'hr-user',
        ),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('rejects times in the future', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-2', shift: null });

      await expect(
        service.markForEmployee(
          {
            employeeId: 'emp-2',
            checkInAt: new Date(Date.now() + 3_600_000).toISOString(),
            reason: 'Forgot to check in',
          },
          'hr-user',
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });

  describe('correct', () => {
    it('closes open work sessions at the corrected check-out time', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        attendanceDate: new Date('2026-03-05T00:00:00.000Z'),
        checkInAt: new Date('2026-03-05T09:00:00.000Z'),
        checkOutAt: null,
        totalBreakMinutes: 0,
        totalWorkMinutes: 0,
        employee: { shift: null },
      });
      workSessionFindMany.mockResolvedValueOnce([
        { id: 'ws-1', startedAt: new Date('2026-03-05T09:00:00.000Z') },
      ]);
      attendanceUpdate.mockResolvedValue({ id: 'att-1' });

      await service.correct(
        'att-1',
        {
          checkOutAt: '2026-03-05T18:00:00.000Z',
          reason: 'Forgot to check out',
        },
        'hr-user',
      );

      const sessionData = workSessionUpdate.mock.calls[0][0].data;
      expect(sessionData.endedAt).toEqual(new Date('2026-03-05T18:00:00.000Z'));
      expect(sessionData.durationMinutes).toBe(540);
      expect(sessionData.activeEmployeeId).toBeNull();
      const data = attendanceUpdate.mock.calls[0][0].data;
      expect(data.totalWorkMinutes).toBe(540);
      expect(data.status).toBe('PRESENT');
    });
  });
  describe('shift snapshot', () => {
    it('stores the employee shift on the attendance row at check-in', async () => {
      employeeFindUnique.mockResolvedValue({
        id: 'emp-1',
        shift: {
          id: 'shift-a',
          startTime: new Date('1970-01-01T09:00:00Z'),
          endTime: new Date('1970-01-01T18:00:00Z'),
          isOvernight: false,
          lateGraceMinutes: 0,
        },
      });
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-1' });

      await service.checkIn('user-1');

      expect(attendanceCreate.mock.calls[0][0].data.shiftId).toBe('shift-a');
    });

    it('filters the list by the recorded shift, falling back to the current one for old rows', async () => {
      attendanceFindMany.mockResolvedValue([]);
      attendanceCount.mockResolvedValue(0);

      await service.list({ shiftId: 'shift-a' }, 'user-1');

      const where = attendanceFindMany.mock.calls[0][0].where;
      expect(where.OR).toEqual([
        { shiftId: 'shift-a' },
        { shiftId: null, employee: { shiftId: 'shift-a' } },
      ]);
    });
  });

  describe('dailySummary', () => {
    it('merges per-day check-in, late and absent counts', async () => {
      const d1 = new Date('2026-11-10T00:00:00.000Z');
      const d2 = new Date('2026-11-11T00:00:00.000Z');
      attendanceGroupBy
        .mockResolvedValueOnce([
          { attendanceDate: d1, _count: { _all: 600 } },
          { attendanceDate: d2, _count: { _all: 590 } },
        ])
        .mockResolvedValueOnce([
          { attendanceDate: d1, status: 'LATE', _count: { _all: 12 } },
          { attendanceDate: d2, status: 'ABSENT', _count: { _all: 3 } },
        ]);

      const result = await service.dailySummary(
        { fromDate: '2026-11-10', toDate: '2026-11-11', shiftId: 's1' },
        'user-1',
      );

      expect(result.days).toEqual([
        { date: '2026-11-10', checkedIn: 600, late: 12, absent: 0 },
        { date: '2026-11-11', checkedIn: 590, late: 0, absent: 3 },
      ]);
    });
  });
  describe('report and approved leave', () => {
    const leaveFor = (id: string, name: string, isPaid: boolean) => ({
      employeeId: id,
      startDate: new Date('2026-11-09T00:00:00.000Z'),
      endDate: new Date('2026-11-10T00:00:00.000Z'),
      isHalfDay: false,
      startHalfDay: false,
      endHalfDay: false,
      leaveType: { name, code: name, isPaid },
      employee: {
        id,
        employeeCode: id.toUpperCase(),
        firstName: id,
        lastName: null,
        displayName: null,
        department: null,
        shift: null,
      },
    });

    it('lists someone on unpaid leave for the whole period even without attendance', async () => {
      attendanceFindMany.mockResolvedValue([]);
      prisma.leaveRequest.findMany.mockResolvedValue([
        leaveFor('away', 'Loss of Pay', false),
        leaveFor('casual', 'Casual', true),
      ]);

      const report = await service.report(
        { period: 'weekly', date: '2026-11-10' } as any,
        'user-1',
      );

      // Paid leave has no column of its own, so it does not add an empty row.
      expect(report.rows.map((row) => row.employeeId)).toEqual(['away']);
      expect(report.totals.lopLeave).toBe(2);
      expect(report.employees).toBe(1);
    });
  });
  describe('returning to a different shift after a night shift', () => {
    const night = {
      id: 'night',
      startTime: new Date('1970-01-01T22:00:00Z'),
      endTime: new Date('1970-01-01T06:00:00Z'),
      isOvernight: true,
      lateGraceMinutes: 0,
    };
    const morning = {
      id: 'morning',
      startTime: new Date('1970-01-01T09:00:00Z'),
      endTime: new Date('1970-01-01T18:00:00Z'),
      isOvernight: false,
      lateGraceMinutes: 0,
    };

    it('checks out of last night against that night, even though today is a morning shift', async () => {
      // Sunday night shift, switched back to mornings from Monday.
      jest.useFakeTimers().setSystemTime(new Date('2026-11-16T06:10:00Z'));
      shifts.shiftOn.mockImplementation((_id: string, day: string) =>
        Promise.resolve(day === '2026-11-15' ? night : morning),
      );
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        employeeId: 'emp-1',
        shiftId: 'night',
        status: 'PRESENT',
        checkInAt: new Date('2026-11-15T21:55:00Z'),
        checkOutAt: null,
      });
      prisma.shift = { findUnique: jest.fn().mockResolvedValue(night) };
      workSessionFindMany.mockResolvedValue([]);
      attendanceUpdate.mockResolvedValue({ id: 'att-1' });

      await service.checkOut('user-1');

      expect(attendanceFindUnique.mock.calls[0][0].where).toEqual({
        employeeId_attendanceDate: {
          employeeId: 'emp-1',
          attendanceDate: new Date('2026-11-15T00:00:00.000Z'),
        },
      });
      expect(attendanceUpdate.mock.calls[0][0].data.status).toBe('PRESENT');
      jest.useRealTimers();
    });

    it('starts a normal morning day once the night shift has finished', async () => {
      jest.useFakeTimers().setSystemTime(new Date('2026-11-16T09:30:00Z'));
      shifts.shiftOn.mockImplementation((_id: string, day: string) =>
        Promise.resolve(day === '2026-11-15' ? night : morning),
      );
      attendanceFindUnique.mockResolvedValue(null);
      attendanceCreate.mockResolvedValue({ id: 'att-2' });

      await service.checkIn('user-1');

      const data = attendanceCreate.mock.calls[0][0].data;
      expect(data.attendanceDate).toEqual(new Date('2026-11-16T00:00:00.000Z'));
      expect(data.shiftId).toBe('morning');
      expect(data.status).toBe('LATE');
      jest.useRealTimers();
    });
  });
});
