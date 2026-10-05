import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { HolidayType } from '../../../generated/prisma/client';

export class CreateHolidayDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name: string;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() || null : value,
  )
  @IsString()
  @MaxLength(2000)
  description?: string | null;

  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'holidayDate must be a date in YYYY-MM-DD format',
  })
  holidayDate: string;

  @IsEnum(HolidayType)
  holidayType: HolidayType;

  @IsOptional()
  @IsBoolean()
  isOptional?: boolean;
}
