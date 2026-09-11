import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class QueryAttendanceDto extends PaginationQueryDto {
    employeeId?: string;
    departmentId?: string;
    teamId?: string;
    status?: string;
    fromDate?: string;
    toDate?: string;
}
