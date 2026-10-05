import { PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { trim } from './create-asset.dto';

export class CreateAssetCategoryDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  /** Short code used in generated asset tags, e.g. LAP gives BW-LAP-001. */
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @Matches(/^[A-Z0-9]{2,10}$/, {
    message: 'code must be 2-10 letters or digits',
  })
  code: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateAssetCategoryDto extends PartialType(
  CreateAssetCategoryDto,
) {}

export class CreateAssetLocationDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateAssetLocationDto extends PartialType(
  CreateAssetLocationDto,
) {}

export class CreateAssetVendorDto {
  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name: string;

  @IsOptional()
  @Transform(trim)
  @IsEmail()
  @MaxLength(255)
  contactEmail?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(30)
  contactPhone?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class UpdateAssetVendorDto extends PartialType(CreateAssetVendorDto) {}
