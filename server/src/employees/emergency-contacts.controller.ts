import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CreateEmergencyContactDto } from './dto/create-emergency-contact.dto';
import { UpdateEmergencyContactDto } from './dto/update-emergency-contact.dto';
import { EmergencyContactsService } from './emergency-contacts.service';

@ApiTags('employee-emergency-contacts')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/emergency-contacts')
export class EmergencyContactsController {
  constructor(
    private readonly emergencyContactsService: EmergencyContactsService,
  ) {}

  @Get()
  @RequirePermissions('employee-emergency-contacts:read')
  list(@Param('employeeId') employeeId: string) {
    return this.emergencyContactsService.list(employeeId);
  }

  @Post()
  @RequirePermissions('employee-emergency-contacts:create')
  create(
    @Param('employeeId') employeeId: string,
    @Body() dto: CreateEmergencyContactDto,
  ) {
    return this.emergencyContactsService.create(employeeId, dto);
  }

  @Patch(':contactId')
  @RequirePermissions('employee-emergency-contacts:update')
  update(
    @Param('employeeId') employeeId: string,
    @Param('contactId') contactId: string,
    @Body() dto: UpdateEmergencyContactDto,
  ) {
    return this.emergencyContactsService.update(employeeId, contactId, dto);
  }

  @Delete(':contactId')
  @RequirePermissions('employee-emergency-contacts:delete')
  async remove(
    @Param('employeeId') employeeId: string,
    @Param('contactId') contactId: string,
  ) {
    await this.emergencyContactsService.remove(employeeId, contactId);
    return { message: 'Emergency contact deleted' };
  }
}
