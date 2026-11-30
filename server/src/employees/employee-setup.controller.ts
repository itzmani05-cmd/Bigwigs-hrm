import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { User } from '../../generated/prisma/client';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  ELEVATED_EMPLOYEE_KEYS,
  EmployeeAccessService,
} from './employee-access.service';
import { EmployeeSetupService } from './employee-setup.service';

/** Employees see their own setup progress; HR and admins see anyone's. */
@ApiTags('employee-setup')
@UseGuards(JwtAuthGuard)
@Controller('employees/:employeeId/setup-status')
export class EmployeeSetupController {
  constructor(
    private readonly setup: EmployeeSetupService,
    private readonly access: EmployeeAccessService,
  ) {}

  @Get()
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      ELEVATED_EMPLOYEE_KEYS,
    );
    return this.setup.getStatus(employeeId);
  }
}
