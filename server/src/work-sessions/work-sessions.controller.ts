import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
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
import { UpdateWorkSessionDto } from './dto/update-work-session.dto';
import { WorkSessionsService } from './work-sessions.service';

@ApiTags('work-sessions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('work-sessions')
export class WorkSessionsController {
  constructor(
    private readonly workSessionsService: WorkSessionsService,
    private readonly auditService: AuditService,
  ) {}

  @Get(':sessionId')
  @RequirePermissions('work-sessions:read')
  get(
    @Param('sessionId', ParseUUIDPipe) sessionId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.workSessionsService.get(sessionId, currentUser.id);
  }

  @Patch(':sessionId')
  @RequirePermissions('work-sessions:manage')
  async update(
    @Param('sessionId', ParseUUIDPipe) sessionId: string,
    @Body() dto: UpdateWorkSessionDto,
    @CurrentUser() currentUser: User,
  ) {
    const session = await this.workSessionsService.update(
      sessionId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'WORK_SESSION_UPDATED',
      entityType: 'WorkSession',
      entityId: sessionId,
    });
    return session;
  }

  @Post(':sessionId/end')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('work-sessions:manage')
  async end(
    @Param('sessionId', ParseUUIDPipe) sessionId: string,
    @CurrentUser() currentUser: User,
  ) {
    const session = await this.workSessionsService.end(
      sessionId,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'WORK_SESSION_ENDED',
      entityType: 'WorkSession',
      entityId: sessionId,
    });
    return session;
  }
}
