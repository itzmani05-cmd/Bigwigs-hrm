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
exports.LeaveBalancesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let LeaveBalancesService = class LeaveBalancesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(employeeId) {
        return this.prisma.leaveBalance.findMany({
            where: { employeeId },
            include: { leaveType: true },
            orderBy: { year: 'desc' },
        });
    }
    async create(employeeId, dto) {
        const existing = await this.prisma.leaveBalance.findUnique({
            where: {
                employeeId_leaveTypeId_year: {
                    employeeId,
                    leaveTypeId: dto.leaveTypeId,
                    year: dto.year,
                },
            },
        });
        if (existing) {
            throw new common_1.ConflictException('A balance for this leave type and year already exists');
        }
        const carriedForwardDays = dto.carriedForwardDays ?? 0;
        return this.prisma.leaveBalance.create({
            data: {
                employeeId,
                leaveTypeId: dto.leaveTypeId,
                year: dto.year,
                allocatedDays: dto.allocatedDays,
                carriedForwardDays,
                remainingDays: dto.allocatedDays + carriedForwardDays,
            },
        });
    }
    async update(employeeId, balanceId, dto) {
        const balance = await this.getOwned(employeeId, balanceId);
        const allocatedDays = dto.allocatedDays ?? Number(balance.allocatedDays);
        const carriedForwardDays = dto.carriedForwardDays ?? Number(balance.carriedForwardDays);
        const remainingDays = allocatedDays +
            carriedForwardDays -
            Number(balance.usedDays) -
            Number(balance.pendingDays);
        return this.prisma.leaveBalance.update({
            where: { id: balanceId },
            data: { allocatedDays, carriedForwardDays, remainingDays },
        });
    }
    async getOwned(employeeId, balanceId) {
        const balance = await this.prisma.leaveBalance.findUnique({
            where: { id: balanceId },
        });
        if (!balance || balance.employeeId !== employeeId) {
            throw new common_1.NotFoundException('Leave balance not found');
        }
        return balance;
    }
};
exports.LeaveBalancesService = LeaveBalancesService;
exports.LeaveBalancesService = LeaveBalancesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LeaveBalancesService);
//# sourceMappingURL=leave-balances.service.js.map