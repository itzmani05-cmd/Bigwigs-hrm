import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuditService } from '../audit/audit.service';
import {
  NotificationType,
  personName,
} from '../notifications/notification-events.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import type { HandoverExitDto } from './dto/exit.dto';

const HANDOVER_STATUSES = ['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD'];

const OPEN_TASK = {
  isArchived: false,
  completedAt: null,
  group: { isDone: false },
} as const;

const ACTIVE_PROJECT = ['PLANNING', 'ACTIVE', 'ON_HOLD'] as const;
const STILL_EMPLOYED = ['ACTIVE', 'ON_LEAVE'] as const;

type Include = NonNullable<HandoverExitDto['include']>;

/** What a leaver still owns, and the HR action that moves it to someone else. */
@Injectable()
export class ExitHandoverService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly notifications: NotificationsService,
  ) {}

  /** Everything that can be handed over, so HR sees it before choosing. */
  async preview(exitId: string) {
    const exit = await this.findExit(exitId);
    const id = exit.employeeId;
    const [reports, teams, projects, openTasks, pendingApprovals] =
      await Promise.all([
        this.prisma.employee.findMany({
          where: {
            reportingManagerId: id,
            employmentStatus: { in: [...STILL_EMPLOYED] },
          },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            displayName: true,
          },
        }),
        this.prisma.team.findMany({
          where: { teamLeaderId: id, isActive: true },
          select: { id: true, name: true },
        }),
        this.prisma.project.findMany({
          where: {
            ownerId: id,
            isArchived: false,
            status: { in: [...ACTIVE_PROJECT] },
          },
          select: { id: true, name: true },
        }),
        this.prisma.taskAssignee.count({
          where: { employeeId: id, task: OPEN_TASK },
        }),
        this.prisma.leaveApproval.count({
          where: { approverId: id, status: 'PENDING' },
        }),
      ]);
    return {
      reports: reports.map((r) => ({ id: r.id, name: personName(r) })),
      teams,
      projects,
      openTasks,
      pendingApprovals,
    };
  }

  async handover(exitId: string, dto: HandoverExitDto, userId: string) {
    const exit = await this.findExit(exitId);
    const leaverId = exit.employeeId;
    if (dto.newManagerId === leaverId) {
      throw new BadRequestException('Choose someone other than the leaver');
    }
    const target = await this.prisma.employee.findUnique({
      where: { id: dto.newManagerId },
      select: {
        id: true,
        userId: true,
        employmentStatus: true,
        reportingManagerId: true,
        firstName: true,
        lastName: true,
        displayName: true,
      },
    });
    if (!target) throw new NotFoundException('New manager not found');
    if (
      !(STILL_EMPLOYED as readonly string[]).includes(target.employmentStatus)
    ) {
      throw new BadRequestException('The new manager is no longer active');
    }
    const targetLeaving = await this.prisma.employeeExit.findFirst({
      where: {
        employeeId: target.id,
        status: { in: HANDOVER_STATUSES as never },
      },
      select: { id: true },
    });
    if (targetLeaving) {
      throw new ConflictException('The new manager is also leaving');
    }

    const want = (key: keyof Include) => dto.include?.[key] ?? true;
    const moved = {
      reports: 0,
      teams: 0,
      projects: 0,
      tasks: 0,
      approvals: 0,
      skippedApprovals: 0,
    };

    await this.prisma.$transaction(async (tx) => {
      if (want('reports')) {
        // The new manager may report to the leaver; they take over the
        // leaver's own manager instead of becoming their own boss.
        if (target.reportingManagerId === leaverId) {
          const leaver = await tx.employee.findUniqueOrThrow({
            where: { id: leaverId },
            select: { reportingManagerId: true },
          });
          await tx.employee.update({
            where: { id: target.id },
            data: { reportingManagerId: leaver.reportingManagerId },
          });
        }
        moved.reports = (
          await tx.employee.updateMany({
            where: {
              reportingManagerId: leaverId,
              id: { not: target.id },
              employmentStatus: { in: [...STILL_EMPLOYED] },
            },
            data: { reportingManagerId: target.id, updatedBy: userId },
          })
        ).count;
      }
      if (want('teams')) {
        moved.teams = (
          await tx.team.updateMany({
            where: { teamLeaderId: leaverId, isActive: true },
            data: { teamLeaderId: target.id },
          })
        ).count;
      }
      if (want('projects')) {
        moved.projects = (
          await tx.project.updateMany({
            where: {
              ownerId: leaverId,
              isArchived: false,
              status: { in: [...ACTIVE_PROJECT] },
            },
            data: { ownerId: target.id },
          })
        ).count;
      }
      if (want('tasks')) {
        const rows = await tx.taskAssignee.findMany({
          where: { employeeId: leaverId, task: OPEN_TASK },
          select: { id: true, taskId: true },
        });
        const already = new Set(
          (
            await tx.taskAssignee.findMany({
              where: {
                employeeId: target.id,
                taskId: { in: rows.map((r) => r.taskId) },
              },
              select: { taskId: true },
            })
          ).map((r) => r.taskId),
        );
        await tx.taskAssignee.deleteMany({
          where: {
            id: {
              in: rows.filter((r) => already.has(r.taskId)).map((r) => r.id),
            },
          },
        });
        await tx.taskAssignee.updateMany({
          where: {
            id: {
              in: rows.filter((r) => !already.has(r.taskId)).map((r) => r.id),
            },
          },
          data: { employeeId: target.id },
        });
        moved.tasks = rows.length;
      }
      if (want('approvals')) {
        // Nobody approves their own leave, so those stay with the leaver.
        const pending = await tx.leaveApproval.findMany({
          where: { approverId: leaverId, status: 'PENDING' },
          select: { id: true, leaveRequest: { select: { employeeId: true } } },
        });
        const ids = pending
          .filter((p) => p.leaveRequest.employeeId !== target.id)
          .map((p) => p.id);
        await tx.leaveApproval.updateMany({
          where: { id: { in: ids } },
          data: { approverId: target.id },
        });
        moved.approvals = ids.length;
        moved.skippedApprovals = pending.length - ids.length;
      }
    });

    await this.audit.log({
      actorId: userId,
      action: 'EXIT_HANDOVER',
      entityType: 'EmployeeExit',
      entityId: exitId,
      metadata: { employeeId: leaverId, newManagerId: target.id, ...moved },
    });
    void this.notifications.notify([target.userId], {
      type: NotificationType.EXIT_HANDOVER,
      title: `${personName(exit.employee)}'s responsibilities were handed over to you`,
      body: this.summary(moved),
      link: '/my-team',
      entityType: 'EmployeeExit',
      entityId: exitId,
    });
    return { ...moved, newManager: personName(target) };
  }

  private summary(
    m: Record<'reports' | 'teams' | 'projects' | 'tasks' | 'approvals', number>,
  ) {
    const parts = (
      [
        [m.reports, 'team member'],
        [m.teams, 'team'],
        [m.projects, 'project'],
        [m.tasks, 'open task'],
        [m.approvals, 'pending approval'],
      ] as const
    )
      .filter(([n]) => n > 0)
      .map(([n, label]) => `${n} ${label}${n === 1 ? '' : 's'}`);
    return parts.length ? parts.join(', ') : undefined;
  }

  private async findExit(id: string) {
    const exit = await this.prisma.employeeExit.findUnique({
      where: { id },
      select: {
        status: true,
        employeeId: true,
        employee: {
          select: { firstName: true, lastName: true, displayName: true },
        },
      },
    });
    if (!exit) throw new NotFoundException('Exit not found');
    if (!HANDOVER_STATUSES.includes(exit.status)) {
      throw new ConflictException(
        'Handover is only possible while the person is still leaving',
      );
    }
    return exit;
  }
}
