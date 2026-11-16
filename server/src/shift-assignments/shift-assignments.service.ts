import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { Prisma, type Shift } from '../../generated/prisma/client';
import { getCompanyTimeZone, toDateKey } from '../common/timezone.util';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import {
  planAssignment,
  rotationSegments,
  type AssignmentRange,
} from './assignment-plan';
import type { AssignShiftDto } from './dto/assign-shift.dto';

const DAY_MS = 86_400_000;
const HOUR_MS = 60 * 60_000;

const dbDate = (key: string) => new Date(`${key}T00:00:00.000Z`);
const dateKey = (date: Date) => date.toISOString().slice(0, 10);
const nextDay = (key: string) =>
  dateKey(new Date(dbDate(key).getTime() + DAY_MS));
const prevDay = (key: string) =>
  dateKey(new Date(dbDate(key).getTime() - DAY_MS));

const toRange = (row: {
  id: string;
  shiftId: string;
  effectiveFrom: Date;
  effectiveTo: Date | null;
}): AssignmentRange => ({
  id: row.id,
  shiftId: row.shiftId,
  from: dateKey(row.effectiveFrom),
  to: row.effectiveTo ? dateKey(row.effectiveTo) : null,
});

export interface BulkResult {
  employeeId: string;
  ok: boolean;
  error?: string;
}

const errorMessage = (error: unknown) => {
  if (error instanceof Error) {
    const response = (error as { response?: { message?: unknown } }).response;
    const message = response?.message;
    return Array.isArray(message)
      ? message.join(', ')
      : typeof message === 'string'
        ? message
        : error.message;
  }
  return 'Something went wrong';
};

const SERIALIZABLE = {
  isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
};

/**
 * Postgres aborts one of two conflicting SERIALIZABLE transactions. Prisma
 * reports that as P2034 mid-transaction, but as a raw driver-adapter error
 * ("TransactionWriteConflict") when it surfaces at COMMIT.
 */
const isWriteConflict = (error: unknown) =>
  (error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2034') ||
  (error instanceof Error &&
    (error.name === 'DriverAdapterError' ||
      error.constructor?.name === 'DriverAdapterError') &&
    /TransactionWriteConflict|serializ/i.test(error.message));

/**
 * Runs a SERIALIZABLE transaction, retrying when Postgres aborts it because a
 * concurrent one touched the same rows (that is the database doing its job,
 * not a failure). If it still cannot get through, answer 409 so the caller can
 * retry, instead of leaking a 500.
 */
async function serializable<T>(
  prisma: PrismaService,
  work: (tx: Prisma.TransactionClient) => Promise<T>,
): Promise<T> {
  const attempts = 6;
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await prisma.$transaction(work, SERIALIZABLE);
    } catch (error) {
      if (!isWriteConflict(error)) throw error;
      if (attempt >= attempts) {
        throw new ConflictException(
          'The schedule was changed at the same time by someone else. Please try again.',
        );
      }
      await new Promise((resolve) =>
        setTimeout(resolve, 20 * attempt + Math.random() * 40),
      );
    }
  }
}

@Injectable()
export class ShiftAssignmentsService
  implements OnApplicationBootstrap, OnModuleDestroy
{
  private readonly logger = new Logger(ShiftAssignmentsService.name);
  private interval?: NodeJS.Timeout;
  private kickoff?: NodeJS.Timeout;

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  onApplicationBootstrap() {
    if (process.env.NODE_ENV === 'test') return;
    const run = () => {
      void this.syncAll()
        .then(() => this.sendReminders())
        .catch((error: unknown) =>
          this.logger.error(
            'Shift sync or reminders failed',
            error instanceof Error ? error.stack : String(error),
          ),
        );
    };
    this.kickoff = setTimeout(run, 30_000);
    this.interval = setInterval(run, HOUR_MS);
    this.kickoff.unref();
    this.interval.unref();
  }

  onModuleDestroy() {
    if (this.kickoff) clearTimeout(this.kickoff);
    if (this.interval) clearInterval(this.interval);
  }

  /**
   * The shift an employee works on `day`. Employees with no assignment
   * history at all (created before assignments existed) fall back to the
   * shift on their record.
   */
  async shiftOn(employeeId: string, day: string): Promise<Shift | null> {
    const map = await this.shiftsOn([employeeId], day);
    return map.get(employeeId) ?? null;
  }

  /** Same as `shiftOn` for many employees at once. */
  async shiftsOn(
    employeeIds: string[],
    day: string,
  ): Promise<Map<string, Shift | null>> {
    const result = new Map<string, Shift | null>();
    if (!employeeIds.length) return result;

    const covering = await this.prisma.employeeShiftAssignment.findMany({
      where: {
        employeeId: { in: employeeIds },
        effectiveFrom: { lte: dbDate(day) },
        OR: [{ effectiveTo: null }, { effectiveTo: { gte: dbDate(day) } }],
      },
      include: { shift: true },
    });
    for (const row of covering) result.set(row.employeeId, row.shift);

    const missing = employeeIds.filter((id) => !result.has(id));
    if (missing.length) {
      const withHistory = new Set(
        (
          await this.prisma.employeeShiftAssignment.groupBy({
            by: ['employeeId'],
            where: { employeeId: { in: missing } },
            orderBy: { employeeId: 'asc' },
          })
        ).map((row) => row.employeeId),
      );
      const legacy = missing.filter((id) => !withHistory.has(id));
      if (legacy.length) {
        const employees = await this.prisma.employee.findMany({
          where: { id: { in: legacy } },
          select: { id: true, shift: true },
        });
        for (const employee of employees) {
          result.set(employee.id, employee.shift);
        }
      }
    }
    for (const id of employeeIds) if (!result.has(id)) result.set(id, null);
    return result;
  }

  /** The signed-in employee's current and upcoming shifts. */
  async mySchedule(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) return [];
    const today = dbDate(this.today());
    const rows = await this.prisma.employeeShiftAssignment.findMany({
      where: {
        employeeId: employee.id,
        OR: [{ effectiveTo: null }, { effectiveTo: { gte: today } }],
      },
      orderBy: { effectiveFrom: 'asc' },
      take: 20,
      include: {
        shift: {
          select: {
            id: true,
            name: true,
            code: true,
            startTime: true,
            endTime: true,
            isOvernight: true,
          },
        },
      },
    });
    return rows.map((row) => ({
      id: row.id,
      shift: row.shift,
      effectiveFrom: dateKey(row.effectiveFrom),
      effectiveTo: row.effectiveTo ? dateKey(row.effectiveTo) : null,
    }));
  }

  /** Ids of the employees assigned to `shiftId` on `day`. */
  async employeeIdsOnShift(shiftId: string, day: string): Promise<string[]> {
    const covering = await this.prisma.employeeShiftAssignment.findMany({
      where: {
        shiftId,
        effectiveFrom: { lte: dbDate(day) },
        OR: [{ effectiveTo: null }, { effectiveTo: { gte: dbDate(day) } }],
      },
      select: { employeeId: true },
    });
    // Employees that predate assignments are still on the shift on their record.
    const legacy = await this.prisma.employee.findMany({
      where: { shiftId, shiftAssignments: { none: {} } },
      select: { id: true },
    });
    return [
      ...new Set([
        ...covering.map((r) => r.employeeId),
        ...legacy.map((r) => r.id),
      ]),
    ];
  }

  async history(employeeId: string) {
    await this.requireEmployee(employeeId);
    const rows = await this.prisma.employeeShiftAssignment.findMany({
      where: { employeeId },
      orderBy: { effectiveFrom: 'desc' },
      include: {
        shift: {
          select: {
            id: true,
            name: true,
            code: true,
            startTime: true,
            endTime: true,
            isOvernight: true,
          },
        },
      },
    });

    const creatorIds = [
      ...new Set(
        rows.map((r) => r.createdBy).filter((id): id is string => !!id),
      ),
    ];
    const creators = creatorIds.length
      ? await this.prisma.user.findMany({
          where: { id: { in: creatorIds } },
          select: { id: true, email: true },
        })
      : [];
    const emailById = new Map(creators.map((u) => [u.id, u.email]));
    const today = this.today();

    return rows.map((row) => {
      const range = toRange(row);
      return {
        id: row.id,
        shift: row.shift,
        effectiveFrom: range.from,
        effectiveTo: range.to,
        reason: row.reason,
        createdAt: row.createdAt,
        createdByEmail: row.createdBy
          ? (emailById.get(row.createdBy) ?? null)
          : null,
        status:
          range.from > today
            ? 'UPCOMING'
            : range.to !== null && range.to < today
              ? 'PAST'
              : 'CURRENT',
        canCancel: range.from > today,
      };
    });
  }

  async assign(
    employeeId: string,
    dto: AssignShiftDto,
    actorId: string | null,
    options: { allowPast?: boolean; notify?: boolean } = {},
  ) {
    const created = await serializable(this.prisma, (tx) =>
      this.assignWithin(tx, employeeId, dto, actorId, options),
    );
    await this.syncCurrent(employeeId);
    if (options.notify !== false) {
      await this.notifyScheduled(employeeId, dto);
    }
    return created;
  }

  /**
   * The assignment itself, inside the caller's transaction so several people
   * (a swap) can change together or not at all.
   */
  async assignWithin(
    tx: Prisma.TransactionClient,
    employeeId: string,
    dto: AssignShiftDto,
    actorId: string | null,
    options: { allowPast?: boolean } = {},
  ) {
    const from = dto.effectiveFrom.slice(0, 10);
    const to = dto.effectiveTo ? dto.effectiveTo.slice(0, 10) : null;
    if (!options.allowPast && from < this.today()) {
      throw new BadRequestException(
        'A shift change cannot start in the past, because attendance for those days is already recorded',
      );
    }

    const employee = await tx.employee.findUnique({
      where: { id: employeeId },
      select: { id: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
    const shift = await tx.shift.findUnique({ where: { id: dto.shiftId } });
    if (!shift) throw new NotFoundException('Shift not found');
    if (!shift.isActive) {
      throw new BadRequestException('That shift is not active');
    }

    const existing = (
      await tx.employeeShiftAssignment.findMany({ where: { employeeId } })
    ).map(toRange);
    const plan = planAssignment(existing, { shiftId: dto.shiftId, from, to });

    for (const row of plan.shorten) {
      await tx.employeeShiftAssignment.update({
        where: { id: row.id },
        data: { effectiveTo: dbDate(row.to) },
      });
    }
    if (plan.remove.length) {
      await tx.employeeShiftAssignment.deleteMany({
        where: { id: { in: plan.remove } },
      });
    }

    let first: { id: string } | undefined;
    for (const row of plan.create) {
      const isNew = row === plan.create[0];
      const made = await tx.employeeShiftAssignment.create({
        data: {
          employeeId,
          shiftId: row.shiftId,
          effectiveFrom: dbDate(row.from),
          effectiveTo: row.to ? dbDate(row.to) : null,
          reason: isNew ? dto.reason : 'Resumes after a temporary shift change',
          createdBy: actorId,
        },
      });
      if (isNew) first = made;
    }
    return first;
  }

  /** Runs several assignment changes as one all-or-nothing transaction. */
  runTogether<T>(work: (tx: Prisma.TransactionClient) => Promise<T>) {
    return serializable(this.prisma, work);
  }

  /** Assigns one shift to many employees; each succeeds or fails on its own. */
  async assignMany(
    employeeIds: string[],
    dto: AssignShiftDto,
    actorId: string | null,
  ) {
    const results: BulkResult[] = [];
    for (const employeeId of [...new Set(employeeIds)]) {
      try {
        await this.assign(employeeId, dto, actorId);
        results.push({ employeeId, ok: true });
      } catch (error) {
        results.push({ employeeId, ok: false, error: errorMessage(error) });
      }
    }
    return results;
  }

  /**
   * Lays a rotation out over the coming weeks for each employee. Consecutive
   * weeks on the same shift become one assignment, and whatever the employee
   * normally works resumes after the last week.
   */
  async applyRotation(
    rotationId: string,
    options: {
      employeeIds: string[];
      startDate: string;
      weeks: number;
      startWeek: number;
    },
    actorId: string | null,
  ) {
    const rotation = await this.prisma.shiftRotation.findUnique({
      where: { id: rotationId },
      include: { weeks: { orderBy: { weekIndex: 'asc' } } },
    });
    if (!rotation) throw new NotFoundException('Rotation not found');
    if (!rotation.isActive) {
      throw new BadRequestException('That rotation is not active');
    }
    const cycle = rotation.weeks.map((week) => week.shiftId);
    const segments = rotationSegments(cycle, {
      startDate: options.startDate.slice(0, 10),
      weeks: options.weeks,
      startWeek: options.startWeek,
    });

    const results: BulkResult[] = [];
    for (const employeeId of [...new Set(options.employeeIds)]) {
      try {
        await serializable(this.prisma, async (tx) => {
          for (const segment of segments) {
            await this.assignWithin(
              tx,
              employeeId,
              {
                shiftId: segment.shiftId,
                effectiveFrom: segment.from,
                effectiveTo: segment.to,
                reason: `Rotation: ${rotation.name}`,
              },
              actorId,
            );
          }
        });
        await this.syncCurrent(employeeId);
        await this.notifyEmployee(employeeId, {
          title: 'Your shift schedule changed',
          body: `${rotation.name} rotation scheduled from ${segments[0].from} to ${segments[segments.length - 1].to}.`,
        });
        results.push({ employeeId, ok: true });
      } catch (error) {
        results.push({ employeeId, ok: false, error: errorMessage(error) });
      }
    }
    return results;
  }

  /**
   * The one shift an employee works for the whole of `from`..`to`; throws when
   * it changes part-way (a swap must trade like for like).
   */
  async uniformShift(
    employeeId: string,
    from: string,
    to: string,
  ): Promise<Shift> {
    const first = await this.shiftOn(employeeId, from);
    if (!first) {
      throw new ConflictException('An employee in this request has no shift');
    }
    const rows = await this.prisma.employeeShiftAssignment.findMany({
      where: {
        employeeId,
        effectiveFrom: { lte: dbDate(to) },
        OR: [{ effectiveTo: null }, { effectiveTo: { gte: dbDate(from) } }],
      },
    });
    const ranges = rows.map(toRange);
    if (ranges.some((r) => r.shiftId !== first.id)) {
      throw new ConflictException(
        'An employee in this request changes shift during these dates, so the swap would not be like for like',
      );
    }
    return first;
  }

  /** Tells an employee about a scheduled shift change (never throws). */
  async notifyScheduled(employeeId: string, dto: AssignShiftDto) {
    const shift = await this.prisma.shift.findUnique({
      where: { id: dto.shiftId },
      select: { name: true },
    });
    const from = dto.effectiveFrom.slice(0, 10);
    const to = dto.effectiveTo?.slice(0, 10);
    await this.notifyEmployee(employeeId, {
      title: 'Your shift schedule changed',
      body: `${shift?.name ?? 'A new shift'} from ${from}${to ? ` to ${to}` : ' until further notice'}.`,
    });
  }

  async notifyEmployee(
    employeeId: string,
    message: { title: string; body: string },
  ) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { userId: true },
    });
    await this.notifications.notify([employee?.userId], {
      type: 'SHIFT_CHANGED',
      title: message.title,
      body: message.body,
      link: '/attendance/shifts',
      entityType: 'Employee',
      entityId: employeeId,
    });
  }

  /**
   * The day before a different shift starts, tells the employee. Runs with the
   * hourly sync; each assignment is reminded at most once.
   */
  async sendReminders() {
    const today = this.today();
    const due = await this.prisma.employeeShiftAssignment.findMany({
      where: {
        reminderSentAt: null,
        effectiveFrom: {
          gt: dbDate(today),
          lte: dbDate(nextDay(today)),
        },
      },
      include: { shift: { select: { name: true } } },
    });
    let sent = 0;
    for (const row of due) {
      const from = dateKey(row.effectiveFrom);
      const before = await this.shiftOn(row.employeeId, prevDay(from));
      if (before?.id !== row.shiftId) {
        await this.notifyEmployee(row.employeeId, {
          title: 'Shift change tomorrow',
          body: `You work ${row.shift.name} from ${from}${
            row.effectiveTo ? ` to ${dateKey(row.effectiveTo)}` : ''
          }.`,
        });
        sent += 1;
      }
      await this.prisma.employeeShiftAssignment.update({
        where: { id: row.id },
        data: { reminderSentAt: new Date() },
      });
    }
    if (sent) this.logger.log(`Sent ${sent} shift change reminders`);
    return sent;
  }

  /** Cancels a change that has not started yet and closes the gap it leaves. */
  async cancel(id: string) {
    const row = await this.prisma.employeeShiftAssignment.findUnique({
      where: { id },
    });
    if (!row) throw new NotFoundException('Shift assignment not found');
    const range = toRange(row);
    if (range.from <= this.today()) {
      throw new ConflictException(
        'Only a change that has not started yet can be cancelled',
      );
    }

    await serializable(this.prisma, async (tx) => {
      await tx.employeeShiftAssignment.delete({ where: { id } });
      const rows = (
        await tx.employeeShiftAssignment.findMany({
          where: { employeeId: row.employeeId },
        })
      ).map(toRange);
      const previous = rows.find(
        (r) => r.to !== null && nextDay(r.to) === range.from,
      );
      if (!previous) return;

      let newTo = range.to;
      const following = newTo
        ? rows.find((r) => r.from === nextDay(newTo as string))
        : undefined;
      if (following && following.shiftId === previous.shiftId) {
        await tx.employeeShiftAssignment.delete({
          where: { id: following.id },
        });
        newTo = following.to;
      }
      await tx.employeeShiftAssignment.update({
        where: { id: previous.id },
        data: { effectiveTo: newTo ? dbDate(newTo) : null },
      });
    });

    await this.syncCurrent(row.employeeId);
    return row;
  }

  /** Ends the employee's shift from today on (their shift was cleared). */
  async clear(employeeId: string) {
    const today = this.today();
    const rows = (
      await this.prisma.employeeShiftAssignment.findMany({
        where: { employeeId },
      })
    ).map(toRange);
    for (const row of rows) {
      if (row.from >= today) {
        await this.prisma.employeeShiftAssignment.delete({
          where: { id: row.id },
        });
      } else if (row.to === null || row.to >= today) {
        await this.prisma.employeeShiftAssignment.update({
          where: { id: row.id },
          data: { effectiveTo: dbDate(prevDay(today)) },
        });
      }
    }
    await this.prisma.employee.update({
      where: { id: employeeId },
      data: { shiftId: null },
    });
  }

  /** Keeps `employee.shiftId` equal to today's shift, for lists and filters. */
  async syncCurrent(employeeId: string) {
    const shift = await this.shiftOn(employeeId, this.today());
    // `NOT: { shiftId: x }` never matches a NULL column in SQL, so an employee
    // with no cached shift would never be given one. Spell "differs" out.
    await this.prisma.employee.updateMany({
      where: {
        id: employeeId,
        OR: shift
          ? [{ shiftId: null }, { shiftId: { not: shift.id } }]
          : [{ shiftId: { not: null } }],
      },
      data: { shiftId: shift?.id ?? null },
    });
  }

  /** Applies today's shift to every employee whose cached shift is stale. */
  async syncAll() {
    const today = dbDate(this.today());
    const active = await this.prisma.employeeShiftAssignment.findMany({
      where: {
        effectiveFrom: { lte: today },
        OR: [{ effectiveTo: null }, { effectiveTo: { gte: today } }],
      },
      select: { employeeId: true, shiftId: true },
    });
    const byShift = new Map<string, string[]>();
    for (const row of active) {
      byShift.set(row.shiftId, [
        ...(byShift.get(row.shiftId) ?? []),
        row.employeeId,
      ]);
    }
    let changed = 0;
    for (const [shiftId, ids] of byShift) {
      const result = await this.prisma.employee.updateMany({
        where: {
          id: { in: ids },
          OR: [{ shiftId: null }, { shiftId: { not: shiftId } }],
        },
        data: { shiftId },
      });
      changed += result.count;
    }
    if (changed) {
      this.logger.log(`Updated current shift for ${changed} employees`);
    }
    return changed;
  }

  private async requireEmployee(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
  }

  private today() {
    return toDateKey(new Date(), getCompanyTimeZone());
  }
}
