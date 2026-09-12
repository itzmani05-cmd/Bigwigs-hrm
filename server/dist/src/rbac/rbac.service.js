"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RbacService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const PERMISSION_CACHE_TTL_MS = 60_000;
let RbacService = class RbacService {
    prisma;
    permissionCache = new Map();
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getUserPermissionKeys(userId) {
        const cached = this.permissionCache.get(userId);
        if (cached && cached.expiresAt > Date.now()) {
            return cached.keys;
        }
        const userRoles = await this.prisma.userRole.findMany({
            where: { userId, revokedAt: null },
            include: {
                role: {
                    include: { rolePermissions: { include: { permission: true } } },
                },
            },
        });
        const keys = new Set();
        for (const userRole of userRoles) {
            for (const rolePermission of userRole.role.rolePermissions) {
                keys.add(`${rolePermission.permission.module}:${rolePermission.permission.action}`);
            }
        }
        this.permissionCache.set(userId, {
            keys,
            expiresAt: Date.now() + PERMISSION_CACHE_TTL_MS,
        });
        return keys;
    }
    getUserRoles(userId) {
        return this.prisma.userRole.findMany({
            where: { userId, revokedAt: null },
            include: { role: true },
            orderBy: { assignedAt: 'desc' },
        });
    }
    invalidatePermissionCache(userId) {
        if (userId) {
            this.permissionCache.delete(userId);
        }
        else {
            this.permissionCache.clear();
        }
    }
    listRoles() {
        return this.prisma.role.findMany({
            include: { rolePermissions: { include: { permission: true } } },
            orderBy: { name: 'asc' },
        });
    }
    async getRole(id) {
        const role = await this.prisma.role.findUnique({
            where: { id },
            include: { rolePermissions: { include: { permission: true } } },
        });
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
        }
        return role;
    }
    async createRole(dto) {
        const existing = await this.prisma.role.findUnique({
            where: { name: dto.name },
        });
        if (existing) {
            throw new common_1.ConflictException('A role with this name already exists');
        }
        return this.prisma.role.create({
            data: {
                name: dto.name,
                description: dto.description,
                rolePermissions: dto.permissionIds
                    ? {
                        create: dto.permissionIds.map((permissionId) => ({
                            permissionId,
                        })),
                    }
                    : undefined,
            },
            include: { rolePermissions: { include: { permission: true } } },
        });
    }
    async updateRole(id, dto) {
        await this.getRole(id);
        if (dto.permissionIds) {
            await this.prisma.rolePermission.deleteMany({ where: { roleId: id } });
        }
        this.invalidatePermissionCache();
        return this.prisma.role.update({
            where: { id },
            data: {
                name: dto.name,
                description: dto.description,
                isActive: dto.isActive,
                rolePermissions: dto.permissionIds
                    ? {
                        create: dto.permissionIds.map((permissionId) => ({
                            permissionId,
                        })),
                    }
                    : undefined,
            },
            include: { rolePermissions: { include: { permission: true } } },
        });
    }
    async deleteRole(id) {
        await this.getRole(id);
        await this.prisma.role.delete({ where: { id } });
        this.invalidatePermissionCache();
    }
    listPermissions() {
        return this.prisma.permission.findMany({
            orderBy: [{ module: 'asc' }, { action: 'asc' }],
        });
    }
    async assignRole(userId, roleId, assignedBy) {
        const [user, role] = await Promise.all([
            this.prisma.user.findUnique({ where: { id: userId } }),
            this.prisma.role.findUnique({ where: { id: roleId } }),
        ]);
        if (!user) {
            throw new common_1.NotFoundException('User not found');
        }
        if (!role) {
            throw new common_1.NotFoundException('Role not found');
        }
        const existing = await this.prisma.userRole.findUnique({
            where: { userId_roleId: { userId, roleId } },
        });
        if (existing && !existing.revokedAt) {
            throw new common_1.ConflictException('User already has this role');
        }
        this.invalidatePermissionCache(userId);
        if (existing) {
            return this.prisma.userRole.update({
                where: { id: existing.id },
                data: { revokedAt: null, assignedBy, assignedAt: new Date() },
            });
        }
        return this.prisma.userRole.create({
            data: { userId, roleId, assignedBy, assignedAt: new Date() },
        });
    }
    async removeRole(userId, roleId) {
        const existing = await this.prisma.userRole.findUnique({
            where: { userId_roleId: { userId, roleId } },
        });
        if (!existing || existing.revokedAt) {
            throw new common_1.NotFoundException('User does not have this role');
        }
        this.invalidatePermissionCache(userId);
        return this.prisma.userRole.update({
            where: { id: existing.id },
            data: { revokedAt: new Date() },
        });
    }
};
exports.RbacService = RbacService;
exports.RbacService = RbacService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RbacService);
//# sourceMappingURL=rbac.service.js.map