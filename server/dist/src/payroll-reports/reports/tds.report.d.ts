import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const TDS_SORT_FIELDS: readonly ["employeeCode", "totalTax"];
export declare function generateTdsReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        financialYear: string;
        taxRegime: import("../../../generated/prisma/enums").TaxRegime;
        taxableIncome: number;
        taxBeforeRebate: number;
        rebate: number;
        surcharge: number;
        cess: number;
        totalTax: number;
        taxAlreadyDeducted: number;
        remainingTax: number;
        currentPayrollTds: number;
        ytdTaxDeducted: number;
        ruleVersion: string | null;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type TdsReportRow = Awaited<ReturnType<typeof generateTdsReport>>['items'][number];
export declare const TDS_CSV_COLUMNS: {
    header: string;
    value: (row: TdsReportRow) => string | number;
}[];
