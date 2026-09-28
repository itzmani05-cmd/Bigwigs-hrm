import { PrismaService } from '../prisma/prisma.service';
import type { CreateHolidayDto } from './dto/create-holiday.dto';
import type { UpdateHolidayDto } from './dto/update-holiday.dto';
export declare class HolidaysService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        holidayDate: Date;
        holidayType: import("../../generated/prisma/enums").HolidayType;
        isOptional: boolean;
    }[]>;
    get(id: string): Promise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        holidayDate: Date;
        holidayType: import("../../generated/prisma/enums").HolidayType;
        isOptional: boolean;
    }>;
    create(dto: CreateHolidayDto, createdBy: string): import("../../generated/prisma/models").Prisma__HolidayClient<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        holidayDate: Date;
        holidayType: import("../../generated/prisma/enums").HolidayType;
        isOptional: boolean;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    update(id: string, dto: UpdateHolidayDto): Promise<{
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        holidayDate: Date;
        holidayType: import("../../generated/prisma/enums").HolidayType;
        isOptional: boolean;
    }>;
    remove(id: string): Promise<void>;
}
