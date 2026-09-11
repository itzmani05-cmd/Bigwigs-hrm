import { PrismaService } from '../prisma/prisma.service';
import type { CreateEmergencyContactDto } from './dto/create-emergency-contact.dto';
import type { UpdateEmergencyContactDto } from './dto/update-emergency-contact.dto';
export declare class EmergencyContactsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private assertEmployeeExists;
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
    remove(employeeId: string, contactId: string): Promise<void>;
    private getOwned;
}
