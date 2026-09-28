import type { User } from '../../generated/prisma/client';
import { AttendanceService } from './attendance.service';
import { QueryAttendanceDto } from './dto/query-attendance.dto';
export declare class EmployeeAttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    list(employeeId: string, query: QueryAttendanceDto, currentUser: User): Promise<{
        items: ({
            employee: {
                id: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                departmentId: string | null;
                shiftId: string | null;
            };
            correctedByUser: {
                id: string;
                email: string;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            employeeId: string;
            attendanceDate: Date;
            checkInAt: Date | null;
            checkOutAt: Date | null;
            status: import("../../generated/prisma/enums").AttendanceStatus;
            lateMinutes: number;
            totalWorkMinutes: number;
            totalBreakMinutes: number;
            source: import("../../generated/prisma/enums").AttendanceSource;
            correctionReason: string | null;
            correctedBy: string | null;
            correctedAt: Date | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
