import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { User } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EmployeeAccessService } from '../employees/employee-access.service';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { BankDetailsService } from './bank-details.service';
import { SaveBankDetailsDto } from './dto/bank-details.dto';

/**
 * Holders can view anyone's (masked) bank details; everyone else only their own.
 * The permission keeps its older name so existing role grants still apply.
 */
const VIEW_ANYONE = ['employee-bank-details:approve'];

@ApiTags('employee-bank-details')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/bank-details')
export class BankDetailsController {
  constructor(
    private readonly bankDetails: BankDetailsService,
    private readonly access: EmployeeAccessService,
    private readonly audit: AuditService,
  ) {}

  @Get()
  @RequirePermissions('employee-bank-details:read')
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(
      currentUser,
      employeeId,
      VIEW_ANYONE,
    );
    return this.bankDetails.getForEmployee(employeeId);
  }

  @Put()
  @RequirePermissions('employee-bank-details:update')
  async save(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: SaveBankDetailsDto,
    @CurrentUser() currentUser: User,
  ) {
    // Only the employee themselves may say where their salary goes.
    await this.access.assertSelfOrElevated(currentUser, employeeId, []);
    const saved = await this.bankDetails.save(employeeId, dto, currentUser.id);
    await this.audit.log({
      actorId: currentUser.id,
      action: 'BANK_DETAILS_UPDATED',
      entityType: 'Employee',
      entityId: employeeId,
      // Never the account number, only enough to recognise the change.
      metadata: { bankName: dto.bankName, ifsc: dto.ifsc },
    });
    return saved;
  }
}
