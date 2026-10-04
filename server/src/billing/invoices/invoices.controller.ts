import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Res,
  StreamableFile,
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
import { CancelInvoiceDto } from './dto/cancel-invoice.dto';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { QueryInvoicesDto } from './dto/query-invoices.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { InvoicePdfService } from './invoice-pdf.service';
import { InvoicesService } from './invoices.service';

/** `:idOrNo` is the invoice id or its number, e.g. INV-2026-0001. */
@ApiTags('billing-invoices')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
    private readonly pdfService: InvoicePdfService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('invoices:read')
  list(@Query() query: QueryInvoicesDto) {
    return this.invoicesService.list(query);
  }

  @Get('export')
  @RequirePermissions('invoices:read')
  async export(
    @Query() query: QueryInvoicesDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const csv = await this.invoicesService.exportCsv(query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="invoices-${todayKey()}.csv"`,
    );
    return csv;
  }

  @Get(':idOrNo')
  @RequirePermissions('invoices:read')
  get(@Param('idOrNo') idOrNo: string) {
    return this.invoicesService.get(idOrNo);
  }

  @Get(':idOrNo/activity')
  @RequirePermissions('invoices:read')
  activity(@Param('idOrNo') idOrNo: string) {
    return this.invoicesService.activity(idOrNo);
  }

  /** `?download=true` serves it as an attachment instead of inline. */
  @Get(':idOrNo/pdf')
  @RequirePermissions('invoices:read')
  async pdf(
    @Param('idOrNo') idOrNo: string,
    @Query('download') download: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    const invoice = await this.invoicesService.get(idOrNo);
    const buffer = await this.pdfService.render(invoice);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `${download === 'true' ? 'attachment' : 'inline'}; filename="${invoice.invoiceNo}.pdf"`,
    );
    return new StreamableFile(buffer);
  }

  @Post()
  @RequirePermissions('invoices:create')
  async create(
    @Body() dto: CreateInvoiceDto,
    @CurrentUser() currentUser: User,
  ) {
    const invoice = await this.invoicesService.create(dto, currentUser.id);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'INVOICE_CREATED',
      entityType: 'Invoice',
      entityId: invoice.id,
      metadata: {
        invoiceNo: invoice.invoiceNo,
        clientId: invoice.client.id,
        grandTotal: invoice.grandTotal,
        status: invoice.status,
      },
    });
    return invoice;
  }

  @Patch(':idOrNo')
  @RequirePermissions('invoices:update')
  async update(
    @Param('idOrNo') idOrNo: string,
    @Body() dto: UpdateInvoiceDto,
    @CurrentUser() currentUser: User,
  ) {
    const invoice = await this.invoicesService.update(
      idOrNo,
      dto,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'INVOICE_UPDATED',
      entityType: 'Invoice',
      entityId: invoice.id,
      metadata: {
        invoiceNo: invoice.invoiceNo,
        fields: Object.keys(dto),
        grandTotal: invoice.grandTotal,
      },
    });
    return invoice;
  }

  @Post(':idOrNo/send')
  @RequirePermissions('invoices:send')
  async send(
    @Param('idOrNo') idOrNo: string,
    @CurrentUser() currentUser: User,
  ) {
    const { invoice, resent } = await this.invoicesService.send(
      idOrNo,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: resent ? 'INVOICE_RESENT' : 'INVOICE_SENT',
      entityType: 'Invoice',
      entityId: invoice.id,
      metadata: { invoiceNo: invoice.invoiceNo },
    });
    return invoice;
  }

  @Post(':idOrNo/cancel')
  @RequirePermissions('invoices:cancel')
  async cancel(
    @Param('idOrNo') idOrNo: string,
    @Body() dto: CancelInvoiceDto,
    @CurrentUser() currentUser: User,
  ) {
    const invoice = await this.invoicesService.cancel(
      idOrNo,
      dto.reason,
      currentUser.id,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'INVOICE_CANCELLED',
      entityType: 'Invoice',
      entityId: invoice.id,
      metadata: { invoiceNo: invoice.invoiceNo, reason: dto.reason },
    });
    return invoice;
  }

  @Delete(':idOrNo')
  @RequirePermissions('invoices:delete')
  async remove(
    @Param('idOrNo') idOrNo: string,
    @CurrentUser() currentUser: User,
  ) {
    const invoice = await this.invoicesService.remove(idOrNo);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'INVOICE_DELETED',
      entityType: 'Invoice',
      entityId: invoice.id,
      metadata: { invoiceNo: invoice.invoiceNo },
    });
    return { message: 'Invoice deleted' };
  }
}
