import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const LEAVE_LOP_SORT_FIELDS: readonly ["employeeCode", "lopAmount"];
export declare function generateLeaveLopReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        payrollRunId: string;
        payrollMonth: number;
        payrollYear: number;
        lopDays: number;
        lopDailyRate: number;
        lopAmount: number;
        absentDays: number;
        unpaidLeaveDays: number;
        halfDays: number;
        leaveRelatedDeductions: number;
        lopSourceBreakdown: {
            days: number;
            amount: number;
            source: string;
        }[];
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type LeaveLopReportRow = Awaited<ReturnType<typeof generateLeaveLopReport>>['items'][number];
export declare const LEAVE_LOP_CSV_COLUMNS: {
    header: string;
    value: (row: LeaveLopReportRow) => string | number;
}[];
