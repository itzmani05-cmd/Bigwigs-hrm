import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { ChecklistTemplatesService } from './checklist-templates.service';
import { ChecklistsService } from './checklists.service';
import { ReplaceTemplateItemsDto } from './dto/template.dto';
import {
  ChecklistTypeParamDto,
  UpdateChecklistItemDto,
} from './dto/checklist.dto';

@ApiTags('checklists')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller()
export class ChecklistsController {
  constructor(
    private readonly checklists: ChecklistsService,
    private readonly auditService: AuditService,
    private readonly templates: ChecklistTemplatesService,
  ) {}

  /** The signed-in employee's own onboarding checklist. Open to any employee. */
  @Get('checklists/mine')
  mine(@CurrentUser() currentUser: User) {
    return this.checklists.mine(currentUser.id);
  }

  @Patch('checklists/mine/items/:itemId')
  updateOwnItem(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: UpdateChecklistItemDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.checklists.updateOwnItem(itemId, currentUser.id, dto.status);
  }

  /** Everyone's onboarding or offboarding checklist, for HR. */
  @Get('checklists')
  @RequirePermissions('checklists:read')
  list(@Query() { type }: ChecklistTypeParamDto) {
    return this.checklists.list(type);
  }

  @Get('checklist-templates')
  @RequirePermissions('checklists:manage')
  listTemplates() {
    return this.templates.list();
  }

  @Put('checklist-templates/:id/items')
  @RequirePermissions('checklists:manage')
  replaceTemplateItems(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ReplaceTemplateItemsDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.templates.replaceItems(id, dto.items, currentUser.id);
  }

  @Get('employees/:employeeId/checklists/:type')
  @RequirePermissions('checklists:read')
  get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param() { type }: ChecklistTypeParamDto,
  ) {
    return this.checklists.get(employeeId, type);
  }

  @Post('employees/:employeeId/checklists/:type/start')
  @RequirePermissions('checklists:manage')
  async start(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param() { type }: ChecklistTypeParamDto,
    @CurrentUser() currentUser: User,
  ) {
    const checklist = await this.checklists.start(employeeId, type);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CHECKLIST_STARTED',
      entityType: 'Employee',
      entityId: employeeId,
      metadata: { type },
    });
    return checklist;
  }

  @Patch('checklist-items/:itemId')
  @RequirePermissions('checklists:update')
  async updateItem(
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() dto: UpdateChecklistItemDto,
    @CurrentUser() currentUser: User,
  ) {
    const checklist = await this.checklists.updateItem(
      itemId,
      currentUser.id,
      dto.status,
      dto.note,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CHECKLIST_ITEM_UPDATED',
      entityType: 'ChecklistItem',
      entityId: itemId,
      metadata: { status: dto.status, employeeId: checklist.employeeId },
    });
    return checklist;
  }
}
