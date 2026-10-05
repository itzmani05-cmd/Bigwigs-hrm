import { Module } from '@nestjs/common';
import { AuditFlagScanService } from './audit-flag-scan.service';
import { AuditFlagsController } from './audit-flags.controller';
import { AuditFlagsService } from './audit-flags.service';

@Module({
  controllers: [AuditFlagsController],
  providers: [AuditFlagsService, AuditFlagScanService],
})
export class AuditFlagsModule {}
