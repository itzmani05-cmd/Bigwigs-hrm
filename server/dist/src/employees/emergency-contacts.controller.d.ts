import { CreateEmergencyContactDto } from './dto/create-emergency-contact.dto';
import { UpdateEmergencyContactDto } from './dto/update-emergency-contact.dto';
import { EmergencyContactsService } from './emergency-contacts.service';
export declare class EmergencyContactsController {
    private readonly emergencyContactsService;
    constructor(emergencyContactsService: EmergencyContactsService);
    list(employeeId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        phone: string;
        alternatePhone: string | null;
        relationship: string;
        address: string | null;
        isPrimary: boolean;
    }[]>;
    create(employeeId: string, dto: CreateEmergencyContactDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        phone: string;
        alternatePhone: string | null;
        relationship: string;
        address: string | null;
        isPrimary: boolean;
    }>;
    update(employeeId: string, contactId: string, dto: UpdateEmergencyContactDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        employeeId: string;
        phone: string;
        alternatePhone: string | null;
        relationship: string;
        address: string | null;
        isPrimary: boolean;
    }>;
    remove(employeeId: string, contactId: string): Promise<{
        message: string;
    }>;
}
