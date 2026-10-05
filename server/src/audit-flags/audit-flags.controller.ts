import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AuditFlagScanService } from './audit-flag-scan.service';
import { AuditFlagsService } from './audit-flags.service';
import {
  AssignAuditFlagDto,
  DismissAuditFlagDto,
  QueryAuditFlagsDto,
  ResolveAuditFlagDto,
  RunAuditScanDto,
  UpdateAuditFlagStatusDto,
} from './dto/audit-flags.dto';

@ApiTags('audit-flags')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('audit-flags')
export class AuditFlagsController {
  constructor(
    private readonly flags: AuditFlagsService,
    private readonly scanner: AuditFlagScanService,
    private readonly auditService: AuditService,
  ) {}

  @Get()
  @RequirePermissions('audit-flags:read')
  list(@Query() query: QueryAuditFlagsDto) {
    return this.flags.list(query);
  }

  @Get('summary')
  @RequirePermissions('audit-flags:read')
  summary() {
    return this.flags.summary();
  }

  @Get('filters')
  @RequirePermissions('audit-flags:read')
  filters() {
    return this.flags.filters();
  }

  @Post('scan')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('audit-flags:manage')
  async scan(@Body() dto: RunAuditScanDto, @CurrentUser() currentUser: User) {
    const result = await this.scanner.scan(dto);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'AUDIT_SCAN_RUN',
      entityType: 'AuditFlag',
      metadata: { ...result },
    });
    return result;
  }

  @Get(':id')
  @RequirePermissions('audit-flags:read')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.flags.get(id);
  }

  @Patch(':id/status')
  @RequirePermissions('audit-flags:manage')
  setStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAuditFlagStatusDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.flags.setStatus(id, dto.status, currentUser.id);
  }

  @Post(':id/resolve')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('audit-flags:manage')
  resolve(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ResolveAuditFlagDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.flags.resolve(id, dto, currentUser.id);
  }

  @Post(':id/dismiss')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('audit-flags:manage')
  dismiss(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: DismissAuditFlagDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.flags.dismiss(id, dto, currentUser.id);
  }

  @Post(':id/assign')
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('audit-flags:manage')
  assign(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignAuditFlagDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.flags.assign(id, dto.assigneeUserId, currentUser.id);
  }
}
