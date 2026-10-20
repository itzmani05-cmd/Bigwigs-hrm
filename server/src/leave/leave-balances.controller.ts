import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';
import { LeaveBalancesService } from './leave-balances.service';

@ApiTags('leave-balances')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/leave-balances')
export class LeaveBalancesController {
  constructor(private readonly leaveBalancesService: LeaveBalancesService) {}

  @Get()
  @RequirePermissions('leave-balances:read')
  list(@Param('employeeId', ParseUUIDPipe) employeeId: string) {
    return this.leaveBalancesService.list(employeeId);
  }

  @Post()
  @RequirePermissions('leave-balances:create')
  create(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: CreateLeaveBalanceDto,
  ) {
    return this.leaveBalancesService.create(employeeId, dto);
  }

  @Patch(':balanceId')
  @RequirePermissions('leave-balances:update')
  update(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('balanceId', ParseUUIDPipe) balanceId: string,
    @Body() dto: UpdateLeaveBalanceDto,
  ) {
    return this.leaveBalancesService.update(employeeId, balanceId, dto);
  }
}
