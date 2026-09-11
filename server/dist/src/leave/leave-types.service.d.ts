import { PrismaService } from '../prisma/prisma.service';
import type { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import type { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
export declare class LeaveTypesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    remove(id: string): Promise<void>;
    private assertCodeFree;
}
