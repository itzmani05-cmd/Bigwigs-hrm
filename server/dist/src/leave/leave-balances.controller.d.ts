import { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';
import { LeaveBalancesService } from './leave-balances.service';
export declare class LeaveBalancesController {
    private readonly leaveBalancesService;
    constructor(leaveBalancesService: LeaveBalancesService);
    list(employeeId: string): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        leaveType: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            code: string;
            defaultDaysPerYear: import("@prisma/client-runtime-utils").Decimal;
            isPaid: boolean;
            allowHalfDay: boolean;
            requiresAttachment: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        leaveTypeId: string;
        year: number;
        allocatedDays: import("@prisma/client-runtime-utils").Decimal;
        carriedForwardDays: import("@prisma/client-runtime-utils").Decimal;
        usedDays: import("@prisma/client-runtime-utils").Decimal;
        pendingDays: import("@prisma/client-runtime-utils").Decimal;
        remainingDays: import("@prisma/client-runtime-utils").Decimal;
    })[]>;
    create(employeeId: string, dto: CreateLeaveBalanceDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        leaveTypeId: string;
        year: number;
        allocatedDays: import("@prisma/client-runtime-utils").Decimal;
        carriedForwardDays: import("@prisma/client-runtime-utils").Decimal;
        usedDays: import("@prisma/client-runtime-utils").Decimal;
        pendingDays: import("@prisma/client-runtime-utils").Decimal;
        remainingDays: import("@prisma/client-runtime-utils").Decimal;
    }>;
    update(employeeId: string, balanceId: string, dto: UpdateLeaveBalanceDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        leaveTypeId: string;
        year: number;
        allocatedDays: import("@prisma/client-runtime-utils").Decimal;
        carriedForwardDays: import("@prisma/client-runtime-utils").Decimal;
        usedDays: import("@prisma/client-runtime-utils").Decimal;
        pendingDays: import("@prisma/client-runtime-utils").Decimal;
        remainingDays: import("@prisma/client-runtime-utils").Decimal;
    }>;
}
