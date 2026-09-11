import { Body, Controller, Get, Param, Put, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { UpsertPersonalInfoDto } from './dto/upsert-personal-info.dto';
import { PersonalInfoService } from './personal-info.service';

@ApiTags('employee-personal-info')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/personal-info')
export class PersonalInfoController {
  constructor(private readonly personalInfoService: PersonalInfoService) {}

  @Get()
  @RequirePermissions('employee-personal-info:read')
  get(@Param('employeeId') employeeId: string) {
    return this.personalInfoService.get(employeeId);
  }

  @Put()
  @RequirePermissions('employee-personal-info:update')
  upsert(
    @Param('employeeId') employeeId: string,
    @Body() dto: UpsertPersonalInfoDto,
  ) {
    return this.personalInfoService.upsert(employeeId, dto);
  }
}
