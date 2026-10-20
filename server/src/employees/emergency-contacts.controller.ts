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
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CreateEmergencyContactDto } from './dto/create-emergency-contact.dto';
import { UpdateEmergencyContactDto } from './dto/update-emergency-contact.dto';
import {
  ELEVATED_EMPLOYEE_KEYS,
  EmployeeAccessService,
} from './employee-access.service';
import { EmergencyContactsService } from './emergency-contacts.service';

@ApiTags('employee-emergency-contacts')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/emergency-contacts')
export class EmergencyContactsController {
  constructor(
    private readonly emergencyContactsService: EmergencyContactsService,
    private readonly access: EmployeeAccessService,
  ) {}

  @Get()
  @RequirePermissions('employee-emergency-contacts:read')
  async list(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_EMPLOYEE_KEYS,
    );
    return this.emergencyContactsService.list(employeeId);
  }

  @Post()
  @RequirePermissions('employee-emergency-contacts:create')
  async create(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: CreateEmergencyContactDto,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      [], // writes are for the employee's own record only
    );
    return this.emergencyContactsService.create(employeeId, dto);
  }

  @Patch(':contactId')
  @RequirePermissions('employee-emergency-contacts:update')
  async update(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('contactId', ParseUUIDPipe) contactId: string,
    @Body() dto: UpdateEmergencyContactDto,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      [], // writes are for the employee's own record only
    );
    return this.emergencyContactsService.update(employeeId, contactId, dto);
  }

  @Delete(':contactId')
  @RequirePermissions('employee-emergency-contacts:delete')
  async remove(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('contactId', ParseUUIDPipe) contactId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      [], // writes are for the employee's own record only
    );
    await this.emergencyContactsService.remove(employeeId, contactId);
    return { message: 'Emergency contact deleted' };
  }
}
