import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import type {
  ChecklistItemStatus,
  ChecklistType,
  Prisma,
} from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ChecklistAutoChecksService } from './checklist-auto-checks.service';
import { companyTodayKey } from '../common/timezone.util';
import { DEFAULT_ITEMS, DEFAULT_TEMPLATE_NAMES } from './checklist.defaults';

const CHECKLIST_INCLUDE = {
  items: { orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] },
} satisfies Prisma.EmployeeChecklistInclude;

type ChecklistRow = Prisma.EmployeeChecklistGetPayload<{
  include: typeof CHECKLIST_INCLUDE;
}>;

const DAY_MS = 24 * 60 * 60 * 1000;
const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * DAY_MS);

const isClosed = (status: ChecklistItemStatus) =>
  status === 'DONE' || status === 'SKIPPED';

@Injectable()
export class ChecklistsService {
  private readonly logger = new Logger(ChecklistsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly autoChecks: ChecklistAutoChecksService,
  ) {}

  /** The employee's checklist of this type, with auto items re-verified. */
  async get(employeeId: string, type: ChecklistType) {
    await this.assertEmployee(employeeId);
    const checklist = await this.find(employeeId, type);
    if (!checklist) return null;
    return this.present(await this.syncAutoItems(checklist));
  }

  /**
   * Starts the checklist. Due dates count from `anchor`, which defaults to the
   * joining date (onboarding); offboarding passes the last working day. A
   * cancelled checklist is replaced so a withdrawn exit can be started again.
   */
  /** Makes sure each checklist type has its default template in the database. */
  async ensureDefaultTemplates() {
    await this.defaultTemplate('ONBOARDING');
    await this.defaultTemplate('OFFBOARDING');
  }

  /** Every employee's checklist of this type with its progress, newest first. Cancelled ones are left out. */
  async list(type: ChecklistType) {
    const rows = await this.prisma.employeeChecklist.findMany({
      where: { type, status: { not: 'CANCELLED' } },
      include: {
        ...CHECKLIST_INCLUDE,
        employee: {
          select: {
            id: true,
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            joiningDate: true,
            department: { select: { name: true } },
            designation: { select: { name: true } },
          },
        },
      },
      orderBy: { startedAt: 'desc' },
    });
    return rows.map((row) => {
      const { employee, ...checklist } = row;
      const { progress, items } = this.present(row);
      return {
        id: checklist.id,
        status: checklist.status,
        startedAt: checklist.startedAt,
        completedAt: checklist.completedAt,
        progress,
        overdueCount: items.filter((item) => item.overdue).length,
        employee: {
          id: employee.id,
          employeeCode: employee.employeeCode,
          name:
            employee.displayName ||
            [employee.firstName, employee.lastName].filter(Boolean).join(' '),
          department: employee.department?.name ?? null,
          designation: employee.designation?.name ?? null,
          joiningDate: employee.joiningDate,
        },
      };
    });
  }

  /** The signed-in employee's own onboarding checklist, if they have one. */
  async mine(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) return null;
    return this.get(employee.id, 'ONBOARDING');
  }

  /**
   * Employees can tick the manual steps assigned to them (such as reading the
   * policies), and nothing else on their own checklist.
   */
  async updateOwnItem(
    itemId: string,
    userId: string,
    status: ChecklistItemStatus,
  ) {
    const item = await this.prisma.employeeChecklistItem.findUnique({
      where: { id: itemId },
      include: {
        checklist: {
          select: { type: true, employee: { select: { userId: true } } },
        },
      },
    });
    if (
      !item ||
      item.checklist.employee.userId !== userId ||
      item.checklist.type !== 'ONBOARDING'
    ) {
      throw new NotFoundException('Checklist item not found');
    }
    if (
      item.kind !== 'MANUAL' ||
      item.assigneeRole !== 'EMPLOYEE' ||
      (status !== 'DONE' && status !== 'PENDING')
    ) {
      throw new ForbiddenException('This step is handled by someone else');
    }
    return this.updateItem(itemId, userId, status);
  }

  async start(employeeId: string, type: ChecklistType, anchor?: Date) {
    const employee = await this.assertEmployee(employeeId);
    const existing = await this.find(employeeId, type);
    if (existing && existing.status !== 'CANCELLED') {
      throw new ConflictException(
        `A ${type.toLowerCase()} checklist already exists`,
      );
    }
    if (existing) {
      await this.prisma.employeeChecklist.delete({
        where: { id: existing.id },
      });
    }

    const template = await this.defaultTemplate(type);
    const dueFrom = anchor ?? employee.joiningDate;

    try {
      await this.prisma.employeeChecklist.create({
        data: {
          employeeId,
          type,
          templateId: template.id,
          items: {
            create: template.items.map((item) => ({
              title: item.title,
              description: item.description,
              sortOrder: item.sortOrder,
              kind: item.kind,
              autoCheckKey: item.autoCheckKey,
              assigneeRole: item.assigneeRole,
              isRequired: item.isRequired,
              dueDate:
                item.dueOffsetDays == null
                  ? null
                  : addDays(dueFrom, item.dueOffsetDays),
            })),
          },
        },
      });
    } catch (error) {
      // Lost a race with another start; the unique (employee, type) index won.
      if ((error as { code?: string }).code === 'P2002') {
        throw new ConflictException(
          `A ${type.toLowerCase()} checklist already exists`,
        );
      }
      throw error;
    }

    return this.get(employeeId, type);
  }

  /** Starts the checklist unless a live one already exists. */
  async ensure(employeeId: string, type: ChecklistType, anchor?: Date) {
    const existing = await this.find(employeeId, type);
    if (existing && existing.status !== 'CANCELLED') return;
    await this.start(employeeId, type, anchor);
  }

  /** Marks a live checklist cancelled (e.g. a withdrawn resignation). */
  async cancel(employeeId: string, type: ChecklistType) {
    await this.prisma.employeeChecklist.updateMany({
      where: { employeeId, type, status: { not: 'CANCELLED' } },
      data: { status: 'CANCELLED' },
    });
  }

  /** Never throws: employee creation must not fail because of a checklist. */
  async startQuietly(employeeId: string, type: ChecklistType) {
    try {
      await this.start(employeeId, type);
    } catch (error) {
      this.logger.warn(
        `Could not start ${type} checklist for ${employeeId}: ${(error as Error).message}`,
      );
    }
  }

  async updateItem(
    itemId: string,
    userId: string,
    status: ChecklistItemStatus,
    note?: string,
  ) {
    const item = await this.prisma.employeeChecklistItem.findUnique({
      where: { id: itemId },
      include: { checklist: { select: { id: true, status: true } } },
    });
    if (!item) throw new NotFoundException('Checklist item not found');
    if (item.checklist.status === 'CANCELLED') {
      throw new BadRequestException('This checklist was cancelled');
    }
    // System-verified items follow the data; people can only skip or reopen them.
    if (item.kind === 'AUTO' && status === 'DONE') {
      throw new BadRequestException(
        'This item is verified automatically once the work is done',
      );
    }

    await this.prisma.employeeChecklistItem.update({
      where: { id: itemId },
      data: {
        status,
        note: note ?? item.note,
        completedAt: isClosed(status) ? new Date() : null,
        completedBy: isClosed(status) ? userId : null,
      },
    });

    const checklist = await this.reconcile(item.checklist.id, userId);
    return this.present(checklist);
  }

  /** Marks auto items done/pending from live data, then updates the checklist. */
  private async syncAutoItems(checklist: ChecklistRow): Promise<ChecklistRow> {
    const stale: Array<{ id: string; done: boolean }> = [];
    await Promise.all(
      checklist.items.map(async (item) => {
        if (item.kind !== 'AUTO' || item.status === 'SKIPPED') return;
        if (!this.autoChecks.has(item.autoCheckKey)) return;
        const done = await this.autoChecks.evaluate(
          item.autoCheckKey,
          checklist.employeeId,
        );
        if (done !== (item.status === 'DONE')) {
          stale.push({ id: item.id, done });
        }
      }),
    );

    if (stale.length > 0) {
      const now = new Date();
      await this.prisma.$transaction(
        stale.map(({ id, done }) =>
          this.prisma.employeeChecklistItem.update({
            where: { id },
            data: {
              status: done ? 'DONE' : 'PENDING',
              completedAt: done ? now : null,
              completedBy: null,
            },
          }),
        ),
      );
    }
    return this.reconcile(checklist.id, null);
  }

  /** Completes the checklist when every required item is closed, reopens it otherwise. */
  private async reconcile(
    checklistId: string,
    userId: string | null,
  ): Promise<ChecklistRow> {
    const checklist = await this.prisma.employeeChecklist.findUniqueOrThrow({
      where: { id: checklistId },
      include: CHECKLIST_INCLUDE,
    });
    if (checklist.status === 'CANCELLED') return checklist;

    const complete = checklist.items
      .filter((item) => item.isRequired)
      .every((item) => isClosed(item.status));
    const wasComplete = checklist.status === 'COMPLETED';
    if (complete === wasComplete) return checklist;

    return this.prisma.employeeChecklist.update({
      where: { id: checklistId },
      data: complete
        ? { status: 'COMPLETED', completedAt: new Date(), completedBy: userId }
        : { status: 'IN_PROGRESS', completedAt: null, completedBy: null },
      include: CHECKLIST_INCLUDE,
    });
  }

  private present(checklist: ChecklistRow) {
    const required = checklist.items.filter((item) => item.isRequired);
    const done = required.filter((item) => isClosed(item.status)).length;
    const today = companyTodayKey();

    return {
      ...checklist,
      progress: {
        done,
        total: required.length,
        percent:
          required.length === 0
            ? 100
            : Math.round((done / required.length) * 100),
      },
      items: checklist.items.map((item) => ({
        ...item,
        overdue:
          !isClosed(item.status) &&
          item.dueDate !== null &&
          item.dueDate.toISOString().slice(0, 10) < today,
      })),
    };
  }

  private find(employeeId: string, type: ChecklistType) {
    return this.prisma.employeeChecklist.findUnique({
      where: { employeeId_type: { employeeId, type } },
      include: CHECKLIST_INCLUDE,
    });
  }

  private async assertEmployee(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true, joiningDate: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
    return employee;
  }

  /** The active default template of a type, created from the built-in list on first use. */
  private async defaultTemplate(type: ChecklistType) {
    const include = {
      items: { orderBy: { sortOrder: 'asc' } },
    } satisfies Prisma.ChecklistTemplateInclude;
    const existing = await this.prisma.checklistTemplate.findFirst({
      where: { type, isDefault: true, isActive: true },
      include,
    });
    if (existing) return existing;

    const items = DEFAULT_ITEMS[type];
    if (items.length === 0) {
      throw new BadRequestException(
        `${type.toLowerCase()} checklists are not available yet`,
      );
    }
    return this.prisma.checklistTemplate.create({
      data: {
        type,
        name: DEFAULT_TEMPLATE_NAMES[type],
        isDefault: true,
        items: {
          create: items.map((item, index) => ({
            title: item.title,
            description: item.description,
            kind: item.kind,
            autoCheckKey: item.autoCheckKey,
            assigneeRole: item.assigneeRole,
            dueOffsetDays: item.dueOffsetDays,
            isRequired: item.isRequired ?? true,
            sortOrder: index,
          })),
        },
      },
      include,
    });
  }
}
