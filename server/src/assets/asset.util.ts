import { BadRequestException, ConflictException } from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { dateKey, money, todayKey, toDbDate } from '../billing/billing.util';

export { notFound, rethrowIfDuplicate } from '../billing/billing.util';

/** Either the root client or an interactive-transaction client. */
export type AssetDb = Prisma.TransactionClient;

// Dates on the asset register (purchase, warranty, assignment) are calendar
// dates stored as UTC midnight, like invoice dates.
export const dbDateOrToday = (value?: string) => toDbDate(value ?? todayKey());
export const optionalDbDate = (value?: string | null) =>
  value ? toDbDate(value) : value === null ? null : undefined;
export const dateOrNull = (value: Date | null | undefined) =>
  value ? dateKey(value) : null;
export const moneyOrNull = (value: Prisma.Decimal | null | undefined) =>
  value === null || value === undefined ? null : money(value);

export const EMPLOYEE_SUMMARY_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
  workLocation: true,
  department: { select: { id: true, name: true } },
  designation: { select: { id: true, name: true } },
} as const;

type EmployeeSummaryRow = Prisma.EmployeeGetPayload<{
  select: typeof EMPLOYEE_SUMMARY_SELECT;
}>;

export const employeeName = (employee: {
  displayName: string | null;
  firstName: string;
  lastName: string | null;
}) =>
  employee.displayName ??
  [employee.firstName, employee.lastName].filter(Boolean).join(' ');

export const toEmployeeSummary = (employee: EmployeeSummaryRow) => ({
  id: employee.id,
  employeeCode: employee.employeeCode,
  name: employeeName(employee),
  profilePhotoUrl: employee.profilePhotoUrl,
  department: employee.department,
  designation: employee.designation,
  workLocation: employee.workLocation,
});

export const ID_NAME = { select: { id: true, name: true } } as const;

/**
 * Next tag in a per-category series, e.g. BW-LAP-007. The counter lives in
 * the shared sequence table; the upsert row-locks it, so concurrent creates
 * inside transactions never hand out the same tag.
 */
export async function nextAssetTag(db: AssetDb, categoryCode: string) {
  const key = `AST-${categoryCode}`;
  const sequence = await db.billingSequence.upsert({
    where: { key },
    create: { key, lastValue: 1 },
    update: { lastValue: { increment: 1 } },
  });
  return `BW-${categoryCode}-${String(sequence.lastValue).padStart(3, '0')}`;
}

export const assertActiveRef = (
  record: { isActive: boolean } | null,
  label: string,
) => {
  if (!record) throw new BadRequestException(`${label} not found`);
  if (!record.isActive) throw new BadRequestException(`${label} is inactive`);
};

export const invalidTransition = (message: string) =>
  new ConflictException(message);
