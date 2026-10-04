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
exports.CalendarService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CalendarService = class CalendarService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getBirthdays() {
        const rows = await this.prisma.employeePersonalInfo.findMany({
            where: {
                dateOfBirth: { not: null },
                employee: { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
            },
            select: {
                dateOfBirth: true,
                employee: {
                    select: { id: true, firstName: true, lastName: true, displayName: true },
                },
            },
        });
        return rows.map(({ dateOfBirth, employee }) => ({
            employeeId: employee.id,
            name: employee.displayName ??
                [employee.firstName, employee.lastName].filter(Boolean).join(' '),
            month: dateOfBirth.getUTCMonth() + 1,
            day: dateOfBirth.getUTCDate(),
        }));
    }
    async getCombined(range) {
        const dateFilter = this.buildDateFilter(range);
        const [holidays, leaves, events] = await Promise.all([
            this.prisma.holiday.findMany({
                where: { isActive: true, holidayDate: dateFilter },
                orderBy: { holidayDate: 'asc' },
            }),
            this.prisma.leaveRequest.findMany({
                where: { status: 'APPROVED', startDate: dateFilter },
                include: { employee: true, leaveType: true },
                orderBy: { startDate: 'asc' },
            }),
            this.prisma.event.findMany({
                where: { isActive: true, startAt: dateFilter },
                orderBy: { startAt: 'asc' },
            }),
        ]);
        return { holidays, leaves, events };
    }
    async getForEmployee(employeeId, range) {
        const dateFilter = this.buildDateFilter(range);
        const [holidays, leaves, events] = await Promise.all([
            this.prisma.holiday.findMany({
                where: { isActive: true, holidayDate: dateFilter },
                orderBy: { holidayDate: 'asc' },
            }),
            this.prisma.leaveRequest.findMany({
                where: { employeeId, status: 'APPROVED', startDate: dateFilter },
                include: { leaveType: true },
                orderBy: { startDate: 'asc' },
            }),
            this.prisma.event.findMany({
                where: {
                    isActive: true,
                    startAt: dateFilter,
                    attendees: { some: { employeeId } },
                },
                orderBy: { startAt: 'asc' },
            }),
        ]);
        return { holidays, leaves, events };
    }
    buildDateFilter(range) {
        if (!range.from && !range.to) {
            return undefined;
        }
        return {
            gte: range.from ? new Date(range.from) : undefined,
            lte: range.to ? new Date(range.to) : undefined,
        };
    }
};
exports.CalendarService = CalendarService;
exports.CalendarService = CalendarService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CalendarService);
//# sourceMappingURL=calendar.service.js.map