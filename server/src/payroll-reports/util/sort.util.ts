import { BadRequestException } from '@nestjs/common';

/**
 * Resolves a caller-supplied `sortBy` against a fixed whitelist of columns a
 * given report actually supports, falling back to `defaultField` when none
 * was requested. Never passes the raw client value into a Prisma `orderBy`.
 */
export function resolveSort<T extends string>(
  sortBy: string | undefined,
  sortOrder: 'asc' | 'desc' | undefined,
  allowed: readonly T[],
  defaultField: T,
): { field: T; order: 'asc' | 'desc' } {
  const order = sortOrder === 'desc' ? 'desc' : 'asc';
  if (sortBy === undefined) {
    return { field: defaultField, order };
  }
  if (!allowed.includes(sortBy as T)) {
    throw new BadRequestException(
      `Invalid sortBy "${sortBy}". Allowed values: ${allowed.join(', ')}`,
    );
  }
  return { field: sortBy as T, order };
}
