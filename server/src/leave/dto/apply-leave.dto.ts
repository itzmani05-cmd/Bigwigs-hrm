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
