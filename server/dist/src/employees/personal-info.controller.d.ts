import { UpsertPersonalInfoDto } from './dto/upsert-personal-info.dto';
import { PersonalInfoService } from './personal-info.service';
export declare class PersonalInfoController {
    private readonly personalInfoService;
    constructor(personalInfoService: PersonalInfoService);
    get(employeeId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        dateOfBirth: Date | null;
        gender: string | null;
        maritalStatus: string | null;
        personalEmail: string | null;
        phone: string | null;
        alternatePhone: string | null;
        addressLine1: string | null;
        addressLine2: string | null;
        city: string | null;
        state: string | null;
        country: string | null;
        postalCode: string | null;
    } | null>;
    upsert(employeeId: string, dto: UpsertPersonalInfoDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        dateOfBirth: Date | null;
        gender: string | null;
        maritalStatus: string | null;
        personalEmail: string | null;
        phone: string | null;
        alternatePhone: string | null;
        addressLine1: string | null;
        addressLine2: string | null;
        city: string | null;
        state: string | null;
        country: string | null;
        postalCode: string | null;
    }>;
}
