import {
  Controller,
  Get,
  Param,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { EmployeeAccessService } from './employee-access.service';
import { EmployeeTeamService } from './employee-team.service';

/**
 * Anyone can see their own team and manager; people who can view employees
 * (HR, managers) can see anyone's. No extra permission is needed for your own.
 */
@ApiTags('employee-team')
@UseGuards(JwtAuthGuard)
@Controller('employees/:employeeId/team')
export class EmployeeTeamController {
  constructor(
    private readonly employeeTeam: EmployeeTeamService,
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
    return this.employeeTeam.get(employeeId);
  }
}
