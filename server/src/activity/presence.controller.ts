import {
  Controller,
  Get,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { ActivityService } from './activity.service';
import { QuerySessionsDto } from './dto/query-sessions.dto';

@ApiTags('activity')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('presence')
export class PresenceController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  @RequirePermissions('activity:read-all')
  list(@Query() query: QuerySessionsDto) {
    return this.activityService.listPresence(query);
  }

  @Get(':userId')
  @RequirePermissions('activity:read')
  get(
    @Param('userId', ParseUUIDPipe) userId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.activityService.presenceFor(currentUser.id, userId);
  }
}
