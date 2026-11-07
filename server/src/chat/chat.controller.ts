import {
  Body,
  Controller,
  Delete,
  Get,
  type MessageEvent,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Sse,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { map, type Observable } from 'rxjs';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import { ChatService } from './chat.service';
import { MessageBodyDto, QueryMessagesDto } from './dto/chat.dto';
import { NotificationEventsService } from '../notifications/notification-events.service';

@ApiTags('chat')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('chat')
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly auditService: AuditService,
    private readonly notificationEvents: NotificationEventsService,
  ) {}

  @Get('channels')
  @RequirePermissions('chat:read')
  listChannels(@CurrentUser() currentUser: User) {
    return this.chatService.listChannels(currentUser.id);
  }

  /** Unread counts only: what the sidebar polls instead of the full channel list. */
  @Get('unread')
  @RequirePermissions('chat:read')
  unread(@CurrentUser() currentUser: User) {
    return this.chatService.unreadCounts(currentUser.id);
  }

  @Get('channels/company')
  @RequirePermissions('chat:read')
  companyChannel(@CurrentUser() currentUser: User) {
    return this.chatService.companyChannel(currentUser.id);
  }

  @Get('projects/:projectId/channel')
  @RequirePermissions('chat:read')
  projectChannel(
    @Param('projectId', ParseUUIDPipe) projectId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.chatService.projectChannel(projectId, currentUser.id);
  }

  @Get('channels/:channelId')
  @RequirePermissions('chat:read')
  channel(
    @Param('channelId', ParseUUIDPipe) channelId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.chatService.channel(channelId, currentUser.id);
  }

  @Get('channels/:channelId/messages')
  @RequirePermissions('chat:read')
  listMessages(
    @Param('channelId', ParseUUIDPipe) channelId: string,
    @Query() query: QueryMessagesDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.chatService.listMessages(channelId, currentUser.id, query);
  }

  @Post('channels/:channelId/messages')
  @RequirePermissions('chat:read', 'chat:post')
  async send(
    @Param('channelId', ParseUUIDPipe) channelId: string,
    @Body() dto: MessageBodyDto,
    @CurrentUser() currentUser: User,
  ) {
    const message = await this.chatService.send(
      channelId,
      currentUser.id,
      dto.body,
    );
    void this.notificationEvents.chatMessageSent(
      channelId,
      message.id,
      currentUser.id,
      dto.body,
    );
    return message;
  }

  @Post('channels/:channelId/read')
  @RequirePermissions('chat:read')
  markRead(
    @Param('channelId', ParseUUIDPipe) channelId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.chatService.markRead(channelId, currentUser.id);
  }

  @Sse('channels/:channelId/events')
  @RequirePermissions('chat:read')
  async events(
    @Param('channelId', ParseUUIDPipe) channelId: string,
    @CurrentUser() currentUser: User,
  ): Promise<Observable<MessageEvent>> {
    const stream = await this.chatService.openStream(channelId, currentUser.id);
    return stream.pipe(
      map((event): MessageEvent => ({ type: event.type, data: event.data })),
    );
  }

  @Patch('messages/:messageId')
  @RequirePermissions('chat:read', 'chat:post')
  update(
    @Param('messageId', ParseUUIDPipe) messageId: string,
    @Body() dto: MessageBodyDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.chatService.update(messageId, currentUser.id, dto.body);
  }

  @Delete('messages/:messageId')
  @RequirePermissions('chat:read')
  async remove(
    @Param('messageId', ParseUUIDPipe) messageId: string,
    @CurrentUser() currentUser: User,
  ) {
    const { message, moderated } = await this.chatService.remove(
      messageId,
      currentUser.id,
    );
    if (moderated) {
      await this.auditService.log({
        actorId: currentUser.id,
        action: 'CHAT_MESSAGE_MODERATED',
        entityType: 'ChatMessage',
        entityId: messageId,
        metadata: { channelId: message.channelId, authorId: message.author.id },
      });
    }
    return message;
  }
}
