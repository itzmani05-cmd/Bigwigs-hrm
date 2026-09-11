import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class QueryEmployeesDto extends PaginationQueryDto {
    departmentId?: string;
    designationId?: string;
    employmentStatus?: string;
}
