import { IsDateString, IsOptional } from 'class-validator';

export class UpdateWorkSessionDto {
  @IsOptional()
  @IsDateString()
  startedAt?: string;

  @IsOptional()
  @IsDateString()
  endedAt?: string;
}
