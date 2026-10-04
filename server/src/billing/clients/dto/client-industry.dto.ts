import { PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateClientIndustryDto {
  /** Short name used in filters, e.g. "IT Services". */
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  /** Longer display label, e.g. "IT Services & Consulting". Defaults to name. */
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(150)
  label?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateClientIndustryDto extends PartialType(
  CreateClientIndustryDto,
) {}
