import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuditFlagStatus, Prisma } from '../../generated/prisma/client';
import {
  combineDateAndTimeInZone,
  getCompanyTimeZone,
  toDateKey,
} from '../common/timezone.util';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import { AuditFlagScanService } from './audit-flag-scan.service';
import type {
  DismissAuditFlagDto,
  QueryAuditFlagsDto,
  ResolveAuditFlagDto,
} from './dto/audit-flags.dto';

export const AUDIT_FLAGS_MANAGE_PERMISSION = 'audit-flags:manage';

const ACTIVE_STATUSES: AuditFlagStatus[] = ['OPEN', 'UNDER_REVIEW'];
const MIDNIGHT = new Date(0);

const PERSON_SELECT = {
  id: true,
  fullName: true,
  email: true,
  employee: {
    select: { displayName: true, firstName: true, lastName: true },
  },
} satisfies Prisma.UserSelect;

type PersonRow = Prisma.UserGetPayload<{ select: typeof PERSON_SELECT }>;

const FLAG_INCLUDE = {
  employee: {
    select: {
      id: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
      department: { select: { id: true, name: true } },
      designation: { select: { name: true } },
    },
  },
  attendance: {
    select: {
      checkInAt: true,
      checkOutAt: true,
      totalWorkMinutes: true,
      status: true,
      workSessions: {
        orderBy: { startedAt: 'asc' },
        select: {
          id: true,
          startedAt: true,
          endedAt: true,
          durationMinutes: true,
        },
      },
    },
  },
  assignee: { select: PERSON_SELECT },
  resolvedByUser: { select: PERSON_SELECT },
  dismissedByUser: { select: PERSON_SELECT },
  events: {
    orderBy: { createdAt: 'asc' },
    select: {
      action: true,
      label: true,
      createdAt: true,
      actor: { select: PERSON_SELECT },
    },
  },
} satisfies Prisma.AuditFlagInclude;

type FlagRow = Prisma.AuditFlagGetPayload<{ include: typeof FLAG_INCLUDE }>;

const SYSTEM_ACTOR = 'Automated attendance scan';

const personName = (person: PersonRow | null | undefined) => {
  if (!person) return null;
  const employee = person.employee;
  const employeeName = employee
    ? (employee.displayName ??
      [employee.firstName, employee.lastName].filter(Boolean).join(' '))
    : null;
  return person.fullName ?? employeeName ?? person.email;
};

export const formatReference = (reference: number) =>
  `AF-${String(reference).padStart(4, '0')}`;

const REFERENCE_PATTERN = /^(?:af-?)?(\d{1,9})$/i;

@Injectable()
export class AuditFlagsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbac: RbacService,
    private readonly scanner: AuditFlagScanService,
  ) {}

  async list(query: QueryAuditFlagsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = this.buildWhere(query);

    const [rows, total] = await this.prisma.$transaction([
      this.prisma.auditFlag.findMany({
        where,
        include: FLAG_INCLUDE,
        orderBy: [{ detectedAt: 'desc' }, { reference: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.auditFlag.count({ where }),
    ]);

    return {
      items: rows.map((row) => this.toResponse(row)),
      total,
      page,
      limit,
    };
  }

  async summary() {
    const timeZone = getCompanyTimeZone();
    const monthStart = combineDateAndTimeInZone(
      `${toDateKey(new Date(), timeZone).slice(0, 7)}-01`,
      MIDNIGHT,
      timeZone,
    );
    const open = { status: { in: ACTIVE_STATUSES } };

    const [
      openCount,
      highPriorityOpenCount,
      resolvedThisMonthCount,
      employees,
    ] = await Promise.all([
      this.prisma.auditFlag.count({ where: open }),
      this.prisma.auditFlag.count({ where: { ...open, priority: 'HIGH' } }),
      this.prisma.auditFlag.count({
        where: { status: 'RESOLVED', resolvedAt: { gte: monthStart } },
      }),
      this.prisma.auditFlag.findMany({
        where: open,
        distinct: ['employeeId'],
        select: { employeeId: true },
      }),
    ]);

    return {
      openCount,
      highPriorityOpenCount,
      resolvedThisMonthCount,
      employeesWithOpenFlagsCount: employees.length,
      lastScan: this.scanner.lastScan,
    };
  }

  async filters() {
    const [departments, assignees] = await Promise.all([
      this.prisma.department.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
        select: { id: true, name: true },
      }),
      this.prisma.user.findMany({
        where: {
          isActive: true,
          userRoles: {
            some: {
              revokedAt: null,
              role: {
                rolePermissions: {
                  some: {
                    permission: { name: AUDIT_FLAGS_MANAGE_PERMISSION },
                  },
                },
              },
            },
          },
        },
        select: PERSON_SELECT,
      }),
    ]);

    return {
      departments,
      assignees: assignees
        .map((user) => ({ id: user.id, name: personName(user)! }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    };
  }

  async get(id: string) {
    const row = await this.prisma.auditFlag.findUnique({
      where: { id },
      include: FLAG_INCLUDE,
    });
    if (!row) throw new NotFoundException('Audit flag not found');
    return this.toResponse(row);
  }

  async setStatus(
    id: string,
    status: 'OPEN' | 'UNDER_REVIEW',
    actorId: string,
  ) {
    if (status === 'UNDER_REVIEW') {
      await this.transition(id, actorId, {
        from: ['OPEN'],
        data: { status: 'UNDER_REVIEW' },
        action: 'UNDER_REVIEW',
        label: 'Marked under review',
        conflict: 'Only an open flag can be marked under review',
      });
    } else {
      await this.transition(id, actorId, {
        from: ['UNDER_REVIEW', 'RESOLVED', 'DISMISSED'],
        data: {
          status: 'OPEN',
          resolutionType: null,
          resolutionNote: null,
          resolvedBy: null,
          resolvedAt: null,
          dismissalReason: null,
          dismissalNote: null,
          dismissedBy: null,
          dismissedAt: null,
        },
        action: 'REOPENED',
        label: 'Reopened',
        conflict: 'This flag is already open',
      });
    }
    return this.get(id);
  }

  async resolve(id: string, dto: ResolveAuditFlagDto, actorId: string) {
    const flag = await this.prisma.auditFlag.findUnique({
      where: { id },
      select: { priority: true },
    });
    if (!flag) throw new NotFoundException('Audit flag not found');
    if (flag.priority === 'HIGH' && !dto.note) {
      throw new BadRequestException(
        'A resolution note is required for high-priority flags',
      );
    }

    await this.transition(id, actorId, {
      from: ACTIVE_STATUSES,
      data: {
        status: 'RESOLVED',
        resolutionType: dto.resolutionType,
        resolutionNote: dto.note || null,
        resolvedBy: actorId,
        resolvedAt: new Date(),
      },
      action: 'RESOLVED',
      label: `Resolved — ${dto.resolutionType}`,
      conflict: 'This flag is already closed',
    });
    return this.get(id);
  }

  async dismiss(id: string, dto: DismissAuditFlagDto, actorId: string) {
    await this.transition(id, actorId, {
      from: ACTIVE_STATUSES,
      data: {
        status: 'DISMISSED',
        dismissalReason: dto.reason,
        dismissalNote: dto.note || null,
        dismissedBy: actorId,
        dismissedAt: new Date(),
      },
      action: 'DISMISSED',
      label: `Dismissed — ${dto.reason}`,
      conflict: 'This flag is already closed',
    });
    return this.get(id);
  }

  async assign(id: string, assigneeUserId: string | null, actorId: string) {
    let label = 'Unassigned';
    if (assigneeUserId) {
      const assignee = await this.prisma.user.findUnique({
        where: { id: assigneeUserId },
        select: { ...PERSON_SELECT, isActive: true },
      });
      if (!assignee || !assignee.isActive) {
        throw new BadRequestException('Assignee not found');
      }
      const keys = await this.rbac.getUserPermissionKeys(assigneeUserId);
      if (!keys.has(AUDIT_FLAGS_MANAGE_PERMISSION)) {
        throw new BadRequestException(
          'The assignee does not have permission to manage audit flags',
        );
      }
      label = `Assigned to ${personName(assignee)}`;
    }

    await this.transition(id, actorId, {
      from: ACTIVE_STATUSES,
      data: { assignedTo: assigneeUserId },
      action: assigneeUserId ? 'ASSIGNED' : 'UNASSIGNED',
      label,
      conflict: 'A closed flag cannot be reassigned',
    });
    return this.get(id);
  }

  private async transition(
    id: string,
    actorId: string,
    change: {
      from: AuditFlagStatus[];
      data: Prisma.AuditFlagUncheckedUpdateManyInput;
      action: string;
      label: string;
      conflict: string;
    },
  ) {
    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.auditFlag.updateMany({
        where: { id, status: { in: change.from } },
        data: change.data,
      });
      if (count === 0) {
        const exists = await tx.auditFlag.findUnique({
          where: { id },
          select: { id: true },
        });
        if (!exists) throw new NotFoundException('Audit flag not found');
        throw new ConflictException(change.conflict);
      }
      await tx.auditFlagEvent.create({
        data: {
          flagId: id,
          actorId,
          action: change.action,
          label: change.label,
        },
      });
    });
  }

  private buildWhere(query: QueryAuditFlagsDto): Prisma.AuditFlagWhereInput {
    const search = query.search?.trim();
    const reference = search?.match(REFERENCE_PATTERN);

    return {
      type: query.flagType,
      priority: query.priority,
      status: query.status,
      employeeId: query.employeeId,
      assignedTo: query.assigneeId,
      employee: query.departmentId
        ? { departmentId: query.departmentId }
        : undefined,
      attendanceDate:
        query.fromDate || query.toDate
          ? {
              gte: query.fromDate
                ? new Date(`${query.fromDate.slice(0, 10)}T00:00:00.000Z`)
                : undefined,
              lte: query.toDate
                ? new Date(`${query.toDate.slice(0, 10)}T00:00:00.000Z`)
                : undefined,
            }
          : undefined,
      OR: search
        ? [
            ...(reference ? [{ reference: Number(reference[1]) }] : []),
            {
              employee: {
                OR: [
                  { firstName: { contains: search, mode: 'insensitive' } },
                  { lastName: { contains: search, mode: 'insensitive' } },
                  { displayName: { contains: search, mode: 'insensitive' } },
                  { employeeCode: { contains: search, mode: 'insensitive' } },
                ],
              },
            },
          ]
        : undefined,
    };
  }

  private toResponse(row: FlagRow) {
    const employee = row.employee;
    const attendance = row.attendance;
    return {
      id: row.id,
      reference: formatReference(row.reference),
      employeeId: employee.id,
      employeeName:
        employee.displayName ??
        [employee.firstName, employee.lastName].filter(Boolean).join(' '),
      employeeCode: employee.employeeCode,
      designation: employee.designation?.name ?? null,
      departmentId: employee.department?.id ?? null,
      departmentName: employee.department?.name ?? null,
      flagType: row.type,
      priority: row.priority,
      status: row.status,
      assignedTo: personName(row.assignee),
      assignee: row.assignee
        ? { id: row.assignee.id, name: personName(row.assignee)! }
        : null,
      detectedAt: row.detectedAt,
      detectedBy: SYSTEM_ACTOR,
      updatedAt: row.updatedAt,
      attendanceDate: row.attendanceDate.toISOString().slice(0, 10),
      checkInAt: attendance?.checkInAt ?? null,
      checkOutAt: attendance?.checkOutAt ?? null,
      totalWorkMinutes: attendance?.totalWorkMinutes ?? 0,
      attendanceStatus: attendance?.status ?? null,
      workSessions: attendance?.workSessions ?? [],
      reason: row.reason,
      details: row.details,
      timeline: row.events.map((event) => ({
        at: event.createdAt,
        label: event.label,
        actor: personName(event.actor) ?? SYSTEM_ACTOR,
      })),
      resolution:
        row.status === 'RESOLVED' && row.resolvedAt && row.resolutionType
          ? {
              type: row.resolutionType,
              note: row.resolutionNote ?? '',
              resolvedBy: personName(row.resolvedByUser) ?? SYSTEM_ACTOR,
              resolvedAt: row.resolvedAt,
            }
          : undefined,
      dismissal:
        row.status === 'DISMISSED' && row.dismissedAt && row.dismissalReason
          ? {
              reason: row.dismissalReason,
              note: row.dismissalNote ?? '',
              dismissedBy: personName(row.dismissedByUser) ?? '—',
              dismissedAt: row.dismissedAt,
            }
          : undefined,
    };
  }
}
