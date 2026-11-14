import { IsDateString, IsOptional } from 'class-validator';

export class RosterQueryDto {
  @IsOptional()
  @IsDateString({ strict: true })
  date?: string;
}
