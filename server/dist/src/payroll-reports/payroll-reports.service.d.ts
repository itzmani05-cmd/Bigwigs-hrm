import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import type { QueryPayrollReportDto } from './dto/query-payroll-report.dto';
import { PayrollReportAccessService } from './payroll-report-access.service';
export declare class PayrollReportsService {
    private readonly prisma;
    private readonly access;
    private readonly rbacService;
    constructor(prisma: PrismaService, access: PayrollReportAccessService, rbacService: RbacService);
    getReportTypes(userId: string): Promise<{
        id: string;
        name: string;
        description: string;
        category: import("./metadata/report-catalog").ReportCategory;
        supportedFormats: ("JSON" | "CSV")[];
        permission: string;
        permitted: boolean;
    }[]>;
    getSummary(userId: string): Promise<{
        totalReports: number;
        generatedThisMonth: number;
        scheduledReports: null;
        mostUsedReport: string | null;
    }>;
    generatePayslipReport(query: QueryPayrollReportDto, userId: string): Promise<{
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
                status: import("../../generated/prisma/enums").PayslipStatus;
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
                type: import("../../generated/prisma/enums").PayrollAdjustmentType;
                name: string;
                amount: number;
                isEarning: boolean;
                status: import("../../generated/prisma/enums").PayrollAdjustmentStatus;
            }[];
            statutoryContributions: {
                type: import("../../generated/prisma/enums").StatutoryType;
                side: import("../../generated/prisma/enums").ContributionSide;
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
                    source: import("../../generated/prisma/enums").LOPSource;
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
    generateEmployeeSalarySummary(query: QueryPayrollReportDto, userId: string): Promise<{
        items: {
            employeeId: string;
            employeeCode: string;
            employeeName: string;
            department: string | null;
            designation: string | null;
            employmentType: import("../../generated/prisma/enums").EmploymentType | null;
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
    generatePfReport(query: QueryPayrollReportDto, userId: string): Promise<{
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
    generateEsiReport(query: QueryPayrollReportDto, userId: string): Promise<{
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
    generateProfessionalTaxReport(query: QueryPayrollReportDto, userId: string): Promise<{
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
    generateTdsReport(query: QueryPayrollReportDto, userId: string): Promise<{
        items: {
            employeeId: string;
            employeeCode: string;
            employeeName: string;
            financialYear: string;
            taxRegime: import("../../generated/prisma/enums").TaxRegime;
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
    generateCtcReport(query: QueryPayrollReportDto, userId: string): Promise<{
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
    generateEmployeeLoanReport(query: QueryPayrollReportDto, userId: string): Promise<{
        supported: boolean;
        message: string;
        items: {
            employeeId: string;
            employeeCode: string;
            employeeName: string;
            loanType: import("../../generated/prisma/enums").PayrollAdjustmentType;
            name: string;
            currentDeduction: number;
            loanStatus: import("../../generated/prisma/enums").PayrollAdjustmentStatus;
            reason: string | null;
            payrollMonth: number;
            payrollYear: number;
            originalAmount: null;
            recoveredAmount: null;
            outstandingAmount: null;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    generateLeaveLopReport(query: QueryPayrollReportDto, userId: string): Promise<{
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
    generatePayrollRegister(query: QueryPayrollReportDto, userId: string): Promise<{
        items: {
            employeeId: string;
            employeeCode: string;
            employeeName: string;
            department: string | null;
            designation: string | null;
            employmentType: import("../../generated/prisma/enums").EmploymentType | null;
            payPeriod: {
                payrollRunId: string;
                payrollMonth: number;
                payrollYear: number;
                periodStart: Date;
                periodEnd: Date;
            };
            calendarDays: number;
            workingDays: number;
            paidDays: number;
            presentDays: number;
            absentDays: number;
            paidLeaveDays: number;
            unpaidLeaveDays: number;
            halfDays: number;
            lopDays: number;
            basicSalary: number;
            grossEarnings: number;
            totalEarnings: number;
            totalDeductions: number;
            employeePf: number;
            employeeEsi: number;
            professionalTax: number;
            tds: number;
            otherDeductions: number;
            netSalary: number;
            employerPf: number;
            employerEsi: number;
            totalEmployerContributions: number;
            employerCost: number;
            paymentStatus: import("../../generated/prisma/enums").PayrollPaymentStatus;
            paymentDate: Date | null;
        }[];
        total: number;
        page: number;
        limit: number;
        summary: {
            grossEarnings: number;
            totalEarnings: number;
            totalDeductions: number;
            totalEmployerContributions: number;
            netSalary: number;
            employerCost: number;
        };
    }>;
    generateDepartmentPayroll(query: QueryPayrollReportDto, userId: string): Promise<{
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
    generateBankTransferReport(query: QueryPayrollReportDto, userId: string): Promise<{
        items: {
            employeeId: string;
            employeeCode: string;
            employeeName: string;
            payrollRunId: string;
            payrollMonth: number;
            payrollYear: number;
            bankAccountLast4: string | null;
            amount: number;
            paymentMethod: import("../../generated/prisma/enums").PayrollPaymentMethod;
            transactionReference: string | null;
            paymentStatus: import("../../generated/prisma/enums").PayrollPaymentStatus;
        }[];
        total: number;
        page: number;
        limit: number;
        summary: {
            totalAmount: number;
            recordCount: number;
        };
    }>;
}
