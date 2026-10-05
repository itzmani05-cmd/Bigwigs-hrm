import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AddAttendeeDto } from './dto/add-attendee.dto';
import { ListCalendarItemsDto } from './dto/calendar-query.dto';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventsService } from './events.service';

@ApiTags('events')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  @RequirePermissions('events:read')
  list(@Query() query: ListCalendarItemsDto) {
    return this.eventsService.list(query);
  }

  @Get(':id')
  @RequirePermissions('events:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventsService.get(id);
  }

  @Post()
  @RequirePermissions('events:create')
  create(@Body() dto: CreateEventDto, @CurrentUser() currentUser: User) {
    return this.eventsService.create(dto, currentUser.id);
  }

  @Patch(':id')
  @RequirePermissions('events:update')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEventDto) {
    return this.eventsService.update(id, dto);
  }

  @Delete(':id')
  @RequirePermissions('events:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.eventsService.remove(id);
    return { message: 'Event deleted' };
  }

  @Get(':eventId/attendees')
  @RequirePermissions('events:read')
  listAttendees(@Param('eventId', ParseUUIDPipe) eventId: string) {
    return this.eventsService.listAttendees(eventId);
  }

  @Post(':eventId/attendees')
  @RequirePermissions('events:manage-attendees')
  addAttendee(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Body() dto: AddAttendeeDto,
  ) {
    return this.eventsService.addAttendee(eventId, dto);
  }

  @Delete(':eventId/attendees/:employeeId')
  @RequirePermissions('events:manage-attendees')
  async removeAttendee(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
  ) {
    await this.eventsService.removeAttendee(eventId, employeeId);
    return { message: 'Attendee removed' };
  }
}
