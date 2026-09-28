import { Priority } from '../../../generated/prisma/client';
export declare class QueryTasksDto {
    search?: string;
    priority?: Priority;
    groupId?: string;
    assigneeId?: string;
}
