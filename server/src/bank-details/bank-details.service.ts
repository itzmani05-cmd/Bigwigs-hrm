import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type {
  BankChangeStatus,
  BankDetailChangeRequest,
  EmployeeBankDetail,
} from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  decryptAccountNumber,
  encryptAccountNumber,
  maskAccountNumber,
} from './bank-crypto';
import type { RequestBankDetailsChangeDto } from './dto/bank-details.dto';

const EMPLOYEE_BRIEF = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
} as const;

type Shape = Pick<
  EmployeeBankDetail,
  | 'accountHolderName'
  | 'bankName'
  | 'branchName'
  | 'accountLast4'
  | 'ifsc'
  | 'accountType'
>;

/** What every screen gets: the account number is only ever masked. */
const toMasked = (detail: Shape) => ({
  accountHolderName: detail.accountHolderName,
  bankName: detail.bankName,
  branchName: detail.branchName,
  accountNumberMasked: maskAccountNumber(detail.accountLast4),
  ifsc: detail.ifsc,
  accountType: detail.accountType,
});

const toRequestView = (request: BankDetailChangeRequest) => ({
  id: request.id,
  status: request.status,
  requestedAt: request.requestedAt,
  decidedAt: request.decidedAt,
  decisionNote: request.decisionNote,
  ...toMasked(request),
});

export interface PayrollBankDetails {
  accountHolderName: string;
  bankName: string;
  branchName: string | null;
  accountNumber: string;
  accountLast4: string;
  ifsc: string;
  accountType: string;
}

@Injectable()
export class BankDetailsService {
  constructor(private readonly prisma: PrismaService) {}

  /** The approved details and any change still waiting for approval. */
  async getForEmployee(employeeId: string) {
    await this.assertEmployeeExists(employeeId);
    const [current, pending, history] = await Promise.all([
      this.prisma.employeeBankDetail.findUnique({ where: { employeeId } }),
      this.prisma.bankDetailChangeRequest.findFirst({
        where: { employeeId, status: 'PENDING' },
        orderBy: { requestedAt: 'desc' },
      }),
      this.prisma.bankDetailChangeRequest.findMany({
        where: { employeeId, status: { in: ['APPROVED', 'REJECTED'] } },
        orderBy: { requestedAt: 'desc' },
        take: 5,
      }),
    ]);

    return {
      current: current
        ? { ...toMasked(current), approvedAt: current.approvedAt }
        : null,
      pending: pending ? toRequestView(pending) : null,
      history: history.map(toRequestView),
    };
  }

  /**
   * Starts a change. Nothing is paid to the new account until another person
   * approves it; a newer request replaces one still waiting.
   */
  async requestChange(
    employeeId: string,
    dto: RequestBankDetailsChangeDto,
    requestedById: string,
  ) {
    await this.assertEmployeeExists(employeeId);

    const current = await this.prisma.employeeBankDetail.findUnique({
      where: { employeeId },
    });
    if (current && this.isSame(current, dto)) {
      throw new BadRequestException(
        'These are already your approved bank details',
      );
    }

    const [, created] = await this.prisma.$transaction([
      this.prisma.bankDetailChangeRequest.updateMany({
        where: { employeeId, status: 'PENDING' },
        data: { status: 'CANCELLED', decidedAt: new Date() },
      }),
      this.prisma.bankDetailChangeRequest.create({
        data: {
          employeeId,
          accountHolderName: dto.accountHolderName,
          bankName: dto.bankName,
          branchName: dto.branchName || null,
          accountNumberEnc: encryptAccountNumber(dto.accountNumber),
          accountLast4: dto.accountNumber.slice(-4),
          ifsc: dto.ifsc,
          accountType: dto.accountType,
          requestedById,
        },
      }),
    ]);
    return toRequestView(created);
  }

  /** The requester withdraws a change that has not been decided yet. */
  async cancel(employeeId: string, requestId: string, userId: string) {
    const request = await this.getRequestOrThrow(requestId);
    if (request.employeeId !== employeeId) {
      throw new NotFoundException('Request not found');
    }
    if (request.status !== 'PENDING') {
      throw new ConflictException('Only a pending request can be cancelled');
    }
    if (request.requestedById !== userId) {
      throw new ForbiddenException('Only the requester can cancel this');
    }
    await this.prisma.bankDetailChangeRequest.update({
      where: { id: requestId },
      data: { status: 'CANCELLED', decidedAt: new Date() },
    });
  }

  /** Approvers' queue. The account number is masked here. */
  async listRequests(status?: BankChangeStatus) {
    const requests = await this.prisma.bankDetailChangeRequest.findMany({
      where: { status },
      orderBy: { requestedAt: status === 'PENDING' ? 'asc' : 'desc' },
      take: 200,
      include: {
        employee: { select: EMPLOYEE_BRIEF },
        requestedBy: { select: { fullName: true, email: true } },
        decidedBy: { select: { fullName: true, email: true } },
      },
    });

    const currents = await this.prisma.employeeBankDetail.findMany({
      where: { employeeId: { in: requests.map((r) => r.employeeId) } },
    });
    const currentByEmployee = new Map(currents.map((c) => [c.employeeId, c]));

    return requests.map((request) => ({
      ...toRequestView(request),
      employee: request.employee,
      requestedByName:
        request.requestedBy.fullName ?? request.requestedBy.email,
      decidedByName: request.decidedBy
        ? (request.decidedBy.fullName ?? request.decidedBy.email)
        : null,
      requestedById: request.requestedById,
      current: currentByEmployee.has(request.employeeId)
        ? toMasked(currentByEmployee.get(request.employeeId)!)
        : null,
    }));
  }

  /**
   * One request with the full proposed account number, so a reviewer can
   * check it against the employee's proof. The caller audits this read.
   */
  async revealRequest(requestId: string) {
    const request = await this.getRequestOrThrow(requestId);
    return {
      ...toRequestView(request),
      employeeId: request.employeeId,
      accountNumber: decryptAccountNumber(request.accountNumberEnc),
    };
  }

  async approve(requestId: string, approverId: string, note?: string) {
    const request = await this.getRequestOrThrow(requestId);
    this.assertDecidable(request, approverId);

    const data = {
      accountHolderName: request.accountHolderName,
      bankName: request.bankName,
      branchName: request.branchName,
      accountNumberEnc: request.accountNumberEnc,
      accountLast4: request.accountLast4,
      ifsc: request.ifsc,
      accountType: request.accountType,
      approvedById: approverId,
      approvedAt: new Date(),
    };
    const [, decided] = await this.prisma.$transaction([
      this.prisma.employeeBankDetail.upsert({
        where: { employeeId: request.employeeId },
        create: { employeeId: request.employeeId, ...data },
        update: data,
      }),
      this.prisma.bankDetailChangeRequest.update({
        where: { id: requestId },
        data: {
          status: 'APPROVED',
          decidedById: approverId,
          decidedAt: new Date(),
          decisionNote: note || null,
        },
      }),
    ]);
    return toRequestView(decided);
  }

  async reject(requestId: string, approverId: string, note?: string) {
    const request = await this.getRequestOrThrow(requestId);
    this.assertDecidable(request, approverId);
    const decided = await this.prisma.bankDetailChangeRequest.update({
      where: { id: requestId },
      data: {
        status: 'REJECTED',
        decidedById: approverId,
        decidedAt: new Date(),
        decisionNote: note || null,
      },
    });
    return toRequestView(decided);
  }

  /**
   * Full approved details for payroll files, keyed by employee. Only call
   * this for an audited, permission-checked export.
   */
  async getForPayroll(
    employeeIds: string[],
  ): Promise<Map<string, PayrollBankDetails>> {
    const rows = await this.prisma.employeeBankDetail.findMany({
      where: { employeeId: { in: employeeIds } },
    });
    return new Map(
      rows.map((row) => [
        row.employeeId,
        {
          accountHolderName: row.accountHolderName,
          bankName: row.bankName,
          branchName: row.branchName,
          accountNumber: decryptAccountNumber(row.accountNumberEnc),
          accountLast4: row.accountLast4,
          ifsc: row.ifsc,
          accountType: row.accountType,
        },
      ]),
    );
  }

  // --- helpers ---------------------------------------------------------------

  private assertDecidable(
    request: BankDetailChangeRequest,
    approverId: string,
  ) {
    if (request.status !== 'PENDING') {
      throw new ConflictException(
        `This request was already ${request.status.toLowerCase()}`,
      );
    }
    // Two people must be involved in every change to where salary is paid.
    if (request.requestedById === approverId) {
      throw new ForbiddenException(
        'You cannot approve a bank details change you requested',
      );
    }
  }

  private isSame(
    current: EmployeeBankDetail,
    dto: RequestBankDetailsChangeDto,
  ) {
    return (
      current.accountHolderName === dto.accountHolderName &&
      current.bankName === dto.bankName &&
      (current.branchName ?? '') === (dto.branchName ?? '') &&
      current.ifsc === dto.ifsc &&
      current.accountType === dto.accountType &&
      current.accountLast4 === dto.accountNumber.slice(-4) &&
      decryptAccountNumber(current.accountNumberEnc) === dto.accountNumber
    );
  }

  private async getRequestOrThrow(requestId: string) {
    const request = await this.prisma.bankDetailChangeRequest.findUnique({
      where: { id: requestId },
    });
    if (!request) throw new NotFoundException('Request not found');
    return request;
  }

  private async assertEmployeeExists(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
  }
}
