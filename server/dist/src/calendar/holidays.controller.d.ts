import type { User } from '../../generated/prisma/client';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
import { HolidaysService } from './holidays.service';
export declare class HolidaysController {
    private readonly holidaysService;
    constructor(holidaysService: HolidaysService);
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
    create(dto: CreateHolidayDto, currentUser: User): import("../../generated/prisma/models").Prisma__HolidayClient<{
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
    remove(id: string): Promise<{
        message: string;
    }>;
}
