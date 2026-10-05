import { Transform, Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { AssetCondition } from '../../../generated/prisma/client';

/** Trims strings; a blank string becomes undefined so optional fields stay unset. */
export const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() || undefined : value;

export class CreateAssetDto {
  /** Leave empty to generate one from the category code, e.g. BW-LAP-007. */
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim().toUpperCase() || undefined : value,
  )
  @Matches(/^[A-Z0-9][A-Z0-9-]{1,49}$/, {
    message: 'assetTag may only contain letters, digits and hyphens',
  })
  assetTag?: string;

  @Transform(trim)
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  name: string;

  @IsUUID()
  categoryId: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  brand?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  model?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(150)
  serialNumber?: string;

  @IsOptional()
  @IsString()
  specification?: string;

  @IsOptional()
  @IsEnum(AssetCondition)
  condition?: AssetCondition;

  @IsOptional()
  @IsDateString()
  purchaseDate?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  purchaseCost?: number;

  @IsOptional()
  @IsUUID()
  purchaseVendorId?: string;

  @IsOptional()
  @IsDateString()
  warrantyExpiresAt?: string;

  @IsOptional()
  @IsUUID()
  currentLocationId?: string;
}
