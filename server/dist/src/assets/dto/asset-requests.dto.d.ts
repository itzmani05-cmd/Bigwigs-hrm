import { AssetRequestStatus, AssetRequestType, Priority } from '../../../generated/prisma/client';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class CreateAssetRequestDto {
    requestType: AssetRequestType;
    assetId?: string;
    categoryId?: string;
    reason: string;
    urgency?: Priority;
}
export declare class QueryAssetRequestsDto extends PaginationQueryDto {
    status?: AssetRequestStatus;
    requestType?: AssetRequestType;
}
export declare class ReviewAssetRequestDto {
    comments?: string;
}
