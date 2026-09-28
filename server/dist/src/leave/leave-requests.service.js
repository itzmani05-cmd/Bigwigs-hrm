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
exports.LeaveRequestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("../../generated/prisma/client");
const REQUEST_INCLUDE = {
    employee: true,
    leaveType: true,
    approvals: true,
};
let LeaveRequestsService = class LeaveRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getEmployeeForUser(userId) {
        const employee = await this.prisma.employee.findUnique({
            where: { userId },
        });
        if (!employee) {
            throw new common_1.BadRequestException('The current user has no employee profile');
        }
        return employee;
    }
    async apply(userId, dto) {
        const employee = await this.getEmployeeForUser(userId);
        const leaveType = await this.prisma.leaveType.findUnique({
            where: { id: dto.leaveTypeId },
        });
        if (!leaveType || !leaveType.isActive) {
            throw new common_1.NotFoundException('Leave type not found');
        }
        const startDate = new Date(dto.startDate);
        const endDate = new Date(dto.endDate);
        if (endDate < startDate) {
            throw new common_1.BadRequestException('End date cannot be before start date');
        }
        const durationDays = dto.isHalfDay
            ? 0.5
            : Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        const year = startDate.getFullYear();
        const balance = await this.prisma.leaveBalance.findUnique({
            where: {
                employeeId_leaveTypeId_year: {
                    employeeId: employee.id,
                    leaveTypeId: dto.leaveTypeId,
                    year,
                },
            },
        });
        if (!balance || Number(balance.remainingDays) < durationDays) {
            throw new common_1.BadRequestException('Not enough leave balance for this request');
        }
        return this.prisma.$transaction(async (tx) => {
            const leaveRequest = await tx.leaveRequest.create({
                data: {
                    employeeId: employee.id,
                    leaveTypeId: dto.leaveTypeId,
                    startDate,
                    endDate,
                    durationDays,
                    isHalfDay: dto.isHalfDay ?? false,
                    halfDayType: dto.halfDayType,
                    reason: dto.reason,
                    attachmentId: dto.attachmentId,
                    appliedAt: new Date(),
                },
                include: REQUEST_INCLUDE,
            });
            await tx.leaveBalance.update({
                where: { id: balance.id },
                data: {
                    pendingDays: Number(balance.pendingDays) + durationDays,
                    remainingDays: Number(balance.remainingDays) - durationDays,
                },
            });
            return leaveRequest;
        });
    }
    list(employeeId, status) {
        return this.prisma.leaveRequest.findMany({
            where: { employeeId, status },
            include: REQUEST_INCLUDE,
            orderBy: { appliedAt: 'desc' },
        });
    }
    async listMine(userId) {
        const employee = await this.getEmployeeForUser(userId);
        return this.list(employee.id);
    }
    pendingApprovals() {
        return this.list(undefined, client_1.LeaveStatus.PENDING);
    }
    async get(id) {
        const leaveRequest = await this.prisma.leaveRequest.findUnique({
            where: { id },
            include: REQUEST_INCLUDE,
        });
        if (!leaveRequest) {
            throw new common_1.NotFoundException('Leave request not found');
        }
        return leaveRequest;
    }
    async cancel(id, userId) {
        const employee = await this.getEmployeeForUser(userId);
        const leaveRequest = await this.get(id);
        if (leaveRequest.employeeId !== employee.id) {
            throw new common_1.BadRequestException('You can only cancel your own leave requests');
        }
        if (!['PENDING', 'APPROVED'].includes(leaveRequest.status)) {
            throw new common_1.BadRequestException('Only pending or approved requests can be cancelled');
        }
        const balance = await this.getBalanceOrThrow(leaveRequest.employeeId, leaveRequest.leaveTypeId, leaveRequest.startDate);
        const duration = Number(leaveRequest.durationDays);
        return this.prisma.$transaction(async (tx) => {
            await tx.leaveBalance.update({
                where: { id: balance.id },
                data: leaveRequest.status === 'PENDING'
                    ? {
                        pendingDays: Number(balance.pendingDays) - duration,
                        remainingDays: Number(balance.remainingDays) + duration,
                    }
                    : {
                        usedDays: Number(balance.usedDays) - duration,
                        remainingDays: Number(balance.remainingDays) + duration,
                    },
            });
            return tx.leaveRequest.update({
                where: { id },
                data: { status: 'CANCELLED' },
                include: REQUEST_INCLUDE,
            });
        });
    }
    async approve(id, approverUserId, dto) {
        const approver = await this.getEmployeeForUser(approverUserId);
        const leaveRequest = await this.assertPending(id);
        const balance = await this.getBalanceOrThrow(leaveRequest.employeeId, leaveRequest.leaveTypeId, leaveRequest.startDate);
        const duration = Number(leaveRequest.durationDays);
        return this.prisma.$transaction(async (tx) => {
            await tx.leaveBalance.update({
                where: { id: balance.id },
                data: {
                    pendingDays: Number(balance.pendingDays) - duration,
                    usedDays: Number(balance.usedDays) + duration,
                },
            });
            await tx.leaveApproval.create({
                data: {
                    leaveRequestId: id,
                    approverId: approver.id,
                    approvalLevel: 1,
                    status: 'APPROVED',
                    actionedAt: new Date(),
                    comments: dto.comments,
                },
            });
            return tx.leaveRequest.update({
                where: { id },
                data: { status: 'APPROVED' },
                include: REQUEST_INCLUDE,
            });
        });
    }
    async reject(id, approverUserId, dto) {
        const approver = await this.getEmployeeForUser(approverUserId);
        const leaveRequest = await this.assertPending(id);
        const balance = await this.getBalanceOrThrow(leaveRequest.employeeId, leaveRequest.leaveTypeId, leaveRequest.startDate);
        const duration = Number(leaveRequest.durationDays);
        return this.prisma.$transaction(async (tx) => {
            await tx.leaveBalance.update({
                where: { id: balance.id },
                data: {
                    pendingDays: Number(balance.pendingDays) - duration,
                    remainingDays: Number(balance.remainingDays) + duration,
                },
            });
            await tx.leaveApproval.create({
                data: {
                    leaveRequestId: id,
                    approverId: approver.id,
                    approvalLevel: 1,
                    status: 'REJECTED',
                    actionedAt: new Date(),
                    comments: dto.comments,
                },
            });
            return tx.leaveRequest.update({
                where: { id },
                data: { status: 'REJECTED' },
                include: REQUEST_INCLUDE,
            });
        });
    }
    async sendBack(id, approverUserId, dto) {
        const approver = await this.getEmployeeForUser(approverUserId);
        await this.assertPending(id);
        await this.prisma.leaveApproval.create({
            data: {
                leaveRequestId: id,
                approverId: approver.id,
                approvalLevel: 1,
                status: 'SENT_BACK',
                actionedAt: new Date(),
                comments: dto.comments,
            },
        });
        return this.prisma.leaveRequest.update({
            where: { id },
            data: { status: 'SENT_BACK' },
            include: REQUEST_INCLUDE,
        });
    }
    async assertPending(id) {
        const leaveRequest = await this.get(id);
        if (leaveRequest.status !== 'PENDING') {
            throw new common_1.BadRequestException('Only pending leave requests can be actioned');
        }
        return leaveRequest;
    }
    async getBalanceOrThrow(employeeId, leaveTypeId, referenceDate) {
        const balance = await this.prisma.leaveBalance.findUnique({
            where: {
                employeeId_leaveTypeId_year: {
                    employeeId,
                    leaveTypeId,
                    year: referenceDate.getFullYear(),
                },
            },
        });
        if (!balance) {
            throw new common_1.NotFoundException('Leave balance not found for this request');
        }
        return balance;
    }
};
exports.LeaveRequestsService = LeaveRequestsService;
exports.LeaveRequestsService = LeaveRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LeaveRequestsService);
//# sourceMappingURL=leave-requests.service.js.map