import { Module } from '@nestjs/common';
import { LeaveBalancesController } from './leave-balances.controller';
import { LeaveBalancesService } from './leave-balances.service';
import { LeaveEscalationService } from './leave-escalation.service';
import { LeaveRequestsController } from './leave-requests.controller';
import { LeaveRequestsService } from './leave-requests.service';
import { LeaveTypesController } from './leave-types.controller';
import { LeaveTypesService } from './leave-types.service';

@Module({
  controllers: [
    LeaveTypesController,
    LeaveBalancesController,
    LeaveRequestsController,
  ],
  providers: [
    LeaveTypesService,
    LeaveBalancesService,
    LeaveRequestsService,
    LeaveEscalationService,
  ],
})
export class LeaveModule {}
