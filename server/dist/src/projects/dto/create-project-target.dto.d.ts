import { ProjectTargetStatus } from '../../../generated/prisma/client';
export declare class CreateProjectTargetDto {
    title: string;
    description?: string;
    targetValue: number;
    currentValue?: number;
    unit?: string;
    startDate?: string;
    dueDate?: string;
    status?: ProjectTargetStatus;
}
