import { PrismaService } from '../prisma/prisma.service';
import type { CreateShiftDto } from './dto/create-shift.dto';
import type { UpdateShiftDto } from './dto/update-shift.dto';
export declare class ShiftsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    remove(id: string): Promise<void>;
    private toTime;
    private assertCodeFree;
}
