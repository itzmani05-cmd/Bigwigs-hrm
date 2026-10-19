import { Module } from '@nestjs/common';
import { PayrollReportAccessService } from './payroll-report-access.service';
import { PayslipPdfService } from './payslip/payslip-pdf.service';
import { PayrollReportsController } from './payroll-reports.controller';
import { PayrollReportsService } from './payroll-reports.service';

@Module({
  controllers: [PayrollReportsController],
  providers: [
    PayrollReportsService,
    PayrollReportAccessService,
    PayslipPdfService,
  ],
  exports: [PayrollReportsService, PayrollReportAccessService],
})
export class PayrollReportsModule {}
