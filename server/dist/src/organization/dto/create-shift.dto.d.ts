export declare class CreateShiftDto {
    name: string;
    code: string;
    startTime: string;
    endTime: string;
    breakDurationMinutes?: number;
    lateGraceMinutes?: number;
    isOvernight?: boolean;
}
