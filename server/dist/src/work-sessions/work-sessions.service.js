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
exports.WorkSessionsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const attendance_access_service_1 = require("../attendance/attendance-access.service");
let WorkSessionsService = class WorkSessionsService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async listForAttendance(attendanceId, userId) {
        const attendance = await this.requireAttendance(attendanceId);
        await this.access.assertOwnOrElevated(userId, attendance_access_service_1.WORK_SESSIONS_READ_ALL_PERMISSION, attendance.employeeId);
        return this.prisma.workSession.findMany({
            where: { attendanceId },
            orderBy: { startedAt: 'asc' },
        });
    }
    async start(attendanceId, userId) {
        const employeeId = await this.access.requireEmployeeId(userId);
        const attendance = await this.requireAttendance(attendanceId);
        if (attendance.employeeId !== employeeId) {
            throw new common_1.ForbiddenException('You can only start work sessions on your own attendance record');
        }
        if (!attendance.checkInAt) {
            throw new common_1.BadRequestException('You must check in before starting a work session');
        }
        if (attendance.checkOutAt) {
            throw new common_1.BadRequestException('This attendance day has already been checked out');
        }
        const activeSession = await this.prisma.workSession.findFirst({
            where: { employeeId, endedAt: null },
        });
        if (activeSession) {
            throw new common_1.ConflictException('You already have an active work session');
        }
        try {
            return await this.prisma.workSession.create({
                data: {
                    attendanceId,
                    employeeId,
                    startedAt: new Date(),
                    activeEmployeeId: employeeId,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ConflictException('You already have an active work session');
            }
            throw error;
        }
    }
    async get(sessionId, userId) {
        const session = await this.requireSession(sessionId);
        await this.access.assertOwnOrElevated(userId, attendance_access_service_1.WORK_SESSIONS_READ_ALL_PERMISSION, session.employeeId);
        return session;
    }
    async end(sessionId, userId) {
        const employeeId = await this.access.requireEmployeeId(userId);
        const session = await this.requireSession(sessionId);
        if (session.employeeId !== employeeId) {
            throw new common_1.ForbiddenException('You can only end your own work sessions');
        }
        if (session.endedAt) {
            throw new common_1.ConflictException('This work session has already ended');
        }
        const endedAt = new Date();
        const durationMinutes = Math.max(0, Math.round((endedAt.getTime() - session.startedAt.getTime()) / 60_000));
        return this.prisma.$transaction(async (tx) => {
            const updated = await tx.workSession.update({
                where: { id: sessionId },
                data: { endedAt, durationMinutes, activeEmployeeId: null },
            });
            await this.recomputeAttendanceTotal(tx, session.attendanceId);
            return updated;
        });
    }
    async update(sessionId, dto, userId) {
        const employeeId = await this.access.requireEmployeeId(userId);
        const session = await this.requireSession(sessionId);
        if (session.employeeId !== employeeId) {
            throw new common_1.ForbiddenException('You can only edit your own work sessions');
        }
        const startedAt = dto.startedAt
            ? new Date(dto.startedAt)
            : session.startedAt;
        const endedAt = dto.endedAt
            ? new Date(dto.endedAt)
            : (session.endedAt ?? null);
        if (endedAt && endedAt <= startedAt) {
            throw new common_1.BadRequestException('End time must be after start time');
        }
        if (endedAt) {
            const siblings = await this.prisma.workSession.findMany({
                where: {
                    attendanceId: session.attendanceId,
                    id: { not: sessionId },
                    endedAt: { not: null },
                },
            });
            const overlaps = siblings.some((sibling) => startedAt < sibling.endedAt && endedAt > sibling.startedAt);
            if (overlaps) {
                throw new common_1.BadRequestException('This session overlaps with another work session on the same day');
            }
        }
        const durationMinutes = endedAt
            ? Math.max(0, Math.round((endedAt.getTime() - startedAt.getTime()) / 60_000))
            : null;
        return this.prisma.$transaction(async (tx) => {
            const updated = await tx.workSession.update({
                where: { id: sessionId },
                data: {
                    startedAt,
                    endedAt,
                    durationMinutes,
                    activeEmployeeId: endedAt ? null : session.employeeId,
                },
            });
            await this.recomputeAttendanceTotal(tx, session.attendanceId);
            return updated;
        });
    }
    async recomputeAttendanceTotal(tx, attendanceId) {
        const sessions = await tx.workSession.findMany({
            where: { attendanceId },
            select: { durationMinutes: true },
        });
        const totalWorkMinutes = sessions.reduce((sum, session) => sum + (session.durationMinutes ?? 0), 0);
        await tx.attendance.update({
            where: { id: attendanceId },
            data: { totalWorkMinutes },
        });
    }
    async requireAttendance(attendanceId) {
        const attendance = await this.prisma.attendance.findUnique({
            where: { id: attendanceId },
        });
        if (!attendance) {
            throw new common_1.NotFoundException('Attendance record not found');
        }
        return attendance;
    }
    async requireSession(sessionId) {
        const session = await this.prisma.workSession.findUnique({
            where: { id: sessionId },
        });
        if (!session) {
            throw new common_1.NotFoundException('Work session not found');
        }
        return session;
    }
};
exports.WorkSessionsService = WorkSessionsService;
exports.WorkSessionsService = WorkSessionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        attendance_access_service_1.AttendanceAccessService])
], WorkSessionsService);
//# sourceMappingURL=work-sessions.service.js.map