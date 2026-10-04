import { PrismaService } from '../../prisma/prisma.service';
import type { CreateClientIndustryDto, UpdateClientIndustryDto } from './dto/client-industry.dto';
export declare class ClientIndustriesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    create(dto: CreateClientIndustryDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        label: string;
    }>;
    update(id: string, dto: UpdateClientIndustryDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        label: string;
    }>;
    remove(id: string): Promise<void>;
    private assertExists;
}
