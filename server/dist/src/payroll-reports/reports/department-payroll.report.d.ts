import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const DEPARTMENT_PAYROLL_SORT_FIELDS: readonly ["departmentName", "employeeCount", "netSalary", "employerCost"];
export declare function generateDepartmentPayroll(prisma: PrismaService, query: QueryPayrollReportDto): Promise<{
    items: {
        departmentId: string | null;
        department: string | null;
        departmentCode: string | null;
        employeeCount: number;
        grossEarnings: number;
        totalEarnings: number;
        totalDeductions: number;
        totalEmployerContributions: number;
        netSalary: number;
        employerCost: number;
    }[];
    total: number;
    page: number;
    limit: number;
    summary: {
        employeeCount: number;
        grossEarnings: number;
        totalEarnings: number;
        totalDeductions: number;
        totalEmployerContributions: number;
        netSalary: number;
        employerCost: number;
    };
}>;
export type DepartmentPayrollRow = Awaited<ReturnType<typeof generateDepartmentPayroll>>['items'][number];
export declare const DEPARTMENT_PAYROLL_CSV_COLUMNS: {
    header: string;
    value: (row: DepartmentPayrollRow) => string | number;
}[];
