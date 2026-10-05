import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { filter, interval, map, merge, Observable, Subject } from 'rxjs';
import type { ChatMessageResponse } from './chat.types';

export type ChatEventType =
  'message.created' | 'message.updated' | 'message.deleted';

export interface ChatEvent {
  type: ChatEventType;
  channelId: string;
  message: ChatMessageResponse;
}

export interface ChatStreamEvent {
  type: ChatEventType | 'ping';
  data: ChatMessageResponse | { at: string };
}

const HEARTBEAT_MS = 25_000;

@Injectable()
export class ChatEventsService implements OnModuleDestroy {
  private readonly events$ = new Subject<ChatEvent>();

  publish(event: ChatEvent) {
    this.events$.next(event);
  }

  stream(channelId: string): Observable<ChatStreamEvent> {
    const messages$ = this.events$.pipe(
      filter((event) => event.channelId === channelId),
      map((event): ChatStreamEvent => ({
        type: event.type,
        data: event.message,
      })),
    );
    const heartbeat$ = interval(HEARTBEAT_MS).pipe(
      map((): ChatStreamEvent => ({
        type: 'ping',
        data: { at: new Date().toISOString() },
      })),
    );
    return merge(messages$, heartbeat$);
  }

  onModuleDestroy() {
    this.events$.complete();
  }
}
