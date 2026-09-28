import type { Response } from 'express';
import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { QueryPayrollReportDto } from './dto/query-payroll-report.dto';
import { PayrollReportsService } from './payroll-reports.service';
export declare class PayrollReportsController {
    private readonly reportsService;
    private readonly auditService;
    constructor(reportsService: PayrollReportsService, auditService: AuditService);
    getTypes(currentUser: User): Promise<{
        id: string;
        name: string;
        description: string;
        category: import("./metadata/report-catalog").ReportCategory;
        supportedFormats: ("JSON" | "CSV")[];
        permission: string;
        permitted: boolean;
    }[]>;
    getSummary(currentUser: User): Promise<{
        totalReports: number;
        generatedThisMonth: number;
        scheduledReports: null;
        mostUsedReport: string | null;
    }>;
    payrollRegister(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    payslips(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    employeeSalarySummary(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    departmentPayroll(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    bankTransfer(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    pf(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    esi(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    professionalTax(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    tds(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    ctc(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    employeeLoans(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    leaveLop(query: QueryPayrollReportDto, currentUser: User, res: Response): Promise<void>;
    private run;
    private serializableFilters;
}
