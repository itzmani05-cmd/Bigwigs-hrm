import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  Max,
  Min,
} from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import {
  EmploymentType,
  PayrollItemStatus,
  PayrollPaymentStatus,
  PayrollRunStatus,
} from '../../../generated/prisma/client';

/**
 * Shared filters for every payroll report endpoint. Not every field is
 * meaningful for every report (e.g. `financialYear` only applies to the TDS
 * report) — each report service simply reads the subset it needs, the same
 * way the rest of the codebase uses one flat query DTO per resource.
 */
export class QueryPayrollReportDto extends PaginationQueryDto {
  @IsOptional()
  @IsUUID('4')
  payrollRunId?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  payrollMonth?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  @Max(2100)
  payrollYear?: number;

  @IsOptional()
  @IsDateString()
  periodStart?: string;

  @IsOptional()
  @IsDateString()
  periodEnd?: string;

  @IsOptional()
  @IsUUID('4')
  employeeId?: string;

  @IsOptional()
  @IsUUID('4')
  departmentId?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsEnum(EmploymentType)
  employmentType?: EmploymentType;

  @IsOptional()
  @IsUUID('4')
  salaryStructureId?: string;

  @IsOptional()
  @IsEnum(PayrollRunStatus)
  payrollRunStatus?: PayrollRunStatus;

  @IsOptional()
  @IsEnum(PayrollItemStatus)
  payrollItemStatus?: PayrollItemStatus;

  @IsOptional()
  @IsEnum(PayrollPaymentStatus)
  paymentStatus?: PayrollPaymentStatus;

  @IsOptional()
  @IsDateString()
  dateFrom?: string;

  @IsOptional()
  @IsDateString()
  dateTo?: string;

  /** Format: "YYYY-YYYY", matching TaxDeclaration/TaxComputation.financialYear. */
  @IsOptional()
  @Matches(/^\d{4}-\d{4}$/, {
    message: 'financialYear must be in the form YYYY-YYYY',
  })
  financialYear?: string;

  /**
   * `json` returns the rows for the app to show on screen. Anything else
   * (the default) is a CSV file download.
   */
  @IsOptional()
  @IsIn(['json', 'csv'])
  format?: 'json' | 'csv';

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'asc';
}
