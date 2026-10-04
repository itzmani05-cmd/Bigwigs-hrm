import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsUUID,
  Max,
  Min,
} from 'class-validator';
import { InvoiceStatus } from '../../../../generated/prisma/client';

export const GROUP_BY_VALUES = ['day', 'week', 'month', 'quarter'] as const;

export class QueryBillingReportDto {
  /** Inclusive YYYY-MM-DD. Without from/to the report covers the current month. */
  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;

  @IsOptional()
  @IsUUID()
  clientId?: string;

  @IsOptional()
  @IsUUID()
  projectId?: string;

  /** Narrows the invoices a report covers; by default all issued invoices. */
  @IsOptional()
  @IsEnum(InvoiceStatus)
  status?: InvoiceStatus;

  @IsOptional()
  @IsIn(GROUP_BY_VALUES)
  groupBy?: (typeof GROUP_BY_VALUES)[number];

  /** Row cap for the by-client / by-project tables. */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(500)
  limit?: number;
}

export const EXPORT_TYPES = ['clients', 'projects', 'trend', 'aging'] as const;

export class ExportBillingReportDto extends QueryBillingReportDto {
  @IsIn(EXPORT_TYPES)
  type: (typeof EXPORT_TYPES)[number];
}

export class QueryUpcomingDuesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(365)
  days?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;

  @IsOptional()
  @IsUUID()
  clientId?: string;
}
