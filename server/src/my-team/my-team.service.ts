import { ForbiddenException, Injectable } from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { PrismaService } from '../prisma/prisma.service';
import {
  addDays,
  daysBetween,
  dateToKey,
  isExpectedDay,
  isoWeek,
  isWeekday,
  keyToDate,
  leaveDayKeys,
  weekStart,
} from '../common/calendar-days';

export type MemberStatus =
  'PRESENT' | 'LATE' | 'ON_LEAVE' | 'ABSENT' | 'NOT_CHECKED_IN' | 'OFF';

export type WeekCell = 'P' | 'L' | 'A' | 'LV' | 'H' | '-';

const ACTIVE_EMPLOYMENT = ['ACTIVE', 'ON_LEAVE'] as const;
const OPEN_PROJECT_STATUSES = ['PLANNING', 'ACTIVE', 'ON_HOLD'] as const;
const MANAGER_ROLES = ['OWNER', 'MANAGER'] as const;
const TREND_WEEKS = 6;
const RATE_WINDOW_DAYS = 30;
const UPCOMING_LEAVE_DAYS = 14;
const LOOKAHEAD_DAYS = 30;
const RECENTLY_COMPLETED_DAYS = 30;

const EMPLOYEE_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
  joiningDate: true,
  department: { select: { id: true, name: true } },
  designation: { select: { name: true } },
  user: { select: { email: true } },
  personalInfo: { select: { phone: true } },
} satisfies Prisma.EmployeeSelect;

const nameOf = (employee: {
  displayName: string | null;
  firstName: string;
  lastName: string | null;
}) =>
  employee.displayName ??
  [employee.firstName, employee.lastName].filter(Boolean).join(' ');

const percent = (part: number, whole: number) =>
  whole > 0 ? Math.round((part / whole) * 100) : null;

const minutesOf = (
  session: {
    startedAt: Date;
    endedAt: Date | null;
    durationMinutes: number | null;
  },
  now: Date,
) =>
  session.endedAt
    ? (session.durationMinutes ?? 0)
    : Math.max(
        0,
        Math.round((now.getTime() - session.startedAt.getTime()) / 60_000),
      );

interface Relation {
  teams: Set<string>;
  projects: Set<string>;
  directReport: boolean;
}

@Injectable()
export class MyTeamService {
  constructor(private readonly prisma: PrismaService) {}

  async overview(userId: string) {
    const me = await this.requireEmployeeId(userId);
    const relations = await this.teamRelations(me);
    const memberIds = [...relations.keys()];

    const timeZone = getCompanyTimeZone();
    const now = new Date();
    const today = toDateKey(now, timeZone);
    const thisWeek = weekStart(today);
    const weekDays = daysBetween(thisWeek, addDays(thisWeek, 4));
    const rateFrom = addDays(today, -(RATE_WINDOW_DAYS - 1));
    const trendFrom = addDays(thisWeek, -7 * (TREND_WEEKS - 1));
    const from = rateFrom < trendFrom ? rateFrom : trendFrom;
    const lookahead = addDays(today, LOOKAHEAD_DAYS);

    const empty = {
      generatedAt: now,
      today,
      weekDays,
      members: [],
      summary: this.summarize([]),
      trend: [],
      upcomingLeave: [],
    };
    if (memberIds.length === 0) return empty;

    const [employees, attendances, leaves, holidayRows, memberships] =
      await Promise.all([
        this.prisma.employee.findMany({
          where: {
            id: { in: memberIds },
            employmentStatus: { in: [...ACTIVE_EMPLOYMENT] },
          },
          select: EMPLOYEE_SELECT,
        }),
        this.prisma.attendance.findMany({
          where: {
            employeeId: { in: memberIds },
            attendanceDate: { gte: keyToDate(from), lte: keyToDate(today) },
          },
          select: {
            employeeId: true,
            attendanceDate: true,
            checkInAt: true,
            status: true,
            workSessions: {
              select: { startedAt: true, endedAt: true, durationMinutes: true },
            },
          },
        }),
        this.prisma.leaveRequest.findMany({
          where: {
            employeeId: { in: memberIds },
            status: { in: ['APPROVED', 'PENDING'] },
            startDate: { lte: keyToDate(lookahead) },
            endDate: { gte: keyToDate(from) },
          },
          orderBy: { startDate: 'asc' },
          select: {
            id: true,
            employeeId: true,
            startDate: true,
            endDate: true,
            durationDays: true,
            isHalfDay: true,
            status: true,
            leaveType: { select: { name: true } },
          },
        }),
        this.prisma.holiday.findMany({
          where: {
            isActive: true,
            isOptional: false,
            holidayDate: { gte: keyToDate(from), lte: keyToDate(lookahead) },
          },
          select: { holidayDate: true },
        }),
        this.prisma.projectMember.findMany({
          where: {
            employeeId: { in: memberIds },
            isActive: true,
            project: {
              isArchived: false,
              status: { in: [...OPEN_PROJECT_STATUSES] },
            },
          },
          select: {
            employeeId: true,
            project: { select: { id: true, name: true } },
          },
        }),
      ]);

    type AttendanceRow = (typeof attendances)[number];
    const holidays = new Set(
      holidayRows.map((row) => dateToKey(row.holidayDate)),
    );
    const attendanceByMember = new Map<string, Map<string, AttendanceRow>>();
    for (const row of attendances) {
      const days =
        attendanceByMember.get(row.employeeId) ??
        new Map<string, AttendanceRow>();
      days.set(dateToKey(row.attendanceDate), row);
      attendanceByMember.set(row.employeeId, days);
    }
    const leavesByMember = new Map<string, typeof leaves>();
    for (const leave of leaves) {
      const list = leavesByMember.get(leave.employeeId) ?? [];
      list.push(leave);
      leavesByMember.set(leave.employeeId, list);
    }
    const projectsByMember = new Map<string, { id: string; name: string }[]>();
    for (const membership of memberships) {
      const list = projectsByMember.get(membership.employeeId) ?? [];
      list.push(membership.project);
      projectsByMember.set(membership.employeeId, list);
    }

    const trendWeeks = Array.from({ length: TREND_WEEKS }, (_, index) =>
      addDays(trendFrom, index * 7),
    );
    const trend = trendWeeks.map((start) => ({
      weekStart: start,
      label: `W${isoWeek(start)}`,
      expectedDays: 0,
      attendedDays: 0,
    }));

    const members = employees.map((employee) => {
      const days =
        attendanceByMember.get(employee.id) ?? new Map<string, AttendanceRow>();
      const memberLeaves = leavesByMember.get(employee.id) ?? [];
      const approved = memberLeaves.filter(
        (leave) => leave.status === 'APPROVED',
      );
      const leaveDays = leaveDayKeys(approved, from, lookahead);
      const rules = {
        holidays,
        leaveDays,
        joinedOn: dateToKey(employee.joiningDate),
      };
      const attended = (key: string) => Boolean(days.get(key)?.checkInAt);

      const todayRow = days.get(today);
      const status: MemberStatus = todayRow?.checkInAt
        ? todayRow.status === 'LATE'
          ? 'LATE'
          : 'PRESENT'
        : leaveDays.has(today)
          ? 'ON_LEAVE'
          : todayRow?.status === 'ABSENT'
            ? 'ABSENT'
            : !isWeekday(today) || holidays.has(today)
              ? 'OFF'
              : 'NOT_CHECKED_IN';

      const week = weekDays.map((key): WeekCell => {
        const row = days.get(key);
        if (row?.checkInAt) return row.status === 'LATE' ? 'L' : 'P';
        if (leaveDays.has(key)) return 'LV';
        if (holidays.has(key)) return 'H';
        if (key >= today) return '-';
        return isExpectedDay(key, rules) ? 'A' : '-';
      });

      const rateDays = daysBetween(rateFrom, today).filter(
        (key) => isExpectedDay(key, rules) && (key < today || attended(key)),
      );
      const checkIns = [...days.entries()].filter(
        ([key, row]) => key >= rateFrom && row.checkInAt,
      );

      for (const bucket of trend) {
        for (const key of daysBetween(
          bucket.weekStart,
          addDays(bucket.weekStart, 4),
        )) {
          if (key > today || !isExpectedDay(key, rules)) continue;
          if (key === today && !attended(key)) continue;
          bucket.expectedDays += 1;
          if (attended(key)) bucket.attendedDays += 1;
        }
      }

      const minutesThisWeek = weekDays.reduce((sum, key) => {
        const row = days.get(key);
        return (
          sum +
          (row?.workSessions ?? []).reduce(
            (total, session) => total + minutesOf(session, now),
            0,
          )
        );
      }, 0);

      const relation = relations.get(employee.id)!;
      const nextLeave = memberLeaves.find(
        (leave) => dateToKey(leave.endDate) >= today,
      );

      return {
        id: employee.id,
        name: nameOf(employee),
        employeeCode: employee.employeeCode,
        designation: employee.designation?.name ?? null,
        department: employee.department,
        email: employee.user.email,
        phone: employee.personalInfo?.phone ?? null,
        profilePhotoUrl: employee.profilePhotoUrl,
        status,
        checkInAt: todayRow?.checkInAt ?? null,
        inSession: (todayRow?.workSessions ?? []).some(
          (session) => !session.endedAt,
        ),
        week,
        hoursThisWeek: Math.round((minutesThisWeek / 60) * 10) / 10,
        attendanceRate: percent(
          rateDays.filter((key) => attended(key)).length,
          rateDays.length,
        ),
        punctualityRate: percent(
          checkIns.filter(([, row]) => row.status !== 'LATE').length,
          checkIns.length,
        ),
        projects: projectsByMember.get(employee.id) ?? [],
        relation: {
          teams: [...relation.teams],
          projects: [...relation.projects],
          directReport: relation.directReport,
        },
        nextLeave: nextLeave
          ? {
              startDate: dateToKey(nextLeave.startDate),
              endDate: dateToKey(nextLeave.endDate),
              type: nextLeave.leaveType.name,
              status: nextLeave.status,
            }
          : null,
      };
    });

    members.sort((a, b) => a.name.localeCompare(b.name));
    const nameById = new Map(members.map((member) => [member.id, member.name]));
    const upcomingTo = addDays(today, UPCOMING_LEAVE_DAYS);

    return {
      generatedAt: now,
      today,
      weekDays,
      members,
      summary: this.summarize(members),
      trend: trend.map((bucket) => ({
        ...bucket,
        rate: percent(bucket.attendedDays, bucket.expectedDays),
      })),
      upcomingLeave: leaves
        .filter(
          (leave) =>
            nameById.has(leave.employeeId) &&
            dateToKey(leave.endDate) >= today &&
            dateToKey(leave.startDate) <= upcomingTo,
        )
        .map((leave) => ({
          id: leave.id,
          employeeId: leave.employeeId,
          employeeName: nameById.get(leave.employeeId)!,
          type: leave.leaveType.name,
          startDate: dateToKey(leave.startDate),
          endDate: dateToKey(leave.endDate),
          days: Number(leave.durationDays),
          isHalfDay: leave.isHalfDay,
          status: leave.status,
        })),
    };
  }

  async projects(userId: string) {
    const me = await this.requireEmployeeId(userId);
    const timeZone = getCompanyTimeZone();
    const today = toDateKey(new Date(), timeZone);
    const recentCutoff = keyToDate(addDays(today, -RECENTLY_COMPLETED_DAYS));

    const projects = await this.prisma.project.findMany({
      where: {
        isArchived: false,
        AND: [
          { OR: this.managedBy(me) },
          {
            OR: [
              { status: { in: [...OPEN_PROJECT_STATUSES] } },
              { status: 'COMPLETED', updatedAt: { gte: recentCutoff } },
            ],
          },
        ],
      },
      orderBy: [{ endDate: { sort: 'asc', nulls: 'last' } }, { name: 'asc' }],
      select: {
        id: true,
        name: true,
        projectCode: true,
        status: true,
        priority: true,
        startDate: true,
        endDate: true,
        client: { select: { name: true } },
        members: {
          where: { isActive: true },
          select: {
            employee: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                displayName: true,
              },
            },
          },
        },
        targets: {
          select: {
            id: true,
            title: true,
            targetValue: true,
            currentValue: true,
            unit: true,
            dueDate: true,
            status: true,
          },
        },
      },
    });

    const lookahead = addDays(today, LOOKAHEAD_DAYS);
    const weekAhead = addDays(today, 7);
    const milestones: Array<{
      id: string;
      title: string;
      project: { id: string; name: string };
      dueDate: string;
      status: string;
      progress: number;
      currentValue: number;
      targetValue: number;
      unit: string | null;
    }> = [];

    const rows = projects.map((project) => {
      const targets = project.targets.map((target) => {
        const targetValue = Number(target.targetValue);
        const currentValue = Number(target.currentValue);
        const progress =
          target.status === 'COMPLETED'
            ? 100
            : targetValue > 0
              ? Math.min(100, Math.round((currentValue / targetValue) * 100))
              : 0;
        const dueDate = target.dueDate ? dateToKey(target.dueDate) : null;
        return { ...target, targetValue, currentValue, progress, dueDate };
      });

      for (const target of targets) {
        if (
          target.status !== 'COMPLETED' &&
          target.dueDate &&
          target.dueDate <= lookahead
        ) {
          milestones.push({
            id: target.id,
            title: target.title,
            project: { id: project.id, name: project.name },
            dueDate: target.dueDate,
            status: target.status,
            progress: target.progress,
            currentValue: target.currentValue,
            targetValue: target.targetValue,
            unit: target.unit,
          });
        }
      }

      const open = targets.filter((target) => target.status !== 'COMPLETED');
      const overdue = open.filter(
        (target) => target.dueDate && target.dueDate < today,
      );
      const atRisk = open.filter((target) => target.status === 'AT_RISK');
      const progress =
        project.status === 'COMPLETED'
          ? 100
          : targets.length > 0
            ? Math.round(
                targets.reduce((sum, target) => sum + target.progress, 0) /
                  targets.length,
              )
            : null;

      const start = project.startDate ? dateToKey(project.startDate) : null;
      const end = project.endDate ? dateToKey(project.endDate) : null;
      const elapsed =
        start && end && end > start
          ? Math.max(
              0,
              Math.min(
                100,
                Math.round(
                  ((keyToDate(today).getTime() - keyToDate(start).getTime()) /
                    (keyToDate(end).getTime() - keyToDate(start).getTime())) *
                    100,
                ),
              ),
            )
          : null;

      const { health, healthReason } =
        project.status === 'COMPLETED'
          ? { health: 'COMPLETED' as const, healthReason: 'Completed' }
          : end && end < today
            ? { health: 'DELAYED' as const, healthReason: 'Past its end date' }
            : overdue.length > 0
              ? {
                  health: 'DELAYED' as const,
                  healthReason: `${overdue.length} target${overdue.length === 1 ? '' : 's'} overdue`,
                }
              : project.status === 'ON_HOLD'
                ? { health: 'AT_RISK' as const, healthReason: 'On hold' }
                : atRisk.length > 0
                  ? {
                      health: 'AT_RISK' as const,
                      healthReason: `${atRisk.length} target${atRisk.length === 1 ? '' : 's'} at risk`,
                    }
                  : progress !== null &&
                      elapsed !== null &&
                      elapsed - progress > 10
                    ? {
                        health: 'AT_RISK' as const,
                        healthReason: `Behind schedule by ${elapsed - progress}%`,
                      }
                    : { health: 'ON_TRACK' as const, healthReason: 'On track' };

      return {
        id: project.id,
        name: project.name,
        projectCode: project.projectCode,
        client: project.client?.name ?? null,
        status: project.status,
        priority: project.priority,
        startDate: start,
        endDate: end,
        health,
        healthReason,
        progress,
        timeElapsed: elapsed,
        members: project.members.map((member) => ({
          id: member.employee.id,
          name: nameOf(member.employee),
        })),
        targets: {
          total: targets.length,
          open: open.length,
          atRisk: atRisk.length,
          overdue: overdue.length,
        },
      };
    });

    const active = rows.filter((row) => row.status !== 'COMPLETED');
    milestones.sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    return {
      today,
      projects: rows,
      milestones,
      summary: {
        activeProjects: active.length,
        needAttention: active.filter((row) => row.health !== 'ON_TRACK').length,
        openTargets: active.reduce((sum, row) => sum + row.targets.open, 0),
        targetsDueThisWeek: milestones.filter(
          (milestone) =>
            milestone.dueDate >= today && milestone.dueDate <= weekAhead,
        ).length,
        overdueTargets: milestones.filter(
          (milestone) => milestone.dueDate < today,
        ).length,
      },
    };
  }

  private summarize(
    members: Array<{
      status: MemberStatus;
      attendanceRate: number | null;
      punctualityRate: number | null;
      hoursThisWeek: number;
    }>,
  ) {
    const count = (status: MemberStatus) =>
      members.filter((member) => member.status === status).length;
    const average = (values: Array<number | null>) => {
      const known = values.filter((value): value is number => value !== null);
      return known.length > 0
        ? Math.round(
            known.reduce((sum, value) => sum + value, 0) / known.length,
          )
        : null;
    };
    return {
      total: members.length,
      working: count('PRESENT') + count('LATE'),
      late: count('LATE'),
      onLeave: count('ON_LEAVE'),
      absent: count('ABSENT'),
      notCheckedIn: count('NOT_CHECKED_IN'),
      off: count('OFF'),
      averageAttendanceRate: average(
        members.map((member) => member.attendanceRate),
      ),
      averagePunctualityRate: average(
        members.map((member) => member.punctualityRate),
      ),
      hoursThisWeek:
        Math.round(
          members.reduce((sum, member) => sum + member.hoursThisWeek, 0) * 10,
        ) / 10,
    };
  }

  private managedBy(employeeId: string): Prisma.ProjectWhereInput[] {
    return [
      { ownerId: employeeId },
      {
        members: {
          some: {
            employeeId,
            isActive: true,
            role: { in: [...MANAGER_ROLES] },
          },
        },
      },
    ];
  }

  async teamMemberIds(employeeId: string) {
    return [...(await this.teamRelations(employeeId)).keys()];
  }

  private async teamRelations(me: string) {
    const relations = new Map<string, Relation>();
    const relationFor = (employeeId: string) => {
      const existing = relations.get(employeeId);
      if (existing) return existing;
      const created: Relation = {
        teams: new Set(),
        projects: new Set(),
        directReport: false,
      };
      relations.set(employeeId, created);
      return created;
    };

    const [teams, reports, projects] = await Promise.all([
      this.prisma.team.findMany({
        where: { teamLeaderId: me, isActive: true },
        select: {
          name: true,
          members: { where: { isActive: true }, select: { employeeId: true } },
        },
      }),
      this.prisma.employee.findMany({
        where: { reportingManagerId: me },
        select: { id: true },
      }),
      this.prisma.project.findMany({
        where: {
          isArchived: false,
          status: { in: [...OPEN_PROJECT_STATUSES] },
          OR: this.managedBy(me),
        },
        select: {
          name: true,
          members: { where: { isActive: true }, select: { employeeId: true } },
        },
      }),
    ]);

    for (const team of teams) {
      for (const member of team.members)
        relationFor(member.employeeId).teams.add(team.name);
    }
    for (const report of reports) relationFor(report.id).directReport = true;
    for (const project of projects) {
      for (const member of project.members)
        relationFor(member.employeeId).projects.add(project.name);
    }
    relations.delete(me);
    return relations;
  }

  private async requireEmployeeId(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }
    return employee.id;
  }
}
