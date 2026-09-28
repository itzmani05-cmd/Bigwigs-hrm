import type { Prisma } from '../../../generated/prisma/client';

/**
 * Prisma `Decimal` values serialize to strings over JSON (see
 * project-targets.service.ts) — reports convert every Decimal to a plain
 * number exactly once, at the edge of the report builder, so the rest of the
 * report/export code can do plain arithmetic.
 */
export function decimalToNumber(
  value: Prisma.Decimal | number | null | undefined,
): number {
  if (value === null || value === undefined) {
    return 0;
  }
  return typeof value === 'number' ? value : value.toNumber();
}

export function nullableDecimalToNumber(
  value: Prisma.Decimal | number | null | undefined,
): number | null {
  if (value === null || value === undefined) {
    return null;
  }
  return typeof value === 'number' ? value : value.toNumber();
}
