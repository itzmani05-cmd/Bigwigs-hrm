import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { AssetStatus } from '../../../generated/prisma/client';
export declare const ASSET_SORT_FIELDS: readonly ["createdAt", "name", "assetTag"];
export declare class QueryAssetsDto extends PaginationQueryDto {
    status?: AssetStatus;
    categoryId?: string;
    departmentId?: string;
    locationId?: string;
    sortBy?: (typeof ASSET_SORT_FIELDS)[number];
    sortOrder?: 'asc' | 'desc';
}
