"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const rxjs_1 = require("rxjs");
const audit_service_1 = require("../audit/audit.service");
const current_user_decorator_1 = require("../auth/current-user.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const permissions_guard_1 = require("../rbac/permissions.guard");
const require_permissions_decorator_1 = require("../rbac/require-permissions.decorator");
const chat_service_1 = require("./chat.service");
const chat_dto_1 = require("./dto/chat.dto");
let ChatController = class ChatController {
    chatService;
    auditService;
    constructor(chatService, auditService) {
        this.chatService = chatService;
        this.auditService = auditService;
    }
    listChannels(currentUser) {
        return this.chatService.listChannels(currentUser.id);
    }
    companyChannel(currentUser) {
        return this.chatService.companyChannel(currentUser.id);
    }
    projectChannel(projectId, currentUser) {
        return this.chatService.projectChannel(projectId, currentUser.id);
    }
    channel(channelId, currentUser) {
        return this.chatService.channel(channelId, currentUser.id);
    }
    listMessages(channelId, query, currentUser) {
        return this.chatService.listMessages(channelId, currentUser.id, query);
    }
    send(channelId, dto, currentUser) {
        return this.chatService.send(channelId, currentUser.id, dto.body);
    }
    markRead(channelId, currentUser) {
        return this.chatService.markRead(channelId, currentUser.id);
    }
    async events(channelId, currentUser) {
        const stream = await this.chatService.openStream(channelId, currentUser.id);
        return stream.pipe((0, rxjs_1.map)((event) => ({ type: event.type, data: event.data })));
    }
    update(messageId, dto, currentUser) {
        return this.chatService.update(messageId, currentUser.id, dto.body);
    }
    async remove(messageId, currentUser) {
        const { message, moderated } = await this.chatService.remove(messageId, currentUser.id);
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
};
exports.ChatController = ChatController;
__decorate([
    (0, common_1.Get)('channels'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "listChannels", null);
__decorate([
    (0, common_1.Get)('channels/company'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "companyChannel", null);
__decorate([
    (0, common_1.Get)('projects/:projectId/channel'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, common_1.Param)('projectId', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "projectChannel", null);
__decorate([
    (0, common_1.Get)('channels/:channelId'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, common_1.Param)('channelId', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "channel", null);
__decorate([
    (0, common_1.Get)('channels/:channelId/messages'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, common_1.Param)('channelId', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, chat_dto_1.QueryMessagesDto, Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "listMessages", null);
__decorate([
    (0, common_1.Post)('channels/:channelId/messages'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read', 'chat:post'),
    __param(0, (0, common_1.Param)('channelId', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, chat_dto_1.MessageBodyDto, Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "send", null);
__decorate([
    (0, common_1.Post)('channels/:channelId/read'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, common_1.Param)('channelId', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "markRead", null);
__decorate([
    (0, common_1.Sse)('channels/:channelId/events'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, common_1.Param)('channelId', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "events", null);
__decorate([
    (0, common_1.Patch)('messages/:messageId'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read', 'chat:post'),
    __param(0, (0, common_1.Param)('messageId', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, chat_dto_1.MessageBodyDto, Object]),
    __metadata("design:returntype", void 0)
], ChatController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('messages/:messageId'),
    (0, require_permissions_decorator_1.RequirePermissions)('chat:read'),
    __param(0, (0, common_1.Param)('messageId', common_1.ParseUUIDPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ChatController.prototype, "remove", null);
exports.ChatController = ChatController = __decorate([
    (0, swagger_1.ApiTags)('chat'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('chat'),
    __metadata("design:paramtypes", [chat_service_1.ChatService,
        audit_service_1.AuditService])
], ChatController);
//# sourceMappingURL=chat.controller.js.map