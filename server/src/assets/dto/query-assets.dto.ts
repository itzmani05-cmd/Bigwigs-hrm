import { IsEnum, IsIn, IsOptional, IsUUID } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { AssetStatus } from '../../../generated/prisma/client';

export const ASSET_SORT_FIELDS = ['createdAt', 'name', 'assetTag'] as const;

export class QueryAssetsDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(AssetStatus)
  status?: AssetStatus;

  @IsOptional()
  @IsUUID()
  categoryId?: string;

  /** Department of the employee the asset is currently assigned to. */
  @IsOptional()
  @IsUUID()
  departmentId?: string;

  @IsOptional()
  @IsUUID()
  locationId?: string;

  @IsOptional()
  @IsIn(ASSET_SORT_FIELDS)
  sortBy?: (typeof ASSET_SORT_FIELDS)[number];

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc';
}
