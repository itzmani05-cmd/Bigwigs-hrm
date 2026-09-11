import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { AddAttendeeDto } from './dto/add-attendee.dto';
import type { CreateEventDto } from './dto/create-event.dto';
import type { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.event.findMany({ orderBy: { startAt: 'asc' } });
  }

  async get(id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      include: { attendees: { include: { employee: true } } },
    });
    if (!event) {
      throw new NotFoundException('Event not found');
    }
    return event;
  }

  create(dto: CreateEventDto, createdBy: string) {
    return this.prisma.event.create({
      data: {
        ...dto,
        startAt: new Date(dto.startAt),
        endAt: dto.endAt ? new Date(dto.endAt) : undefined,
        createdBy,
      },
    });
  }

  async update(id: string, dto: UpdateEventDto) {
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

  async remove(id: string) {
    await this.get(id);
    await this.prisma.event.delete({ where: { id } });
  }

  async listAttendees(eventId: string) {
    await this.get(eventId);
    return this.prisma.eventAttendee.findMany({
      where: { eventId },
      include: { employee: true },
    });
  }

  async addAttendee(eventId: string, dto: AddAttendeeDto) {
    await this.get(eventId);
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
