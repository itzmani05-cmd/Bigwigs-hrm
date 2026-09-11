import {
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateHolidayDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsDateString()
  holidayDate: string;

  @IsString()
  holidayType: string;

  @IsOptional()
  @IsBoolean()
  isOptional?: boolean;
}
