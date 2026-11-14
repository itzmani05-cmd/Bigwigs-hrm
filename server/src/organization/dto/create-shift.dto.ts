import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Min,
  MinLength,
} from 'class-validator';

const HH_MM = /^([01]\d|2[0-3]):[0-5]\d$/;

export class CreateShiftDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(2)
  code: string;

  @Matches(HH_MM, { message: 'startTime must be in HH:mm (24-hour) format' })
  startTime: string;

  @Matches(HH_MM, { message: 'endTime must be in HH:mm (24-hour) format' })
  endTime: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  breakDurationMinutes?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  lateGraceMinutes?: number;

  @IsOptional()
  @IsBoolean()
  isOvernight?: boolean;
}
