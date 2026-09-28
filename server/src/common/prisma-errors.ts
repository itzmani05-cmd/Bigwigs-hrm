import { ConflictException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';

/**
 * Deletes of setup records (departments, shifts, leave types…) fail with a
 * foreign-key error while employees or requests still point at them. Turn
 * that into a readable 409 instead of a 500.
 */
export const rethrowIfInUse = (error: unknown, label: string): never => {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2003'
  ) {
    throw new ConflictException(
      `This ${label} is still in use. Deactivate it instead of deleting it.`,
    );
  }
  throw error;
};
