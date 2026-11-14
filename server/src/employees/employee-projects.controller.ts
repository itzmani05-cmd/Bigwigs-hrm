import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { EmployeeAccessService } from './employee-access.service';
import { EmployeeProjectsService } from './employee-projects.service';

/**
 * Anyone can see their own project history; people who can view employees
 * (HR, managers) can see anyone's.
 */
@ApiTags('employee-projects')
@UseGuards(JwtAuthGuard)
@Controller('employees/:employeeId/projects')
export class EmployeeProjectsController {
  constructor(
    private readonly employeeProjects: EmployeeProjectsService,
    private readonly access: EmployeeAccessService,
  ) {}

  @Get()
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(currentUser, employeeId, [
      'employees:read',
    ]);
    return this.employeeProjects.get(employeeId);
  }
}
