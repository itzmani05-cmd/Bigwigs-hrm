export declare const TASK_PRIORITIES: readonly ["LOW", "MEDIUM", "HIGH", "URGENT"];
export declare class CreateTaskDto {
    title: string;
    description?: string;
    groupId?: string;
    priority?: string;
    startDate?: string;
    dueDate?: string;
}
