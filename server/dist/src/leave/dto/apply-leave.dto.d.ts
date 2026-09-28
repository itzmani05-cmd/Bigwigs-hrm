import { HalfDayType } from '../../../generated/prisma/client';
export declare class ApplyLeaveDto {
    leaveTypeId: string;
    startDate: string;
    endDate: string;
    isHalfDay?: boolean;
    halfDayType?: HalfDayType;
    reason?: string;
    attachmentId?: string;
}
