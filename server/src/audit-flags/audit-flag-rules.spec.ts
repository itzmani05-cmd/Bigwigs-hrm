import {
  detectFlags,
  type ScanAttendance,
  type ScanInput,
  type ScanSession,
} from './audit-flag-rules';

const TZ = 'Asia/Kolkata';
const at = (date: string, time: string) => new Date(`${date}T${time}:00+05:30`);

const session = (
  id: string,
  date: string,
  start: string,
  end: string | null,
  overrides: Partial<ScanSession> = {},
): ScanSession => {
  const startedAt = at(date, start);
  const endedAt = end ? at(date, end) : null;
  return {
    id,
    startedAt,
    endedAt,
    durationMinutes: endedAt
      ? Math.round((endedAt.getTime() - startedAt.getTime()) / 60_000)
      : null,
    source: 'WEB',
    ...overrides,
  };
};

const attendance = (
  overrides: Partial<ScanAttendance> = {},
): ScanAttendance => ({
  id: 'att-1',
  employeeId: 'emp-1',
  attendanceDate: new Date('2026-10-01T00:00:00.000Z'),
  checkInAt: at('2026-10-01', '09:00'),
  checkOutAt: at('2026-10-01', '18:00'),
  correctedAt: null,
  correctionReason: null,
  workSessions: [
    session('s-1', '2026-10-01', '09:00', '13:00'),
    session('s-2', '2026-10-01', '14:00', '18:00'),
  ],
  ...overrides,
});

const input = (overrides: Partial<ScanInput> = {}): ScanInput => ({
  attendances: [attendance()],
  markedAttendanceIds: new Set(),
  checkInCounts: new Map([['att-1', 1]]),
  activityByEmployee: new Map([
    [
      'emp-1',
      [
        {
          startedAt: at('2026-10-01', '08:55'),
          endedAt: at('2026-10-01', '18:05'),
        },
      ],
    ],
  ]),
  today: '2026-10-05',
  now: at('2026-10-05', '12:00'),
  timeZone: TZ,
  ...overrides,
});

const types = (overrides: Partial<ScanInput> = {}) =>
  detectFlags(input(overrides)).map((flag) => flag.type);

describe('detectFlags', () => {
  it('raises nothing for a clean day', () => {
    expect(detectFlags(input())).toEqual([]);
  });

  it('flags a past day with a check-in but no check-out', () => {
    const flags = detectFlags(
      input({
        attendances: [
          attendance({
            checkOutAt: null,
            workSessions: [session('s-1', '2026-10-01', '09:00', '13:00')],
          }),
        ],
      }),
    );
    expect(flags).toEqual([
      expect.objectContaining({
        type: 'MISSING_CHECK_OUT',
        priority: 'HIGH',
        fingerprint: 'att-1',
        attendanceDate: '2026-10-01',
      }),
    ]);
  });

  it('does not flag a missing check-out for today', () => {
    expect(
      types({
        attendances: [
          attendance({
            attendanceDate: new Date('2026-10-05T00:00:00.000Z'),
            checkInAt: at('2026-10-05', '09:00'),
            checkOutAt: null,
            workSessions: [session('s-1', '2026-10-05', '09:00', null)],
          }),
        ],
      }),
    ).toEqual([]);
  });

  it('flags repeated check-in requests', () => {
    expect(types({ checkInCounts: new Map([['att-1', 2]]) })).toEqual([
      'DUPLICATE_CHECK_IN',
    ]);
  });

  it('flags short sessions', () => {
    const flags = detectFlags(
      input({
        attendances: [
          attendance({
            workSessions: [
              session('s-1', '2026-10-01', '09:00', '09:12'),
              session('s-2', '2026-10-01', '09:15', '18:00'),
            ],
          }),
        ],
      }),
    );
    expect(flags).toEqual([
      expect.objectContaining({
        type: 'SHORT_WORK_SESSION',
        fingerprint: 's-1',
      }),
    ]);
  });

  it('flags overlapping sessions once per pair', () => {
    const flags = detectFlags(
      input({
        attendances: [
          attendance({
            workSessions: [
              session('s-1', '2026-10-01', '09:00', '13:20'),
              session('s-2', '2026-10-01', '13:00', '18:00'),
            ],
          }),
        ],
      }),
    );
    expect(flags).toEqual([
      expect.objectContaining({
        type: 'OVERLAPPING_SESSIONS',
        fingerprint: 's-1:s-2',
      }),
    ]);
  });

  it('flags sessions outside the attendance window', () => {
    expect(
      types({
        attendances: [
          attendance({
            workSessions: [
              session('s-1', '2026-10-01', '09:00', '13:00'),
              session('s-2', '2026-10-01', '14:00', '19:30'),
            ],
          }),
        ],
      }),
    ).toEqual(['SESSION_WITHOUT_ATTENDANCE']);
  });

  it('flags a checked-out day with no sessions, unless it was entered manually', () => {
    const noSessions = { attendances: [attendance({ workSessions: [] })] };
    expect(types(noSessions)).toEqual(['ATTENDANCE_WITHOUT_SESSION']);
    expect(
      types({ ...noSessions, markedAttendanceIds: new Set(['att-1']) }),
    ).toEqual(['MANUAL_ATTENDANCE_CHANGE']);
  });

  it('flags corrections, keyed by correction time', () => {
    const correctedAt = new Date('2026-10-02T10:00:00.000Z');
    const flags = detectFlags(
      input({
        attendances: [
          attendance({ correctedAt, correctionReason: 'Forgot to check out' }),
        ],
      }),
    );
    expect(flags).toEqual([
      expect.objectContaining({
        type: 'ATTENDANCE_CORRECTION',
        fingerprint: `att-1:${correctedAt.toISOString()}`,
        reason: 'Attendance was corrected: Forgot to check out',
      }),
    ]);
  });

  it('flags sessions whose stored duration disagrees with their timestamps', () => {
    const flags = detectFlags(
      input({
        attendances: [
          attendance({
            workSessions: [
              session('s-1', '2026-10-01', '09:00', '13:00', {
                durationMinutes: 30,
              }),
              session('s-2', '2026-10-01', '14:00', '18:00'),
            ],
          }),
        ],
      }),
    );
    expect(flags).toEqual([
      expect.objectContaining({
        type: 'INVALID_SESSION_DURATION',
        priority: 'HIGH',
        fingerprint: 's-1',
      }),
    ]);
  });

  it('does not flag an overnight shift that is still in progress', () => {
    const nightShift = {
      today: '2026-10-02',
      now: at('2026-10-02', '01:00'),
      attendances: [
        attendance({
          checkInAt: at('2026-10-01', '22:00'),
          checkOutAt: null,
          shiftEndsAt: at('2026-10-02', '06:00'),
          workSessions: [session('s-1', '2026-10-01', '22:05', null)],
        }),
      ],
    };
    expect(types(nightShift)).toEqual([]);
  });

  it('flags an overnight shift once it has ended without a check-out', () => {
    expect(
      types({
        today: '2026-10-02',
        now: at('2026-10-02', '09:00'),
        attendances: [
          attendance({
            checkInAt: at('2026-10-01', '22:00'),
            checkOutAt: null,
            shiftEndsAt: at('2026-10-02', '06:00'),
            workSessions: [session('s-1', '2026-10-01', '22:05', '23:30')],
          }),
        ],
      }),
    ).toContain('MISSING_CHECK_OUT');
  });

  it('flags a session still running from a previous day', () => {
    expect(
      types({
        attendances: [
          attendance({
            checkOutAt: null,
            workSessions: [session('s-1', '2026-10-01', '09:00', null)],
          }),
        ],
      }).sort(),
    ).toEqual(['INVALID_SESSION_DURATION', 'MISSING_CHECK_OUT']);
  });

  it('flags long web sessions with no app activity', () => {
    expect(
      types({
        activityByEmployee: new Map([
          [
            'emp-1',
            [
              {
                startedAt: at('2026-10-01', '08:55'),
                endedAt: at('2026-10-01', '12:00'),
              },
            ],
          ],
        ]),
      }),
    ).toEqual(['ACTIVITY_INCONSISTENCY']);
  });

  it('skips the activity check for employees with no tracked activity', () => {
    expect(types({ activityByEmployee: new Map() })).toEqual([]);
  });
});
