import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { isLeaveOverdue } from './leave-escalation.service';
import { LeaveStatus } from '../../generated/prisma/client';
import {
  dateToKey,
  daysBetween,
  keyToDate,
  workingDayKeys,
} from '../common/calendar-days';
import type { ApplyLeaveDto } from './dto/apply-leave.dto';
import type { DecideLeaveDto } from './dto/decide-leave.dto';

const MAX_LEAVE_SPAN_DAYS = 366;
const DEFAULT_LIST_LIMIT = 200;
const MAX_LIST_LIMIT = 500;

export interface LeavePaging {
  page?: number;
  limit?: number;
}

const REQUEST_INCLUDE = {
  employee: true,
  leaveType: true,
  approvals: true,
} as const;

@Injectable()
export class LeaveRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async workingDuration(
    startKey: string,
    endKey: string,
    isHalfDay: boolean,
    startHalf = false,
    endHalf = false,
  ) {
    if (daysBetween(startKey, endKey).length > MAX_LEAVE_SPAN_DAYS) {
      throw new BadRequestException(
        `A single leave request can span at most ${MAX_LEAVE_SPAN_DAYS} days`,
      );
    }
    if (isHalfDay && startKey !== endKey) {
      throw new BadRequestException(
        'A half-day leave must start and end on the same day',
      );
    }

    if ((startHalf || endHalf) && (isHalfDay || startKey === endKey)) {
      throw new BadRequestException(
        'Half days at the start or end only apply to a request over several days; use a half-day request for a single day',
      );
    }

    const holidays = await this.prisma.holiday.findMany({
      where: {
        isActive: true,
        isOptional: false,
        holidayDate: { gte: keyToDate(startKey), lte: keyToDate(endKey) },
      },
      select: { holidayDate: true },
    });
    const workingKeys = workingDayKeys(
      startKey,
      endKey,
      new Set(holidays.map((holiday) => dateToKey(holiday.holidayDate))),
    );
    const workingDays = workingKeys.length;

    if (workingDays === 0) {
      throw new BadRequestException(
        'The selected dates fall on weekends or holidays, so there are no working days to take leave on',
      );
    }
    if (isHalfDay) return 0.5;
    // A half day only means something on a day that is actually worked.
    if (startHalf && !workingKeys.includes(startKey)) {
      throw new BadRequestException(
        `${startKey} is a weekend or holiday, so it can't be a half day. Start the request on a working day or untick "First day is a half day"`,
      );
    }
    if (endHalf && !workingKeys.includes(endKey)) {
      throw new BadRequestException(
        `${endKey} is a weekend or holiday, so it can't be a half day. End the request on a working day or untick "Last day is a half day"`,
      );
    }
    return workingDays - (startHalf ? 0.5 : 0) - (endHalf ? 0.5 : 0);
  }

  async getEmployeeForUser(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
    });
    if (!employee) {
      throw new BadRequestException('The current user has no employee profile');
    }
    return employee;
  }

  async apply(userId: string, dto: ApplyLeaveDto) {
    const employee = await this.getEmployeeForUser(userId);

    const leaveType = await this.prisma.leaveType.findUnique({
      where: { id: dto.leaveTypeId },
    });
    if (!leaveType || !leaveType.isActive) {
      throw new NotFoundException('Leave type not found');
    }

    const startDate = new Date(dto.startDate);
    const endDate = new Date(dto.endDate);
    if (endDate < startDate) {
      throw new BadRequestException('End date cannot be before start date');
    }

    const durationDays = await this.workingDuration(
      dto.startDate.slice(0, 10),
      dto.endDate.slice(0, 10),
      Boolean(dto.isHalfDay),
      Boolean(dto.startHalfDay),
      Boolean(dto.endHalfDay),
    );

    const year = startDate.getFullYear();
    const balance = await this.prisma.leaveBalance.findUnique({
      where: {
        employeeId_leaveTypeId_year: {
          employeeId: employee.id,
          leaveTypeId: dto.leaveTypeId,
          year,
        },
      },
    });
    if (!balance || Number(balance.remainingDays) < durationDays) {
      throw new BadRequestException(
        'Not enough leave balance for this request',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const leaveRequest = await tx.leaveRequest.create({
        data: {
          employeeId: employee.id,
          leaveTypeId: dto.leaveTypeId,
          startDate,
          endDate,
          durationDays,
          isHalfDay: dto.isHalfDay ?? false,
          halfDayType: dto.halfDayType,
          startHalfDay: dto.startHalfDay ?? false,
          endHalfDay: dto.endHalfDay ?? false,
          reason: dto.reason,
          attachmentId: dto.attachmentId,
          appliedAt: new Date(),
        },
        include: REQUEST_INCLUDE,
      });

      await tx.leaveBalance.update({
        where: { id: balance.id },
        data: {
          pendingDays: Number(balance.pendingDays) + durationDays,
          remainingDays: Number(balance.remainingDays) - durationDays,
        },
      });

      return leaveRequest;
    });
  }

  /**
   * Newest first. History only grows, so a page is always returned: 200 rows
   * unless `limit` (max 500) and `page` say otherwise.
   */
  list(employeeId?: string, status?: LeaveStatus, paging: LeavePaging = {}) {
    const limit = Math.min(
      Math.max(paging.limit ?? DEFAULT_LIST_LIMIT, 1),
      MAX_LIST_LIMIT,
    );
    const page = Math.max(paging.page ?? 1, 1);
    return this.prisma.leaveRequest.findMany({
      where: { employeeId, status },
      include: REQUEST_INCLUDE,
      orderBy: [{ appliedAt: 'desc' }, { id: 'asc' }],
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  async listMine(userId: string) {
    const employee = await this.getEmployeeForUser(userId);
    return this.list(employee.id);
  }

  /** Pending requests, each flagged `isOverdue` once its first day has arrived undecided. */
  async pendingApprovals() {
    const requests = await this.list(undefined, LeaveStatus.PENDING);
    const now = new Date();
    return requests.map((request) => ({
      ...request,
      isOverdue: isLeaveOverdue(request.startDate, now),
    }));
  }

  async get(id: string) {
    const leaveRequest = await this.prisma.leaveRequest.findUnique({
      where: { id },
      include: REQUEST_INCLUDE,
    });
    if (!leaveRequest) {
      throw new NotFoundException('Leave request not found');
    }
    return leaveRequest;
  }

  async cancel(id: string, userId: string) {
    const employee = await this.getEmployeeForUser(userId);
    const leaveRequest = await this.get(id);

    if (leaveRequest.employeeId !== employee.id) {
      throw new BadRequestException(
        'You can only cancel your own leave requests',
      );
    }
    if (!['PENDING', 'APPROVED'].includes(leaveRequest.status)) {
      throw new BadRequestException(
        'Only pending or approved requests can be cancelled',
      );
    }

    const balance = await this.getBalanceOrThrow(
      leaveRequest.employeeId,
      leaveRequest.leaveTypeId,
      leaveRequest.startDate,
    );
    const duration = Number(leaveRequest.durationDays);

    return this.prisma.$transaction(async (tx) => {
      await tx.leaveBalance.update({
        where: { id: balance.id },
        data:
          leaveRequest.status === 'PENDING'
            ? {
                pendingDays: Number(balance.pendingDays) - duration,
                remainingDays: Number(balance.remainingDays) + duration,
              }
            : {
                usedDays: Number(balance.usedDays) - duration,
                remainingDays: Number(balance.remainingDays) + duration,
              },
      });

      return tx.leaveRequest.update({
        where: { id },
        data: { status: 'CANCELLED' },
        include: REQUEST_INCLUDE,
      });
    });
  }

  async approve(id: string, approverUserId: string, dto: DecideLeaveDto) {
    const approver = await this.getEmployeeForUser(approverUserId);
    const leaveRequest = await this.assertPending(id);
    const balance = await this.getBalanceOrThrow(
      leaveRequest.employeeId,
      leaveRequest.leaveTypeId,
      leaveRequest.startDate,
    );
    const duration = Number(leaveRequest.durationDays);

    return this.prisma.$transaction(async (tx) => {
      await tx.leaveBalance.update({
        where: { id: balance.id },
        data: {
          pendingDays: Number(balance.pendingDays) - duration,
          usedDays: Number(balance.usedDays) + duration,
        },
      });

      await tx.leaveApproval.create({
        data: {
          leaveRequestId: id,
          approverId: approver.id,
          approvalLevel: 1,
          status: 'APPROVED',
          actionedAt: new Date(),
          comments: dto.comments,
        },
      });

      return tx.leaveRequest.update({
        where: { id },
        data: { status: 'APPROVED' },
        include: REQUEST_INCLUDE,
      });
    });
  }

  async reject(id: string, approverUserId: string, dto: DecideLeaveDto) {
    const approver = await this.getEmployeeForUser(approverUserId);
    const leaveRequest = await this.assertPending(id);
    const balance = await this.getBalanceOrThrow(
      leaveRequest.employeeId,
      leaveRequest.leaveTypeId,
      leaveRequest.startDate,
    );
    const duration = Number(leaveRequest.durationDays);

    return this.prisma.$transaction(async (tx) => {
      await tx.leaveBalance.update({
        where: { id: balance.id },
        data: {
          pendingDays: Number(balance.pendingDays) - duration,
          remainingDays: Number(balance.remainingDays) + duration,
        },
      });

      await tx.leaveApproval.create({
        data: {
          leaveRequestId: id,
          approverId: approver.id,
          approvalLevel: 1,
          status: 'REJECTED',
          actionedAt: new Date(),
          comments: dto.comments,
        },
      });

      return tx.leaveRequest.update({
        where: { id },
        data: { status: 'REJECTED' },
        include: REQUEST_INCLUDE,
      });
    });
  }

  async sendBack(id: string, approverUserId: string, dto: DecideLeaveDto) {
    const approver = await this.getEmployeeForUser(approverUserId);
    await this.assertPending(id);

    await this.prisma.leaveApproval.create({
      data: {
        leaveRequestId: id,
        approverId: approver.id,
        approvalLevel: 1,
        status: 'SENT_BACK',
        actionedAt: new Date(),
        comments: dto.comments,
      },
    });

    return this.prisma.leaveRequest.update({
      where: { id },
      data: { status: 'SENT_BACK' },
      include: REQUEST_INCLUDE,
    });
  }

  private async assertPending(id: string) {
    const leaveRequest = await this.get(id);
    if (leaveRequest.status !== 'PENDING') {
      throw new BadRequestException(
        'Only pending leave requests can be actioned',
      );
    }
    return leaveRequest;
  }

  private async getBalanceOrThrow(
    employeeId: string,
    leaveTypeId: string,
    referenceDate: Date,
  ) {
    const balance = await this.prisma.leaveBalance.findUnique({
      where: {
        employeeId_leaveTypeId_year: {
          employeeId,
          leaveTypeId,
          year: referenceDate.getFullYear(),
        },
      },
    });
    if (!balance) {
      throw new NotFoundException('Leave balance not found for this request');
    }
    return balance;
  }
}
