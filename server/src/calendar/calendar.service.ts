import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface Range {
  from?: string;
  to?: string;
  year?: number;
}

export function yearDateRange(year: number) {
  return {
    gte: new Date(Date.UTC(year, 0, 1)),
    lte: new Date(Date.UTC(year, 11, 31, 23, 59, 59, 999)),
  };
}

@Injectable()
export class CalendarService {
  constructor(private readonly prisma: PrismaService) {}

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
    if (range.year) {
      return yearDateRange(range.year);
    }
    if (!range.from && !range.to) {
      return undefined;
    }
    return {
      gte: range.from ? new Date(range.from) : undefined,
      lte: range.to ? new Date(range.to) : undefined,
    };
  }
}
