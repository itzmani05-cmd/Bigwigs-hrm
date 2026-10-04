import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { ClientStatus } from '../../../../generated/prisma/client';
export declare const CLIENT_SORT_FIELDS: readonly ["name", "createdAt"];
export declare class QueryClientsDto extends PaginationQueryDto {
    status?: ClientStatus;
    industryId?: string;
    location?: string;
    sortBy?: (typeof CLIENT_SORT_FIELDS)[number];
    sortOrder?: 'asc' | 'desc';
}
