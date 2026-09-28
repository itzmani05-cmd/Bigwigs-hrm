import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const PAYSLIP_SORT_FIELDS: readonly ["employeeCode", "netSalary"];
export declare function generatePayslipReport(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null, isElevated: boolean): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        department: string | null;
        designation: string | null;
        payPeriod: {
            payrollRunId: string;
            payrollMonth: number;
            payrollYear: number;
            periodStart: Date;
            periodEnd: Date;
            payDate: Date | null;
        };
        payslip: {
            payslipNumber: string;
            status: import("../../../generated/prisma/enums").PayslipStatus;
            generatedAt: Date;
            publishedAt: Date | null;
            filePath: string | null;
        } | null;
        earnings: {
            code: string;
            name: string;
            amount: number;
            description: string | null;
        }[];
        reimbursements: {
            code: string;
            name: string;
            amount: number;
            description: string | null;
        }[];
        deductions: {
            code: string;
            name: string;
            amount: number;
            description: string | null;
        }[];
        employerContributions: {
            code: string;
            name: string;
            amount: number;
            description: string | null;
        }[];
        adjustments: {
            type: import("../../../generated/prisma/enums").PayrollAdjustmentType;
            name: string;
            amount: number;
            isEarning: boolean;
            status: import("../../../generated/prisma/enums").PayrollAdjustmentStatus;
        }[];
        statutoryContributions: {
            type: import("../../../generated/prisma/enums").StatutoryType;
            side: import("../../../generated/prisma/enums").ContributionSide;
            subType: string | null;
            wageBase: number;
            amount: number;
        }[];
        lop: {
            days: number;
            amount: number;
            entries: {
                date: Date;
                days: number;
                amount: number;
                source: import("../../../generated/prisma/enums").LOPSource;
            }[];
        };
        tds: {
            amount: number;
            financialYear: string;
        } | null;
        grossEarnings: number;
        totalEarnings: number;
        totalDeductions: number;
        totalEmployerContributions: number;
        netSalary: number;
        monthlyCtc: number;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type PayslipReportRow = Awaited<ReturnType<typeof generatePayslipReport>>['items'][number];
export declare const PAYSLIP_CSV_COLUMNS: {
    header: string;
    value: (row: PayslipReportRow) => string | number;
}[];
