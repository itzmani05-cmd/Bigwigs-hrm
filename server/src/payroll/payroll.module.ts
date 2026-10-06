import { Module } from '@nestjs/common';
import { PayrollCalculationService } from './payroll-calculation.service';
import { PayrollEmployeesController } from './payroll-employees.controller';
import { PayrollEmployeesService } from './payroll-employees.service';
import { PayrollOverviewService } from './payroll-overview.service';
import { PayrollRunsController } from './payroll-runs.controller';
import { PayrollRunsService } from './payroll-runs.service';
import { PayrollSetupController } from './payroll-setup.controller';
import { SalaryComponentsService } from './salary-components.service';
import { SalaryStructuresService } from './salary-structures.service';
import { StatutoryRulesService } from './statutory-rules.service';
import { TaxDeclarationsController } from './tax-declarations.controller';
import { TaxDeclarationsService } from './tax-declarations.service';

/**
 * Payroll processing: salary setup, employee salaries, monthly runs
 * (calculate → approve → finalize → pay → publish) and tax declarations.
 * Reporting on the results lives in PayrollReportsModule.
 */
@Module({
  controllers: [
    PayrollSetupController,
    PayrollEmployeesController,
    PayrollRunsController,
    TaxDeclarationsController,
  ],
  providers: [
    SalaryComponentsService,
    SalaryStructuresService,
    StatutoryRulesService,
    PayrollEmployeesService,
    PayrollCalculationService,
    PayrollRunsService,
    PayrollOverviewService,
    TaxDeclarationsService,
  ],
})
export class PayrollModule {}
