import { Type } from 'class-transformer';
import { IsOptional, IsDateString, IsInt, Min, Max } from 'class-validator';

export class CalendarQueryDto {
  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1970)
  @Max(2999)
  year?: number;
}
