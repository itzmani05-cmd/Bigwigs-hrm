import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseBoolPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../../audit/audit.service';
import { CurrentUser } from '../../auth/current-user.decorator';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import type { User } from '../../../generated/prisma/client';
import { PermissionsGuard } from '../../rbac/permissions.guard';
import { RequirePermissions } from '../../rbac/require-permissions.decorator';
import { ClientIndustriesService } from './client-industries.service';
import {
  CreateClientIndustryDto,
  UpdateClientIndustryDto,
} from './dto/client-industry.dto';

@ApiTags('billing-clients')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('client-industries')
export class ClientIndustriesController {
  constructor(
    private readonly industriesService: ClientIndustriesService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('clients:read')
  list(
    @Query('includeInactive', new ParseBoolPipe({ optional: true }))
    includeInactive?: boolean,
  ) {
    return this.industriesService.list(includeInactive);
  }

  @Post()
  @RequirePermissions('client-industries:manage')
  async create(
    @Body() dto: CreateClientIndustryDto,
    @CurrentUser() currentUser: User,
  ) {
    const industry = await this.industriesService.create(dto);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CLIENT_INDUSTRY_CREATED',
      entityType: 'ClientIndustry',
      entityId: industry.id,
    });
    return industry;
  }

  @Patch(':id')
  @RequirePermissions('client-industries:manage')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateClientIndustryDto,
    @CurrentUser() currentUser: User,
  ) {
    const industry = await this.industriesService.update(id, dto);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CLIENT_INDUSTRY_UPDATED',
      entityType: 'ClientIndustry',
      entityId: id,
    });
    return industry;
  }

  @Delete(':id')
  @RequirePermissions('client-industries:manage')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.industriesService.remove(id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CLIENT_INDUSTRY_DELETED',
      entityType: 'ClientIndustry',
      entityId: id,
    });
    return { message: 'Industry deleted' };
  }
}
