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
import { RbacService } from '../rbac/rbac.service';
import { EmployeeAccessService } from './employee-access.service';
import { EmployeeTimelineService } from './employee-timeline.service';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Employees see their own history; people who can view employees see anyone's,
 * but each kind of event (leave, attendance corrections, documents, exits,
 * role changes) only appears if the viewer also holds that area's permission.
 */
@ApiTags('employee-timeline')
@UseGuards(JwtAuthGuard)
@Controller('employees/:employeeId/timeline')
export class EmployeeTimelineController {
  constructor(
    private readonly timeline: EmployeeTimelineService,
    private readonly access: EmployeeAccessService,
    private readonly rbac: RbacService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(currentUser, employeeId, [
      'employees:read',
    ]);
    const [keys, employee] = await Promise.all([
      this.rbac.getUserPermissionKeys(currentUser.id),
      this.prisma.employee.findUnique({
        where: { id: employeeId },
        select: { userId: true },
      }),
    ]);
    return this.timeline.get(employeeId, {
      isSelf: employee?.userId === currentUser.id,
      has: (key) => keys.has(key),
    });
  }
}
