import { BadRequestException, ConflictException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { dateToKey } from '../common/calendar-days';
import { companyTodayKey } from '../common/timezone.util';
import type { PrismaService } from '../prisma/prisma.service';

export const num = (value: Prisma.Decimal | number | null | undefined) =>
  value === null || value === undefined ? 0 : Number(value);

export const numOrNull = (value: Prisma.Decimal | number | null | undefined) =>
  value === null || value === undefined ? null : Number(value);

export const dateKeyOrNull = (value: Date | null | undefined) =>
  value ? dateToKey(value) : null;

export const toDate = (key: string) =>
  new Date(`${key.slice(0, 10)}T00:00:00.000Z`);

export const todayKey = () => companyTodayKey();

export const EMPLOYEE_BRIEF_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
  employmentType: true,
  employmentStatus: true,
  user: { select: { email: true } },
  department: { select: { id: true, name: true } },
  designation: { select: { id: true, name: true } },
  shift: { select: { id: true, name: true, code: true } },
} as const satisfies Prisma.EmployeeSelect;

type EmployeeBrief = Prisma.EmployeeGetPayload<{
  select: typeof EMPLOYEE_BRIEF_SELECT;
}>;

export const employeeName = (employee: {
  firstName: string;
  lastName: string | null;
  displayName: string | null;
}) =>
  employee.displayName ??
  [employee.firstName, employee.lastName].filter(Boolean).join(' ');

export const toEmployeeBrief = (employee: EmployeeBrief) => ({
  id: employee.id,
  employeeCode: employee.employeeCode,
  name: employeeName(employee),
  email: employee.user.email,
  profilePhotoUrl: employee.profilePhotoUrl,
  employmentType: employee.employmentType,
  employmentStatus: employee.employmentStatus,
  department: employee.department,
  designation: employee.designation,
  shift: employee.shift,
});

export const employeeSearchWhere = (
  search: string | undefined,
): Prisma.EmployeeWhereInput | undefined => {
  const term = search?.trim();
  if (!term) return undefined;
  const contains = { contains: term, mode: 'insensitive' as const };
  return {
    OR: [
      { firstName: contains },
      { lastName: contains },
      { displayName: contains },
      { employeeCode: contains },
      { user: { email: contains } },
    ],
  };
};

/** Postgres exclusion-constraint violation (overlapping effective periods). */
export const rethrowIfOverlap = (error: unknown, message: string): never => {
  const text = error instanceof Error ? error.message : '';
  if (
    text.includes('23P01') ||
    text.includes('no_overlapping_active_periods')
  ) {
    throw new ConflictException(message);
  }
  throw error;
};

export const rethrowIfDuplicate = (error: unknown, message: string): never => {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  ) {
    throw new ConflictException(message);
  }
  throw error;
};

export const assertDateRange = (from: string, to?: string | null) => {
  if (to && to < from) {
    throw new BadRequestException(
      'The end date must be on or after the start date',
    );
  }
};

/** Inclusive date-range overlap, with a null end meaning open-ended. */
export const rangesOverlap = (
  aFrom: string,
  aTo: string | null,
  bFrom: string,
  bTo: string | null,
) => aFrom <= (bTo ?? '9999-12-31') && bFrom <= (aTo ?? '9999-12-31');

export interface AuditActorEntry {
  action: string;
  at: Date;
  actorId: string | null;
  actorName: string | null;
  metadata: Prisma.JsonValue;
}

/**
 * Runs and declarations have no created-by/verified-by columns; who did what
 * is read back from the audit log. Returns the latest matching entry per entity.
 */
export const latestAuditEntries = async (
  prisma: PrismaService,
  entityType: string,
  entityIds: string[],
  actions: string[],
) => {
  const latest = new Map<string, AuditActorEntry>();
  if (entityIds.length === 0) return latest;
  const entries = await prisma.auditLog.findMany({
    where: { entityType, entityId: { in: entityIds }, action: { in: actions } },
    orderBy: { createdAt: 'desc' },
    include: { actor: { select: { fullName: true, email: true } } },
  });
  for (const entry of entries) {
    if (!entry.entityId || latest.has(entry.entityId)) continue;
    latest.set(entry.entityId, {
      action: entry.action,
      at: entry.createdAt,
      actorId: entry.actorId,
      actorName: entry.actor
        ? (entry.actor.fullName ?? entry.actor.email)
        : null,
      metadata: entry.metadata,
    });
  }
  return latest;
};

export const paginate = (page = 1, limit = 20) => ({
  skip: (page - 1) * limit,
  take: limit,
});

/**
 * Runs `fn` while holding a Postgres advisory lock called `key`. Callers using
 * the same key take turns (across server instances too); the lock is released
 * when `fn` finishes. `fn` does its own work on other connections: the
 * transaction here exists only to hold the lock.
 */
export const withAdvisoryLock = <T>(
  prisma: PrismaService,
  key: string,
  fn: () => Promise<T>,
): Promise<T> =>
  prisma.$transaction(
    async (tx) => {
      await lockKey(tx, key);
      return fn();
    },
    { timeout: 300_000, maxWait: 60_000 },
  );

/** Takes the advisory lock `key` until the end of the transaction `tx`. */
export const lockKey = (
  tx: Pick<Prisma.TransactionClient, '$executeRaw'>,
  key: string,
) => tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${key}))`;
