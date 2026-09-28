import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare function generateEsiReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        esiWage: number;
        employeeEsi: number;
        employerEsi: number;
        totalEsi: number;
        payrollRunId: string;
        payrollMonth: number;
        payrollYear: number;
        ruleVersion: string | null;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type EsiReportRow = Awaited<ReturnType<typeof generateEsiReport>>['items'][number];
export declare const ESI_REPORT_CSV_COLUMNS: {
    header: string;
    value: (row: EsiReportRow) => string | number;
}[];
