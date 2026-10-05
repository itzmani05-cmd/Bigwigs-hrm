"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatEventsService = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const HEARTBEAT_MS = 25_000;
let ChatEventsService = class ChatEventsService {
    events$ = new rxjs_1.Subject();
    publish(event) {
        this.events$.next(event);
    }
    stream(channelId) {
        const messages$ = this.events$.pipe((0, rxjs_1.filter)((event) => event.channelId === channelId), (0, rxjs_1.map)((event) => ({
            type: event.type,
            data: event.message,
        })));
        const heartbeat$ = (0, rxjs_1.interval)(HEARTBEAT_MS).pipe((0, rxjs_1.map)(() => ({
            type: 'ping',
            data: { at: new Date().toISOString() },
        })));
        return (0, rxjs_1.merge)(messages$, heartbeat$);
    }
    onModuleDestroy() {
        this.events$.complete();
    }
};
exports.ChatEventsService = ChatEventsService;
exports.ChatEventsService = ChatEventsService = __decorate([
    (0, common_1.Injectable)()
], ChatEventsService);
//# sourceMappingURL=chat-events.service.js.map