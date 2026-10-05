import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import {
  addDays,
  dateToKey,
  daysBetween,
  keyToDate,
} from '../common/calendar-days';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { MyTeamService } from '../my-team/my-team.service';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';

export const LEAVE_READ_ALL_PERMISSION = 'attendance:read-all';

const MAX_RANGE_DAYS = 400;

interface Range {
  from?: string;
  to?: string;
}

type LeaveScope = { all: true } | { all: false; employeeIds: string[] };

const LEAVE_SELECT = {
  id: true,
  startDate: true,
  endDate: true,
  durationDays: true,
  isHalfDay: true,
  halfDayType: true,
  leaveType: { select: { name: true, code: true } },
  employee: {
    select: {
      id: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
    },
  },
} satisfies Prisma.LeaveRequestSelect;

type LeaveRow = Prisma.LeaveRequestGetPayload<{ select: typeof LEAVE_SELECT }>;

const toLeave = (leave: LeaveRow) => ({
  id: leave.id,
  employeeId: leave.employee.id,
  employeeCode: leave.employee.employeeCode,
  employeeName:
    leave.employee.displayName ??
    [leave.employee.firstName, leave.employee.lastName]
      .filter(Boolean)
      .join(' '),
  leaveType: leave.leaveType.name,
  leaveTypeCode: leave.leaveType.code,
  startDate: dateToKey(leave.startDate),
  endDate: dateToKey(leave.endDate),
  days: Number(leave.durationDays),
  isHalfDay: leave.isHalfDay,
  halfDayType: leave.halfDayType,
});

@Injectable()
export class CalendarService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbac: RbacService,
    private readonly myTeam: MyTeamService,
  ) {}

  async getBirthdays() {
    const rows = await this.prisma.employeePersonalInfo.findMany({
      where: {
        dateOfBirth: { not: null },
        employee: { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
      },
      select: {
        dateOfBirth: true,
        employee: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            displayName: true,
          },
        },
      },
    });
    return rows.map(({ dateOfBirth, employee }) => ({
      employeeId: employee.id,
      name:
        employee.displayName ??
        [employee.firstName, employee.lastName].filter(Boolean).join(' '),
      month: dateOfBirth!.getUTCMonth() + 1,
      day: dateOfBirth!.getUTCDate(),
    }));
  }

  async getCombined(userId: string, range: Range) {
    const { from, to } = this.resolveRange(range);
    const scope = await this.leaveScope(userId);

    const [holidays, events, leaves] = await Promise.all([
      this.holidays(from, to),
      this.events(from, to),
      this.leaves(
        from,
        to,
        scope.all ? {} : { employeeId: { in: scope.employeeIds } },
      ),
    ]);

    return {
      from,
      to,
      leaveScope: scope.all ? 'COMPANY' : 'TEAM',
      holidays,
      events,
      leaves,
    };
  }

  async getForEmployee(userId: string, employeeId: string, range: Range) {
    const { from, to } = this.resolveRange(range);
    const scope = await this.leaveScope(userId);
    if (!scope.all && !scope.employeeIds.includes(employeeId)) {
      throw new ForbiddenException(
        'You can only view the calendar of yourself or your team',
      );
    }

    const [holidays, events, leaves] = await Promise.all([
      this.holidays(from, to),
      this.events(from, to, { attendees: { some: { employeeId } } }),
      this.leaves(from, to, { employeeId }),
    ]);

    return { from, to, holidays, events, leaves };
  }

  private holidays(from: string, to: string) {
    return this.prisma.holiday.findMany({
      where: {
        isActive: true,
        holidayDate: { gte: keyToDate(from), lte: keyToDate(to) },
      },
      orderBy: { holidayDate: 'asc' },
    });
  }

  private events(from: string, to: string, extra: Prisma.EventWhereInput = {}) {
    const windowStart = keyToDate(addDays(from, -1));
    const windowEnd = keyToDate(addDays(to, 2));
    return this.prisma.event.findMany({
      where: {
        ...extra,
        isActive: true,
        startAt: { lt: windowEnd },
        OR: [
          { endAt: { gte: windowStart } },
          { endAt: null, startAt: { gte: windowStart } },
        ],
      },
      orderBy: { startAt: 'asc' },
    });
  }

  private async leaves(
    from: string,
    to: string,
    extra: Prisma.LeaveRequestWhereInput,
  ) {
    const rows = await this.prisma.leaveRequest.findMany({
      where: {
        ...extra,
        status: 'APPROVED',
        startDate: { lte: keyToDate(to) },
        endDate: { gte: keyToDate(from) },
      },
      orderBy: { startDate: 'asc' },
      select: LEAVE_SELECT,
    });
    return rows.map(toLeave);
  }

  private async leaveScope(userId: string): Promise<LeaveScope> {
    const keys = await this.rbac.getUserPermissionKeys(userId);
    if (keys.has(LEAVE_READ_ALL_PERMISSION)) return { all: true };

    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) return { all: false, employeeIds: [] };

    const team = await this.myTeam.teamMemberIds(employee.id);
    return { all: false, employeeIds: [employee.id, ...team] };
  }

  private resolveRange(range: Range) {
    const year = toDateKey(new Date(), getCompanyTimeZone()).slice(0, 4);
    const from = range.from?.slice(0, 10) ?? `${year}-01-01`;
    const to = range.to?.slice(0, 10) ?? `${year}-12-31`;
    if (from > to) {
      throw new BadRequestException('from must be on or before to');
    }
    if (daysBetween(from, to).length > MAX_RANGE_DAYS) {
      throw new BadRequestException(
        `The calendar range can cover at most ${MAX_RANGE_DAYS} days`,
      );
    }
    return { from, to };
  }
}
