import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface Range {
  from?: string;
  to?: string;
}

@Injectable()
export class CalendarService {
  constructor(private readonly prisma: PrismaService) {}

  /** Birthdays of current employees as month/day only — the birth year is not exposed. */
  async getBirthdays() {
    const rows = await this.prisma.employeePersonalInfo.findMany({
      where: {
        dateOfBirth: { not: null },
        employee: { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
      },
      select: {
        dateOfBirth: true,
        employee: {
          select: { id: true, firstName: true, lastName: true, displayName: true },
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

  async getCombined(range: Range) {
    const dateFilter = this.buildDateFilter(range);

    const [holidays, leaves, events] = await Promise.all([
      this.prisma.holiday.findMany({
        where: { isActive: true, holidayDate: dateFilter },
        orderBy: { holidayDate: 'asc' },
      }),
      this.prisma.leaveRequest.findMany({
        where: { status: 'APPROVED', startDate: dateFilter },
        include: { employee: true, leaveType: true },
        orderBy: { startDate: 'asc' },
      }),
      this.prisma.event.findMany({
        where: { isActive: true, startAt: dateFilter },
        orderBy: { startAt: 'asc' },
      }),
    ]);

    return { holidays, leaves, events };
  }

  async getForEmployee(employeeId: string, range: Range) {
    const dateFilter = this.buildDateFilter(range);

    const [holidays, leaves, events] = await Promise.all([
      this.prisma.holiday.findMany({
        where: { isActive: true, holidayDate: dateFilter },
        orderBy: { holidayDate: 'asc' },
      }),
      this.prisma.leaveRequest.findMany({
        where: { employeeId, status: 'APPROVED', startDate: dateFilter },
        include: { leaveType: true },
        orderBy: { startDate: 'asc' },
      }),
      this.prisma.event.findMany({
        where: {
          isActive: true,
          startAt: dateFilter,
          attendees: { some: { employeeId } },
        },
        orderBy: { startAt: 'asc' },
      }),
    ]);

    return { holidays, leaves, events };
  }

  private buildDateFilter(range: Range) {
    if (!range.from && !range.to) {
      return undefined;
    }
    return {
      gte: range.from ? new Date(range.from) : undefined,
      lte: range.to ? new Date(range.to) : undefined,
    };
  }
}
