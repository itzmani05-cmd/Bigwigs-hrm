import { ConflictException } from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
export { notFound, rethrowIfDuplicate } from '../billing/billing.util';
export type AssetDb = Prisma.TransactionClient;
export declare const dbDateOrToday: (value?: string) => Date;
export declare const optionalDbDate: (value?: string | null) => Date | null | undefined;
export declare const dateOrNull: (value: Date | null | undefined) => string | null;
export declare const moneyOrNull: (value: Prisma.Decimal | null | undefined) => number | null;
export declare const EMPLOYEE_SUMMARY_SELECT: {
    readonly id: true;
    readonly employeeCode: true;
    readonly firstName: true;
    readonly lastName: true;
    readonly displayName: true;
    readonly profilePhotoUrl: true;
    readonly workLocation: true;
    readonly department: {
        readonly select: {
            readonly id: true;
            readonly name: true;
        };
    };
    readonly designation: {
        readonly select: {
            readonly id: true;
            readonly name: true;
        };
    };
};
type EmployeeSummaryRow = Prisma.EmployeeGetPayload<{
    select: typeof EMPLOYEE_SUMMARY_SELECT;
}>;
export declare const employeeName: (employee: {
    displayName: string | null;
    firstName: string;
    lastName: string | null;
}) => string;
export declare const toEmployeeSummary: (employee: EmployeeSummaryRow) => {
    id: string;
    employeeCode: string;
    name: string;
    profilePhotoUrl: string | null;
    department: {
        id: string;
        name: string;
    } | null;
    designation: {
        id: string;
        name: string;
    } | null;
    workLocation: string | null;
};
export declare const ID_NAME: {
    readonly select: {
        readonly id: true;
        readonly name: true;
    };
};
export declare function nextAssetTag(db: AssetDb, categoryCode: string): Promise<string>;
export declare const assertActiveRef: (record: {
    isActive: boolean;
} | null, label: string) => void;
export declare const invalidTransition: (message: string) => ConflictException;
