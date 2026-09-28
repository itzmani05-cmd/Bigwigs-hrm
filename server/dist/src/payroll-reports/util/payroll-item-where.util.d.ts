import type { Prisma } from '../../../generated/prisma/client';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare function buildPayrollItemWhere(query: QueryPayrollReportDto, scopedEmployeeId: string | null): Prisma.PayrollItemWhereInput;
export declare const EMPLOYEE_SUMMARY_SELECT: {
    readonly id: true;
    readonly employeeCode: true;
    readonly firstName: true;
    readonly lastName: true;
    readonly displayName: true;
    readonly employmentType: true;
    readonly employmentStatus: true;
    readonly workLocation: true;
    readonly department: {
        readonly select: {
            readonly id: true;
            readonly name: true;
            readonly code: true;
        };
    };
    readonly designation: {
        readonly select: {
            readonly id: true;
            readonly name: true;
            readonly code: true;
        };
    };
};
export declare function employeeDisplayName(employee: {
    firstName: string;
    lastName: string | null;
    displayName: string | null;
}): string;
