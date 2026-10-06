import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  AssignSalaryDto,
  EndSalaryDto,
  QueryPayrollEmployeesDto,
} from './dto/employee-salary.dto';
import { PayrollEmployeesService } from './payroll-employees.service';
import { PAYROLL_MANAGE, PAYROLL_READ } from './payroll.permissions';

@ApiTags('payroll-employees')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('payroll/employees')
export class PayrollEmployeesController {
  constructor(private readonly employees: PayrollEmployeesService) {}

  @Get()
  @RequirePermissions(PAYROLL_READ)
  list(@Query() query: QueryPayrollEmployeesDto) {
    return this.employees.list(query);
  }

  @Get(':employeeId')
  @RequirePermissions(PAYROLL_READ)
  get(@Param('employeeId', ParseUUIDPipe) employeeId: string) {
    return this.employees.get(employeeId);
  }

  /** Adds the employee to payroll, or revises their salary from a date. */
  @Post(':employeeId/salary')
  @RequirePermissions(PAYROLL_MANAGE)
  assign(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: AssignSalaryDto,
    @CurrentUser() user: User,
  ) {
    return this.employees.assign(employeeId, dto, user.id);
  }

  @Post(':employeeId/salary/end')
  @RequirePermissions(PAYROLL_MANAGE)
  endSalary(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: EndSalaryDto,
    @CurrentUser() user: User,
  ) {
    return this.employees.endSalary(employeeId, dto, user.id);
  }

  @Delete(':employeeId/salary/:salaryId')
  @RequirePermissions(PAYROLL_MANAGE)
  removeSalary(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('salaryId', ParseUUIDPipe) salaryId: string,
    @CurrentUser() user: User,
  ) {
    return this.employees.removeSalary(employeeId, salaryId, user.id);
  }
}
