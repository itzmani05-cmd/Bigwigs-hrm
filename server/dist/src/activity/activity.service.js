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
exports.ActivityService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const attendance_access_service_1 = require("../attendance/attendance-access.service");
const PRESENCE_THRESHOLD_MS = Number(process.env.PRESENCE_INACTIVITY_THRESHOLD_SECONDS ?? 120) * 1000;
const HEARTBEAT_MIN_INTERVAL_MS = Number(process.env.HEARTBEAT_MIN_INTERVAL_SECONDS ?? 15) * 1000;
let ActivityService = class ActivityService {
    prisma;
    access;
    lastHeartbeatAt = new Map();
    constructor(prisma, access) {
        this.prisma = prisma;
        this.access = access;
    }
    async heartbeat(userId, dto) {
        const now = Date.now();
        const last = this.lastHeartbeatAt.get(dto.sessionId);
        if (last && now - last < HEARTBEAT_MIN_INTERVAL_MS) {
            return { ok: true, throttled: true };
        }
        this.lastHeartbeatAt.set(dto.sessionId, now);
        const session = await this.upsertOwnSession(userId, dto.sessionId, dto.currentPath);
        return {
            ok: true,
            sessionId: session.id,
            lastActiveAt: session.lastActiveAt,
        };
    }
    async pageView(userId, dto) {
        await this.upsertOwnSession(userId, dto.sessionId, dto.url);
        const now = new Date();
        await this.closeOpenPageVisit(dto.sessionId, now);
        return this.prisma.pageVisit.create({
            data: {
                userId,
                sessionId: dto.sessionId,
                url: dto.url,
                pageName: dto.pageName,
                visitedAt: now,
            },
        });
    }
    async pageLeave(userId, dto) {
        await this.assertOwnSession(userId, dto.sessionId);
        const closed = await this.closeOpenPageVisit(dto.sessionId, new Date());
        return closed ?? { ok: true, message: 'No active page visit to close' };
    }
    me(userId) {
        return this.userActivity(userId, userId);
    }
    async userActivity(callerId, targetUserId) {
        await this.assertCanView(callerId, targetUserId);
        const presence = await this.buildPresence(targetUserId);
        const recentPageVisits = await this.prisma.pageVisit.findMany({
            where: { userId: targetUserId },
            orderBy: { visitedAt: 'desc' },
            take: 20,
        });
        return { ...presence, recentPageVisits };
    }
    async listSessions(callerId, targetUserId, query) {
        await this.assertCanView(callerId, targetUserId);
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const where = { userId: targetUserId };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.userSession.findMany({
                where,
                orderBy: { startedAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.userSession.count({ where }),
        ]);
        return { items, total, page, limit };
    }
    async presenceFor(callerId, targetUserId) {
        await this.assertCanView(callerId, targetUserId);
        return this.buildPresence(targetUserId);
    }
    async listPresence(query) {
        const page = query.page ?? 1;
        const limit = query.limit ?? 20;
        const latestSessions = await this.prisma.userSession.findMany({
            distinct: ['userId'],
            orderBy: [{ userId: 'asc' }, { lastActiveAt: 'desc' }],
            include: { user: { select: { id: true, email: true, fullName: true } } },
        });
        const total = latestSessions.length;
        const page_ = latestSessions.slice((page - 1) * limit, (page - 1) * limit + limit);
        const items = page_.map((session) => ({
            userId: session.userId,
            user: session.user,
            status: this.isActive(session) ? 'ONLINE' : 'OFFLINE',
            lastActiveAt: session.lastActiveAt,
            currentPath: this.isActive(session) ? session.currentPath : null,
        }));
        return { items, total, page, limit };
    }
    isActive(session) {
        return (session.status !== 'ENDED' &&
            Date.now() - session.lastActiveAt.getTime() <= PRESENCE_THRESHOLD_MS);
    }
    async buildPresence(targetUserId) {
        const session = await this.prisma.userSession.findFirst({
            where: { userId: targetUserId },
            orderBy: { lastActiveAt: 'desc' },
        });
        if (!session) {
            return {
                userId: targetUserId,
                status: 'OFFLINE',
                lastActiveAt: null,
                currentPath: null,
            };
        }
        const active = this.isActive(session);
        return {
            userId: targetUserId,
            status: active ? 'ONLINE' : 'OFFLINE',
            lastActiveAt: session.lastActiveAt,
            currentPath: active ? session.currentPath : null,
        };
    }
    async assertCanView(callerId, targetUserId) {
        if (callerId === targetUserId) {
            return;
        }
        const allowed = await this.access.hasPermission(callerId, attendance_access_service_1.ACTIVITY_READ_ALL_PERMISSION);
        if (!allowed) {
            throw new common_1.ForbiddenException('You can only view your own activity');
        }
    }
    async upsertOwnSession(userId, sessionId, currentPath) {
        const now = new Date();
        const existing = await this.prisma.userSession.findUnique({
            where: { id: sessionId },
        });
        if (existing) {
            if (existing.userId !== userId) {
                throw new common_1.ForbiddenException('This session does not belong to the current user');
            }
            return this.prisma.userSession.update({
                where: { id: sessionId },
                data: {
                    lastActiveAt: now,
                    currentPath: currentPath ?? existing.currentPath,
                    status: 'ACTIVE',
                    endedAt: null,
                },
            });
        }
        try {
            return await this.prisma.userSession.create({
                data: {
                    id: sessionId,
                    userId,
                    startedAt: now,
                    lastActiveAt: now,
                    currentPath,
                    status: 'ACTIVE',
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                return this.upsertOwnSession(userId, sessionId, currentPath);
            }
            throw error;
        }
    }
    async assertOwnSession(userId, sessionId) {
        const session = await this.prisma.userSession.findUnique({
            where: { id: sessionId },
            select: { userId: true },
        });
        if (!session) {
            throw new common_1.BadRequestException('Unknown session');
        }
        if (session.userId !== userId) {
            throw new common_1.ForbiddenException('This session does not belong to the current user');
        }
    }
    async closeOpenPageVisit(sessionId, now) {
        const open = await this.prisma.pageVisit.findFirst({
            where: { sessionId, leftAt: null },
            orderBy: { visitedAt: 'desc' },
        });
        if (!open) {
            return null;
        }
        const durationSeconds = Math.max(0, Math.round((now.getTime() - open.visitedAt.getTime()) / 1000));
        return this.prisma.pageVisit.update({
            where: { id: open.id },
            data: { leftAt: now, durationSeconds },
        });
    }
};
exports.ActivityService = ActivityService;
exports.ActivityService = ActivityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        attendance_access_service_1.AttendanceAccessService])
], ActivityService);
//# sourceMappingURL=activity.service.js.map