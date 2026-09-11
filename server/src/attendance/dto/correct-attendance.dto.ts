import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export const ATTENDANCE_STATUSES = [
  'PRESENT',
  'LATE',
  'EARLY_CHECKOUT',
  'ABSENT',
] as const;

export class CorrectAttendanceDto {
  @IsOptional()
  @IsDateString()
  checkInAt?: string;

  @IsOptional()
  @IsDateString()
  checkOutAt?: string;

  @IsOptional()
  @IsIn(ATTENDANCE_STATUSES)
  status?: string;

  @IsString()
  @MinLength(3)
  reason!: string;
}
