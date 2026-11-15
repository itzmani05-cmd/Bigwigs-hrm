import { Module } from '@nestjs/common';
import { WorkforceAnalyticsController } from './workforce-analytics.controller';
import { WorkforceAnalyticsService } from './workforce-analytics.service';

/** Read-only chart data for attendance and headcount dashboards. */
@Module({
  controllers: [WorkforceAnalyticsController],
  providers: [WorkforceAnalyticsService],
})
export class AnalyticsModule {}
