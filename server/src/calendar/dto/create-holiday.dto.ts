import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { HolidayType } from '../../../generated/prisma/client';

export class CreateHolidayDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsDateString()
  holidayDate: string;

  @IsEnum(HolidayType)
  holidayType: HolidayType;

  @IsOptional()
  @IsBoolean()
  isOptional?: boolean;
}
