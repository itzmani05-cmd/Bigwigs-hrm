import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LeaveStatus } from '../../generated/prisma/client';
import type { ApplyLeaveDto } from './dto/apply-leave.dto';
import type { DecideLeaveDto } from './dto/decide-leave.dto';

const REQUEST_INCLUDE = {
  employee: true,
  leaveType: true,
  approvals: true,
} as const;

@Injectable()
export class LeaveRequestsService {
  constructor(private readonly prisma: PrismaService) {}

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

    const durationDays = dto.isHalfDay
      ? 0.5
      : Math.round(
          (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
        ) + 1;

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

  list(employeeId?: string, status?: LeaveStatus) {
    return this.prisma.leaveRequest.findMany({
      where: { employeeId, status },
      include: REQUEST_INCLUDE,
      orderBy: { appliedAt: 'desc' },
    });
  }

  async listMine(userId: string) {
    const employee = await this.getEmployeeForUser(userId);
    return this.list(employee.id);
  }

  pendingApprovals() {
    return this.list(undefined, LeaveStatus.PENDING);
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
