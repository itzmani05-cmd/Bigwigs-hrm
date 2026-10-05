import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import { RbacService } from '../rbac/rbac.service';
import { ChatEventsService } from './chat-events.service';
import type { ChatChannelSummary, ChatMessageResponse } from './chat.types';
import type { QueryMessagesDto } from './dto/chat.dto';
export declare const CHAT_MODERATE_PERMISSION = "chat:moderate";
export declare class ChatService {
    private readonly prisma;
    private readonly projectAccess;
    private readonly rbac;
    private readonly events;
    constructor(prisma: PrismaService, projectAccess: ProjectAccessService, rbac: RbacService, events: ChatEventsService);
    listChannels(userId: string): Promise<ChatChannelSummary[]>;
    companyChannel(userId: string): Promise<ChatChannelSummary>;
    projectChannel(projectId: string, userId: string): Promise<ChatChannelSummary>;
    channel(channelId: string, userId: string): Promise<ChatChannelSummary>;
    listMessages(channelId: string, userId: string, query: QueryMessagesDto): Promise<{
        items: ChatMessageResponse[];
        hasMore: boolean;
    }>;
    send(channelId: string, userId: string, body: string): Promise<ChatMessageResponse>;
    update(messageId: string, userId: string, body: string): Promise<ChatMessageResponse>;
    remove(messageId: string, userId: string): Promise<{
        message: ChatMessageResponse;
        moderated: boolean;
    }>;
    markRead(channelId: string, userId: string): Promise<{
        channelId: string;
        lastReadAt: Date;
    }>;
    openStream(channelId: string, userId: string): Promise<import("rxjs").Observable<import("./chat-events.service").ChatStreamEvent>>;
    private accessibleChannel;
    private canModerate;
    private findMessage;
    private recordRead;
    private ensureCompanyChannel;
    private summarize;
}
