import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { HalfDayType } from '../../../generated/prisma/client';

export class ApplyLeaveDto {
  @IsUUID('4')
  leaveTypeId: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsBoolean()
  isHalfDay?: boolean;

  /** Multi-day only: take just the second half of the first day. */
  @IsOptional()
  @IsBoolean()
  startHalfDay?: boolean;

  /** Multi-day only: take just the first half of the last day. */
  @IsOptional()
  @IsBoolean()
  endHalfDay?: boolean;

  @IsOptional()
  @IsEnum(HalfDayType)
  halfDayType?: HalfDayType;

  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  @IsUUID('4')
  attachmentId?: string;
}
