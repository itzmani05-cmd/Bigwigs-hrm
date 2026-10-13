import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseUUIDPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { BankChangeStatus, type User } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NotificationEventsService } from '../notifications/notification-events.service';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { BankDetailsService } from './bank-details.service';
import { DecideBankChangeDto } from './dto/bank-details.dto';

/** The approvers' queue: review, reveal, approve or reject bank changes. */
@ApiTags('bank-detail-requests')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions('employee-bank-details:approve')
@Controller('bank-detail-requests')
export class BankDetailRequestsController {
  constructor(
    private readonly bankDetails: BankDetailsService,
    private readonly audit: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get()
  list(
    @Query('status', new ParseEnumPipe(BankChangeStatus, { optional: true }))
    status?: BankChangeStatus,
  ) {
    return this.bankDetails.listRequests(status);
  }

  /** The only place a full account number leaves the server for a screen. */
  @Get(':id/reveal')
  async reveal(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    const request = await this.bankDetails.revealRequest(id);
    await this.audit.log({
      actorId: currentUser.id,
      action: 'BANK_DETAILS_REQUEST_REVEALED',
      entityType: 'BankDetailChangeRequest',
      entityId: id,
      metadata: { employeeId: request.employeeId },
    });
    return request;
  }

  @Post(':id/approve')
  @HttpCode(HttpStatus.OK)
  async approve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecideBankChangeDto,
    @CurrentUser() currentUser: User,
  ) {
    const request = await this.bankDetails.approve(
      id,
      currentUser.id,
      dto.note,
    );
    await this.audit.log({
      actorId: currentUser.id,
      action: 'BANK_DETAILS_CHANGE_APPROVED',
      entityType: 'BankDetailChangeRequest',
      entityId: id,
    });
    void this.notificationEvents.bankDetailsDecided(id);
    return request;
  }

  @Post(':id/reject')
  @HttpCode(HttpStatus.OK)
  async reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DecideBankChangeDto,
    @CurrentUser() currentUser: User,
  ) {
    const request = await this.bankDetails.reject(id, currentUser.id, dto.note);
    await this.audit.log({
      actorId: currentUser.id,
      action: 'BANK_DETAILS_CHANGE_REJECTED',
      entityType: 'BankDetailChangeRequest',
      entityId: id,
    });
    void this.notificationEvents.bankDetailsDecided(id);
    return request;
  }
}
