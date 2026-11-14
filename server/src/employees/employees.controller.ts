import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { ChecklistsService } from '../checklists/checklists.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import type { User } from '../../generated/prisma/client';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { QueryEmployeesDto } from './dto/query-employees.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { diffEmployee } from './employee-changes';
import { EmployeesService } from './employees.service';

@ApiTags('employees')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees')
export class EmployeesController {
  constructor(
    private readonly employeesService: EmployeesService,
    private readonly auditService: AuditService,
    private readonly checklists: ChecklistsService,
  ) {}

  @Get()
  @RequirePermissions('employees:read')
  list(@Query() query: QueryEmployeesDto) {
    return this.employeesService.list(query);
  }

  @Get('assignable-roles')
  @RequirePermissions('employees:create')
  listAssignableRoles(@CurrentUser() currentUser: User) {
    return this.employeesService.listAssignableRoles(currentUser.id);
  }

  @Get(':employeeId')
  @RequirePermissions('employees:read')
  get(@Param('employeeId', ParseUUIDPipe) employeeId: string) {
    return this.employeesService.get(employeeId);
  }

  @Post()
  @RequirePermissions('employees:create')
  async create(
    @Body() dto: CreateEmployeeDto,
    @CurrentUser() currentUser: User,
  ) {
    const employee = await this.employeesService.create(dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'EMPLOYEE_CREATED',
      entityType: 'Employee',
      entityId: employee.id,
      metadata: { roleId: dto.roleId ?? null },
    });
    await this.checklists.startQuietly(employee.id, 'ONBOARDING');
    return employee;
  }

  @Patch(':employeeId')
  @RequirePermissions('employees:update')
  async update(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: UpdateEmployeeDto,
    @CurrentUser() currentUser: User,
  ) {
    const before = await this.employeesService.get(employeeId);
    const employee = await this.employeesService.update(
      employeeId,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'EMPLOYEE_UPDATED',
      entityType: 'Employee',
      entityId: employeeId,
      metadata: { changes: diffEmployee(before, employee) },
    });
    return employee;
  }

  @Patch(':employeeId/activate')
  @RequirePermissions('employees:activate')
  async activate(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    const employee = await this.employeesService.setActiveStatus(
      employeeId,
      true,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'EMPLOYEE_ACTIVATED',
      entityType: 'Employee',
      entityId: employeeId,
    });
    return employee;
  }

  @Patch(':employeeId/deactivate')
  @RequirePermissions('employees:deactivate')
  async deactivate(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    const employee = await this.employeesService.setActiveStatus(
      employeeId,
      false,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'EMPLOYEE_DEACTIVATED',
      entityType: 'Employee',
      entityId: employeeId,
    });
    return employee;
  }
}
