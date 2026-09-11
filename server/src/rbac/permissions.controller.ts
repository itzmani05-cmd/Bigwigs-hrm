import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from './permissions.guard';
import { RbacService } from './rbac.service';
import { RequirePermissions } from './require-permissions.decorator';

@ApiTags('permissions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly rbacService: RbacService) {}

  @Get()
  @RequirePermissions('permissions:read')
  list() {
    return this.rbacService.listPermissions();
  }
}
