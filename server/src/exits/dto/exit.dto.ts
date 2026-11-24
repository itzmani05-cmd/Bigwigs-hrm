import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { ExitStatus, ExitType } from '../../../generated/prisma/client';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateExitDto {
  @Transform(trim)
  @IsString()
  @MinLength(3)
  @MaxLength(2000)
  reason: string;

  /** Defaults to today plus the notice period. */
  @IsOptional()
  @IsDateString()
  requestedLastDay?: string;

  /** HR only: record an exit for someone else. */
  @IsOptional()
  @IsUUID()
  employeeId?: string;

  /** HR only; people leaving on their own can only resign. */
  @IsOptional()
  @IsEnum(ExitType)
  type?: ExitType;
}

export class ApproveExitDto {
  @IsOptional()
  @IsDateString()
  lastWorkingDay?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(365)
  noticeDays?: number;
}

export class ChangeLastDayDto {
  @IsDateString()
  lastWorkingDay: string;
}

export class DecisionNoteDto {
  @Transform(trim)
  @IsString()
  @MinLength(3)
  @MaxLength(1000)
  note: string;
}

export class ExitTaskStatusDto {
  @IsIn(['DONE', 'PENDING'])
  status: 'DONE' | 'PENDING';
}

export class HandoverIncludeDto {
  @IsOptional()
  @IsBoolean()
  reports?: boolean;

  @IsOptional()
  @IsBoolean()
  teams?: boolean;

  @IsOptional()
  @IsBoolean()
  projects?: boolean;

  @IsOptional()
  @IsBoolean()
  tasks?: boolean;

  @IsOptional()
  @IsBoolean()
  approvals?: boolean;
}

export class HandoverExitDto {
  @IsUUID()
  newManagerId: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => HandoverIncludeDto)
  include?: HandoverIncludeDto;
}

export class RevokeAccessDto {
  /** Confirms revoking before the last working day. */
  @IsOptional()
  @IsBoolean()
  early?: boolean;
}

export class QueryExitsDto {
  @IsOptional()
  @IsEnum(ExitStatus)
  status?: ExitStatus;
}
