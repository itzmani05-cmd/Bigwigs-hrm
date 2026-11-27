import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const pct = (part: number, whole: number) =>
  whole ? Math.round((part / whole) * 1000) / 10 : 0;

@Injectable()
export class WorkforceAnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  /** Headcount and movement over the last `months` months. */
  async headcount(months = 12) {
    const employees = await this.prisma.employee.findMany({
      select: {
        joiningDate: true,
        exitDate: true,
        employmentType: true,
        employmentStatus: true,
        department: { select: { name: true } },
      },
    });

    const now = new Date();
    const window = Array.from({ length: months }, (_, i) => {
      const d = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (months - 1 - i), 1),
      );
      return {
        start: d,
        end: new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)),
        label: d.toLocaleString('en-US', {
          month: 'short',
          year: '2-digit',
          timeZone: 'UTC',
        }),
      };
    });

    const trend = window.map((w) => {
      const joiners = employees.filter(
        (e) => e.joiningDate >= w.start && e.joiningDate < w.end,
      ).length;
      const leavers = employees.filter(
        (e) => e.exitDate && e.exitDate >= w.start && e.exitDate < w.end,
      ).length;
      const headcount = employees.filter(
        (e) => e.joiningDate < w.end && (!e.exitDate || e.exitDate >= w.end),
      ).length;
      const opening = employees.filter(
        (e) =>
          e.joiningDate < w.start && (!e.exitDate || e.exitDate >= w.start),
      ).length;
      const average = (opening + headcount) / 2;
      return {
        label: w.label,
        joiners,
        leavers,
        headcount,
        attritionRate: pct(leavers, average),
      };
    });

    // Someone serving their notice (exit date still ahead) is still on the team.
    const current = employees.filter(
      (e) =>
        e.employmentStatus !== 'TERMINATED' &&
        (!e.exitDate || e.exitDate > now),
    );
    const count = (pick: (e: (typeof employees)[number]) => string) => {
      const map = new Map<string, number>();
      for (const e of current) map.set(pick(e), (map.get(pick(e)) ?? 0) + 1);
      return [...map]
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);
    };

    const yearStart = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
    const exitsThisYear = employees.filter(
      (e) => e.exitDate && e.exitDate >= yearStart,
    ).length;
    const last = trend[trend.length - 1];
    return {
      summary: {
        headcount: current.length,
        joinersThisMonth: last?.joiners ?? 0,
        leaversThisMonth: last?.leavers ?? 0,
        exitsThisYear,
        attritionRateThisMonth: last?.attritionRate ?? 0,
        attritionRateYear: pct(
          exitsThisYear,
          Math.max(current.length + exitsThisYear / 2, 1),
        ),
      },
      trend,
      byDepartment: count((e) => e.department?.name ?? 'No department'),
      byType: count((e) =>
        (e.employmentType ?? 'UNSPECIFIED')
          .toLowerCase()
          .replace(/_/g, ' ')
          .replace(/^\w/, (c) => c.toUpperCase()),
      ),
      byStatus: count((e) =>
        e.employmentStatus
          .toLowerCase()
          .replace(/_/g, ' ')
          .replace(/^\w/, (c) => c.toUpperCase()),
      ),
    };
  }
}
