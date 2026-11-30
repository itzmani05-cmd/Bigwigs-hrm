import { Injectable, NotFoundException } from '@nestjs/common';
import type { EmployeeBankDetail } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  decryptAccountNumber,
  encryptAccountNumber,
  maskAccountNumber,
} from './bank-crypto';
import type { SaveBankDetailsDto } from './dto/bank-details.dto';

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

const toView = (detail: EmployeeBankDetail) => ({
  ...toMasked(detail),
  savedAt: detail.approvedAt,
});

interface PayrollBankDetails {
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

  async getForEmployee(employeeId: string) {
    await this.assertEmployeeExists(employeeId);
    const current = await this.prisma.employeeBankDetail.findUnique({
      where: { employeeId },
    });
    return { current: current ? toView(current) : null };
  }

  /** Saves the account salary is paid into. It takes effect straight away. */
  async save(employeeId: string, dto: SaveBankDetailsDto, savedById: string) {
    await this.assertEmployeeExists(employeeId);

    const data = {
      accountHolderName: dto.accountHolderName,
      bankName: dto.bankName,
      branchName: dto.branchName || null,
      accountNumberEnc: encryptAccountNumber(dto.accountNumber),
      accountLast4: dto.accountNumber.slice(-4),
      ifsc: dto.ifsc,
      accountType: dto.accountType,
      // The columns date from when changes were approved; they record the last save.
      approvedById: savedById,
      approvedAt: new Date(),
    };
    const saved = await this.prisma.employeeBankDetail.upsert({
      where: { employeeId },
      create: { employeeId, ...data },
      update: data,
    });
    return toView(saved);
  }

  /**
   * Full bank details for payroll files, keyed by employee. Only call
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

  private async assertEmployeeExists(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');
  }
}
