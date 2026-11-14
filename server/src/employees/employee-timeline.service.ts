import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { FieldChange } from './employee-changes';

export type TimelineKind =
  | 'EMPLOYMENT'
  | 'PROFILE'
  | 'ROLE'
  | 'LEAVE'
  | 'ATTENDANCE'
  | 'PROJECT'
  | 'DOCUMENT'
  | 'EXIT';

export interface TimelineEvent {
  id: string;
  at: Date;
  kind: TimelineKind;
  title: string;
  detail?: string;
  changes?: FieldChange[];
  actor?: string | null;
  /** Visual hint for the client. */
  tone?: 'positive' | 'negative' | 'warning' | 'neutral';
}

/** What the viewer may see; the sources they cannot see are never queried. */
export interface TimelineAccess {
  isSelf: boolean;
  has: (key: string) => boolean;
}

const MAX_EVENTS = 500;

const day = (value: Date) =>
  value.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const label = (value: string) =>
  value.charAt(0) + value.slice(1).toLowerCase().replace(/_/g, ' ');

const nameOf = (person: {
  displayName: string | null;
  firstName: string;
  lastName: string | null;
}) =>
  person.displayName ||
  [person.firstName, person.lastName].filter(Boolean).join(' ');

/**
 * One chronological history of an employee, stitched together from the tables
 * that actually own each fact (leave, attendance corrections, project stints,
 * documents, exits) plus the audit log for profile and role changes.
 */
@Injectable()
export class EmployeeTimelineService {
  constructor(private readonly prisma: PrismaService) {}

  async get(employeeId: string, access: TimelineAccess) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true, userId: true, joiningDate: true, createdAt: true },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const can = (key: string) => access.isSelf || access.has(key);
    const canLeave = can('leave-requests:approve');
    const canAttendance = can('attendance:read-all');
    const canDocuments =
      can('employees:update') || can('employee-documents:verify');
    const canExit = can('exit:manage');
    const canRoles = access.has('user-roles:assign');

    const [audit, leaves, corrections, stints, documents, exits] =
      await Promise.all([
        this.prisma.auditLog.findMany({
          where: {
            OR: [
              { entityType: 'Employee', entityId: employeeId },
              ...(canRoles
                ? [
                    {
                      entityType: 'User',
                      entityId: employee.userId,
                      action: { in: ['ROLE_ASSIGNED', 'ROLE_REMOVED'] },
                    },
                  ]
                : []),
            ],
          },
          orderBy: { createdAt: 'desc' },
          take: MAX_EVENTS,
          select: {
            id: true,
            action: true,
            actorId: true,
            metadata: true,
            createdAt: true,
          },
        }),
        canLeave
          ? this.prisma.leaveRequest.findMany({
              where: { employeeId },
              orderBy: { appliedAt: 'desc' },
              take: MAX_EVENTS,
              select: {
                id: true,
                startDate: true,
                endDate: true,
                durationDays: true,
                status: true,
                appliedAt: true,
                leaveType: { select: { name: true } },
              },
            })
          : [],
        canAttendance
          ? this.prisma.attendance.findMany({
              where: { employeeId, correctedAt: { not: null } },
              orderBy: { correctedAt: 'desc' },
              take: MAX_EVENTS,
              select: {
                id: true,
                attendanceDate: true,
                status: true,
                correctedAt: true,
                correctionReason: true,
                correctedBy: true,
              },
            })
          : [],
        this.prisma.projectMember.findMany({
          where: { employeeId },
          select: {
            id: true,
            role: true,
            joinedAt: true,
            leftAt: true,
            project: { select: { name: true } },
          },
        }),
        canDocuments
          ? this.prisma.employeeDocument.findMany({
              where: { employeeId },
              orderBy: { uploadedAt: 'desc' },
              take: MAX_EVENTS,
              select: {
                id: true,
                documentName: true,
                documentType: true,
                uploadedAt: true,
                uploadedBy: true,
                verifiedAt: true,
                verifiedBy: true,
              },
            })
          : [],
        canExit
          ? this.prisma.employeeExit.findMany({
              where: { employeeId },
              select: {
                id: true,
                type: true,
                submittedAt: true,
                approvedAt: true,
                approvedLastDay: true,
                rejectedAt: true,
                withdrawnAt: true,
              },
            })
          : [],
      ]);

    const roleIds = audit
      .filter((row) => row.action.startsWith('ROLE_'))
      .map((row) => (row.metadata as { roleId?: string } | null)?.roleId)
      .filter((id): id is string => Boolean(id));
    const roles = roleIds.length
      ? await this.prisma.role.findMany({
          where: { id: { in: roleIds } },
          select: { id: true, name: true },
        })
      : [];
    const roleName = new Map(roles.map((role) => [role.id, role.name]));

    const actors = await this.actorNames([
      ...audit.map((row) => row.actorId),
      ...corrections.map(
        (row: { correctedBy: string | null }) => row.correctedBy,
      ),
      ...documents.flatMap(
        (row: { uploadedBy: string; verifiedBy: string | null }) => [
          row.uploadedBy,
          row.verifiedBy,
        ],
      ),
    ]);
    const actor = (userId: string | null | undefined) =>
      userId ? (actors.get(userId) ?? null) : null;

    const events: TimelineEvent[] = [];

    events.push({
      id: `joined:${employee.id}`,
      at: employee.joiningDate,
      kind: 'EMPLOYMENT',
      title: 'Joined the company',
      detail: day(employee.joiningDate),
      tone: 'positive',
    });

    for (const row of audit) {
      const metadata = (row.metadata ?? {}) as {
        changes?: FieldChange[];
        roleId?: string;
      };
      const base = {
        id: `audit:${row.id}`,
        at: row.createdAt,
        actor: actor(row.actorId),
      };
      switch (row.action) {
        case 'EMPLOYEE_CREATED':
          events.push({
            ...base,
            kind: 'EMPLOYMENT',
            title: 'Employee profile created',
            tone: 'positive',
          });
          break;
        case 'EMPLOYEE_ACTIVATED':
          events.push({
            ...base,
            kind: 'EMPLOYMENT',
            title: 'Account activated',
            tone: 'positive',
          });
          break;
        case 'EMPLOYEE_DEACTIVATED':
          events.push({
            ...base,
            kind: 'EMPLOYMENT',
            title: 'Account deactivated',
            tone: 'negative',
          });
          break;
        case 'EMPLOYEE_UPDATED': {
          const changes = metadata.changes ?? [];
          events.push({
            ...base,
            kind: 'PROFILE',
            title:
              changes.length === 1
                ? `${changes[0].label} changed`
                : changes.length > 1
                  ? 'Profile updated'
                  : 'Profile details updated',
            changes: changes.length ? changes : undefined,
            tone: 'neutral',
          });
          break;
        }
        case 'ROLE_ASSIGNED':
        case 'ROLE_REMOVED': {
          const name =
            (metadata.roleId && roleName.get(metadata.roleId)) || 'a role';
          const assigned = row.action === 'ROLE_ASSIGNED';
          events.push({
            ...base,
            kind: 'ROLE',
            title: assigned
              ? `Role assigned: ${name}`
              : `Role removed: ${name}`,
            tone: assigned ? 'positive' : 'warning',
          });
          break;
        }
        default:
          break;
      }
    }

    for (const leave of leaves) {
      const days = Number(leave.durationDays);
      events.push({
        id: `leave:${leave.id}`,
        at: leave.appliedAt,
        kind: 'LEAVE',
        title: `${leave.leaveType.name} requested — ${label(leave.status)}`,
        detail: `${day(leave.startDate)}${
          leave.endDate.getTime() !== leave.startDate.getTime()
            ? ` – ${day(leave.endDate)}`
            : ''
        } · ${days} day${days === 1 ? '' : 's'}`,
        tone:
          leave.status === 'APPROVED'
            ? 'positive'
            : leave.status === 'REJECTED'
              ? 'negative'
              : 'neutral',
      });
    }

    for (const row of corrections) {
      if (!row.correctedAt) continue;
      events.push({
        id: `attendance:${row.id}`,
        at: row.correctedAt,
        kind: 'ATTENDANCE',
        title: `Attendance corrected for ${day(row.attendanceDate)}`,
        detail: [label(row.status), row.correctionReason]
          .filter(Boolean)
          .join(' · '),
        actor: actor(row.correctedBy),
        tone: 'warning',
      });
    }

    for (const stint of stints) {
      events.push({
        id: `project-join:${stint.id}`,
        at: stint.joinedAt,
        kind: 'PROJECT',
        title: `Joined project ${stint.project.name}`,
        detail: `Role: ${label(stint.role)}`,
        tone: 'positive',
      });
      if (stint.leftAt) {
        events.push({
          id: `project-leave:${stint.id}`,
          at: stint.leftAt,
          kind: 'PROJECT',
          title: `Left project ${stint.project.name}`,
          tone: 'neutral',
        });
      }
    }

    for (const doc of documents) {
      events.push({
        id: `doc:${doc.id}`,
        at: doc.uploadedAt,
        kind: 'DOCUMENT',
        title: `Document uploaded: ${doc.documentName}`,
        detail: doc.documentType,
        actor: actor(doc.uploadedBy),
        tone: 'neutral',
      });
      if (doc.verifiedAt) {
        events.push({
          id: `doc-verified:${doc.id}`,
          at: doc.verifiedAt,
          kind: 'DOCUMENT',
          title: `Document verified: ${doc.documentName}`,
          actor: actor(doc.verifiedBy),
          tone: 'positive',
        });
      }
    }

    for (const exit of exits) {
      events.push({
        id: `exit:${exit.id}`,
        at: exit.submittedAt,
        kind: 'EXIT',
        title: `${label(exit.type)} submitted`,
        tone: 'warning',
      });
      if (exit.approvedAt) {
        events.push({
          id: `exit-approved:${exit.id}`,
          at: exit.approvedAt,
          kind: 'EXIT',
          title: 'Exit approved',
          detail: exit.approvedLastDay
            ? `Last working day ${day(exit.approvedLastDay)}`
            : undefined,
          tone: 'warning',
        });
      }
      if (exit.rejectedAt) {
        events.push({
          id: `exit-rejected:${exit.id}`,
          at: exit.rejectedAt,
          kind: 'EXIT',
          title: 'Exit rejected',
          tone: 'neutral',
        });
      }
      if (exit.withdrawnAt) {
        events.push({
          id: `exit-withdrawn:${exit.id}`,
          at: exit.withdrawnAt,
          kind: 'EXIT',
          title: 'Exit withdrawn',
          tone: 'neutral',
        });
      }
    }

    events.sort((a, b) => b.at.getTime() - a.at.getTime());
    return { items: events.slice(0, MAX_EVENTS) };
  }

  /** userId -> display name (falls back to email for non-employee accounts). */
  private async actorNames(ids: Array<string | null | undefined>) {
    const userIds = [...new Set(ids.filter((id): id is string => Boolean(id)))];
    const names = new Map<string, string>();
    if (userIds.length === 0) return names;

    const [users, employees] = await Promise.all([
      this.prisma.user.findMany({
        where: { id: { in: userIds } },
        select: { id: true, email: true },
      }),
      this.prisma.employee.findMany({
        where: { userId: { in: userIds } },
        select: {
          userId: true,
          firstName: true,
          lastName: true,
          displayName: true,
        },
      }),
    ]);
    for (const user of users) names.set(user.id, user.email);
    for (const employee of employees)
      names.set(employee.userId, nameOf(employee));
    return names;
  }
}
