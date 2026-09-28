import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const SALARY_SUMMARY_SORT_FIELDS: readonly ["employeeCode", "effectiveFrom", "monthlyCtc"];
export declare function generateEmployeeSalarySummary(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null): Promise<{
    items: {
        employeeId: string;
        employeeCode: string;
        employeeName: string;
        department: string | null;
        designation: string | null;
        employmentType: import("../../../generated/prisma/enums").EmploymentType | null;
        salaryStructure: string;
        salaryStructureCode: string;
        monthlyGross: number | null;
        annualGross: number | null;
        monthlyCtc: number | null;
        annualCtc: number | null;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        status: string;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export type EmployeeSalarySummaryRow = Awaited<ReturnType<typeof generateEmployeeSalarySummary>>['items'][number];
export declare const EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS: {
    header: string;
    value: (row: EmployeeSalarySummaryRow) => string | number;
}[];
