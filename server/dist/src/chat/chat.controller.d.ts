import { type MessageEvent } from '@nestjs/common';
import { type Observable } from 'rxjs';
import { AuditService } from '../audit/audit.service';
import type { User } from '../../generated/prisma/client';
import { ChatService } from './chat.service';
import { MessageBodyDto, QueryMessagesDto } from './dto/chat.dto';
export declare class ChatController {
    private readonly chatService;
    private readonly auditService;
    constructor(chatService: ChatService, auditService: AuditService);
    listChannels(currentUser: User): Promise<import("./chat.types").ChatChannelSummary[]>;
    companyChannel(currentUser: User): Promise<import("./chat.types").ChatChannelSummary>;
    projectChannel(projectId: string, currentUser: User): Promise<import("./chat.types").ChatChannelSummary>;
    channel(channelId: string, currentUser: User): Promise<import("./chat.types").ChatChannelSummary>;
    listMessages(channelId: string, query: QueryMessagesDto, currentUser: User): Promise<{
        items: import("./chat.types").ChatMessageResponse[];
        hasMore: boolean;
    }>;
    send(channelId: string, dto: MessageBodyDto, currentUser: User): Promise<import("./chat.types").ChatMessageResponse>;
    markRead(channelId: string, currentUser: User): Promise<{
        channelId: string;
        lastReadAt: Date;
    }>;
    events(channelId: string, currentUser: User): Promise<Observable<MessageEvent>>;
    update(messageId: string, dto: MessageBodyDto, currentUser: User): Promise<import("./chat.types").ChatMessageResponse>;
    remove(messageId: string, currentUser: User): Promise<import("./chat.types").ChatMessageResponse>;
}
