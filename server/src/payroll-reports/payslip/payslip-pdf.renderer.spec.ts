import { pdfPageCount, pdfText } from '../../../test/helpers/pdf-text';
import { buildPayslipModel, type PayslipModel } from './payslip-model';
import { renderPayslipPdf } from './payslip-pdf.renderer';

const line = (type: string, name: string, amount: number) => ({
  type,
  amount,
  component: { name },
});

const model = (over: Partial<PayslipModel> = {}): PayslipModel => ({
  ...buildPayslipModel({
    company: {
      name: 'BigWigs Technologies',
      addressLines: ['4th Floor, Tech Park', 'Bengaluru 560103'],
      email: 'hr@bigwigs.example',
    },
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
      paidDays: 30,
      lopDays: 1,
      totalEarnings: 55000,
      totalDeductions: 2000,
      netSalary: 53000,
    },
    lines: [
      line('EARNING', 'Basic Salary', 50000),
      line('DEDUCTION', 'Provident Fund (Employee)', 1800),
      line('DEDUCTION', 'Professional Tax', 200),
      line('EMPLOYER_CONTRIBUTION', 'Provident Fund (Employer)', 1875),
    ],
    adjustments: [
      {
        name: 'Diwali bonus',
        amount: 5000,
        isEarning: true,
        status: 'APPLIED',
      },
    ],
    yearToDate: {
      label: 'Apr 2026 - Oct 2026',
      items: [
        {
          totalEarnings: 55000,
          totalDeductions: 2000,
          netSalary: 53000,
          tds: 1200,
        },
      ],
    },
  }),
  ...over,
});

// Uncompressed so the printed text can be read back out of the file.
const render = async (m: PayslipModel) =>
  pdfText(await renderPayslipPdf(m, { compress: false }));
const pages = async (m: PayslipModel) =>
  pdfPageCount(await renderPayslipPdf(m, { compress: false }));

describe('renderPayslipPdf', () => {
  it('produces a real PDF file', async () => {
    const buffer = await renderPayslipPdf(model());
    expect(buffer.subarray(0, 5).toString()).toBe('%PDF-');
    expect(buffer.subarray(-8).toString()).toContain('%%EOF');
    expect(buffer.length).toBeGreaterThan(1000);
  });

  it('fits a normal payslip on one page', async () => {
    expect(await pages(model())).toBe(1);
  });

  it('prints the company, the employee and the pay period', async () => {
    const pdf = await render(model());
    for (const text of [
      'BigWigs Technologies',
      'Bengaluru 560103',
      'PAYSLIP',
      'PS-202610-E001',
      'Aarav Mehta',
      'E001',
      'Engineering',
      '01 Oct 2026 - 31 Oct 2026',
      '30 of 31',
      'HDFC Bank, A/C XXXX6789',
    ]) {
      expect(pdf).toContain(text);
    }
  });

  it('prints only the masked PAN, never the full number', async () => {
    const pdf = await render(model());
    expect(pdf).toContain('XXXXXX234F');
    expect(pdf).not.toContain('ABCDE1234F');
  });

  it('prints every earning and deduction with Indian-style amounts', async () => {
    const pdf = await render(model());
    for (const text of [
      'Basic Salary',
      'Rs. 50,000.00',
      'Diwali bonus',
      'Rs. 5,000.00',
      'Provident Fund (Employee)',
      'Rs. 1,800.00',
      'Professional Tax',
      'Rs. 200.00',
      'Total earnings',
      'Rs. 55,000.00',
      'Total deductions',
      'Rs. 2,000.00',
    ]) {
      expect(pdf).toContain(text);
    }
  });

  it('prints the net pay in figures and in words', async () => {
    const pdf = await render(model());
    expect(pdf).toContain('NET PAY');
    expect(pdf).toContain('Rs. 53,000.00');
    expect(pdf).toContain('Rupees Fifty Three Thousand Only');
  });

  it('prints the year to date and the employer share', async () => {
    const pdf = await render(model());
    expect(pdf).toContain('Year to date');
    expect(pdf).toContain('Apr 2026 - Oct 2026');
    expect(pdf).toContain('Income tax (TDS)');
    expect(pdf).toContain('Rs. 1,200.00');
    expect(pdf).toContain('Employer contributions');
    expect(pdf).toContain('Provident Fund (Employer) Rs. 1,875.00');
  });

  it('leaves out sections that do not apply', async () => {
    const pdf = await render(
      model({
        ytd: null,
        employerContributions: [],
        employee: { ...model().employee, pan: null, bank: null },
      }),
    );
    expect(pdf).not.toContain('Year to date');
    expect(pdf).not.toContain('Employer contributions');
    expect(pdf).not.toContain('XXXXXX234F');
    expect(pdf).not.toContain('HDFC');
  });

  it('only mentions loss of pay when there was some', async () => {
    expect(await render(model())).toContain('1 day(s)');
    const none = await render(
      model({ days: { calendar: 31, paid: 31, lop: 0 } }),
    );
    expect(none).not.toContain('Loss of pay');
  });

  it('flags a payslip that has not been published to the employee', async () => {
    expect(await render(model())).not.toContain('NOT YET PUBLISHED');
    expect(await render(model({ published: false }))).toContain(
      'NOT YET PUBLISHED TO EMPLOYEE',
    );
  });

  it('says it is computer generated', async () => {
    expect(await render(model())).toContain('computer-generated payslip');
  });

  it('copes with an empty payslip', async () => {
    const empty = model({
      earnings: [],
      deductions: [],
      totalEarnings: 0,
      totalDeductions: 0,
      netPay: 0,
      netPayInWords: 'Rupees Zero Only',
    });
    expect(await pages(empty)).toBe(1);
    expect(await render(empty)).toContain('Rs. 0.00');
  });

  it('flows onto more pages instead of running off the page when there are very many lines', async () => {
    const many = Array.from({ length: 80 }, (_, i) => ({
      label: `Allowance number ${i + 1}`,
      amount: 100 + i,
    }));
    const big = model({ earnings: many, deductions: many.slice(0, 40) });
    const pdf = await render(big);
    expect(await pages(big)).toBeGreaterThan(1);
    // The last line made it onto a page, and so did the net pay box.
    expect(pdf).toContain('Allowance number 80');
    expect(pdf).toContain('NET PAY');
  });

  it('wraps a very long label rather than overlapping the amount column', async () => {
    const long = model({
      earnings: [
        { label: 'An extremely long allowance name '.repeat(6), amount: 1 },
      ],
    });
    expect(await pages(long)).toBe(1);
    expect(await render(long)).toContain('Rs. 1.00');
  });
});
