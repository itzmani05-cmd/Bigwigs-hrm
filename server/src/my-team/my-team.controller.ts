import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { MyTeamService } from './my-team.service';

@ApiTags('my-team')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('my-team')
export class MyTeamController {
  constructor(private readonly myTeam: MyTeamService) {}

  @Get()
  @RequirePermissions('teams:read')
  overview(@CurrentUser() currentUser: User) {
    return this.myTeam.overview(currentUser.id);
  }

  @Get('projects')
  @RequirePermissions('projects:read')
  projects(@CurrentUser() currentUser: User) {
    return this.myTeam.projects(currentUser.id);
  }
}
