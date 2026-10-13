import { Module } from '@nestjs/common';
import { EmployeesModule } from '../employees/employees.module';
import { BankDetailRequestsController } from './bank-detail-requests.controller';
import { BankDetailsController } from './bank-details.controller';
import { BankDetailsService } from './bank-details.service';

@Module({
  imports: [EmployeesModule],
  controllers: [BankDetailsController, BankDetailRequestsController],
  providers: [BankDetailsService],
  exports: [BankDetailsService],
})
export class BankDetailsModule {}
