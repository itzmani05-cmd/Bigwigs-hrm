import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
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
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { QueryClientsDto } from './dto/query-clients.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@ApiTags('billing-clients')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('clients')
export class ClientsController {
  constructor(
    private readonly clientsService: ClientsService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('clients:read')
  list(@Query() query: QueryClientsDto) {
    return this.clientsService.list(query);
  }

  @Get('filters')
  @RequirePermissions('clients:read')
  filters() {
    return this.clientsService.filters();
  }

  @Get(':id')
  @RequirePermissions('clients:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.clientsService.get(id);
  }

  @Post()
  @RequirePermissions('clients:create')
  async create(@Body() dto: CreateClientDto, @CurrentUser() currentUser: User) {
    const client = await this.clientsService.create(dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CLIENT_CREATED',
      entityType: 'Client',
      entityId: client.id,
      metadata: { name: client.name },
    });
    return client;
  }

  @Patch(':id')
  @RequirePermissions('clients:update')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateClientDto,
    @CurrentUser() currentUser: User,
  ) {
    const client = await this.clientsService.update(id, dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CLIENT_UPDATED',
      entityType: 'Client',
      entityId: id,
      metadata: { fields: Object.keys(dto) },
    });
    return client;
  }

  @Delete(':id')
  @RequirePermissions('clients:delete')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.clientsService.remove(id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'CLIENT_DELETED',
      entityType: 'Client',
      entityId: id,
    });
    return { message: 'Client deleted' };
  }
}
