import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export const WITH_TIMEZONE = /(Z|[+-]\d{2}:?\d{2})$/;
const TIMEZONE_MESSAGE =
  'must be an ISO date-time with a timezone, e.g. 2026-10-07T04:30:00.000Z';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

const emptyToNull = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() || null : value;

export class CreateEventDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  title: string;

  @IsOptional()
  @Transform(emptyToNull)
  @IsString()
  @MaxLength(5000)
  description?: string | null;

  @IsDateString()
  @Matches(WITH_TIMEZONE, { message: `startAt ${TIMEZONE_MESSAGE}` })
  startAt: string;

  @IsOptional()
  @Transform(emptyToNull)
  @IsDateString()
  @Matches(WITH_TIMEZONE, { message: `endAt ${TIMEZONE_MESSAGE}` })
  endAt?: string | null;

  @IsOptional()
  @Transform(emptyToNull)
  @IsString()
  @MaxLength(200)
  location?: string | null;
}
