import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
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
import { ActivityService } from './activity.service';
import { HeartbeatDto } from './dto/heartbeat.dto';
import { PageLeaveDto } from './dto/page-leave.dto';
import { PageViewDto } from './dto/page-view.dto';
import { QuerySessionsDto } from './dto/query-sessions.dto';

@ApiTags('activity')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('activity')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Post('heartbeat')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('activity:read')
  heartbeat(@Body() dto: HeartbeatDto, @CurrentUser() currentUser: User) {
    return this.activityService.heartbeat(currentUser.id, dto);
  }

  @Post('page-view')
  @RequirePermissions('activity:read')
  pageView(@Body() dto: PageViewDto, @CurrentUser() currentUser: User) {
    return this.activityService.pageView(currentUser.id, dto);
  }

  @Post('page-leave')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('activity:read')
  pageLeave(@Body() dto: PageLeaveDto, @CurrentUser() currentUser: User) {
    return this.activityService.pageLeave(currentUser.id, dto);
  }

  @Get('me')
  @RequirePermissions('activity:read')
  me(@CurrentUser() currentUser: User) {
    return this.activityService.me(currentUser.id);
  }

  @Get('users/:userId')
  @RequirePermissions('activity:read')
  userActivity(
    @Param('userId') userId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.activityService.userActivity(currentUser.id, userId);
  }

  @Get('users/:userId/sessions')
  @RequirePermissions('activity:read')
  sessions(
    @Param('userId') userId: string,
    @Query() query: QuerySessionsDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.activityService.listSessions(currentUser.id, userId, query);
  }
}
