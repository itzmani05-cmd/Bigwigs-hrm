import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const CTC_SORT_FIELDS: readonly ["employeeCode", "employerCost"];
export declare function generateCtcReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        department: string | null;
        monthlyGross: number;
        annualGross: number | null;
        monthlyCtc: number | null;
        annualCtc: number | null;
        employerPf: number;
        employerEsi: number;
        otherEmployerContributions: number;
        totalEmployerContributions: number;
        totalEmployerCost: number;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type CtcReportRow = Awaited<ReturnType<typeof generateCtcReport>>['items'][number];
export declare const CTC_CSV_COLUMNS: {
    header: string;
    value: (row: CtcReportRow) => string | number;
}[];
