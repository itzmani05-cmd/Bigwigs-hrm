import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  ParseUUIDPipe,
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
import {
  ApproveExitDto,
  ChangeLastDayDto,
  CreateExitDto,
  DecisionNoteDto,
  ExitTaskStatusDto,
  HandoverExitDto,
  QueryExitsDto,
  RevokeAccessDto,
} from './dto/exit.dto';
import { ExitHandoverService } from './exit-handover.service';
import { ExitTasksService } from './exit-tasks.service';
import { ExitsService } from './exits.service';

/**
 * `exit:submit` is held by every employee role; what each caller may do with a
 * specific exit (own, direct report, or anyone for HR) is decided in the service.
 */
@ApiTags('exits')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('exits')
export class ExitsController {
  constructor(
    private readonly exits: ExitsService,
    private readonly exitTasks: ExitTasksService,
    private readonly handover: ExitHandoverService,
  ) {}

  @Get()
  @RequirePermissions('exit:manage')
  list(@Query() query: QueryExitsDto) {
    return this.exits.list(query);
  }

  @Get('mine')
  @RequirePermissions('exit:submit')
  mine(@CurrentUser() currentUser: User) {
    return this.exits.mine(currentUser.id);
  }

  /** The signed-in person's open offboarding steps, grouped by role. */
  @Get('tasks')
  @RequirePermissions('exit:submit')
  tasks(@CurrentUser() currentUser: User) {
    return this.exitTasks.forUser(currentUser.id);
  }

  @Patch('tasks/:itemId')
  @RequirePermissions('exit:submit')
  setTaskStatus(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: ExitTaskStatusDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.exitTasks.setStatus(itemId, dto.status, currentUser.id);
  }

  @Get('team')
  @RequirePermissions('exit:submit')
  team(@CurrentUser() currentUser: User) {
    return this.exits.team(currentUser.id);
  }

  @Get(':id')
  @RequirePermissions('exit:submit')
  get(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.get(id, currentUser.id);
  }

  @Post()
  @RequirePermissions('exit:submit')
  submit(@Body() dto: CreateExitDto, @CurrentUser() currentUser: User) {
    return this.exits.submit(dto, currentUser.id);
  }

  @Post(':id/manager-approve')
  @RequirePermissions('exit:submit')
  managerApprove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.managerApprove(id, currentUser.id);
  }

  @Post(':id/approve')
  @RequirePermissions('exit:manage')
  approve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ApproveExitDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.approve(id, dto, currentUser.id);
  }

  @Patch(':id/last-day')
  @RequirePermissions('exit:manage')
  changeLastDay(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ChangeLastDayDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.changeLastDay(id, dto.lastWorkingDay, currentUser.id);
  }

  @Post(':id/reject')
  @RequirePermissions('exit:submit')
  reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecisionNoteDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.reject(id, dto.note, currentUser.id);
  }

  @Post(':id/withdraw')
  @RequirePermissions('exit:submit')
  withdraw(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.withdraw(id, currentUser.id);
  }

  @Get(':id/handover')
  @RequirePermissions('exit:manage')
  handoverPreview(@Param('id', ParseUUIDPipe) id: string) {
    return this.handover.preview(id);
  }

  @Post(':id/handover')
  @RequirePermissions('exit:manage')
  handoverTo(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: HandoverExitDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.handover.handover(id, dto, currentUser.id);
  }

  @Post(':id/revoke-access')
  @RequirePermissions('exit:manage')
  revokeAccess(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: RevokeAccessDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.revokeAccess(id, dto.early ?? false, currentUser.id);
  }

  @Post(':id/close')
  @RequirePermissions('exit:manage')
  close(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.exits.close(id, currentUser.id);
  }
}
