import { NotFoundException } from '@nestjs/common';
import { PayslipPdfService } from './payslip-pdf.service';

const ITEM = {
  id: 'item-1',
  employeeId: 'emp-1',
  calendarDays: 31,
  paidDays: '31',
  lopDays: '0',
  totalEarnings: '55000',
  totalDeductions: '2000',
  netSalary: '53000',
  employee: {
    id: 'emp-1',
    employeeCode: 'E001',
    firstName: 'Priya',
    lastName: 'Raman',
    displayName: null,
    joiningDate: new Date('2025-01-06T00:00:00Z'),
    department: { name: 'Engineering' },
    designation: { name: 'Engineer' },
    personalInfo: { panNumber: 'ABCDE1234F' },
    bankDetail: { bankName: 'HDFC Bank', accountLast4: '6789' },
  },
  payrollRun: {
    payrollMonth: 10,
    payrollYear: 2026,
    periodStart: new Date('2026-10-01T00:00:00Z'),
    periodEnd: new Date('2026-10-31T00:00:00Z'),
    payDate: new Date('2026-10-31T00:00:00Z'),
  },
  lines: [
    { type: 'EARNING', amount: '55000', component: { name: 'Basic Salary' } },
    {
      type: 'DEDUCTION',
      amount: '2000',
      component: { name: 'Professional Tax' },
    },
  ],
  adjustments: [],
  payslip: { payslipNumber: 'PS-202610-E001', status: 'PUBLISHED' },
};

const makeService = (
  opts: {
    item?: object | null;
    elevated?: boolean;
    ownEmployeeId?: string;
    ytdRows?: object[];
  } = {},
) => {
  const item = 'item' in opts ? opts.item : ITEM;
  const prisma = {
    payrollItem: {
      findUnique: jest.fn().mockResolvedValue(item),
      findMany: jest.fn().mockResolvedValue(opts.ytdRows ?? []),
    },
  };
  const access = {
    hasPermission: jest.fn().mockResolvedValue(opts.elevated ?? false),
    requireEmployeeId: jest
      .fn()
      .mockResolvedValue(opts.ownEmployeeId ?? 'emp-1'),
  };
  const service = new PayslipPdfService(prisma as never, access as never);
  return { service, prisma, access };
};

describe('PayslipPdfService', () => {
  describe('an employee', () => {
    it('downloads their own published payslip as a PDF', async () => {
      const { service } = makeService();
      const { buffer, fileName } = await service.forPayrollItem(
        'item-1',
        'user-1',
      );

      expect(buffer.subarray(0, 5).toString()).toBe('%PDF-');
      expect(fileName).toBe('Payslip-E001-Oct-2026.pdf');
    });

    it('cannot download their own payslip before it is published', async () => {
      const { service } = makeService({
        item: { ...ITEM, payslip: { ...ITEM.payslip, status: 'GENERATED' } },
      });
      await expect(
        service.forPayrollItem('item-1', 'user-1'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it("cannot download someone else's payslip, and is told the same as for a missing one", async () => {
      const other = makeService({ ownEmployeeId: 'emp-2' });
      const missing = makeService({ item: null });

      const forOther = await other.service
        .forPayrollItem('item-1', 'user-2')
        .catch((e: Error) => e);
      const forMissing = await missing.service
        .forPayrollItem('nope', 'user-2')
        .catch((e: Error) => e);

      expect(forOther).toBeInstanceOf(NotFoundException);
      expect(forMissing).toBeInstanceOf(NotFoundException);
      // Nothing that lets a caller tell "exists but not yours" from "doesn't exist".
      expect((forOther as Error).message).toBe((forMissing as Error).message);
    });

    it('cannot download a payroll item that has no payslip', async () => {
      const { service } = makeService({ item: { ...ITEM, payslip: null } });
      await expect(
        service.forPayrollItem('item-1', 'user-1'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('does not even load a PDF for another employee’s payslip', async () => {
      const { service, prisma } = makeService({ ownEmployeeId: 'emp-2' });
      await service.forPayrollItem('item-1', 'user-2').catch(() => undefined);
      // Rejected before the year-to-date lookup or any rendering.
      expect(prisma.payrollItem.findMany).not.toHaveBeenCalled();
    });
  });

  describe('HR and admins (payroll-reports:read-all)', () => {
    it("can download any employee's payslip", async () => {
      const { service, access } = makeService({
        elevated: true,
        ownEmployeeId: 'someone-else',
      });
      const { buffer } = await service.forPayrollItem('item-1', 'hr-user');
      expect(buffer.subarray(0, 5).toString()).toBe('%PDF-');
      // They need no employee profile of their own.
      expect(access.requireEmployeeId).not.toHaveBeenCalled();
    });

    it('can download a payslip that has not been published yet, marked as such', async () => {
      const { service } = makeService({
        elevated: true,
        item: { ...ITEM, payslip: { ...ITEM.payslip, status: 'GENERATED' } },
      });
      const { buffer } = await service.forPayrollItem('item-1', 'hr-user');
      expect(buffer.subarray(0, 5).toString()).toBe('%PDF-');
    });

    it('still gets a 404 for an item with no payslip, or one that does not exist', async () => {
      const noSlip = makeService({
        elevated: true,
        item: { ...ITEM, payslip: null },
      });
      await expect(
        noSlip.service.forPayrollItem('item-1', 'hr'),
      ).rejects.toBeInstanceOf(NotFoundException);
      const missing = makeService({ elevated: true, item: null });
      await expect(
        missing.service.forPayrollItem('nope', 'hr'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('year to date', () => {
    it('adds up finalized months from April to the payslip month, not later ones or cancelled runs', async () => {
      const { service, prisma } = makeService({
        ytdRows: [
          {
            totalEarnings: '50000',
            totalDeductions: '2000',
            netSalary: '48000',
            payrollTds: { amount: '0' },
          },
          {
            totalEarnings: '55000',
            totalDeductions: '4000',
            netSalary: '51000',
            payrollTds: { amount: '2000' },
          },
        ],
      });
      await service.forPayrollItem('item-1', 'user-1');

      const where = prisma.payrollItem.findMany.mock.calls[0][0].where;
      expect(where.employeeId).toBe('emp-1');
      expect(where.payrollRun.status).toBe('FINALIZED');
      // October is the 7th month of the financial year: April to October.
      expect(where.payrollRun.OR).toEqual([
        { payrollMonth: 4, payrollYear: 2026 },
        { payrollMonth: 5, payrollYear: 2026 },
        { payrollMonth: 6, payrollYear: 2026 },
        { payrollMonth: 7, payrollYear: 2026 },
        { payrollMonth: 8, payrollYear: 2026 },
        { payrollMonth: 9, payrollYear: 2026 },
        { payrollMonth: 10, payrollYear: 2026 },
      ]);
    });

    it('uses January to March of the same financial year for a spring payslip', async () => {
      const { service, prisma } = makeService({
        item: {
          ...ITEM,
          payrollRun: {
            ...ITEM.payrollRun,
            payrollMonth: 2,
            payrollYear: 2027,
          },
        },
      });
      await service.forPayrollItem('item-1', 'user-1');
      const months =
        prisma.payrollItem.findMany.mock.calls[0][0].where.payrollRun.OR;
      expect(months[0]).toEqual({ payrollMonth: 4, payrollYear: 2026 });
      expect(months.at(-1)).toEqual({ payrollMonth: 2, payrollYear: 2027 });
      expect(months).toHaveLength(11);
    });
  });
});
