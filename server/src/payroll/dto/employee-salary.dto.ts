import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { EmploymentStatus } from '../../../generated/prisma/client';
import { MAX_MONTHLY_AMOUNT } from './limits';

export class QueryPayrollEmployeesDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(EmploymentStatus)
  status?: EmploymentStatus;

  @IsOptional()
  @IsUUID()
  departmentId?: string;

  @IsOptional()
  @IsUUID()
  salaryStructureId?: string;

  /** "true": only employees with a current salary; "false": only those without. */
  @IsOptional()
  @IsIn(['true', 'false'])
  inPayroll?: 'true' | 'false';
}

/** Per-employee override of a structure component's amount or percentage. */
export class SalaryComponentOverrideDto {
  @IsUUID()
  componentId!: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  fixedAmount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(100)
  percentage?: number;
}

export class AssignSalaryDto {
  @IsUUID()
  salaryStructureId!: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  monthlyGross!: number;

  /** Defaults to gross plus the structure's employer contributions. */
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  monthlyCtc?: number;

  @IsDateString()
  effectiveFrom!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SalaryComponentOverrideDto)
  overrides?: SalaryComponentOverrideDto[];
}

export class EndSalaryDto {
  /** Last day the current salary applies; the employee drops out of later payroll runs. */
  @IsDateString()
  effectiveTo!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
