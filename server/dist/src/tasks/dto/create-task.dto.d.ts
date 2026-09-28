import { Priority } from '../../../generated/prisma/client';
export declare class CreateTaskDto {
    title: string;
    description?: string;
    groupId?: string;
    priority?: Priority;
    startDate?: string;
    dueDate?: string;
}
