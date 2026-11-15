import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { WorkforceAnalyticsService } from './workforce-analytics.service';

class HeadcountAnalyticsQuery {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(3)
  @Max(36)
  months?: number;
}

@ApiTags('analytics')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('analytics')
export class WorkforceAnalyticsController {
  constructor(private readonly analytics: WorkforceAnalyticsService) {}

  @Get('headcount')
  @RequirePermissions('employees:read')
  headcount(@Query() query: HeadcountAnalyticsQuery) {
    return this.analytics.headcount(query.months ?? 12);
  }
}
