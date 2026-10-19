import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../prisma/prisma.service';
import type {
  SettlementLineDto,
  UpdateSettlementLineDto,
} from './dto/settlement.dto';
import {
  netAmount,
  round2,
  suggestLines,
  type SuggestedLine,
} from './settlement.calculator';

const SETTLEMENT_INCLUDE = {
  lines: { orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }] },
} satisfies Prisma.FinalSettlementInclude;

type SettlementRow = Prisma.FinalSettlementGetPayload<{
  include: typeof SETTLEMENT_INCLUDE;
}>;

const toSettlement = (row: SettlementRow) => ({
  id: row.id,
  exitId: row.exitId,
  status: row.status,
  netAmount: Number(row.netAmount),
  notes: row.notes,
  approvedAt: row.approvedAt,
  paidAt: row.paidAt,
  paymentReference: row.paymentReference,
  lines: row.lines.map((line) => ({
    id: line.id,
    type: line.type,
    code: line.code,
    label: line.label,
    amount: Number(line.amount),
    note: line.note,
    isAuto: line.isAuto,
  })),
});

@Injectable()
export class SettlementService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async get(exitId: string) {
    await this.findExit(exitId);
    const row = await this.prisma.finalSettlement.findUnique({
      where: { exitId },
      include: SETTLEMENT_INCLUDE,
    });
    return row ? toSettlement(row) : null;
  }

  async generate(exitId: string, userId: string) {
    const exit = await this.findExit(exitId);
    if (exit.status !== 'NOTICE_PERIOD' && exit.status !== 'CLEARED') {
      throw new ConflictException(
        'A settlement can be prepared once the exit is approved',
      );
    }
    if (await this.prisma.finalSettlement.findUnique({ where: { exitId } })) {
      throw new ConflictException('A settlement already exists for this exit');
    }

    const suggestions = await this.suggest(exit);
    const row = await this.prisma.finalSettlement.create({
      data: {
        exitId,
        preparedBy: userId,
        netAmount: netAmount(suggestions),
        lines: {
          create: suggestions.map((line, index) => this.lineData(line, index)),
        },
      },
      include: SETTLEMENT_INCLUDE,
    });

    await this.log(userId, 'SETTLEMENT_PREPARED', exitId, {
      net: Number(row.netAmount),
    });
    return toSettlement(row);
  }

  /** Replaces the auto-suggested lines with fresh ones; edited and manual lines stay. */
  async recalculate(exitId: string, userId: string) {
    const exit = await this.findExit(exitId);
    const settlement = await this.requireDraft(exitId);

    const kept = await this.prisma.finalSettlementLine.findMany({
      where: { settlementId: settlement.id, isAuto: false },
      select: { code: true },
    });
    const keptCodes = new Set(kept.map((line) => line.code));
    const suggestions = (await this.suggest(exit)).filter(
      (line) => !keptCodes.has(line.code),
    );

    await this.prisma.$transaction([
      this.prisma.finalSettlementLine.deleteMany({
        where: { settlementId: settlement.id, isAuto: true },
      }),
      this.prisma.finalSettlementLine.createMany({
        data: suggestions.map((line, index) => ({
          ...this.lineData(line, index),
          settlementId: settlement.id,
        })),
      }),
    ]);

    await this.log(userId, 'SETTLEMENT_RECALCULATED', exitId);
    return this.refresh(settlement.id);
  }

  async addLine(exitId: string, dto: SettlementLineDto, userId: string) {
    const settlement = await this.requireDraft(exitId);
    const last = await this.prisma.finalSettlementLine.aggregate({
      where: { settlementId: settlement.id },
      _max: { sortOrder: true },
    });
    await this.prisma.finalSettlementLine.create({
      data: {
        settlementId: settlement.id,
        type: dto.type,
        code: 'MANUAL',
        label: dto.label,
        amount: round2(dto.amount),
        note: dto.note,
        sortOrder: (last._max.sortOrder ?? -1) + 1,
      },
    });
    await this.log(userId, 'SETTLEMENT_LINE_ADDED', exitId, {
      type: dto.type,
      label: dto.label,
    });
    return this.refresh(settlement.id);
  }

  async updateLine(
    lineId: string,
    dto: UpdateSettlementLineDto,
    userId: string,
  ) {
    const line = await this.findLine(lineId);
    await this.requireDraft(line.settlement.exitId);
    await this.prisma.finalSettlementLine.update({
      where: { id: lineId },
      data: {
        label: dto.label,
        amount: dto.amount === undefined ? undefined : round2(dto.amount),
        note: dto.note,
        // An edited suggestion is now HR's own and survives recalculation.
        isAuto: false,
      },
    });
    await this.log(userId, 'SETTLEMENT_LINE_UPDATED', line.settlement.exitId, {
      code: line.code,
    });
    return this.refresh(line.settlementId);
  }

  async removeLine(lineId: string, userId: string) {
    const line = await this.findLine(lineId);
    await this.requireDraft(line.settlement.exitId);
    await this.prisma.finalSettlementLine.delete({ where: { id: lineId } });
    await this.log(userId, 'SETTLEMENT_LINE_REMOVED', line.settlement.exitId, {
      code: line.code,
    });
    return this.refresh(line.settlementId);
  }

  async approve(exitId: string, userId: string) {
    const settlement = await this.requireDraft(exitId);
    const lineCount = await this.prisma.finalSettlementLine.count({
      where: { settlementId: settlement.id },
    });
    if (lineCount === 0) {
      throw new BadRequestException('Add at least one line before approving');
    }
    await this.prisma.finalSettlement.update({
      where: { id: settlement.id },
      data: { status: 'APPROVED', approvedBy: userId, approvedAt: new Date() },
    });
    await this.log(userId, 'SETTLEMENT_APPROVED', exitId, {
      net: Number(settlement.netAmount),
    });
    return this.refresh(settlement.id);
  }

  async markPaid(exitId: string, reference: string, userId: string) {
    const settlement = await this.prisma.finalSettlement.findUnique({
      where: { exitId },
    });
    if (!settlement) throw new NotFoundException('No settlement for this exit');
    const moved = await this.prisma.finalSettlement.updateMany({
      where: { id: settlement.id, status: 'APPROVED' },
      data: {
        status: 'PAID',
        paidBy: userId,
        paidAt: new Date(),
        paymentReference: reference,
      },
    });
    if (moved.count === 0) {
      throw new ConflictException(
        'Approve the settlement before marking it paid',
      );
    }
    await this.log(userId, 'SETTLEMENT_PAID', exitId, { reference });
    return this.refresh(settlement.id);
  }

  // --- Helpers ---------------------------------------------------------------

  private async suggest(
    exit: Awaited<ReturnType<SettlementService['findExit']>>,
  ): Promise<SuggestedLine[]> {
    if (!exit.approvedLastDay) {
      throw new BadRequestException(
        'The exit has no approved last working day',
      );
    }
    const lastDay = exit.approvedLastDay;

    const salary = await this.prisma.employeeSalary.findFirst({
      where: {
        employeeId: exit.employeeId,
        isActive: true,
        effectiveFrom: { lte: lastDay },
        OR: [{ effectiveTo: null }, { effectiveTo: { gte: lastDay } }],
      },
      orderBy: { effectiveFrom: 'desc' },
      select: { monthlyGross: true },
    });
    if (!salary?.monthlyGross) {
      throw new BadRequestException(
        'Assign a salary to this employee before preparing a settlement',
      );
    }

    const [payrollItem, balances] = await Promise.all([
      this.prisma.payrollItem.findFirst({
        where: {
          employeeId: exit.employeeId,
          status: { not: 'CANCELLED' },
          payrollRun: {
            payrollMonth: lastDay.getUTCMonth() + 1,
            payrollYear: lastDay.getUTCFullYear(),
            status: { not: 'CANCELLED' },
          },
        },
        select: { id: true },
      }),
      this.prisma.leaveBalance.findMany({
        where: {
          employeeId: exit.employeeId,
          year: lastDay.getUTCFullYear(),
          leaveType: { isPaid: true, isActive: true },
        },
        select: { remainingDays: true },
      }),
    ]);

    return suggestLines({
      monthlyGross: Number(salary.monthlyGross),
      joiningDate: exit.employee.joiningDate,
      lastWorkingDay: lastDay,
      submittedAt: exit.submittedAt,
      noticeDays: exit.noticeDays,
      exitType: exit.type,
      salaryPaidInPayroll: Boolean(payrollItem),
      leaveDays: Math.max(
        0,
        balances.reduce(
          (sum, balance) => sum + Number(balance.remainingDays),
          0,
        ),
      ),
    });
  }

  private lineData(line: SuggestedLine, index: number) {
    return {
      type: line.type,
      code: line.code,
      label: line.label,
      amount: line.amount,
      note: line.note,
      isAuto: true,
      sortOrder: index,
    };
  }

  /** Recomputes the net from the lines and returns the settlement. */
  private async refresh(settlementId: string) {
    const lines = await this.prisma.finalSettlementLine.findMany({
      where: { settlementId },
      select: { type: true, amount: true },
    });
    const row = await this.prisma.finalSettlement.update({
      where: { id: settlementId },
      data: {
        netAmount: netAmount(
          lines.map((line) => ({
            type: line.type,
            amount: Number(line.amount),
          })),
        ),
      },
      include: SETTLEMENT_INCLUDE,
    });
    return toSettlement(row);
  }

  private async requireDraft(exitId: string) {
    const settlement = await this.prisma.finalSettlement.findUnique({
      where: { exitId },
    });
    if (!settlement) throw new NotFoundException('No settlement for this exit');
    if (settlement.status !== 'DRAFT') {
      throw new ConflictException('This settlement is already approved');
    }
    return settlement;
  }

  private async findLine(lineId: string) {
    const line = await this.prisma.finalSettlementLine.findUnique({
      where: { id: lineId },
      include: { settlement: { select: { exitId: true } } },
    });
    if (!line) throw new NotFoundException('Settlement line not found');
    return line;
  }

  private async findExit(exitId: string) {
    const exit = await this.prisma.employeeExit.findUnique({
      where: { id: exitId },
      include: { employee: { select: { joiningDate: true } } },
    });
    if (!exit) throw new NotFoundException('Exit not found');
    return exit;
  }

  private log(
    userId: string,
    action: string,
    exitId: string,
    metadata?: Record<string, unknown>,
  ) {
    return this.audit.log({
      actorId: userId,
      action,
      entityType: 'EmployeeExit',
      entityId: exitId,
      metadata,
    });
  }
}
