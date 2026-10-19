import { PartialType } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { upperCode } from './transforms';
import { StatutoryType } from '../../../generated/prisma/client';
import { MAX_MONTHLY_AMOUNT } from './limits';

export class CreateStatutoryRuleDto {
  /** PROFESSIONAL_TAX slabs are managed under /professional-tax-rules. */
  @IsIn(['PF', 'ESI', 'TDS', 'OTHER'])
  type!: Exclude<StatutoryType, 'PROFESSIONAL_TAX'>;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  ruleVersion!: string;

  @IsDateString()
  effectiveFrom!: string;

  @IsOptional()
  @IsDateString()
  effectiveTo?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(100)
  employeeRate?: number | null;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(100)
  employerRate?: number | null;

  /** PF: wage cap for contributions. ESI: gross above which ESI stops applying. */
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  wageCeiling?: number | null;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;
}

export class UpdateStatutoryRuleDto extends PartialType(
  CreateStatutoryRuleDto,
) {}

export class CreateProfessionalTaxRuleDto {
  /** Matched against the employee's state (code or name) in their personal info. */
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  @Transform(upperCode)
  stateCode!: string;

  /** e.g. the state's name; also used to match employees' states. */
  @IsOptional()
  @IsString()
  @MaxLength(200)
  authorityName?: string;

  @IsDateString()
  effectiveFrom!: string;

  @IsOptional()
  @IsDateString()
  effectiveTo?: string | null;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  minimumSalary!: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  maximumSalary?: number | null;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(MAX_MONTHLY_AMOUNT)
  taxAmount!: number;

  @IsIn(['MONTHLY', 'HALF_YEARLY', 'YEARLY'])
  frequency!: 'MONTHLY' | 'HALF_YEARLY' | 'YEARLY';

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateProfessionalTaxRuleDto extends PartialType(
  CreateProfessionalTaxRuleDto,
) {}

export class QueryStatutoryRulesDto {
  @IsOptional()
  @IsEnum(StatutoryType)
  type?: StatutoryType;

  @IsOptional()
  @IsIn(['ACTIVE', 'EXPIRED', 'INACTIVE', 'UPCOMING'])
  status?: 'ACTIVE' | 'EXPIRED' | 'INACTIVE' | 'UPCOMING';

  @IsOptional()
  @IsString()
  search?: string;
}
