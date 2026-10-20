import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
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
  constructor(private readonly teamsService: TeamsService) {}

  @Get()
  @RequirePermissions('teams:read')
  list() {
    return this.teamsService.list();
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

  @Delete(':id')
  @RequirePermissions('teams:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.teamsService.remove(id);
    return { message: 'Team deleted' };
  }

  @Get(':teamId/members')
  @RequirePermissions('teams:read')
  listMembers(@Param('teamId', ParseUUIDPipe) teamId: string) {
    return this.teamsService.listMembers(teamId);
  }

  @Post(':teamId/members')
  @RequirePermissions('teams:manage-members')
  addMember(@Param('teamId', ParseUUIDPipe) teamId: string, @Body() dto: AddTeamMemberDto) {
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
