import { IsDateString, IsEnum, IsOptional, IsUUID } from 'class-validator';

export enum ReportPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly',
}

export class AttendanceReportQueryDto {
  @IsEnum(ReportPeriod)
  period!: ReportPeriod;

  /** Any date inside the period (YYYY-MM-DD). Defaults to today. */
  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsUUID('4')
  departmentId?: string;

  @IsOptional()
  @IsUUID('4')
  shiftId?: string;

  @IsOptional()
  @IsUUID('4')
  employeeId?: string;
}
