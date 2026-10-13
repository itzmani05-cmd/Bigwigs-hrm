import { Global, Module } from '@nestjs/common';
import { MailService } from '../auth/mail.service';
import { DocumentExpiryService } from './document-expiry.service';
import { NotificationEventsService } from './notification-events.service';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';

@Global()
@Module({
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    NotificationEventsService,
    DocumentExpiryService,
    MailService,
  ],
  exports: [NotificationsService, NotificationEventsService],
})
export class NotificationsModule {}
