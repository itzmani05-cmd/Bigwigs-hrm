export declare const ATTENDANCE_STATUSES: readonly ["PRESENT", "LATE", "EARLY_CHECKOUT", "ABSENT"];
export declare class CorrectAttendanceDto {
    checkInAt?: string;
    checkOutAt?: string;
    status?: string;
    reason: string;
}
