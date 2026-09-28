import { Prisma } from '../../../generated/prisma/client';
import { generateLeaveLopReport } from './leave-lop.report';

function decimal(value: number) {
  return new Prisma.Decimal(value);
}

describe('generateLeaveLopReport', () => {
  const findMany = jest.fn();
  const count = jest.fn();
  const transaction = jest.fn((ops: Promise<unknown>[]) => Promise.all(ops));
  const prisma = {
    payrollItem: { findMany, count },
    $transaction: transaction,
  } as any;

  beforeEach(() => jest.clearAllMocks());

  it('breaks LOP entries down by their actual LOPSource enum value from the schema', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
        },
        payrollRun: { id: 'run-1', payrollMonth: 3, payrollYear: 2026 },
        lopDays: decimal(2),
        lopDailyRate: decimal(1000),
        lopAmount: decimal(2000),
        absentDays: decimal(1),
        unpaidLeaveDays: decimal(1),
        halfDays: decimal(0),
        lopEntries: [
          {
            date: new Date('2026-03-05'),
            days: decimal(1),
            amount: decimal(1000),
            source: 'ABSENCE',
            reason: null,
          },
          {
            date: new Date('2026-03-10'),
            days: decimal(1),
            amount: decimal(1000),
            source: 'UNPAID_LEAVE',
            reason: null,
          },
        ],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateLeaveLopReport(prisma, {}, null);

    expect(result.items[0].lopSourceBreakdown).toEqual(
      expect.arrayContaining([
        { source: 'ABSENCE', days: 1, amount: 1000 },
        { source: 'UNPAID_LEAVE', days: 1, amount: 1000 },
      ]),
    );
    expect(result.items[0].lopDays).toBe(2);
    expect(result.items[0].leaveRelatedDeductions).toBe(2000);
  });

  it('uses the finalized PayrollItem snapshot fields rather than recomputing from Attendance/LeaveRequest', async () => {
    findMany.mockResolvedValue([
      {
        employee: {
          id: 'emp-1',
          employeeCode: 'E001',
          firstName: 'Asha',
          lastName: 'Rao',
          displayName: null,
        },
        payrollRun: { id: 'run-1', payrollMonth: 3, payrollYear: 2026 },
        lopDays: decimal(0.5),
        lopDailyRate: decimal(1500),
        lopAmount: decimal(750),
        absentDays: decimal(0),
        unpaidLeaveDays: decimal(0),
        halfDays: decimal(1),
        lopEntries: [],
      },
    ]);
    count.mockResolvedValue(1);

    const result = await generateLeaveLopReport(prisma, {}, null);

    expect(result.items[0].halfDays).toBe(1);
    expect(result.items[0].lopAmount).toBe(750);
    expect(result.items[0].lopSourceBreakdown).toEqual([]);
  });
});
