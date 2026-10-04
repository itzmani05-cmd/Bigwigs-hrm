import { Priority, ProjectStatus } from '../../../generated/prisma/client';
export declare class CreateProjectDto {
    name: string;
    description?: string;
    projectCode: string;
    status?: ProjectStatus;
    priority?: Priority;
    startDate?: string;
    endDate?: string;
    ownerId?: string;
    clientId?: string | null;
}
