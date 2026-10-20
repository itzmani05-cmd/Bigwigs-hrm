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
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PermissionsGuard } from './permissions.guard';
import { RbacService } from './rbac.service';
import { RequirePermissions } from './require-permissions.decorator';

@ApiTags('roles')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('roles')
export class RolesController {
  constructor(private readonly rbacService: RbacService) {}

  @Get()
  @RequirePermissions('roles:read')
  list() {
    return this.rbacService.listRoles();
  }

  @Get(':id')
  @RequirePermissions('roles:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.rbacService.getRole(id);
  }

  @Post()
  @RequirePermissions('roles:create')
  create(@Body() dto: CreateRoleDto) {
    return this.rbacService.createRole(dto);
  }

  @Patch(':id')
  @RequirePermissions('roles:update')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateRoleDto) {
    return this.rbacService.updateRole(id, dto);
  }

  @Delete(':id')
  @RequirePermissions('roles:delete')
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.rbacService.deleteRole(id);
    return { message: 'Role deleted' };
  }
}
