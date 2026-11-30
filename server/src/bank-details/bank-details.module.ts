import { Module } from '@nestjs/common';
import { EmployeesModule } from '../employees/employees.module';
import { BankDetailsController } from './bank-details.controller';
import { BankDetailsService } from './bank-details.service';

@Module({
  imports: [EmployeesModule],
  controllers: [BankDetailsController],
  providers: [BankDetailsService],
  exports: [BankDetailsService],
})
export class BankDetailsModule {}
