import { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
import { LeaveTypesService } from './leave-types.service';
export declare class LeaveTypesController {
    private readonly leaveTypesService;
    constructor(leaveTypesService: LeaveTypesService);
    list(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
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
    }[]>;
    get(id: string): Promise<{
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
    }>;
    create(dto: CreateLeaveTypeDto): Promise<{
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
    }>;
    update(id: string, dto: UpdateLeaveTypeDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
