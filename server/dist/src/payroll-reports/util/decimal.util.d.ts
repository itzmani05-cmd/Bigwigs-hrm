import type { Prisma } from '../../../generated/prisma/client';
export declare function decimalToNumber(value: Prisma.Decimal | number | null | undefined): number;
export declare function nullableDecimalToNumber(value: Prisma.Decimal | number | null | undefined): number | null;
