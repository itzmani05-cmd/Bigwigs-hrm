import { IsDateString, IsOptional, IsUUID } from 'class-validator';

export class DailySummaryQueryDto {
  @IsDateString()
  fromDate!: string;

  @IsDateString()
  toDate!: string;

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
