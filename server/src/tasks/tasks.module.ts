import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module';
import { TaskAssigneesController } from './task-assignees.controller';
import { TaskAssigneesService } from './task-assignees.service';
import { TaskAttachmentsController } from './task-attachments.controller';
import { TaskAttachmentsService } from './task-attachments.service';
import { TaskCommentsController } from './task-comments.controller';
import { TaskCommentsService } from './task-comments.service';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

@Module({
  imports: [ProjectsModule],
  controllers: [
    TasksController,
    TaskAssigneesController,
    TaskCommentsController,
    TaskAttachmentsController,
  ],
  providers: [
    TasksService,
    TaskAssigneesService,
    TaskCommentsService,
    TaskAttachmentsService,
  ],
})
export class TasksModule {}
