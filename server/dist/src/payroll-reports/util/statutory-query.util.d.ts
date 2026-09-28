import type { StatutoryType } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
export declare const STATUTORY_REPORT_SORT_FIELDS: readonly ["employeeCode"];
export declare function queryStatutoryPayrollItems(prisma: PrismaService, query: QueryPayrollReportDto, scopedEmployeeId: string | null, type: StatutoryType): Promise<{
    items: ({
        employee: {
            id: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            employmentType: import("../../../generated/prisma/enums").EmploymentType | null;
            employmentStatus: import("../../../generated/prisma/enums").EmploymentStatus;
            workLocation: string | null;
            department: {
                id: string;
                name: string;
                code: string;
            } | null;
            designation: {
                id: string;
                name: string;
                code: string;
            } | null;
            personalInfo: {
                state: string | null;
            } | null;
        };
        payrollRun: {
            id: string;
            payrollMonth: number;
            payrollYear: number;
        };
        statutoryContributions: {
            rate: import("@prisma/client-runtime-utils").Decimal;
            amount: import("@prisma/client-runtime-utils").Decimal;
            calculationDescription: string | null;
            side: import("../../../generated/prisma/enums").ContributionSide;
            wageBase: import("@prisma/client-runtime-utils").Decimal;
            subType: string | null;
            ruleVersion: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        status: import("../../../generated/prisma/enums").PayrollItemStatus;
        monthlyGross: import("@prisma/client-runtime-utils").Decimal;
        monthlyCtc: import("@prisma/client-runtime-utils").Decimal | null;
        payrollRunId: string;
        calendarDays: number;
        workingDays: import("@prisma/client-runtime-utils").Decimal;
        paidDays: import("@prisma/client-runtime-utils").Decimal;
        presentDays: import("@prisma/client-runtime-utils").Decimal;
        absentDays: import("@prisma/client-runtime-utils").Decimal;
        paidLeaveDays: import("@prisma/client-runtime-utils").Decimal;
        unpaidLeaveDays: import("@prisma/client-runtime-utils").Decimal;
        halfDays: import("@prisma/client-runtime-utils").Decimal;
        lopDays: import("@prisma/client-runtime-utils").Decimal;
        lopBaseAmount: import("@prisma/client-runtime-utils").Decimal;
        lopDailyRate: import("@prisma/client-runtime-utils").Decimal;
        lopAmount: import("@prisma/client-runtime-utils").Decimal;
        grossEarnings: import("@prisma/client-runtime-utils").Decimal;
        totalEarnings: import("@prisma/client-runtime-utils").Decimal;
        totalDeductions: import("@prisma/client-runtime-utils").Decimal;
        totalEmployerContributions: import("@prisma/client-runtime-utils").Decimal;
        netSalary: import("@prisma/client-runtime-utils").Decimal;
        employerCost: import("@prisma/client-runtime-utils").Decimal;
        pfWage: import("@prisma/client-runtime-utils").Decimal;
        esiWage: import("@prisma/client-runtime-utils").Decimal;
        taxableIncome: import("@prisma/client-runtime-utils").Decimal;
    })[];
    total: number;
    page: number;
    limit: number;
}>;
