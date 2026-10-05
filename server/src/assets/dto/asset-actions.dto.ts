import { Transform, Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { AssetCondition } from '../../../generated/prisma/client';
import { trim } from './create-asset.dto';

export class AssignAssetDto {
  @IsUUID()
  employeeId: string;

  /** Defaults to today. */
  @IsOptional()
  @IsDateString()
  assignedDate?: string;

  @IsOptional()
  @IsUUID()
  locationId?: string;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  notes?: string;
}

export class ReturnAssetDto {
  /** Defaults to today. */
  @IsOptional()
  @IsDateString()
  returnedDate?: string;

  /** Condition the asset came back in. */
  @IsOptional()
  @IsEnum(AssetCondition)
  condition?: AssetCondition;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  notes?: string;
}

export class StartMaintenanceDto {
  @Transform(trim)
  @IsString()
  @MinLength(3)
  @MaxLength(2000)
  issueDescription: string;

  @IsOptional()
  @IsUUID()
  vendorId?: string;
}

export class ResolveMaintenanceDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  serviceCost?: number;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(2000)
  resolutionNotes?: string;

  @IsOptional()
  @IsEnum(AssetCondition)
  condition?: AssetCondition;
}

export class UploadAssetDocumentDto {
  /** e.g. Invoice, Warranty, Photo. */
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  documentType?: string;
}
