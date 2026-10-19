import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { CALENDAR_LIST_LIMIT } from '../common/calendar-days';
import { PrismaService } from '../prisma/prisma.service';
import type { AddAttendeeDto } from './dto/add-attendee.dto';
import type { ListCalendarItemsDto } from './dto/calendar-query.dto';
import type { CreateEventDto } from './dto/create-event.dto';
import type { UpdateEventDto } from './dto/update-event.dto';

const ATTENDEE_EMPLOYEE_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
} satisfies Prisma.EmployeeSelect;

const assertOrder = (startAt: Date, endAt: Date | null) => {
  if (endAt && endAt < startAt) {
    throw new BadRequestException('An event cannot end before it starts');
  }
};

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  list(query: ListCalendarItemsDto) {
    const from = query.from ? new Date(query.from) : undefined;
    const to = query.to ? new Date(query.to) : undefined;
    return this.prisma.event.findMany({
      where: {
        isActive: query.includeInactive ? undefined : true,
        startAt: to ? { lte: to } : undefined,
        OR: from
          ? [{ endAt: { gte: from } }, { endAt: null, startAt: { gte: from } }]
          : undefined,
      },
      orderBy: { startAt: 'asc' },
      take: CALENDAR_LIST_LIMIT,
    });
  }

  async get(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: {
        attendees: {
          include: { employee: { select: ATTENDEE_EMPLOYEE_SELECT } },
        },
      },
    });
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  create(dto: CreateEventDto, createdBy: string) {
    const startAt = new Date(dto.startAt);
    const endAt = dto.endAt ? new Date(dto.endAt) : null;
    assertOrder(startAt, endAt);
    return this.prisma.event.create({
      data: {
        title: dto.title,
        description: dto.description ?? null,
        location: dto.location ?? null,
        startAt,
        endAt,
        createdBy,
      },
    });
  }

  async update(id: string, dto: UpdateEventDto) {
    const existing = await this.get(id);
    const startAt = dto.startAt ? new Date(dto.startAt) : existing.startAt;
    const endAt =
      dto.endAt === undefined
        ? existing.endAt
        : dto.endAt === null
          ? null
          : new Date(dto.endAt);
    assertOrder(startAt, endAt);

    return this.prisma.event.update({
      where: { id },
      data: {
        title: dto.title,
        description: dto.description,
        location: dto.location,
        isActive: dto.isActive,
        startAt,
        endAt,
      },
    });
  }

  async remove(id: string) {
    await this.get(id);
    await this.prisma.$transaction([
      this.prisma.eventAttendee.deleteMany({ where: { eventId: id } }),
      this.prisma.event.delete({ where: { id } }),
    ]);
  }

  async listAttendees(eventId: string) {
    await this.get(eventId);
    return this.prisma.eventAttendee.findMany({
      where: { eventId },
      include: { employee: { select: ATTENDEE_EMPLOYEE_SELECT } },
    });
  }

  async addAttendee(eventId: string, dto: AddAttendeeDto) {
    await this.get(eventId);
    const employee = await this.prisma.employee.findUnique({
      where: { id: dto.employeeId },
      select: { id: true },
    });
    if (!employee) {
      throw new BadRequestException('Employee not found');
    }
    const existing = await this.prisma.eventAttendee.findUnique({
      where: { eventId_employeeId: { eventId, employeeId: dto.employeeId } },
    });
    if (existing) {
      throw new ConflictException('Employee is already attending this event');
    }
    return this.prisma.eventAttendee.create({
      data: { eventId, employeeId: dto.employeeId },
    });
  }

  async removeAttendee(eventId: string, employeeId: string) {
    const existing = await this.prisma.eventAttendee.findUnique({
      where: { eventId_employeeId: { eventId, employeeId } },
    });
    if (!existing) {
      throw new NotFoundException('This employee is not attending the event');
    }
    await this.prisma.eventAttendee.delete({ where: { id: existing.id } });
  }
}
