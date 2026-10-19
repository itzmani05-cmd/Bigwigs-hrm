import {
  amountInWords,
  buildPayslipModel,
  displayDate,
  maskPan,
  type PayslipSource,
} from './payslip-model';

const line = (type: string, name: string, amount: number) => ({
  type,
  amount,
  component: { name },
});

const source = (over: Partial<PayslipSource> = {}): PayslipSource => ({
  company: { name: 'BigWigs', addressLines: ['Bengaluru'] },
  payslip: { payslipNumber: 'PS-202610-E001', status: 'PUBLISHED' },
  employee: {
    employeeCode: 'E001',
    firstName: 'Aarav',
    lastName: 'Mehta',
    displayName: null,
    joiningDate: new Date('2025-06-02T00:00:00Z'),
    department: { name: 'Engineering' },
    designation: { name: 'Engineer' },
    personalInfo: { panNumber: 'ABCDE1234F' },
    bankDetail: { bankName: 'HDFC Bank', accountLast4: '6789' },
  },
  run: {
    payrollMonth: 10,
    payrollYear: 2026,
    periodStart: new Date('2026-10-01T00:00:00Z'),
    periodEnd: new Date('2026-10-31T00:00:00Z'),
    payDate: new Date('2026-10-31T00:00:00Z'),
  },
  item: {
    calendarDays: 31,
    paidDays: '31',
    lopDays: '0',
    totalEarnings: '55000',
    totalDeductions: '2000',
    netSalary: '53000',
  },
  lines: [
    line('EARNING', 'Basic Salary', 30000),
    line('EARNING', 'House Rent Allowance', 15000),
    line('EARNING', 'Special Allowance', 5000),
    line('DEDUCTION', 'Provident Fund (Employee)', 1800),
    line('DEDUCTION', 'Professional Tax', 200),
    line('EMPLOYER_CONTRIBUTION', 'Provident Fund (Employer)', 1875),
  ],
  adjustments: [
    { name: 'Diwali bonus', amount: 5000, isEarning: true, status: 'APPLIED' },
  ],
  yearToDate: null,
  ...over,
});

const sumOf = (rows: { amount: number }[]) =>
  Math.round(rows.reduce((s, r) => s + r.amount, 0) * 100) / 100;

describe('amountInWords', () => {
  it.each([
    [0, 'Rupees Zero Only'],
    [1, 'Rupees One Only'],
    [19, 'Rupees Nineteen Only'],
    [20, 'Rupees Twenty Only'],
    [21, 'Rupees Twenty One Only'],
    [100, 'Rupees One Hundred Only'],
    [101, 'Rupees One Hundred One Only'],
    [999, 'Rupees Nine Hundred Ninety Nine Only'],
    [1000, 'Rupees One Thousand Only'],
    [83000, 'Rupees Eighty Three Thousand Only'],
    [100000, 'Rupees One Lakh Only'],
    [112661, 'Rupees One Lakh Twelve Thousand Six Hundred Sixty One Only'],
    [1000000, 'Rupees Ten Lakh Only'],
    [10000000, 'Rupees One Crore Only'],
    [
      123456789,
      'Rupees Twelve Crore Thirty Four Lakh Fifty Six Thousand Seven Hundred Eighty Nine Only',
    ],
  ])('%s', (amount, words) => {
    expect(amountInWords(amount)).toBe(words);
  });

  it('adds the paise', () => {
    expect(amountInWords(98263.29)).toBe(
      'Rupees Ninety Eight Thousand Two Hundred Sixty Three and Twenty Nine Paise Only',
    );
    expect(amountInWords(0.5)).toBe('Rupees Zero and Fifty Paise Only');
  });

  it('is not thrown off by floating point', () => {
    // 0.1 + 0.2 style sums must not print "Twenty Nine Paise" for 0.30.
    expect(amountInWords(1000.1 + 0.2)).toBe(
      'Rupees One Thousand and Thirty Paise Only',
    );
  });

  it('never goes negative', () => {
    expect(amountInWords(-50)).toBe('Rupees Zero Only');
  });
});

describe('maskPan', () => {
  it('hides all but the last four characters', () => {
    expect(maskPan('ABCDE1234F')).toBe('XXXXXX234F');
    expect(maskPan(' abcde1234f ')).toBe('XXXXXX234F');
  });

  it('shows nothing when there is no PAN', () => {
    expect(maskPan(null)).toBeNull();
    expect(maskPan('')).toBeNull();
    expect(maskPan('   ')).toBeNull();
  });
});

describe('displayDate', () => {
  it('uses one style and ignores the server timezone', () => {
    expect(displayDate(new Date('2026-10-31T00:00:00Z'))).toBe('31 Oct 2026');
    expect(displayDate('2025-06-02')).toBe('02 Jun 2025');
  });

  it('gives nothing for missing or invalid dates', () => {
    expect(displayDate(null)).toBeNull();
    expect(displayDate('not a date')).toBeNull();
  });
});

describe('buildPayslipModel', () => {
  it('lists standing earnings first, then earning adjustments, in the earnings column', () => {
    const model = buildPayslipModel(source());
    expect(model.earnings).toEqual([
      { label: 'Basic Salary', amount: 30000 },
      { label: 'House Rent Allowance', amount: 15000 },
      { label: 'Special Allowance', amount: 5000 },
      { label: 'Diwali bonus', amount: 5000 },
    ]);
  });

  it('puts deductions and deduction adjustments in the deductions column', () => {
    const model = buildPayslipModel(
      source({
        adjustments: [
          {
            name: 'Advance recovery',
            amount: 3000,
            isEarning: false,
            status: 'APPLIED',
          },
        ],
      }),
    );
    expect(model.deductions).toEqual([
      { label: 'Provident Fund (Employee)', amount: 1800 },
      { label: 'Professional Tax', amount: 200 },
      { label: 'Advance recovery', amount: 3000 },
    ]);
  });

  it('ignores cancelled adjustments and zero-value lines', () => {
    const model = buildPayslipModel(
      source({
        lines: [
          line('EARNING', 'Basic Salary', 30000),
          line('EARNING', 'Overtime', 0),
          line('DEDUCTION', 'ESI (Employee)', 0),
        ],
        adjustments: [
          {
            name: 'Old bonus',
            amount: 999,
            isEarning: true,
            status: 'CANCELLED',
          },
        ],
      }),
    );
    expect(model.earnings).toEqual([{ label: 'Basic Salary', amount: 30000 }]);
    expect(model.deductions).toEqual([]);
  });

  it('shows reimbursements with the earnings, and the employer share separately', () => {
    const model = buildPayslipModel(
      source({
        lines: [
          line('EARNING', 'Basic Salary', 30000),
          line('REIMBURSEMENT', 'Phone bill', 500),
          line('EMPLOYER_CONTRIBUTION', 'Provident Fund (Employer)', 1875),
        ],
        adjustments: [],
      }),
    );
    expect(model.earnings.map((r) => r.label)).toEqual([
      'Basic Salary',
      'Phone bill',
    ]);
    expect(model.employerContributions).toEqual([
      { label: 'Provident Fund (Employer)', amount: 1875 },
    ]);
    // The employer's share never reduces take-home.
    expect(model.deductions).toEqual([]);
  });

  it('prints rows that add up to the totals and the net pay (realistic payslip)', () => {
    const model = buildPayslipModel(source());
    expect(sumOf(model.earnings)).toBe(model.totalEarnings);
    expect(sumOf(model.deductions)).toBe(model.totalDeductions);
    expect(model.totalEarnings - model.totalDeductions).toBe(model.netPay);
  });

  it('turns database decimals into plain numbers', () => {
    const model = buildPayslipModel(
      source({
        item: {
          calendarDays: 30,
          paidDays: { toString: () => '29.5' },
          lopDays: { toString: () => '0.5' },
          totalEarnings: { toString: () => '48387.10' },
          totalDeductions: { toString: () => '1800' },
          netSalary: { toString: () => '46587.10' },
        },
      }),
    );
    expect(model.days).toEqual({ calendar: 30, paid: 29.5, lop: 0.5 });
    expect(model.netPay).toBe(46587.1);
    expect(model.netPayInWords).toBe(
      'Rupees Forty Six Thousand Five Hundred Eighty Seven and Ten Paise Only',
    );
  });

  it('describes the employee, masking the PAN and the account number', () => {
    const { employee } = buildPayslipModel(source());
    expect(employee).toEqual({
      name: 'Aarav Mehta',
      code: 'E001',
      designation: 'Engineer',
      department: 'Engineering',
      joiningDate: '02 Jun 2025',
      pan: 'XXXXXX234F',
      bank: 'HDFC Bank, A/C XXXX6789',
    });
  });

  it('copes with a thin employee profile', () => {
    const base = source();
    const { employee } = buildPayslipModel(
      source({
        employee: {
          ...base.employee,
          lastName: null,
          displayName: null,
          department: null,
          designation: null,
          personalInfo: null,
          bankDetail: null,
        },
      }),
    );
    expect(employee).toMatchObject({
      name: 'Aarav',
      designation: null,
      department: null,
      pan: null,
      bank: null,
    });
  });

  it('prefers the display name', () => {
    const base = source();
    expect(
      buildPayslipModel(
        source({ employee: { ...base.employee, displayName: 'Aaru' } }),
      ).employee.name,
    ).toBe('Aaru');
  });

  it('titles the payslip by month and flags one HR has not published yet', () => {
    expect(buildPayslipModel(source()).title).toBe('Payslip for October 2026');
    expect(buildPayslipModel(source()).published).toBe(true);
    expect(
      buildPayslipModel(
        source({ payslip: { payslipNumber: 'x', status: 'GENERATED' } }),
      ).published,
    ).toBe(false);
  });

  it('names the file after the employee and month, safely', () => {
    expect(buildPayslipModel(source()).fileName).toBe(
      'Payslip-E001-Oct-2026.pdf',
    );
    const base = source();
    expect(
      buildPayslipModel(
        source({
          employee: { ...base.employee, employeeCode: '../EV IL/1' },
        }),
      ).fileName,
    ).toBe('Payslip-.._EV_IL_1-Oct-2026.pdf');
  });

  describe('year to date', () => {
    it('is left out when not supplied', () => {
      expect(buildPayslipModel(source()).ytd).toBeNull();
    });

    it('adds up every finalized month so far', () => {
      const model = buildPayslipModel(
        source({
          yearToDate: {
            label: 'Apr 2026 - Oct 2026',
            items: [
              {
                totalEarnings: 50000,
                totalDeductions: 2000,
                netSalary: 48000,
                tds: 0,
              },
              {
                totalEarnings: '60000.50',
                totalDeductions: '3000.25',
                netSalary: '57000.25',
                tds: '1500',
              },
              {
                totalEarnings: 50000,
                totalDeductions: 2000,
                netSalary: 48000,
                tds: 500.5,
              },
            ],
          },
        }),
      );
      expect(model.ytd).toEqual({
        label: 'Apr 2026 - Oct 2026',
        earnings: 160000.5,
        deductions: 7000.25,
        net: 153000.25,
        tds: 2000.5,
      });
    });
  });
});
