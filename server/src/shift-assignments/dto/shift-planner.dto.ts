import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ShiftChangeType } from '../../../generated/prisma/client';

export class BulkAssignDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(200)
  @IsUUID('4', { each: true })
  employeeIds!: string[];

  @IsUUID('4')
  shiftId!: string;

  @IsDateString({ strict: true })
  effectiveFrom!: string;

  @IsOptional()
  @IsDateString({ strict: true })
  effectiveTo?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}

export class CreateRotationDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  /** One shift per week of the cycle, in order. */
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(12)
  @IsUUID('4', { each: true })
  shiftIds!: string[];
}

export class UpdateRotationDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(12)
  @IsUUID('4', { each: true })
  shiftIds?: string[];
}

export class ApplyRotationDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(200)
  @IsUUID('4', { each: true })
  employeeIds!: string[];

  /** First day of week 1 of the schedule. */
  @IsDateString({ strict: true })
  startDate!: string;

  /** How many weeks to schedule. */
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(52)
  weeks!: number;

  /** Which week of the cycle to begin on (0 = the first). */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(11)
  startWeek?: number;
}

export class CreateShiftRequestDto {
  @IsEnum(ShiftChangeType)
  type!: ShiftChangeType;

  /** CHANGE: the shift being asked for. */
  @IsOptional()
  @IsUUID('4')
  shiftId?: string;

  /** SWAP: the colleague to trade with. */
  @IsOptional()
  @IsUUID('4')
  partnerEmployeeId?: string;

  @IsDateString({ strict: true })
  effectiveFrom!: string;

  /** Required for a swap; optional for a change. */
  @IsOptional()
  @IsDateString({ strict: true })
  effectiveTo?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}

export class DecideShiftRequestDto {
  @IsBoolean()
  approve!: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

export class PartnerResponseDto {
  @IsBoolean()
  accept!: boolean;
}
