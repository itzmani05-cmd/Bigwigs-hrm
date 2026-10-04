import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuditService } from '../../audit/audit.service';
import { CurrentUser } from '../../auth/current-user.decorator';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import type { User } from '../../../generated/prisma/client';
import { PermissionsGuard } from '../../rbac/permissions.guard';
import { RequirePermissions } from '../../rbac/require-permissions.decorator';
import { todayKey } from '../billing.util';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { QueryPaymentsDto } from './dto/query-payments.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { PaymentsService } from './payments.service';

const STATUS_ACTION: Record<string, string> = {
  COMPLETED: 'PAYMENT_COMPLETED',
  FAILED: 'PAYMENT_FAILED',
  REVERSED: 'PAYMENT_REVERSED',
};

/** `:idOrNo` is the payment id or its number, e.g. PAY-2026-0001. */
@ApiTags('billing-payments')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('payments:read')
  list(@Query() query: QueryPaymentsDto) {
    return this.paymentsService.list(query);
  }

  @Get('export')
  @RequirePermissions('payments:read')
  async export(
    @Query() query: QueryPaymentsDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const csv = await this.paymentsService.exportCsv(query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="payments-${todayKey()}.csv"`,
    );
    return csv;
  }

  /** Invoices a new payment from this client can be applied to. */
  @Get('open-invoices/:clientId')
  @RequirePermissions('payments:create')
  openInvoices(@Param('clientId', ParseUUIDPipe) clientId: string) {
    return this.paymentsService.openInvoices(clientId);
  }

  @Get(':idOrNo')
  @RequirePermissions('payments:read')
  get(@Param('idOrNo') idOrNo: string) {
    return this.paymentsService.get(idOrNo);
  }

  @Post()
  @RequirePermissions('payments:create')
  async create(
    @Body() dto: CreatePaymentDto,
    @CurrentUser() currentUser: User,
  ) {
    const payment = await this.paymentsService.create(dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PAYMENT_RECORDED',
      entityType: 'Payment',
      entityId: payment.id,
      metadata: {
        paymentNo: payment.paymentNo,
        clientId: payment.client.id,
        amount: payment.amount,
        status: payment.status,
        invoices: payment.allocations.map((a) => ({
          invoiceNo: a.invoiceNo,
          amountApplied: a.amountApplied,
        })),
      },
    });
    return payment;
  }

  @Patch(':idOrNo')
  @RequirePermissions('payments:update')
  async update(
    @Param('idOrNo') idOrNo: string,
    @Body() dto: UpdatePaymentDto,
    @CurrentUser() currentUser: User,
  ) {
    const { payment, previousStatus, status } =
      await this.paymentsService.update(idOrNo, dto);
    await this.auditService.log({
      actorId: currentUser.id,
      action:
        status !== previousStatus
          ? (STATUS_ACTION[status] ?? 'PAYMENT_UPDATED')
          : 'PAYMENT_UPDATED',
      entityType: 'Payment',
      entityId: payment.id,
      metadata: {
        paymentNo: payment.paymentNo,
        fields: Object.keys(dto),
        previousStatus,
        status,
        amount: payment.amount,
      },
    });
    return payment;
  }

  @Delete(':idOrNo')
  @RequirePermissions('payments:delete')
  async remove(
    @Param('idOrNo') idOrNo: string,
    @CurrentUser() currentUser: User,
  ) {
    const payment = await this.paymentsService.remove(idOrNo);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'PAYMENT_DELETED',
      entityType: 'Payment',
      entityId: payment.id,
      metadata: { paymentNo: payment.paymentNo },
    });
    return { message: 'Payment deleted' };
  }
}
