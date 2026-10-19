import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import {
  LOPCalculationMethod,
  PayrollAdjustmentType,
  PayrollItemStatus,
  PayrollPaymentMethod,
  PayrollRunStatus,
} from '../../../generated/prisma/client';
import { MAX_ADJUSTMENT_AMOUNT } from './limits';

export class QueryPayrollRunsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(PayrollRunStatus)
  status?: PayrollRunStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(2000)
  @Max(2100)
  year?: number;
}

export class CreatePayrollRunDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(12)
  payrollMonth!: number;

  @Type(() => Number)
  @IsInt()
  @Min(2000)
  @Max(2100)
  payrollYear!: number;

  @IsOptional()
  @IsDateString()
  payDate?: string;

  /** Defaults to CALENDAR_DAYS: monthly salary ÷ days in the month. */
  @IsOptional()
  @IsEnum(LOPCalculationMethod)
  lopCalculationMethod?: LOPCalculationMethod;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;
}

export class UpdatePayrollRunDto {
  @IsOptional()
  @IsDateString()
  payDate?: string | null;

  /** Changing this on a calculated run recalculates it. */
  @IsOptional()
  @IsEnum(LOPCalculationMethod)
  lopCalculationMethod?: LOPCalculationMethod;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string | null;
}

export class QueryPayrollItemsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(PayrollItemStatus)
  status?: PayrollItemStatus;

  @IsOptional()
  @IsUUID()
  departmentId?: string;
}

export class CreateAdjustmentDto {
  @IsEnum(PayrollAdjustmentType)
  type!: PayrollAdjustmentType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name!: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(MAX_ADJUSTMENT_AMOUNT)
  amount!: number;

  /** true adds to pay (bonus, arrear); false deducts (recovery, advance). */
  @IsBoolean()
  isEarning!: boolean;

  @IsOptional()
  @IsBoolean()
  taxable?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}

export class FinalizePayrollRunDto {
  @IsOptional()
  @IsEnum(PayrollPaymentMethod)
  paymentMethod?: PayrollPaymentMethod;
}

export class MarkPaymentsPaidDto {
  /** Defaults to every pending, processing or failed payment in the run. */
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('all', { each: true })
  paymentIds?: string[];

  @IsOptional()
  @IsEnum(PayrollPaymentMethod)
  method?: PayrollPaymentMethod;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  transactionRef?: string;

  @IsOptional()
  @IsDateString()
  paidAt?: string;
}

export class FailPaymentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  reason!: string;
}

export class PublishPayslipsDto {
  /** Defaults to every unpublished payslip in the run. */
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('all', { each: true })
  payrollItemIds?: string[];
}
