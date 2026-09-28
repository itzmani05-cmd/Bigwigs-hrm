import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { EmploymentType, PayrollItemStatus, PayrollPaymentStatus, PayrollRunStatus } from '../../../generated/prisma/client';
export type ReportFormat = 'json' | 'csv';
export declare class QueryPayrollReportDto extends PaginationQueryDto {
    payrollRunId?: string;
    payrollMonth?: number;
    payrollYear?: number;
    periodStart?: string;
    periodEnd?: string;
    employeeId?: string;
    departmentId?: string;
    location?: string;
    employmentType?: EmploymentType;
    salaryStructureId?: string;
    payrollRunStatus?: PayrollRunStatus;
    payrollItemStatus?: PayrollItemStatus;
    paymentStatus?: PayrollPaymentStatus;
    dateFrom?: string;
    dateTo?: string;
    financialYear?: string;
    format?: ReportFormat;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
