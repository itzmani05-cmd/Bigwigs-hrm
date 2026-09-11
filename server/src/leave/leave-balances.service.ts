import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import type { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';

@Injectable()
export class LeaveBalancesService {
  constructor(private readonly prisma: PrismaService) {}

  list(employeeId: string) {
    return this.prisma.leaveBalance.findMany({
      where: { employeeId },
      include: { leaveType: true },
      orderBy: { year: 'desc' },
    });
  }

  async create(employeeId: string, dto: CreateLeaveBalanceDto) {
    const existing = await this.prisma.leaveBalance.findUnique({
      where: {
        employeeId_leaveTypeId_year: {
          employeeId,
          leaveTypeId: dto.leaveTypeId,
          year: dto.year,
        },
      },
    });
    if (existing) {
      throw new ConflictException(
        'A balance for this leave type and year already exists',
      );
    }

    const carriedForwardDays = dto.carriedForwardDays ?? 0;
    return this.prisma.leaveBalance.create({
      data: {
        employeeId,
        leaveTypeId: dto.leaveTypeId,
        year: dto.year,
        allocatedDays: dto.allocatedDays,
        carriedForwardDays,
        remainingDays: dto.allocatedDays + carriedForwardDays,
      },
    });
  }

  async update(
    employeeId: string,
    balanceId: string,
    dto: UpdateLeaveBalanceDto,
  ) {
    const balance = await this.getOwned(employeeId, balanceId);

    const allocatedDays = dto.allocatedDays ?? Number(balance.allocatedDays);
    const carriedForwardDays =
      dto.carriedForwardDays ?? Number(balance.carriedForwardDays);
    const remainingDays =
      allocatedDays +
      carriedForwardDays -
      Number(balance.usedDays) -
      Number(balance.pendingDays);

    return this.prisma.leaveBalance.update({
      where: { id: balanceId },
      data: { allocatedDays, carriedForwardDays, remainingDays },
    });
  }

  private async getOwned(employeeId: string, balanceId: string) {
    const balance = await this.prisma.leaveBalance.findUnique({
      where: { id: balanceId },
    });
    if (!balance || balance.employeeId !== employeeId) {
      throw new NotFoundException('Leave balance not found');
    }
    return balance;
  }
}
