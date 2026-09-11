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
exports.AttendanceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const timezone_util_1 = require("../common/timezone.util");
const attendance_access_service_1 = require("./attendance-access.service");
const ATTENDANCE_INCLUDE = {
    employee: {
        select: {
            id: true,
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            departmentId: true,
            shiftId: true,
        },
    },
    correctedByUser: { select: { id: true, email: true } },
};
let AttendanceService = class AttendanceService {
    prisma;
    access;
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async list(query, userId) {
        const { employeeId: ownEmployeeId, isElevated } = await this.access.assertOwnOrElevated(userId, attendance_access_service_1.ATTENDANCE_READ_ALL_PERMISSION, query.employeeId);
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const where = {
            employeeId: isElevated ? query.employeeId : (ownEmployeeId ?? undefined),
            status: query.status,
            attendanceDate: this.dateRangeFilter(query.fromDate, query.toDate),
            employee: query.departmentId || query.teamId
                ? {
                    departmentId: query.departmentId,
                    teamMemberships: query.teamId
                        ? { some: { teamId: query.teamId, isActive: true } }
                        : undefined,
                }
                : undefined,
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.attendance.findMany({
                where,
                include: ATTENDANCE_INCLUDE,
                orderBy: { attendanceDate: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.attendance.count({ where }),
        ]);
        return { items, total, page, limit };
    }
    listForEmployee(employeeId, query, userId) {
        return this.list({ ...query, employeeId }, userId);
    }
    async get(attendanceId, userId) {
        const attendance = await this.prisma.attendance.findUnique({
            where: { id: attendanceId },
            include: ATTENDANCE_INCLUDE,
        });
        if (!attendance) {
            throw new common_1.NotFoundException('Attendance record not found');
        }
        await this.access.assertOwnOrElevated(userId, attendance_access_service_1.ATTENDANCE_READ_ALL_PERMISSION, attendance.employeeId);
        return attendance;
    }
    async checkIn(userId) {
        const employeeId = await this.access.requireEmployeeId(userId);
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
            include: { shift: true },
        });
        const timeZone = (0, timezone_util_1.getCompanyTimeZone)();
        const now = new Date();
        const dateKey = (0, timezone_util_1.toDateKey)(now, timeZone);
        const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);
        const existing = await this.prisma.attendance.findUnique({
            where: { employeeId_attendanceDate: { employeeId, attendanceDate } },
        });
        if (existing?.checkInAt) {
            throw new common_1.ConflictException('You have already checked in today');
        }
        let status = 'PRESENT';
        let lateMinutes = 0;
        if (employee?.shift) {
            const shiftStart = (0, timezone_util_1.combineDateAndTimeInZone)(dateKey, employee.shift.startTime, timeZone);
            const graceMs = employee.shift.lateGraceMinutes * 60_000;
            if (now.getTime() > shiftStart.getTime() + graceMs) {
                status = 'LATE';
                lateMinutes = Math.round((now.getTime() - shiftStart.getTime()) / 60_000);
            }
        }
        const data = {
            employeeId,
            attendanceDate,
            checkInAt: now,
            status,
            lateMinutes,
        };
        return existing
            ? this.prisma.attendance.update({
                where: { id: existing.id },
                data,
                include: ATTENDANCE_INCLUDE,
            })
            : this.prisma.attendance.create({ data, include: ATTENDANCE_INCLUDE });
    }
    async checkOut(userId) {
        const employeeId = await this.access.requireEmployeeId(userId);
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
            include: { shift: true },
        });
        const timeZone = (0, timezone_util_1.getCompanyTimeZone)();
        const now = new Date();
        const dateKey = (0, timezone_util_1.toDateKey)(now, timeZone);
        const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);
        const existing = await this.prisma.attendance.findUnique({
            where: { employeeId_attendanceDate: { employeeId, attendanceDate } },
        });
        if (!existing || !existing.checkInAt) {
            throw new common_1.BadRequestException('You must check in before checking out');
        }
        if (existing.checkOutAt) {
            throw new common_1.ConflictException('You have already checked out today');
        }
        return this.prisma.$transaction(async (tx) => {
            const openSessions = await tx.workSession.findMany({
                where: { attendanceId: existing.id, endedAt: null },
            });
            for (const session of openSessions) {
                const durationMinutes = Math.max(0, Math.round((now.getTime() - session.startedAt.getTime()) / 60_000));
                await tx.workSession.update({
                    where: { id: session.id },
                    data: { endedAt: now, durationMinutes },
                });
            }
            const sessions = await tx.workSession.findMany({
                where: { attendanceId: existing.id },
                select: { durationMinutes: true },
            });
            const totalWorkMinutes = sessions.reduce((sum, session) => sum + (session.durationMinutes ?? 0), 0);
            let status = existing.status;
            if (status !== 'LATE' && employee?.shift) {
                const shiftEnd = (0, timezone_util_1.combineDateAndTimeInZone)(dateKey, employee.shift.endTime, timeZone);
                status =
                    now.getTime() < shiftEnd.getTime() ? 'EARLY_CHECKOUT' : 'PRESENT';
            }
            return tx.attendance.update({
                where: { id: existing.id },
                data: { checkOutAt: now, totalWorkMinutes, status },
                include: ATTENDANCE_INCLUDE,
            });
        });
    }
    async correct(attendanceId, dto, actorUserId) {
        const attendance = await this.prisma.attendance.findUnique({
            where: { id: attendanceId },
        });
        if (!attendance) {
            throw new common_1.NotFoundException('Attendance record not found');
        }
        const checkInAt = dto.checkInAt
            ? new Date(dto.checkInAt)
            : attendance.checkInAt;
        const checkOutAt = dto.checkOutAt
            ? new Date(dto.checkOutAt)
            : attendance.checkOutAt;
        if (checkInAt && checkOutAt && checkOutAt <= checkInAt) {
            throw new common_1.BadRequestException('Check-out time must be after check-in time');
        }
        const totalWorkMinutes = (dto.checkInAt || dto.checkOutAt) && checkInAt && checkOutAt
            ? Math.max(0, Math.round((checkOutAt.getTime() - checkInAt.getTime()) / 60_000) -
                attendance.totalBreakMinutes)
            : attendance.totalWorkMinutes;
        return this.prisma.attendance.update({
            where: { id: attendanceId },
            data: {
                checkInAt: dto.checkInAt ? checkInAt : undefined,
                checkOutAt: dto.checkOutAt ? checkOutAt : undefined,
                status: dto.status ?? undefined,
                totalWorkMinutes,
                correctionReason: dto.reason,
                correctedBy: actorUserId,
                correctedAt: new Date(),
            },
            include: ATTENDANCE_INCLUDE,
        });
    }
    dateRangeFilter(fromDate, toDate) {
        if (!fromDate && !toDate) {
            return undefined;
        }
        return {
            gte: fromDate ? new Date(fromDate) : undefined,
            lte: toDate ? new Date(toDate) : undefined,
        };
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        attendance_access_service_1.AttendanceAccessService])
], AttendanceService);
//# sourceMappingURL=attendance.service.js.map