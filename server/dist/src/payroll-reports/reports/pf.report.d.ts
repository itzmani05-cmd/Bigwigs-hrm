import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare function generatePfReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        pfWage: number;
        employeePf: number;
        employerPf: number;
        eps: number;
        edli: number;
        totalPfContribution: number;
        payrollRunId: string;
        payrollMonth: number;
        payrollYear: number;
        ruleVersion: string | null;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type PfReportRow = Awaited<ReturnType<typeof generatePfReport>>['items'][number];
export declare const PF_REPORT_CSV_COLUMNS: {
    header: string;
    value: (row: PfReportRow) => string | number;
}[];
