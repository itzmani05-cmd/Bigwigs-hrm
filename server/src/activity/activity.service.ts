import { ForbiddenException, Injectable } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  ACTIVITY_READ_ALL_PERMISSION,
  AttendanceAccessService,
} from '../attendance/attendance-access.service';
import type { HeartbeatDto } from './dto/heartbeat.dto';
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

    const lastActiveAt = await this.touchOwnSession(
      userId,
      dto.sessionId,
      dto.currentPath,
    );
    return { ok: true, sessionId: dto.sessionId, lastActiveAt };
  }

  me(userId: string) {
    return this.userActivity(userId, userId);
  }

  async userActivity(callerId: string, targetUserId: string) {
    await this.assertCanView(callerId, targetUserId);
    return this.buildPresence(targetUserId);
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

  /**
   * The steady-state heartbeat is a single conditional UPDATE: the userId in
   * the filter doubles as the ownership check, so no read comes first. Only
   * when it matches nothing (new session, or someone else's id) do we look
   * further.
   */
  private async touchOwnSession(
    userId: string,
    sessionId: string,
    currentPath?: string,
  ): Promise<Date> {
    const now = new Date();
    const { count } = await this.prisma.userSession.updateMany({
      where: { id: sessionId, userId },
      data: { lastActiveAt: now, currentPath, status: 'ACTIVE', endedAt: null },
    });
    if (count > 0) {
      return now;
    }

    try {
      await this.prisma.userSession.create({
        data: {
          id: sessionId,
          userId,
          startedAt: now,
          lastActiveAt: now,
          currentPath,
          status: 'ACTIVE',
        },
      });
      return now;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        // The id exists: either a concurrent heartbeat just created it (retry
        // the update) or it belongs to another user.
        const existing = await this.prisma.userSession.findUnique({
          where: { id: sessionId },
          select: { userId: true },
        });
        if (existing && existing.userId !== userId) {
          throw new ForbiddenException(
            'This session does not belong to the current user',
          );
        }
        return this.touchOwnSession(userId, sessionId, currentPath);
      }
      throw error;
    }
  }
}
