import {
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { WorkSessionsService } from './work-sessions.service';

@ApiTags('work-sessions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('attendance/:attendanceId/sessions')
export class AttendanceSessionsController {
  constructor(
    private readonly workSessionsService: WorkSessionsService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('work-sessions:read')
  list(
    @Param('attendanceId', ParseUUIDPipe) attendanceId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.workSessionsService.listForAttendance(
      attendanceId,
      currentUser.id,
    );
  }

  @Post()
  @RequirePermissions('work-sessions:manage')
  async start(
    @Param('attendanceId', ParseUUIDPipe) attendanceId: string,
    @CurrentUser() currentUser: User,
  ) {
    const session = await this.workSessionsService.start(
      attendanceId,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'WORK_SESSION_STARTED',
      entityType: 'WorkSession',
      entityId: session.id,
    });
    return session;
  }
}
