import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare function generateEmployeeLoanReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    supported: boolean;
    message: string;
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        loanType: import("../../../generated/prisma/enums").PayrollAdjustmentType;
        name: string;
        currentDeduction: number;
        loanStatus: import("../../../generated/prisma/enums").PayrollAdjustmentStatus;
        reason: string | null;
        payrollMonth: number;
        payrollYear: number;
        originalAmount: null;
        recoveredAmount: null;
        outstandingAmount: null;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type EmployeeLoanReportRow = Awaited<ReturnType<typeof generateEmployeeLoanReport>>['items'][number];
export declare const EMPLOYEE_LOAN_CSV_COLUMNS: {
    header: string;
    value: (row: EmployeeLoanReportRow) => string | number;
}[];
