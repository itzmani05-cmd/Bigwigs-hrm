import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { AuditService } from './audit.service';

@ApiTags('audit-logs')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('audit-logs')
export class AuditLogsController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  @RequirePermissions('audit-logs:read')
  list(@Query() query: PaginationQueryDto) {
    return this.auditService.list(query.page ?? 1, query.limit ?? 20);
  }

  @Get(':id')
  @RequirePermissions('audit-logs:read')
  async get(@Param('id', ParseUUIDPipe) id: string) {
    const entry = await this.auditService.get(id);
    if (!entry) throw new NotFoundException('Audit log entry not found');
    return entry;
  }
}
