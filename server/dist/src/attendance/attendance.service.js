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
const client_1 = require("../../generated/prisma/client");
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
        let status = client_1.AttendanceStatus.PRESENT;
        let lateMinutes = 0;
        if (employee?.shift) {
            const shiftStart = (0, timezone_util_1.combineDateAndTimeInZone)(dateKey, employee.shift.startTime, timeZone);
            const graceMs = employee.shift.lateGraceMinutes * 60_000;
            if (now.getTime() > shiftStart.getTime() + graceMs) {
                status = client_1.AttendanceStatus.LATE;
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
        try {
            return await (existing
                ? this.prisma.attendance.update({
                    where: { id: existing.id },
                    data,
                    include: ATTENDANCE_INCLUDE,
                })
                : this.prisma.attendance.create({
                    data,
                    include: ATTENDANCE_INCLUDE,
                }));
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ConflictException('You have already checked in today');
            }
            throw error;
        }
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
                    data: { endedAt: now, durationMinutes, activeEmployeeId: null },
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
    async markForEmployee(dto, actorUserId) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: dto.employeeId },
            include: { shift: true },
        });
        if (!employee) {
            throw new common_1.NotFoundException('Employee not found');
        }
        const checkInAt = new Date(dto.checkInAt);
        const checkOutAt = dto.checkOutAt ? new Date(dto.checkOutAt) : null;
        this.assertValidTimes(checkInAt, checkOutAt);
        const timeZone = (0, timezone_util_1.getCompanyTimeZone)();
        const dateKey = (0, timezone_util_1.toDateKey)(checkInAt, timeZone);
        const attendanceDate = new Date(`${dateKey}T00:00:00.000Z`);
        const existing = await this.prisma.attendance.findUnique({
            where: {
                employeeId_attendanceDate: {
                    employeeId: employee.id,
                    attendanceDate,
                },
            },
        });
        if (existing?.checkInAt) {
            throw new common_1.ConflictException('This employee already has a check-in for that date — edit the existing record instead');
        }
        const { status, lateMinutes } = this.deriveStatus(employee.shift, dateKey, checkInAt, checkOutAt);
        const data = {
            employeeId: employee.id,
            attendanceDate,
            checkInAt,
            checkOutAt,
            status,
            lateMinutes,
            totalWorkMinutes: checkOutAt
                ? Math.round((checkOutAt.getTime() - checkInAt.getTime()) / 60_000)
                : 0,
            correctionReason: dto.reason,
            correctedBy: actorUserId,
            correctedAt: new Date(),
        };
        try {
            return await (existing
                ? this.prisma.attendance.update({
                    where: { id: existing.id },
                    data,
                    include: ATTENDANCE_INCLUDE,
                })
                : this.prisma.attendance.create({
                    data,
                    include: ATTENDANCE_INCLUDE,
                }));
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ConflictException('This employee already has attendance for that date');
            }
            throw error;
        }
    }
    async correct(attendanceId, dto, actorUserId) {
        const attendance = await this.prisma.attendance.findUnique({
            where: { id: attendanceId },
            include: { employee: { include: { shift: true } } },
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
        if (checkOutAt && !checkInAt) {
            throw new common_1.BadRequestException('A check-in time is required before setting a check-out time');
        }
        if (checkInAt) {
            this.assertValidTimes(checkInAt, checkOutAt);
        }
        const timesChanged = Boolean(dto.checkInAt || dto.checkOutAt);
        const totalWorkMinutes = timesChanged && checkInAt && checkOutAt
            ? Math.max(0, Math.round((checkOutAt.getTime() - checkInAt.getTime()) / 60_000) -
                attendance.totalBreakMinutes)
            : attendance.totalWorkMinutes;
        let status = dto.status;
        let lateMinutes;
        if (!status && timesChanged && checkInAt) {
            const derived = this.deriveStatus(attendance.employee.shift, attendance.attendanceDate.toISOString().slice(0, 10), checkInAt, checkOutAt);
            status = derived.status;
            lateMinutes = derived.lateMinutes;
        }
        return this.prisma.$transaction(async (tx) => {
            if (checkOutAt) {
                const openSessions = await tx.workSession.findMany({
                    where: { attendanceId, endedAt: null },
                });
                for (const session of openSessions) {
                    const endedAt = checkOutAt > session.startedAt ? checkOutAt : session.startedAt;
                    await tx.workSession.update({
                        where: { id: session.id },
                        data: {
                            endedAt,
                            durationMinutes: Math.round((endedAt.getTime() - session.startedAt.getTime()) / 60_000),
                            activeEmployeeId: null,
                        },
                    });
                }
            }
            return tx.attendance.update({
                where: { id: attendanceId },
                data: {
                    checkInAt: dto.checkInAt ? checkInAt : undefined,
                    checkOutAt: dto.checkOutAt ? checkOutAt : undefined,
                    status: status ?? undefined,
                    lateMinutes,
                    totalWorkMinutes,
                    correctionReason: dto.reason,
                    correctedBy: actorUserId,
                    correctedAt: new Date(),
                },
                include: ATTENDANCE_INCLUDE,
            });
        });
    }
    assertValidTimes(checkInAt, checkOutAt) {
        const now = Date.now();
        if (checkInAt.getTime() > now ||
            (checkOutAt && checkOutAt.getTime() > now)) {
            throw new common_1.BadRequestException('Attendance times cannot be in the future');
        }
        if (checkOutAt && checkOutAt <= checkInAt) {
            throw new common_1.BadRequestException('Check-out time must be after check-in time');
        }
    }
    deriveStatus(shift, dateKey, checkInAt, checkOutAt) {
        if (!shift) {
            return { status: client_1.AttendanceStatus.PRESENT, lateMinutes: 0 };
        }
        const timeZone = (0, timezone_util_1.getCompanyTimeZone)();
        const shiftStart = (0, timezone_util_1.combineDateAndTimeInZone)(dateKey, shift.startTime, timeZone);
        const graceMs = shift.lateGraceMinutes * 60_000;
        if (checkInAt.getTime() > shiftStart.getTime() + graceMs) {
            return {
                status: client_1.AttendanceStatus.LATE,
                lateMinutes: Math.round((checkInAt.getTime() - shiftStart.getTime()) / 60_000),
            };
        }
        if (checkOutAt) {
            const shiftEnd = (0, timezone_util_1.combineDateAndTimeInZone)(dateKey, shift.endTime, timeZone);
            if (checkOutAt.getTime() < shiftEnd.getTime()) {
                return { status: client_1.AttendanceStatus.EARLY_CHECKOUT, lateMinutes: 0 };
            }
        }
        return { status: client_1.AttendanceStatus.PRESENT, lateMinutes: 0 };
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