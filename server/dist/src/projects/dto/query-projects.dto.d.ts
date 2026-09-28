import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { Priority, ProjectStatus } from '../../../generated/prisma/client';
export declare class QueryProjectsDto extends PaginationQueryDto {
    status?: ProjectStatus;
    priority?: Priority;
}
