import {
  netAmount,
  suggestLines,
  type SettlementInput,
} from './settlement.calculator';

const base: SettlementInput = {
  monthlyGross: 30000,
  joiningDate: new Date('2024-01-10'),
  lastWorkingDay: new Date('2026-10-15'),
  submittedAt: new Date('2026-09-15'),
  noticeDays: 30,
  exitType: 'RESIGNATION',
  salaryPaidInPayroll: false,
  leaveDays: 0,
};

const byCode = (lines: ReturnType<typeof suggestLines>, code: string) =>
  lines.find((line) => line.code === code);

describe('suggestLines', () => {
  it('pays the exit month pro rata by calendar days', () => {
    const line = byCode(suggestLines(base), 'SALARY_PRORATA');

    // 15 of 31 days in October.
    expect(line?.amount).toBe(14516.13);
    expect(line?.type).toBe('EARNING');
  });

  it('skips salary when the exit month is already in a payroll run', () => {
    const lines = suggestLines({ ...base, salaryPaidInPayroll: true });

    expect(byCode(lines, 'SALARY_PRORATA')).toBeUndefined();
  });

  it('starts counting from the joining date for someone who joined that month', () => {
    const line = byCode(
      suggestLines({
        ...base,
        joiningDate: new Date('2026-10-10'),
      }),
      'SALARY_PRORATA',
    );

    // 10 to 15 October = 6 days of 31.
    expect(line?.amount).toBe(5806.45);
  });

  it('encashes unused paid leave at one thirtieth of the monthly gross', () => {
    const line = byCode(
      suggestLines({ ...base, leaveDays: 4.5 }),
      'LEAVE_ENCASHMENT',
    );

    expect(line?.amount).toBe(4500);
  });

  it('recovers the notice shortfall for a resignation that left early', () => {
    const lines = suggestLines({
      ...base,
      submittedAt: new Date('2026-10-01'),
      lastWorkingDay: new Date('2026-10-21'),
    });

    // 20 notice days served of 30, so 10 days short at 1,000 a day.
    const recovery = byCode(lines, 'NOTICE_RECOVERY');
    expect(recovery?.type).toBe('DEDUCTION');
    expect(recovery?.amount).toBe(10000);
  });

  it('charges no recovery when the full notice was served or the exit is not a resignation', () => {
    expect(byCode(suggestLines(base), 'NOTICE_RECOVERY')).toBeUndefined();
    expect(
      byCode(
        suggestLines({
          ...base,
          exitType: 'TERMINATION',
          submittedAt: new Date('2026-10-14'),
        }),
        'NOTICE_RECOVERY',
      ),
    ).toBeUndefined();
  });
});

describe('netAmount', () => {
  it('subtracts deductions from earnings and can go negative', () => {
    expect(
      netAmount([
        { type: 'EARNING', amount: 14516.13 },
        { type: 'DEDUCTION', amount: 20000 },
      ]),
    ).toBe(-5483.87);
  });
});
