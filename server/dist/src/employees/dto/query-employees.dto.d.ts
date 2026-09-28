import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { EmploymentStatus } from '../../../generated/prisma/client';
export declare class QueryEmployeesDto extends PaginationQueryDto {
    departmentId?: string;
    designationId?: string;
    employmentStatus?: EmploymentStatus;
}
