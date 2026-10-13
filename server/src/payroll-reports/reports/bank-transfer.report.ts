import type { Prisma } from '../../../generated/prisma/client';
import { decryptAccountNumber } from '../../bank-details/bank-crypto';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { decimalToNumber } from '../util/decimal.util';
import {
  EMPLOYEE_SUMMARY_SELECT,
  employeeDisplayName,
} from '../util/payroll-item-where.util';
import { resolveSort } from '../util/sort.util';

export const BANK_TRANSFER_SORT_FIELDS = ['employeeCode', 'amount'] as const;

/** Payment statuses that represent a genuinely payable record. FAILED and
 * REVERSED are excluded by default — including them in a transfer file would
 * mean paying money that already bounced or was clawed back. */
const DEFAULT_PAYABLE_STATUSES: Prisma.PayrollPaymentWhereInput['status'] = {
  in: ['PENDING', 'PROCESSING', 'PAID'],
};

const INCLUDE = {
  payrollItem: {
    select: {
      employee: { select: EMPLOYEE_SUMMARY_SELECT },
      payrollRun: {
        select: { id: true, payrollMonth: true, payrollYear: true },
      },
    },
  },
} as const;

export async function generateBankTransferReport(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 50;

  const employeeFilters: Prisma.EmployeeWhereInput = {};
  if (query.departmentId) {
    employeeFilters.departmentId = query.departmentId;
  }
  if (query.employmentType) {
    employeeFilters.employmentType = query.employmentType;
  }

  const where: Prisma.PayrollPaymentWhereInput = {
    method: 'BANK_TRANSFER',
    status: query.paymentStatus ?? DEFAULT_PAYABLE_STATUSES,
    payrollItem: {
      payrollRunId: query.payrollRunId,
      employeeId: query.employeeId,
      employee: Object.keys(employeeFilters).length
        ? employeeFilters
        : undefined,
    },
  };

  const sort = resolveSort(
    query.sortBy,
    query.sortOrder,
    BANK_TRANSFER_SORT_FIELDS,
    'employeeCode',
  );
  const orderBy: Prisma.PayrollPaymentOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { payrollItem: { employee: { employeeCode: sort.order } } }
      : { amount: sort.order };

  const [items, total, aggregate] = await prisma.$transaction([
    prisma.payrollPayment.findMany({
      where,
      include: INCLUDE,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.payrollPayment.count({ where }),
    prisma.payrollPayment.aggregate({ where, _sum: { amount: true } }),
  ]);

  // Approved bank details for everyone on this page, decrypted for the file.
  const bankDetails = new Map(
    (
      await prisma.employeeBankDetail.findMany({
        where: {
          employeeId: {
            in: items.map((payment) => payment.payrollItem.employee.id),
          },
        },
      })
    ).map((detail) => [detail.employeeId, detail]),
  );

  const rows = items.map((payment) => {
    const bank = bankDetails.get(payment.payrollItem.employee.id);
    return {
      employeeId: payment.payrollItem.employee.id,
      employeeCode: payment.payrollItem.employee.employeeCode,
      employeeName: employeeDisplayName(payment.payrollItem.employee),
      payrollRunId: payment.payrollItem.payrollRun.id,
      payrollMonth: payment.payrollItem.payrollRun.payrollMonth,
      payrollYear: payment.payrollItem.payrollRun.payrollYear,
      // The transfer file needs the real destination account. Only the CSV export
      // is served, it requires payroll-reports:read-all, and every export is
      // audited (see PayrollReportsController.run).
      bankDetailsStatus: bank ? ('OK' as const) : ('MISSING' as const),
      accountHolderName: bank?.accountHolderName ?? null,
      bankName: bank?.bankName ?? null,
      branchName: bank?.branchName ?? null,
      accountNumber: bank ? decryptAccountNumber(bank.accountNumberEnc) : null,
      ifsc: bank?.ifsc ?? null,
      accountType: bank?.accountType ?? null,
      bankAccountLast4: payment.bankAccountLast4 ?? bank?.accountLast4 ?? null,
      amount: decimalToNumber(payment.amount),
      paymentMethod: payment.method,
      transactionReference: payment.transactionRef,
      paymentStatus: payment.status,
    };
  });

  return {
    items: rows,
    total,
    page,
    limit,
    summary: {
      totalAmount: decimalToNumber(aggregate._sum.amount),
      recordCount: total,
    },
  };
}

export type BankTransferRow = Awaited<
  ReturnType<typeof generateBankTransferReport>
>['items'][number];

export const BANK_TRANSFER_CSV_COLUMNS: {
  header: string;
  value: (row: BankTransferRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Account Holder', value: (r) => r.accountHolderName ?? '' },
  { header: 'Bank', value: (r) => r.bankName ?? '' },
  { header: 'Branch', value: (r) => r.branchName ?? '' },
  { header: 'Account Number', value: (r) => r.accountNumber ?? '' },
  { header: 'IFSC', value: (r) => r.ifsc ?? '' },
  { header: 'Account Type', value: (r) => r.accountType ?? '' },
  { header: 'Bank Account (Last 4)', value: (r) => r.bankAccountLast4 ?? '' },
  {
    header: 'Bank Details',
    value: (r) =>
      r.bankDetailsStatus === 'OK' ? 'OK' : 'MISSING - do not pay',
  },
  { header: 'Amount', value: (r) => r.amount },
  { header: 'Payment Method', value: (r) => r.paymentMethod },
  {
    header: 'Transaction Reference',
    value: (r) => r.transactionReference ?? '',
  },
  { header: 'Payment Status', value: (r) => r.paymentStatus },
];
