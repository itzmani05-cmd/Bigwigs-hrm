import { AttendanceStatus } from '../../../generated/prisma/client';
export declare class CorrectAttendanceDto {
    checkInAt?: string;
    checkOutAt?: string;
    status?: AttendanceStatus;
    reason: string;
}
