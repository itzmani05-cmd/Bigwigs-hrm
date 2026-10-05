import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import {
  AssetRequestStatus,
  AssetRequestType,
  Priority,
} from '../../../generated/prisma/client';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { trim } from './create-asset.dto';

export class CreateAssetRequestDto {
  @IsEnum(AssetRequestType)
  requestType: AssetRequestType;

  /** Required for everything except NEW_ASSET; must be assigned to you. */
  @ValidateIf((dto: CreateAssetRequestDto) => dto.requestType !== 'NEW_ASSET')
  @IsUUID()
  assetId?: string;

  /** Required for NEW_ASSET. */
  @ValidateIf((dto: CreateAssetRequestDto) => dto.requestType === 'NEW_ASSET')
  @IsUUID()
  categoryId?: string;

  @Transform(trim)
  @IsString()
  @MinLength(3)
  @MaxLength(2000)
  reason: string;

  @IsOptional()
  @IsEnum(Priority)
  urgency?: Priority;
}

export class QueryAssetRequestsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(AssetRequestStatus)
  status?: AssetRequestStatus;

  @IsOptional()
  @IsEnum(AssetRequestType)
  requestType?: AssetRequestType;
}

export class ReviewAssetRequestDto {
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(1000)
  comments?: string;
}
