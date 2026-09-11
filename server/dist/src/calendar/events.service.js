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
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EventsService = class EventsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list() {
        return this.prisma.event.findMany({ orderBy: { startAt: 'asc' } });
    }
    async get(id) {
        const event = await this.prisma.event.findUnique({
            where: { id },
            include: { attendees: { include: { employee: true } } },
        });
        if (!event) {
            throw new common_1.NotFoundException('Event not found');
        }
        return event;
    }
    create(dto, createdBy) {
        return this.prisma.event.create({
            data: {
                ...dto,
                startAt: new Date(dto.startAt),
                endAt: dto.endAt ? new Date(dto.endAt) : undefined,
                createdBy,
            },
        });
    }
    async update(id, dto) {
        await this.get(id);
        return this.prisma.event.update({
            where: { id },
            data: {
                ...dto,
                startAt: dto.startAt ? new Date(dto.startAt) : undefined,
                endAt: dto.endAt ? new Date(dto.endAt) : undefined,
            },
        });
    }
    async remove(id) {
        await this.get(id);
        await this.prisma.event.delete({ where: { id } });
    }
    async listAttendees(eventId) {
        await this.get(eventId);
        return this.prisma.eventAttendee.findMany({
            where: { eventId },
            include: { employee: true },
        });
    }
    async addAttendee(eventId, dto) {
        await this.get(eventId);
        const existing = await this.prisma.eventAttendee.findUnique({
            where: { eventId_employeeId: { eventId, employeeId: dto.employeeId } },
        });
        if (existing) {
            throw new common_1.ConflictException('Employee is already attending this event');
        }
        return this.prisma.eventAttendee.create({
            data: { eventId, employeeId: dto.employeeId },
        });
    }
    async removeAttendee(eventId, employeeId) {
        const existing = await this.prisma.eventAttendee.findUnique({
            where: { eventId_employeeId: { eventId, employeeId } },
        });
        if (!existing) {
            throw new common_1.NotFoundException('This employee is not attending the event');
        }
        await this.prisma.eventAttendee.delete({ where: { id: existing.id } });
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EventsService);
//# sourceMappingURL=events.service.js.map