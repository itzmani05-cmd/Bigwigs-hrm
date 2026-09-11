import { IsNumber, IsOptional, Min } from 'class-validator';

export class UpdateLeaveBalanceDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  allocatedDays?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  carriedForwardDays?: number;
}
