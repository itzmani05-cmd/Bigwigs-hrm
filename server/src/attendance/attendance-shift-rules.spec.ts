import { AttendanceService } from './attendance.service';

/**
 * Late, early checkout and hours worked, each judged against the shift the
 * employee in question actually has. The company time zone is UTC here so the
 * clock times below read the same as the shift times.
 */
const time = (hhmm: string) => new Date(`1970-01-01T${hhmm}:00.000Z`);
const at = (hhmmss: string) => new Date(`2026-03-05T${hhmmss}.000Z`);

const shift = (id: string, start: string, end: string, grace = 10) => ({
  id,
  startTime: time(start),
  endTime: time(end),
  lateGraceMinutes: grace,
  isOvernight: false,
});

const EARLY = shift('early', '08:00', '17:00');
const LATE_START = shift('late-start', '11:00', '20:00');

const SHIFT_OF: Record<string, typeof EARLY> = {
  'emp-early': EARLY,
  'emp-late': LATE_START,
};

describe('Attendance judged by each employee’s own shift', () => {
  const originalTimeZone = process.env.COMPANY_TIMEZONE;

  beforeEach(() => {
    process.env.COMPANY_TIMEZONE = 'UTC';
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  afterAll(() => {
    process.env.COMPANY_TIMEZONE = originalTimeZone;
  });

  /**
   * One signed-in employee, an optional attendance row for the day, and the
   * work sessions recorded against it.
   */
  const build = (
    employeeId: string,
    {
      row = null,
      sessions = [],
    }: {
      row?: Record<string, unknown> | null;
      sessions?: {
        id: string;
        startedAt: Date;
        durationMinutes: number | null;
      }[];
    } = {},
  ) => {
    const stored = sessions.map((session) => ({ ...session }));
    const prisma: any = {
      attendance: {
        findUnique: jest.fn().mockResolvedValue(row),
        create: jest.fn(({ data }) =>
          Promise.resolve({ id: 'att-1', ...data }),
        ),
        update: jest.fn(({ data }) => Promise.resolve({ ...row, ...data })),
      },
      shift: {
        findUnique: jest.fn(({ where }) =>
          Promise.resolve(
            [EARLY, LATE_START].find((s) => s.id === where.id) ?? null,
          ),
        ),
      },
      workSession: {
        findMany: jest.fn(({ where }) =>
          Promise.resolve(
            where.endedAt === null
              ? stored.filter((s) => s.durationMinutes === null)
              : stored,
          ),
        ),
        update: jest.fn(({ where, data }) => {
          Object.assign(
            stored.find((s) => s.id === where.id)!,
            data,
          );
          return Promise.resolve({});
        }),
      },
    };
    prisma.$transaction = (fn: (tx: unknown) => unknown) => fn(prisma);
    const access = {
      requireEmployeeId: jest.fn().mockResolvedValue(employeeId),
    };
    const shifts = {
      shiftOn: jest.fn((id: string) => Promise.resolve(SHIFT_OF[id] ?? null)),
    };
    return {
      prisma,
      service: new AttendanceService(prisma, access as any, shifts as any),
    };
  };

  const clock = (hhmmss: string) =>
    jest.useFakeTimers().setSystemTime(at(hhmmss));

  const checkInAt = async (employeeId: string, hhmmss: string) => {
    clock(hhmmss);
    const { service, prisma } = build(employeeId);
    await service.checkIn('user-1');
    return prisma.attendance.create.mock.calls[0][0].data;
  };

  describe('late', () => {
    it('the same clock time is late for one shift and on time for another', async () => {
      await expect(checkInAt('emp-early', '10:00:00')).resolves.toMatchObject({
        status: 'LATE',
        lateMinutes: 120,
        shiftId: 'early',
      });
      await expect(checkInAt('emp-late', '10:00:00')).resolves.toMatchObject({
        status: 'PRESENT',
        lateMinutes: 0,
        shiftId: 'late-start',
      });
    });

    it('the last second of the grace period is on time; one second later is late', async () => {
      await expect(checkInAt('emp-early', '08:10:00')).resolves.toMatchObject({
        status: 'PRESENT',
        lateMinutes: 0,
      });
      // Late minutes count from the shift start, not from the end of the grace.
      await expect(checkInAt('emp-early', '08:10:01')).resolves.toMatchObject({
        status: 'LATE',
        lateMinutes: 10,
      });
    });

    it('is never late without a shift', async () => {
      await expect(
        checkInAt('emp-unassigned', '23:00:00'),
      ).resolves.toMatchObject({
        status: 'PRESENT',
        lateMinutes: 0,
        shiftId: null,
      });
    });
  });

  describe('early checkout', () => {
    const openDay = (shiftId: string, status = 'PRESENT') => ({
      id: 'att-1',
      shiftId,
      status,
      checkInAt: at('08:00:00'),
      checkOutAt: null,
    });

    const checkOutAt = async (
      employeeId: string,
      hhmmss: string,
      row: Record<string, unknown>,
    ) => {
      clock(hhmmss);
      const { service, prisma } = build(employeeId, { row });
      await service.checkOut('user-1');
      return prisma.attendance.update.mock.calls[0][0].data;
    };

    it('the same clock time ends one shift and cuts another short', async () => {
      await expect(
        checkOutAt('emp-early', '17:30:00', openDay('early')),
      ).resolves.toMatchObject({ status: 'PRESENT' });
      await expect(
        checkOutAt('emp-late', '17:30:00', openDay('late-start')),
      ).resolves.toMatchObject({ status: 'EARLY_CHECKOUT' });
    });

    it('leaving exactly at the shift end is not early', async () => {
      await expect(
        checkOutAt('emp-early', '17:00:00', openDay('early')),
      ).resolves.toMatchObject({ status: 'PRESENT' });
      await expect(
        checkOutAt('emp-early', '16:59:59', openDay('early')),
      ).resolves.toMatchObject({ status: 'EARLY_CHECKOUT' });
    });

    it('a late day stays late even when it also ends early', async () => {
      await expect(
        checkOutAt('emp-early', '12:00:00', openDay('early', 'LATE')),
      ).resolves.toMatchObject({ status: 'LATE' });
    });

    it('is judged by the shift saved on the day, not the shift held now', async () => {
      // Recorded under the early shift; the employee has since moved to 11-20.
      await expect(
        checkOutAt('emp-late', '17:30:00', openDay('early')),
      ).resolves.toMatchObject({ status: 'PRESENT' });
    });
  });

  describe('hours worked', () => {
    const row = {
      id: 'att-1',
      shiftId: 'early',
      status: 'PRESENT',
      checkInAt: at('08:00:00'),
      checkOutAt: null,
      totalBreakMinutes: 0,
    };

    it('adds finished sessions to the one still running at check-out', async () => {
      clock('17:00:00');
      const { service, prisma } = build('emp-early', {
        row,
        sessions: [
          { id: 's1', startedAt: at('08:00:00'), durationMinutes: 180 },
          { id: 's2', startedAt: at('12:30:00'), durationMinutes: null },
        ],
      });

      await service.checkOut('user-1');

      // 180 + the 270 minutes from 12:30 to 17:00; time between sessions is not work.
      expect(prisma.attendance.update.mock.calls[0][0].data).toMatchObject({
        totalWorkMinutes: 450,
      });
      expect(prisma.workSession.update).toHaveBeenCalledTimes(1);
    });

    it('is zero for a day with no work sessions', async () => {
      clock('17:00:00');
      const { service, prisma } = build('emp-early', { row });

      await service.checkOut('user-1');

      expect(prisma.attendance.update.mock.calls[0][0].data).toMatchObject({
        totalWorkMinutes: 0,
      });
    });

    it('a correction counts check-in to check-out less the recorded breaks', async () => {
      clock('23:00:00');
      const { service, prisma } = build('emp-early', {
        row: {
          ...row,
          employeeId: 'emp-early',
          attendanceDate: at('00:00:00'),
          shift: EARLY,
          totalBreakMinutes: 45,
          totalWorkMinutes: 0,
        },
      });

      await service.correct(
        'att-1',
        { checkOutAt: at('17:00:00').toISOString(), reason: 'Forgot' },
        'hr-user',
      );

      expect(prisma.attendance.update.mock.calls[0][0].data).toMatchObject({
        totalWorkMinutes: 9 * 60 - 45,
        status: 'PRESENT',
      });
    });
  });
});
