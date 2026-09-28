import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Prisma, type UserSession } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  ACTIVITY_READ_ALL_PERMISSION,
  AttendanceAccessService,
} from '../attendance/attendance-access.service';
import type { HeartbeatDto } from './dto/heartbeat.dto';
import type { PageLeaveDto } from './dto/page-leave.dto';
import type { PageViewDto } from './dto/page-view.dto';
import type { QuerySessionsDto } from './dto/query-sessions.dto';

const PRESENCE_THRESHOLD_MS =
  Number(process.env.PRESENCE_INACTIVITY_THRESHOLD_SECONDS ?? 120) * 1000;
const HEARTBEAT_MIN_INTERVAL_MS =
  Number(process.env.HEARTBEAT_MIN_INTERVAL_SECONDS ?? 15) * 1000;

@Injectable()
export class ActivityService {
  /**
   * In-memory per-session heartbeat throttle. It's process-local and reset on
   * restart — fine, because it only caps write volume from a single client
   * hammering the endpoint; it is never relied on for correctness. Presence
   * itself is derived purely from `lastActiveAt` in the database, so this
   * service stays stateless enough to run behind a load balancer without
   * Redis; a shared cache could replace this map later if that changes.
   */
  private readonly lastHeartbeatAt = new Map<string, number>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly access: AttendanceAccessService,
  ) {}

  async heartbeat(userId: string, dto: HeartbeatDto) {
    const now = Date.now();
    const last = this.lastHeartbeatAt.get(dto.sessionId);
    if (last && now - last < HEARTBEAT_MIN_INTERVAL_MS) {
      return { ok: true, throttled: true };
    }
    this.lastHeartbeatAt.set(dto.sessionId, now);

    const session = await this.upsertOwnSession(
      userId,
      dto.sessionId,
      dto.currentPath,
    );
    return {
      ok: true,
      sessionId: session.id,
      lastActiveAt: session.lastActiveAt,
    };
  }

  async pageView(userId: string, dto: PageViewDto) {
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

  async pageLeave(userId: string, dto: PageLeaveDto) {
    await this.assertOwnSession(userId, dto.sessionId);
    const closed = await this.closeOpenPageVisit(dto.sessionId, new Date());
    return closed ?? { ok: true, message: 'No active page visit to close' };
  }

  me(userId: string) {
    return this.userActivity(userId, userId);
  }

  async userActivity(callerId: string, targetUserId: string) {
    await this.assertCanView(callerId, targetUserId);
    const presence = await this.buildPresence(targetUserId);
    const recentPageVisits = await this.prisma.pageVisit.findMany({
      where: { userId: targetUserId },
      orderBy: { visitedAt: 'desc' },
      take: 20,
    });
    return { ...presence, recentPageVisits };
  }

  async listSessions(
    callerId: string,
    targetUserId: string,
    query: QuerySessionsDto,
  ) {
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

  async presenceFor(callerId: string, targetUserId: string) {
    await this.assertCanView(callerId, targetUserId);
    return this.buildPresence(targetUserId);
  }

  /**
   * Every user's latest session, one row each. With ~300-400 employees this
   * comfortably fits in memory, so pagination happens after the fetch rather
   * than via a second DB round trip — see the module-level perf note.
   */
  async listPresence(query: QuerySessionsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const latestSessions = await this.prisma.userSession.findMany({
      distinct: ['userId'],
      orderBy: [{ userId: 'asc' }, { lastActiveAt: 'desc' }],
      include: { user: { select: { id: true, email: true, fullName: true } } },
    });

    const total = latestSessions.length;
    const page_ = latestSessions.slice(
      (page - 1) * limit,
      (page - 1) * limit + limit,
    );
    const items = page_.map((session) => ({
      userId: session.userId,
      user: session.user,
      status: this.isActive(session) ? 'ONLINE' : 'OFFLINE',
      lastActiveAt: session.lastActiveAt,
      currentPath: this.isActive(session) ? session.currentPath : null,
    }));

    return { items, total, page, limit };
  }

  private isActive(session: { status: string; lastActiveAt: Date }): boolean {
    return (
      session.status !== 'ENDED' &&
      Date.now() - session.lastActiveAt.getTime() <= PRESENCE_THRESHOLD_MS
    );
  }

  private async buildPresence(targetUserId: string) {
    const session = await this.prisma.userSession.findFirst({
      where: { userId: targetUserId },
      orderBy: { lastActiveAt: 'desc' },
    });
    if (!session) {
      return {
        userId: targetUserId,
        status: 'OFFLINE' as const,
        lastActiveAt: null,
        currentPath: null,
      };
    }
    const active = this.isActive(session);
    return {
      userId: targetUserId,
      status: active ? ('ONLINE' as const) : ('OFFLINE' as const),
      lastActiveAt: session.lastActiveAt,
      currentPath: active ? session.currentPath : null,
    };
  }

  private async assertCanView(callerId: string, targetUserId: string) {
    if (callerId === targetUserId) {
      return;
    }
    const allowed = await this.access.hasPermission(
      callerId,
      ACTIVITY_READ_ALL_PERMISSION,
    );
    if (!allowed) {
      throw new ForbiddenException('You can only view your own activity');
    }
  }

  private async upsertOwnSession(
    userId: string,
    sessionId: string,
    currentPath?: string,
  ): Promise<UserSession> {
    const now = new Date();
    const existing = await this.prisma.userSession.findUnique({
      where: { id: sessionId },
    });

    if (existing) {
      if (existing.userId !== userId) {
        throw new ForbiddenException(
          'This session does not belong to the current user',
        );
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
    } catch (error) {
      // The client fires its first heartbeat and page-view together, so both
      // can miss the session above and race to create it. The loser re-runs
      // the update path against the row the winner just inserted.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        return this.upsertOwnSession(userId, sessionId, currentPath);
      }
      throw error;
    }
  }

  private async assertOwnSession(userId: string, sessionId: string) {
    const session = await this.prisma.userSession.findUnique({
      where: { id: sessionId },
      select: { userId: true },
    });
    if (!session) {
      throw new BadRequestException('Unknown session');
    }
    if (session.userId !== userId) {
      throw new ForbiddenException(
        'This session does not belong to the current user',
      );
    }
  }

  private async closeOpenPageVisit(sessionId: string, now: Date) {
    const open = await this.prisma.pageVisit.findFirst({
      where: { sessionId, leftAt: null },
      orderBy: { visitedAt: 'desc' },
    });
    if (!open) {
      return null;
    }
    const durationSeconds = Math.max(
      0,
      Math.round((now.getTime() - open.visitedAt.getTime()) / 1000),
    );
    return this.prisma.pageVisit.update({
      where: { id: open.id },
      data: { leftAt: now, durationSeconds },
    });
  }
}
