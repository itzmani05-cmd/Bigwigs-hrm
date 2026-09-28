import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { AttendanceStatus } from '../../../generated/prisma/client';
export declare class QueryAttendanceDto extends PaginationQueryDto {
    employeeId?: string;
    departmentId?: string;
    teamId?: string;
    status?: AttendanceStatus;
    fromDate?: string;
    toDate?: string;
}
