import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type AutoCheck = (employeeId: string) => Promise<boolean>;

/**
 * Checks the system can answer on its own from existing records, keyed by the
 * `autoCheckKey` stored on checklist items. Add a key here to make a new item
 * self-verifying.
 */
@Injectable()
export class ChecklistAutoChecksService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly checks: Record<string, AutoCheck> = {
    PERSONAL_INFO_FILLED: async (employeeId) => {
      const info = await this.prisma.employeePersonalInfo.findUnique({
        where: { employeeId },
        select: { dateOfBirth: true, phone: true, addressLine1: true },
      });
      return Boolean(info?.dateOfBirth && info.phone && info.addressLine1);
    },

    EMERGENCY_CONTACT_EXISTS: async (employeeId) =>
      (await this.prisma.employeeEmergencyContact.count({
        where: { employeeId },
      })) > 0,

    DOCUMENTS_UPLOADED: async (employeeId) =>
      (await this.prisma.employeeDocument.count({ where: { employeeId } })) > 0,

    DOCUMENTS_VERIFIED: async (employeeId) => {
      const [total, unverified] = await Promise.all([
        this.prisma.employeeDocument.count({ where: { employeeId } }),
        this.prisma.employeeDocument.count({
          where: { employeeId, isVerified: false },
        }),
      ]);
      return total > 0 && unverified === 0;
    },

    TEAM_ASSIGNED: async (employeeId) => {
      const [employee, memberships] = await Promise.all([
        this.prisma.employee.findUnique({
          where: { id: employeeId },
          select: { reportingManagerId: true },
        }),
        this.prisma.teamMember.count({ where: { employeeId, isActive: true } }),
      ]);
      return memberships > 0 && Boolean(employee?.reportingManagerId);
    },

    SALARY_ASSIGNED: async (employeeId) =>
      (await this.prisma.employeeSalary.count({
        where: { employeeId, isActive: true },
      })) > 0,

    ASSET_ASSIGNED: async (employeeId) =>
      (await this.prisma.assetAssignment.count({
        where: { employeeId, isActive: true },
      })) > 0,

    LEADERSHIP_HANDED_OVER: async (employeeId) => {
      const [teams, projects] = await Promise.all([
        this.prisma.team.count({
          where: { teamLeaderId: employeeId, isActive: true },
        }),
        this.prisma.project.count({
          where: {
            ownerId: employeeId,
            isArchived: false,
            status: { in: ['PLANNING', 'ACTIVE', 'ON_HOLD'] },
          },
        }),
      ]);
      return teams === 0 && projects === 0;
    },

    OPEN_TASKS_REASSIGNED: async (employeeId) =>
      (await this.prisma.taskAssignee.count({
        where: {
          employeeId,
          task: {
            isArchived: false,
            completedAt: null,
            group: { isDone: false },
          },
        },
      })) === 0,

    NO_PENDING_LEAVE: async (employeeId) =>
      (await this.prisma.leaveRequest.count({
        where: { employeeId, status: { in: ['PENDING', 'SENT_BACK'] } },
      })) === 0,

    ASSETS_RETURNED: async (employeeId) =>
      (await this.prisma.assetAssignment.count({
        where: { employeeId, isActive: true },
      })) === 0,

    SETTLEMENT_APPROVED: async (employeeId) =>
      (await this.prisma.finalSettlement.count({
        where: {
          status: { in: ['APPROVED', 'PAID'] },
          exit: {
            employeeId,
            status: { in: ['NOTICE_PERIOD', 'CLEARED', 'CLOSED'] },
          },
        },
      })) > 0,

    LETTERS_ISSUED: async (employeeId) => {
      const letters = await this.prisma.exitLetter.findMany({
        where: {
          exit: {
            employeeId,
            status: { in: ['NOTICE_PERIOD', 'CLEARED', 'CLOSED'] },
          },
        },
        select: { type: true },
      });
      const issued = new Set(letters.map((letter) => letter.type));
      return issued.has('RELIEVING') && issued.has('EXPERIENCE');
    },

    ACCESS_REVOKED: async (employeeId) => {
      const employee = await this.prisma.employee.findUnique({
        where: { id: employeeId },
        select: { user: { select: { isActive: true } } },
      });
      return employee ? !employee.user.isActive : false;
    },

    FIRST_LOGIN: async (employeeId) => {
      const employee = await this.prisma.employee.findUnique({
        where: { id: employeeId },
        select: { user: { select: { lastLoginAt: true } } },
      });
      return Boolean(employee?.user.lastLoginAt);
    },
  };

  /** Every key an item can be tied to, for the template editor. */
  keys() {
    return Object.keys(this.checks);
  }

  has(key: string | null | undefined): key is string {
    return Boolean(key && this.checks[key]);
  }

  /** Unknown keys evaluate to false so a typo never marks work as done. */
  async evaluate(key: string, employeeId: string): Promise<boolean> {
    const check = this.checks[key];
    return check ? check(employeeId) : false;
  }
}
