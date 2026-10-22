import { Module } from '@nestjs/common';
import { ChecklistsModule } from '../checklists/checklists.module';
import { ExitAutomationService } from './exit-automation.service';
import { ExitHandoverService } from './exit-handover.service';
import { ExitTasksService } from './exit-tasks.service';
import { ExitsController } from './exits.controller';
import { ExitsService } from './exits.service';
import { ExitLettersController } from './letters/exit-letters.controller';
import { ExitLetterPdfService } from './letters/exit-letter-pdf.service';
import { ExitLettersService } from './letters/exit-letters.service';
import { SettlementController } from './settlement.controller';
import { SettlementService } from './settlement.service';

@Module({
  imports: [ChecklistsModule],
  controllers: [ExitsController, SettlementController, ExitLettersController],
  providers: [
    ExitsService,
    ExitTasksService,
    ExitHandoverService,
    ExitAutomationService,
    SettlementService,
    ExitLettersService,
    ExitLetterPdfService,
  ],
})
export class ExitsModule {}
