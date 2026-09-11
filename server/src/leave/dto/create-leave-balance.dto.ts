import { IsInt, IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

export class CreateLeaveBalanceDto {
  @IsUUID('4')
  leaveTypeId: string;

  @IsInt()
  year: number;

  @IsNumber()
  @Min(0)
  allocatedDays: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  carriedForwardDays?: number;
}
