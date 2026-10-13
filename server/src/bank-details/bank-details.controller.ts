import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { User } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EmployeeAccessService } from '../employees/employee-access.service';
import { NotificationEventsService } from '../notifications/notification-events.service';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { BankDetailsService } from './bank-details.service';
import { RequestBankDetailsChangeDto } from './dto/bank-details.dto';

/** Approvers can work on anyone's record; everyone else only on their own. */
const ELEVATED = ['employee-bank-details:approve'];

@ApiTags('employee-bank-details')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('employees/:employeeId/bank-details')
export class BankDetailsController {
  constructor(
    private readonly bankDetails: BankDetailsService,
    private readonly access: EmployeeAccessService,
    private readonly audit: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get()
  @RequirePermissions('employee-bank-details:read')
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.access.assertSelfOrElevated(currentUser, employeeId, ELEVATED);
    return this.bankDetails.getForEmployee(employeeId);
  }

  @Post('change-requests')
  @RequirePermissions('employee-bank-details:update')
  async requestChange(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: RequestBankDetailsChangeDto,
    @CurrentUser() currentUser: User,
  ) {
    // Requests are made by the employee themselves; approvers only review them.
    await this.access.assertSelfOrElevated(currentUser, employeeId, []);
    const request = await this.bankDetails.requestChange(
      employeeId,
      dto,
      currentUser.id,
    );
    await this.audit.log({
      actorId: currentUser.id,
      action: 'BANK_DETAILS_CHANGE_REQUESTED',
      entityType: 'BankDetailChangeRequest',
      entityId: request.id,
      // Never the account number, only enough to recognise the change.
      metadata: { employeeId, bankName: dto.bankName, ifsc: dto.ifsc },
    });
    void this.notificationEvents.bankDetailsRequested(request.id);
    return request;
  }

  @Delete('change-requests/:requestId')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('employee-bank-details:update')
  async cancel(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Param('requestId', ParseUUIDPipe) requestId: string,
    @CurrentUser() currentUser: User,
  ) {
    // Requests are made by the employee themselves; approvers only review them.
    await this.access.assertSelfOrElevated(currentUser, employeeId, []);
    await this.bankDetails.cancel(employeeId, requestId, currentUser.id);
    await this.audit.log({
      actorId: currentUser.id,
      action: 'BANK_DETAILS_CHANGE_CANCELLED',
      entityType: 'BankDetailChangeRequest',
      entityId: requestId,
      metadata: { employeeId },
    });
    return { message: 'Request cancelled' };
  }
}
