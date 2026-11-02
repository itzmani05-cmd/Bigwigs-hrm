import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { UpsertPersonalInfoDto } from './dto/upsert-personal-info.dto';
import {
  ELEVATED_EMPLOYEE_KEYS,
  EmployeeAccessService,
} from './employee-access.service';
import { PersonalInfoService } from './personal-info.service';

@ApiTags('employee-personal-info')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/personal-info')
export class PersonalInfoController {
  constructor(
    private readonly personalInfoService: PersonalInfoService,
    private readonly access: EmployeeAccessService,
  ) {}

  @Get()
  @RequirePermissions('employee-personal-info:read')
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_EMPLOYEE_KEYS,
    );
    return this.personalInfoService.get(employeeId);
  }

  @Put()
  @RequirePermissions('employee-personal-info:update')
  async upsert(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: UpsertPersonalInfoDto,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_EMPLOYEE_KEYS,
    );
    return this.personalInfoService.upsert(employeeId, dto);
  }
}
