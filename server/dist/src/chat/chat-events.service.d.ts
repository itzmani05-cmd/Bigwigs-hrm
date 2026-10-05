import { OnModuleDestroy } from '@nestjs/common';
import { Observable } from 'rxjs';
import type { ChatMessageResponse } from './chat.types';
export type ChatEventType = 'message.created' | 'message.updated' | 'message.deleted';
export interface ChatEvent {
    type: ChatEventType;
    channelId: string;
    message: ChatMessageResponse;
}
export interface ChatStreamEvent {
    type: ChatEventType | 'ping';
    data: ChatMessageResponse | {
        at: string;
    };
}
export declare class ChatEventsService implements OnModuleDestroy {
    private readonly events$;
    publish(event: ChatEvent): void;
    stream(channelId: string): Observable<ChatStreamEvent>;
    onModuleDestroy(): void;
}
