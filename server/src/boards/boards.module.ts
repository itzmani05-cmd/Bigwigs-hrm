import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module';
import { BoardGroupsController } from './board-groups.controller';
import { BoardGroupsService } from './board-groups.service';
import { BoardsController } from './boards.controller';
import { BoardsService } from './boards.service';

@Module({
  imports: [ProjectsModule],
  controllers: [BoardsController, BoardGroupsController],
  providers: [BoardsService, BoardGroupsService],
  exports: [BoardsService],
})
export class BoardsModule {}
