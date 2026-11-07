import { ForbiddenException, Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service';
import { ChecklistsService } from '../checklists/checklists.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';

export const EXIT_TASK_ROLES = ['MANAGER', 'IT', 'FINANCE', 'HR'] as const;
export type ExitTaskRole = (typeof EXIT_TASK_ROLES)[number];

/** Who counts as IT / Finance / HR is decided by what their roles can do. */
const ROLE_PERMISSION: Record<Exclude<ExitTaskRole, 'MANAGER'>, string> = {
  IT: 'assets:assign',
  FINANCE: 'payroll:process',
  HR: 'exit:manage',
};

/** How many exits' checklists are loaded at once by openTasks(). */
const CHECKLIST_BATCH_SIZE = 8;

const isTaskRole = (role: string | null): role is ExitTaskRole =>
  EXIT_TASK_ROLES.includes(role as ExitTaskRole);

export interface ExitTask {
  itemId: string;
  title: string;
  description: string | null;
  role: ExitTaskRole;
  dueDate: Date | null;
  overdue: boolean;
  isRequired: boolean;
  status: string;
  kind: string;
  autoCheckKey: string | null;
  exit: {
    id: string;
    status: string;
    lastWorkingDay: Date | null;
    employeeId: string;
    employeeName: string;
    managerUserId: string | null;
  };
}

/** The unfinished offboarding steps of everyone currently leaving, by owner. */
@Injectable()
export class ExitTasksService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly checklists: ChecklistsService,
    private readonly notifications: NotificationsService,
    private readonly rbac: RbacService,
    private readonly audit: AuditService,
  ) {}

  /** Every unfinished step across exits in the notice period or just cleared. */
  async openTasks(): Promise<ExitTask[]> {
    const exits = await this.prisma.employeeExit.findMany({
      where: { status: { in: ['NOTICE_PERIOD', 'CLEARED'] } },
      select: {
        id: true,
        status: true,
        approvedLastDay: true,
        employeeId: true,
        employee: {
          select: {
            firstName: true,
            lastName: true,
            displayName: true,
            reportingManager: { select: { userId: true } },
          },
        },
      },
      orderBy: { approvedLastDay: 'asc' },
      take: 200,
    });

    // Each exit's checklist is independent, so load them in small parallel
    // batches rather than one at a time. The batch size keeps us well inside
    // the database connection pool; results stay in the original order.
    const checklistOf = new Map<
      string,
      Awaited<ReturnType<ChecklistsService['get']>>
    >();
    for (let i = 0; i < exits.length; i += CHECKLIST_BATCH_SIZE) {
      const batch = exits.slice(i, i + CHECKLIST_BATCH_SIZE);
      const loaded = await Promise.all(
        batch.map((exit) =>
          this.checklists.get(exit.employeeId, 'OFFBOARDING'),
        ),
      );
      batch.forEach((exit, index) => checklistOf.set(exit.id, loaded[index]));
    }

    const tasks: ExitTask[] = [];
    for (const exit of exits) {
      const checklist = checklistOf.get(exit.id);
      if (!checklist || checklist.status === 'CANCELLED') continue;
      const { employee } = exit;
      const employeeName =
        employee.displayName ||
        [employee.firstName, employee.lastName].filter(Boolean).join(' ');

      for (const item of checklist.items) {
        if (item.status === 'DONE' || item.status === 'SKIPPED') continue;
        if (!isTaskRole(item.assigneeRole)) continue;
        tasks.push({
          itemId: item.id,
          title: item.title,
          description: item.description,
          role: item.assigneeRole,
          dueDate: item.dueDate,
          overdue: item.overdue,
          isRequired: item.isRequired,
          status: item.status,
          kind: item.kind,
          autoCheckKey: item.autoCheckKey,
          exit: {
            id: exit.id,
            status: exit.status,
            lastWorkingDay: exit.approvedLastDay,
            employeeId: exit.employeeId,
            employeeName,
            managerUserId: employee.reportingManager?.userId ?? null,
          },
        });
      }
    }
    return tasks;
  }

  /** The people who should act on a task. A missing manager falls back to HR. */
  async recipients(task: ExitTask): Promise<string[]> {
    if (task.role === 'MANAGER' && task.exit.managerUserId) {
      return [task.exit.managerUserId];
    }
    const role = task.role === 'MANAGER' ? 'HR' : task.role;
    return this.notifications.usersWithPermission(ROLE_PERMISSION[role]);
  }

  /** The signed-in person's tasks, grouped by the hat they wear on each one. */
  async forUser(userId: string) {
    const keys = await this.rbac.getUserPermissionKeys(userId);
    const held = new Set<ExitTaskRole>();
    for (const [role, permission] of Object.entries(ROLE_PERMISSION)) {
      if (keys.has(permission)) held.add(role as ExitTaskRole);
    }

    const tasks = await this.openTasks();
    const mine = tasks.filter((task) => {
      if (task.role === 'MANAGER') {
        return (
          task.exit.managerUserId === userId ||
          // HR picks up handover steps whose manager is missing.
          (!task.exit.managerUserId && held.has('HR'))
        );
      }
      return held.has(task.role);
    });

    const byRole = Object.fromEntries(
      EXIT_TASK_ROLES.map((role) => [
        role,
        mine.filter((task) => task.role === role),
      ]),
    ) as Record<ExitTaskRole, ExitTask[]>;

    return {
      roles: EXIT_TASK_ROLES.filter((role) => byRole[role].length > 0),
      tasks: byRole,
      overdue: mine.filter((task) => task.overdue).length,
      total: mine.length,
    };
  }

  /** Ticks off (or reopens) one of the signed-in person's own manual steps. */
  async setStatus(itemId: string, status: 'DONE' | 'PENDING', userId: string) {
    const { tasks } = await this.forUser(userId);
    const task = Object.values(tasks)
      .flat()
      .find((candidate) => candidate.itemId === itemId);
    if (!task || task.kind !== 'MANUAL') {
      throw new ForbiddenException('This step is not yours to update');
    }
    await this.checklists.updateItem(itemId, userId, status);
    await this.audit.log({
      actorId: userId,
      action: 'EXIT_TASK_UPDATED',
      entityType: 'EmployeeChecklistItem',
      entityId: itemId,
      metadata: { status, exitId: task.exit.id, role: task.role },
    });
  }
}
