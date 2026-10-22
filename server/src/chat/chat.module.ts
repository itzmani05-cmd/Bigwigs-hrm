import { Module } from '@nestjs/common';
import { ProjectsModule } from '../projects/projects.module';
import { BirthdayAnnouncerService } from './birthday-announcer.service';
import { HolidayGreeterService } from './holiday-greeter.service';
import { ChatEventsService } from './chat-events.service';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';

@Module({
  imports: [ProjectsModule],
  controllers: [ChatController],
  providers: [
    ChatService,
    ChatEventsService,
    BirthdayAnnouncerService,
    HolidayGreeterService,
  ],
})
export class ChatModule {}
