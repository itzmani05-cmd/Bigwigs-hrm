export declare const PROJECT_TARGET_STATUSES: readonly ["IN_PROGRESS", "AT_RISK", "COMPLETED"];
export declare class CreateProjectTargetDto {
    title: string;
    description?: string;
    targetValue: number;
    currentValue?: number;
    unit?: string;
    startDate?: string;
    dueDate?: string;
    status?: string;
}
