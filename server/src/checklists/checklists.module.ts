import { Module } from '@nestjs/common';
import { ChecklistAutoChecksService } from './checklist-auto-checks.service';
import { ChecklistTemplatesService } from './checklist-templates.service';
import { ChecklistsController } from './checklists.controller';
import { ChecklistsService } from './checklists.service';

@Module({
  controllers: [ChecklistsController],
  providers: [
    ChecklistsService,
    ChecklistAutoChecksService,
    ChecklistTemplatesService,
  ],
  exports: [ChecklistsService],
})
export class ChecklistsModule {}
