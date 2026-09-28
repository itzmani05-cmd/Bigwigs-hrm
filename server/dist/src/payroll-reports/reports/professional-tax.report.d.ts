import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare function generateProfessionalTaxReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        state: string | null;
        wageBasis: number;
        professionalTax: number;
        payrollRunId: string;
        payrollMonth: number;
        payrollYear: number;
        applicableRule: string | null;
        ruleVersion: string | null;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type ProfessionalTaxReportRow = Awaited<ReturnType<typeof generateProfessionalTaxReport>>['items'][number];
export declare const PROFESSIONAL_TAX_CSV_COLUMNS: {
    header: string;
    value: (row: ProfessionalTaxReportRow) => string | number;
}[];
