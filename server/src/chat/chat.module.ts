import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module';
import { ChatEventsService } from './chat-events.service';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

@Module({
  imports: [ProjectsModule],
  controllers: [ChatController],
  providers: [ChatService, ChatEventsService],
})
export class ChatModule {}
