import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
import { ShiftsService } from './shifts.service';
export declare class ShiftsController {
    private readonly shiftsService;
    constructor(shiftsService: ShiftsService);
    list(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        startTime: Date;
        endTime: Date;
        breakDurationMinutes: number;
        lateGraceMinutes: number;
        isOvernight: boolean;
    }[]>;
    get(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        startTime: Date;
        endTime: Date;
        breakDurationMinutes: number;
        lateGraceMinutes: number;
        isOvernight: boolean;
    }>;
    create(dto: CreateShiftDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        startTime: Date;
        endTime: Date;
        breakDurationMinutes: number;
        lateGraceMinutes: number;
        isOvernight: boolean;
    }>;
    update(id: string, dto: UpdateShiftDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        startTime: Date;
        endTime: Date;
        breakDurationMinutes: number;
        lateGraceMinutes: number;
        isOvernight: boolean;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
