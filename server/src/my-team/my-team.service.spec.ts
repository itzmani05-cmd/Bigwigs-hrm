import { MyTeamService } from './my-team.service';
import {
  daysBetween,
  isExpectedDay,
  isoWeek,
  leaveDayKeys,
  weekStart,
} from '../common/calendar-days';

const day = (key: string) => new Date(`${key}T00:00:00.000Z`);
const ist = (key: string, time: string) => new Date(`${key}T${time}:00+05:30`);

describe('team calendar', () => {
  it('finds the Monday of the week', () => {
    expect(weekStart('2026-10-07')).toBe('2026-10-05');
    expect(weekStart('2026-10-05')).toBe('2026-10-05');
    expect(weekStart('2026-10-11')).toBe('2026-10-05');
  });

  it('numbers ISO weeks', () => {
    expect(isoWeek('2026-10-05')).toBe(41);
    expect(isoWeek('2026-01-01')).toBe(1);
  });

  it('expands leave spans within a window', () => {
    const keys = leaveDayKeys(
      [{ startDate: day('2026-09-28'), endDate: day('2026-10-02') }],
      '2026-10-01',
      '2026-10-31',
    );
    expect([...keys]).toEqual(['2026-10-01', '2026-10-02']);
  });

  it('expects weekdays after joining that are not holidays or leave', () => {
    const rules = {
      holidays: new Set(['2026-10-02']),
      leaveDays: new Set(['2026-10-06']),
      joinedOn: '2026-10-01',
    };
    expect(
      daysBetween('2026-09-30', '2026-10-07').filter((key) =>
        isExpectedDay(key, rules),
      ),
    ).toEqual(['2026-10-01', '2026-10-03', '2026-10-05', '2026-10-07']);
  });
});

describe('MyTeamService', () => {
  const prisma = {
    employee: { findUnique: jest.fn(), findMany: jest.fn() },
    team: { findMany: jest.fn() },
    project: { findMany: jest.fn() },
    projectMember: { findMany: jest.fn() },
    attendance: { findMany: jest.fn() },
    leaveRequest: { findMany: jest.fn() },
    holiday: { findMany: jest.fn() },
  };
  const shifts = { shiftsOn: jest.fn().mockResolvedValue(new Map()) };
  let service: MyTeamService;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers().setSystemTime(ist('2026-10-07', '12:00'));
    process.env.COMPANY_TIMEZONE = 'Asia/Kolkata';
    service = new MyTeamService(prisma as any, shifts as any);
    prisma.employee.findUnique.mockResolvedValue({ id: 'me' });
  });

  afterEach(() => jest.useRealTimers());

  it('returns an empty team when the caller leads nobody', async () => {
    prisma.team.findMany.mockResolvedValue([]);
    prisma.employee.findMany.mockResolvedValue([]);
    prisma.project.findMany.mockResolvedValue([]);

    const result = await service.overview('user-1');

    expect(result.members).toEqual([]);
    expect(result.summary.total).toBe(0);
    expect(prisma.attendance.findMany).not.toHaveBeenCalled();
  });

  it('builds status, week, rates and upcoming leave from real records', async () => {
    prisma.team.findMany.mockResolvedValue([
      {
        name: 'Platform',
        members: [
          { employeeId: 'emp-1' },
          { employeeId: 'emp-2' },
          { employeeId: 'me' },
        ],
      },
    ]);
    prisma.employee.findMany
      .mockResolvedValueOnce([{ id: 'emp-2' }])
      .mockResolvedValueOnce(
        ['emp-1', 'emp-2'].map((id, index) => ({
          id,
          employeeCode: `BW-${index + 1}`,
          firstName: index === 0 ? 'Arjun' : 'Priya',
          lastName: index === 0 ? 'Mehta' : 'Raman',
          displayName: null,
          profilePhotoUrl: null,
          joiningDate: day('2025-01-01'),
          department: null,
          designation: { name: 'Engineer' },
          user: { email: `${id}@example.com` },
          personalInfo: null,
        })),
      );
    prisma.project.findMany.mockResolvedValue([]);
    prisma.attendance.findMany.mockResolvedValue([
      {
        employeeId: 'emp-1',
        attendanceDate: day('2026-10-05'),
        checkInAt: ist('2026-10-05', '09:00'),
        status: 'PRESENT',
        workSessions: [
          {
            startedAt: ist('2026-10-05', '09:00'),
            endedAt: ist('2026-10-05', '17:00'),
            durationMinutes: 480,
          },
        ],
      },
      {
        employeeId: 'emp-1',
        attendanceDate: day('2026-10-07'),
        checkInAt: ist('2026-10-07', '10:15'),
        status: 'LATE',
        workSessions: [
          {
            startedAt: ist('2026-10-07', '10:15'),
            endedAt: null,
            durationMinutes: null,
          },
        ],
      },
    ]);
    prisma.leaveRequest.findMany.mockResolvedValue([
      {
        id: 'lv-1',
        employeeId: 'emp-2',
        startDate: day('2026-10-07'),
        endDate: day('2026-10-08'),
        durationDays: 2,
        isHalfDay: false,
        status: 'APPROVED',
        leaveType: { name: 'Casual Leave' },
      },
    ]);
    prisma.holiday.findMany.mockResolvedValue([]);
    prisma.projectMember.findMany.mockResolvedValue([]);

    const result = await service.overview('user-1');
    const [arjun, priya] = result.members;

    expect(result.weekDays).toEqual([
      '2026-10-05',
      '2026-10-06',
      '2026-10-07',
      '2026-10-08',
      '2026-10-09',
    ]);
    expect(arjun).toMatchObject({
      name: 'Arjun Mehta',
      status: 'LATE',
      inSession: true,
      week: ['P', 'A', 'L', '-', '-'],
      hoursThisWeek: 9.8,
      punctualityRate: 50,
      relation: { teams: ['Platform'], directReport: false },
    });
    expect(priya).toMatchObject({
      status: 'ON_LEAVE',
      week: ['A', 'A', 'LV', 'LV', '-'],
      relation: { directReport: true },
      nextLeave: { type: 'Casual Leave', startDate: '2026-10-07' },
    });
    expect(result.summary).toMatchObject({
      total: 2,
      working: 1,
      late: 1,
      onLeave: 1,
    });
    expect(result.upcomingLeave).toEqual([
      expect.objectContaining({ employeeName: 'Priya Raman', days: 2 }),
    ]);
    expect(result.trend.at(-1)).toMatchObject({
      label: 'W41',
      expectedDays: 5,
      attendedDays: 2,
      rate: 40,
    });
  });

  it('derives project health and progress from tasks and the timeline', async () => {
    const task = (id: string, overrides: Record<string, unknown> = {}) => ({
      id,
      title: id,
      dueDate: day('2026-10-20'),
      group: { isDone: false },
      ...overrides,
    });
    const done = (id: string) => task(id, { group: { isDone: true } });
    const project = (id: string, overrides: Record<string, unknown>) => ({
      id,
      name: id,
      projectCode: id.toUpperCase(),
      status: 'ACTIVE',
      priority: 'MEDIUM',
      startDate: day('2026-09-01'),
      endDate: day('2026-12-31'),
      client: null,
      members: [],
      tasks: [],
      ...overrides,
    });
    prisma.project.findMany.mockResolvedValue([
      project('on-track', { tasks: [task('t1'), done('d1')] }),
      project('overdue-task', {
        tasks: [task('t2', { dueDate: day('2026-10-01') }), done('d2')],
      }),
      project('behind', { tasks: [task('t3'), task('t4', { dueDate: null })] }),
      project('late', { endDate: day('2026-10-01') }),
    ]);

    const result = await service.projects('user-1');
    const byId = Object.fromEntries(
      result.projects.map((row) => [row.id, row]),
    );

    expect(byId['on-track']).toMatchObject({
      health: 'ON_TRACK',
      progress: 50,
    });
    expect(byId['overdue-task']).toMatchObject({
      health: 'AT_RISK',
      healthReason: '1 task overdue',
      tasks: { total: 2, open: 1, overdue: 1 },
    });
    expect(byId.behind).toMatchObject({ health: 'AT_RISK', progress: 0 });
    expect(byId.late).toMatchObject({ health: 'DELAYED', progress: null });
    // Open tasks with a due date, soonest first; done and undated ones are left out.
    expect(result.upcomingTasks.map((task) => task.id)).toEqual([
      't2',
      't1',
      't3',
    ]);
    expect(result.summary).toMatchObject({
      activeProjects: 4,
      needAttention: 3,
      openTasks: 4,
      overdueTasks: 1,
    });
  });

  describe('project health boundaries', () => {
    // Today is 7 October 2026. Half the tasks are done in every case.
    const health = async (overrides: Record<string, unknown>) => {
      const task = (id: string, isDone: boolean) => ({
        id,
        title: id,
        dueDate: null,
        group: { isDone },
      });
      prisma.team.findMany.mockResolvedValue([]);
      prisma.employee.findMany.mockResolvedValue([]);
      prisma.project.findMany.mockResolvedValue([
        {
          id: 'p',
          name: 'p',
          projectCode: 'P',
          status: 'ACTIVE',
          priority: 'MEDIUM',
          startDate: day('2026-08-08'),
          endDate: day('2026-11-16'),
          client: null,
          members: [],
          tasks: [task('open', false), task('done', true)],
          ...overrides,
        },
      ]);
      const [row] = (await service.projects('user-1')).projects;
      return [row.health, row.healthReason];
    };

    it('stays on track while work trails the clock by ten points', async () => {
      // 60 of 100 days gone, 50% done.
      await expect(health({})).resolves.toEqual(['ON_TRACK', 'On track']);
    });

    it('is at risk from the eleventh point', async () => {
      await expect(
        health({
          startDate: day('2026-08-07'),
          endDate: day('2026-11-15'),
        }),
      ).resolves.toEqual(['AT_RISK', 'Behind schedule by 11%']);
    });

    it('is not delayed on its end date, only after it', async () => {
      const [onTheDay] = await health({
        status: 'ACTIVE',
        startDate: null,
        endDate: day('2026-10-07'),
      });
      expect(onTheDay).toBe('ON_TRACK');
      await expect(health({ endDate: day('2026-10-06') })).resolves.toEqual([
        'DELAYED',
        'Past its end date',
      ]);
    });

    it('reports on hold as at risk, and completed as completed even when late', async () => {
      await expect(health({ status: 'ON_HOLD' })).resolves.toEqual([
        'AT_RISK',
        'On hold',
      ]);
      await expect(
        health({ status: 'COMPLETED', endDate: day('2026-10-01') }),
      ).resolves.toEqual(['COMPLETED', 'Completed']);
    });
  });
});
