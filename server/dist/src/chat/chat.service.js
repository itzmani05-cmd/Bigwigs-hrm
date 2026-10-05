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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = exports.CHAT_MODERATE_PERMISSION = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const project_access_service_1 = require("../projects/project-access.service");
const rbac_service_1 = require("../rbac/rbac.service");
const chat_events_service_1 = require("./chat-events.service");
exports.CHAT_MODERATE_PERMISSION = 'chat:moderate';
const AUTHOR_SELECT = {
    id: true,
    fullName: true,
    email: true,
    employee: {
        select: {
            displayName: true,
            firstName: true,
            lastName: true,
            profilePhotoUrl: true,
        },
    },
};
const MESSAGE_INCLUDE = {
    author: { select: AUTHOR_SELECT },
};
const NEWEST_FIRST = [
    { createdAt: 'desc' },
    { id: 'desc' },
];
const OLDEST_FIRST = [
    { createdAt: 'asc' },
    { id: 'asc' },
];
const authorName = (author) => {
    const employee = author.employee;
    if (employee) {
        return (employee.displayName ??
            [employee.firstName, employee.lastName].filter(Boolean).join(' '));
    }
    return author.fullName ?? author.email;
};
const toMessage = (row) => ({
    id: row.id,
    channelId: row.channelId,
    author: {
        id: row.author.id,
        name: authorName(row.author),
        profilePhotoUrl: row.author.employee?.profilePhotoUrl ?? null,
    },
    body: row.deletedAt ? null : row.body,
    createdAt: row.createdAt,
    editedAt: row.editedAt,
    deletedAt: row.deletedAt,
});
let ChatService = class ChatService {
    prisma;
    projectAccess;
    rbac;
    events;
    constructor(prisma, projectAccess, rbac, events) {
        this.prisma = prisma;
        this.projectAccess = projectAccess;
        this.rbac = rbac;
        this.events = events;
    }
    async listChannels(userId) {
        const company = await this.ensureCompanyChannel();
        const memberships = await this.prisma.projectMember.findMany({
            where: {
                isActive: true,
                employee: { userId },
                project: { isArchived: false },
            },
            select: { project: { select: { id: true, name: true } } },
        });
        const projects = memberships.map((membership) => membership.project);
        if (projects.length > 0) {
            await this.prisma.chatChannel.createMany({
                data: projects.map((project) => ({
                    type: 'PROJECT',
                    projectId: project.id,
                    name: project.name,
                })),
                skipDuplicates: true,
            });
        }
        const channels = await this.prisma.chatChannel.findMany({
            where: {
                OR: [
                    { id: company.id },
                    { projectId: { in: projects.map((project) => project.id) } },
                ],
            },
            include: { project: { select: { id: true, name: true } } },
        });
        const summaries = await Promise.all(channels.map((channel) => this.summarize(channel, userId)));
        return summaries.sort((a, b) => {
            if (a.type !== b.type)
                return a.type === 'COMPANY' ? -1 : 1;
            const aAt = a.lastMessage?.createdAt.getTime() ?? 0;
            const bAt = b.lastMessage?.createdAt.getTime() ?? 0;
            return bAt - aAt || a.name.localeCompare(b.name);
        });
    }
    async companyChannel(userId) {
        const company = await this.ensureCompanyChannel();
        return this.summarize(company, userId);
    }
    async projectChannel(projectId, userId) {
        await this.projectAccess.assertMember(projectId, userId);
        const project = await this.prisma.project.findUniqueOrThrow({
            where: { id: projectId },
            select: { name: true },
        });
        const channel = await this.prisma.chatChannel.upsert({
            where: { projectId },
            create: { type: 'PROJECT', projectId, name: project.name },
            update: {},
            include: { project: { select: { id: true, name: true } } },
        });
        return this.summarize(channel, userId);
    }
    async channel(channelId, userId) {
        const channel = await this.accessibleChannel(channelId, userId);
        return this.summarize(channel, userId);
    }
    async listMessages(channelId, userId, query) {
        await this.accessibleChannel(channelId, userId);
        if (query.before && query.after) {
            throw new common_1.BadRequestException('Use either before or after, not both');
        }
        const cursorId = query.before ?? query.after;
        if (cursorId) {
            const cursor = await this.prisma.chatMessage.findUnique({
                where: { id: cursorId },
                select: { channelId: true },
            });
            if (cursor?.channelId !== channelId) {
                throw new common_1.BadRequestException('Cursor message is not in this channel');
            }
        }
        const limit = query.limit ?? 50;
        const rows = await this.prisma.chatMessage.findMany({
            where: { channelId },
            include: MESSAGE_INCLUDE,
            orderBy: query.after ? OLDEST_FIRST : NEWEST_FIRST,
            ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {}),
            take: limit + 1,
        });
        const hasMore = rows.length > limit;
        const page = rows.slice(0, limit);
        const ordered = query.after ? page : page.reverse();
        return { items: ordered.map(toMessage), hasMore };
    }
    async send(channelId, userId, body) {
        await this.accessibleChannel(channelId, userId);
        const row = await this.prisma.chatMessage.create({
            data: { channelId, authorId: userId, body },
            include: MESSAGE_INCLUDE,
        });
        await this.recordRead(channelId, userId, row.createdAt);
        const message = toMessage(row);
        this.events.publish({ type: 'message.created', channelId, message });
        return message;
    }
    async update(messageId, userId, body) {
        const existing = await this.findMessage(messageId);
        await this.accessibleChannel(existing.channelId, userId);
        if (existing.authorId !== userId) {
            throw new common_1.ForbiddenException('You can only edit your own messages');
        }
        if (existing.deletedAt) {
            throw new common_1.ConflictException('This message has been deleted');
        }
        const row = await this.prisma.chatMessage.update({
            where: { id: messageId },
            data: { body, editedAt: new Date() },
            include: MESSAGE_INCLUDE,
        });
        const message = toMessage(row);
        this.events.publish({
            type: 'message.updated',
            channelId: row.channelId,
            message,
        });
        return message;
    }
    async remove(messageId, userId) {
        const existing = await this.findMessage(messageId);
        const channel = await this.accessibleChannel(existing.channelId, userId);
        const isAuthor = existing.authorId === userId;
        if (!isAuthor && !(await this.canModerate(channel, userId))) {
            throw new common_1.ForbiddenException('You can only delete your own messages');
        }
        if (existing.deletedAt) {
            return { message: toMessage(existing), moderated: false };
        }
        const row = await this.prisma.chatMessage.update({
            where: { id: messageId },
            data: { deletedAt: new Date(), deletedBy: userId },
            include: MESSAGE_INCLUDE,
        });
        const message = toMessage(row);
        this.events.publish({
            type: 'message.deleted',
            channelId: row.channelId,
            message,
        });
        return { message, moderated: !isAuthor };
    }
    async markRead(channelId, userId) {
        await this.accessibleChannel(channelId, userId);
        const lastReadAt = new Date();
        await this.recordRead(channelId, userId, lastReadAt);
        return { channelId, lastReadAt };
    }
    async openStream(channelId, userId) {
        await this.accessibleChannel(channelId, userId);
        return this.events.stream(channelId);
    }
    async accessibleChannel(channelId, userId) {
        const channel = await this.prisma.chatChannel.findUnique({
            where: { id: channelId },
            include: { project: { select: { id: true, name: true } } },
        });
        if (!channel)
            throw new common_1.NotFoundException('Channel not found');
        if (channel.projectId) {
            await this.projectAccess.assertMember(channel.projectId, userId);
        }
        return channel;
    }
    async canModerate(channel, userId) {
        const keys = await this.rbac.getUserPermissionKeys(userId);
        if (keys.has(exports.CHAT_MODERATE_PERMISSION))
            return true;
        if (!channel.projectId)
            return false;
        return this.projectAccess.assertManager(channel.projectId, userId).then(() => true, () => false);
    }
    async findMessage(messageId) {
        const message = await this.prisma.chatMessage.findUnique({
            where: { id: messageId },
            include: MESSAGE_INCLUDE,
        });
        if (!message)
            throw new common_1.NotFoundException('Message not found');
        return message;
    }
    recordRead(channelId, userId, at) {
        return this.prisma.chatReadState.upsert({
            where: { channelId_userId: { channelId, userId } },
            create: { channelId, userId, lastReadAt: at },
            update: { lastReadAt: at },
        });
    }
    async ensureCompanyChannel() {
        const include = { project: { select: { id: true, name: true } } };
        const existing = await this.prisma.chatChannel.findFirst({
            where: { type: 'COMPANY' },
            include,
        });
        if (existing)
            return existing;
        try {
            return await this.prisma.chatChannel.create({
                data: { type: 'COMPANY', name: 'company' },
                include,
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                return this.prisma.chatChannel.findFirstOrThrow({
                    where: { type: 'COMPANY' },
                    include,
                });
            }
            throw error;
        }
    }
    async summarize(channel, userId) {
        const [readState, last] = await Promise.all([
            this.prisma.chatReadState.findUnique({
                where: { channelId_userId: { channelId: channel.id, userId } },
                select: { lastReadAt: true },
            }),
            this.prisma.chatMessage.findFirst({
                where: { channelId: channel.id },
                orderBy: NEWEST_FIRST,
                include: MESSAGE_INCLUDE,
            }),
        ]);
        const unreadCount = await this.prisma.chatMessage.count({
            where: {
                channelId: channel.id,
                deletedAt: null,
                authorId: { not: userId },
                ...(readState ? { createdAt: { gt: readState.lastReadAt } } : {}),
            },
        });
        return {
            id: channel.id,
            type: channel.type,
            name: channel.project?.name ?? channel.name,
            project: channel.project,
            lastMessage: last ? toMessage(last) : null,
            unreadCount,
            lastReadAt: readState?.lastReadAt ?? null,
        };
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        project_access_service_1.ProjectAccessService,
        rbac_service_1.RbacService,
        chat_events_service_1.ChatEventsService])
], ChatService);
//# sourceMappingURL=chat.service.js.map