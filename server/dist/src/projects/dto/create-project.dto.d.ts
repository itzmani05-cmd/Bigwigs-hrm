export declare const PROJECT_STATUSES: readonly ["PLANNING", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"];
export declare const PROJECT_PRIORITIES: readonly ["LOW", "MEDIUM", "HIGH", "URGENT"];
export declare class CreateProjectDto {
    name: string;
    description?: string;
    projectCode: string;
    status?: string;
    priority?: string;
    startDate?: string;
    endDate?: string;
    ownerId?: string;
}
