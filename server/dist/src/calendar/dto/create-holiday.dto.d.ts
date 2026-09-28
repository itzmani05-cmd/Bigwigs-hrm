import { HolidayType } from '../../../generated/prisma/client';
export declare class CreateHolidayDto {
    name: string;
    description?: string;
    holidayDate: string;
    holidayType: HolidayType;
    isOptional?: boolean;
}
