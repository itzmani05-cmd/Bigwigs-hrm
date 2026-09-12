import { PrismaService } from '../prisma/prisma.service';
import type { CreateRoleDto } from './dto/create-role.dto';
import type { UpdateRoleDto } from './dto/update-role.dto';
export declare class RbacService {
    private readonly prisma;
    private readonly permissionCache;
    constructor(prisma: PrismaService);
    getUserPermissionKeys(userId: string): Promise<Set<string>>;
    getUserRoles(userId: string): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        role: {
            id: string;
            name: string;
            description: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        id: string;
        userId: string;
        roleId: string;
        assignedBy: string | null;
        assignedAt: Date;
        revokedAt: Date | null;
    })[]>;
    private invalidatePermissionCache;
    listRoles(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        rolePermissions: ({
            permission: {
                id: string;
                name: string;
                description: string | null;
                createdAt: Date;
                updatedAt: Date;
                module: string;
                action: string;
            };
        } & {
            id: string;
            createdAt: Date;
            roleId: string;
            permissionId: string;
        })[];
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    })[]>;
    getRole(id: string): Promise<{
        rolePermissions: ({
            permission: {
                id: string;
                name: string;
                description: string | null;
                createdAt: Date;
                updatedAt: Date;
                module: string;
                action: string;
            };
        } & {
            id: string;
            createdAt: Date;
            roleId: string;
            permissionId: string;
        })[];
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    createRole(dto: CreateRoleDto): Promise<{
        rolePermissions: ({
            permission: {
                id: string;
                name: string;
                description: string | null;
                createdAt: Date;
                updatedAt: Date;
                module: string;
                action: string;
            };
        } & {
            id: string;
            createdAt: Date;
            roleId: string;
            permissionId: string;
        })[];
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateRole(id: string, dto: UpdateRoleDto): Promise<{
        rolePermissions: ({
            permission: {
                id: string;
                name: string;
                description: string | null;
                createdAt: Date;
                updatedAt: Date;
                module: string;
                action: string;
            };
        } & {
            id: string;
            createdAt: Date;
            roleId: string;
            permissionId: string;
        })[];
    } & {
        id: string;
        name: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    deleteRole(id: string): Promise<void>;
    listPermissions(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        name: string;
        description: string | null;
        createdAt: Date;
        updatedAt: Date;
        module: string;
        action: string;
    }[]>;
    assignRole(userId: string, roleId: string, assignedBy: string): Promise<{
        id: string;
        userId: string;
        roleId: string;
        assignedBy: string | null;
        assignedAt: Date;
        revokedAt: Date | null;
    }>;
    removeRole(userId: string, roleId: string): Promise<{
        id: string;
        userId: string;
        roleId: string;
        assignedBy: string | null;
        assignedAt: Date;
        revokedAt: Date | null;
    }>;
}
