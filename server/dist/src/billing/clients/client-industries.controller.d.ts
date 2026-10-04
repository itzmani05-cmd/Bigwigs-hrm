import { AuditService } from '../../audit/audit.service';
import type { User } from '../../../generated/prisma/client';
import { ClientIndustriesService } from './client-industries.service';
import { CreateClientIndustryDto, UpdateClientIndustryDto } from './dto/client-industry.dto';
export declare class ClientIndustriesController {
    private readonly industriesService;
    private readonly auditService;
    constructor(industriesService: ClientIndustriesService, auditService: AuditService);
    list(includeInactive?: boolean): import("../../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        _count: {
            clients: number;
        };
    } & {
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        label: string;
    })[]>;
    create(dto: CreateClientIndustryDto, currentUser: User): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        label: string;
    }>;
    update(id: string, dto: UpdateClientIndustryDto, currentUser: User): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        label: string;
    }>;
    remove(id: string, currentUser: User): Promise<{
        message: string;
    }>;
}
