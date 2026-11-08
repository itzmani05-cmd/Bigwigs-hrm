import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import type { User } from '../../generated/prisma/client';
import { RbacService } from '../rbac/rbac.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AddTeamMemberDto } from './dto/add-team-member.dto';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { TeamsService } from './teams.service';

@ApiTags('teams')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('teams')
export class TeamsController {
  constructor(
    private readonly teamsService: TeamsService,
    private readonly rbacService: RbacService,
  ) {}

  @Get()
  @RequirePermissions('teams:read')
  async list(@CurrentUser() currentUser: User, @Query('scope') scope?: string) {
    // Only people who manage teams may ask for every team; everyone else, and
    // anyone who doesn't ask, gets just the teams they lead or belong to.
    const keys = await this.rbacService.getUserPermissionKeys(currentUser.id);
    const canSeeAll = keys.has('teams:create') || keys.has('teams:update');
    return this.teamsService.list(
      canSeeAll && scope === 'all' ? undefined : currentUser.id,
    );
  }

  @Get(':id')
  @RequirePermissions('teams:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.teamsService.get(id);
  }

  @Post()
  @RequirePermissions('teams:create')
  create(@Body() dto: CreateTeamDto) {
    return this.teamsService.create(dto);
  }

  @Patch(':id')
  @RequirePermissions('teams:update')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateTeamDto) {
    return this.teamsService.update(id, dto);
  }

  @Get(':teamId/members')
  @RequirePermissions('teams:read')
  listMembers(@Param('teamId', ParseUUIDPipe) teamId: string) {
    return this.teamsService.listMembers(teamId);
  }

  @Post(':teamId/members')
  @RequirePermissions('teams:manage-members')
  addMember(
    @Param('teamId', ParseUUIDPipe) teamId: string,
    @Body() dto: AddTeamMemberDto,
  ) {
    return this.teamsService.addMember(teamId, dto);
  }

  @Delete(':teamId/members/:employeeId')
  @RequirePermissions('teams:manage-members')
  async removeMember(
    @Param('teamId', ParseUUIDPipe) teamId: string,
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
  ) {
    await this.teamsService.removeMember(teamId, employeeId);
    return { message: 'Member removed from team' };
  }
}
