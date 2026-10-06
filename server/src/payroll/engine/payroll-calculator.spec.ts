import {
  calculatePayrollItem,
  type CalculatorComponent,
  type CalculatorInput,
} from './payroll-calculator';
import { payrollPeriod } from './period';
import { SalaryRuleError } from './salary-components';

const component = (
  overrides: Partial<CalculatorComponent>,
): CalculatorComponent => ({
  componentId: overrides.code ?? 'x',
  code: 'X',
  name: overrides.code ?? 'X',
  type: 'EARNING',
  calculation: 'FIXED',
  baseComponentId: null,
  fixedAmount: null,
  percentage: null,
  displayOrder: 0,
  taxable: true,
  pfApplicable: false,
  esiApplicable: true,
  professionalTaxable: true,
  lopApplicable: true,
  isRecurring: true,
  ...overrides,
});

const standardComponents = [
  component({
    code: 'BASIC',
    calculation: 'PERCENTAGE_OF_GROSS',
    percentage: 50,
    pfApplicable: true,
    displayOrder: 1,
  }),
  component({
    code: 'HRA',
    calculation: 'PERCENTAGE_OF_BASIC',
    percentage: 40,
    displayOrder: 2,
  }),
  component({
    code: 'CONV',
    calculation: 'FIXED',
    fixedAmount: 1600,
    displayOrder: 3,
  }),
  component({ code: 'SPA', calculation: 'BALANCE', displayOrder: 4 }),
];

const input = (overrides: Partial<CalculatorInput> = {}): CalculatorInput => ({
  ledger: {
    period: payrollPeriod(9, 2026),
    method: 'CALENDAR_DAYS',
    joiningDate: '2024-01-01',
    exitDate: null,
    holidays: new Set(),
    attendance: [],
    leaves: [],
  },
  salary: { monthlyGross: 50000, components: standardComponents },
  adjustments: [],
  overtimeAmount: 0,
  statutory: {
    pf: {
      ruleVersion: 'EPF',
      employeeRate: 12,
      employerRate: 12,
      wageCeiling: 15000,
    },
    esi: {
      ruleVersion: 'ESI',
      employeeRate: 0.75,
      employerRate: 3.25,
      wageCeiling: 21000,
    },
    professionalTax: null,
    tdsEnabled: true,
  },
  tax: {
    regime: 'NEW',
    declaration: null,
    ytdTaxableIncome: 0,
    ytdTds: 0,
    monthsLeftIncludingCurrent: 7,
  },
  ...overrides,
});

describe('calculatePayrollItem', () => {
  it('pays the full structure with PF and no ESI above the ESI ceiling', () => {
    const result = calculatePayrollItem(input());
    expect(result.grossEarnings).toBe(50000);
    expect(result.pfWage).toBe(25000);
    expect(result.contributions.some((c) => c.type === 'ESI')).toBe(false);
    // 1,800 employee PF; no TDS (projected income is under the rebate limit).
    expect(result.tdsAmount).toBe(0);
    expect(result.totalDeductions).toBe(1800);
    expect(result.netSalary).toBe(48200);
    // Employer: 550 EPF + 1,250 EPS + 75 EDLI.
    expect(result.totalEmployerContributions).toBe(1875);
    expect(result.employerCost).toBe(51875);
  });

  it('prorates LOP-applicable components by paid days', () => {
    const ledger = {
      ...input().ledger,
      attendance: [
        { id: 'a1', date: '2026-09-01', status: 'ABSENT' as const },
        { id: 'a2', date: '2026-09-02', status: 'ABSENT' as const },
      ],
    };
    const result = calculatePayrollItem(input({ ledger }));
    expect(result.ledger.paidDays).toBe(28);
    const amount = (code: string) =>
      result.lines.find((line) => line.code === code)!.amount;
    expect(amount('BASIC')).toBe(23333.33);
    expect(amount('SPA')).toBe(12506.67);
    expect(result.grossEarnings).toBe(46666.66);
    expect(result.lopAmount).toBe(3333.34);
    expect(result.lopBaseAmount).toBe(50000);
  });

  it('deducts ESI when gross is within the ceiling', () => {
    const result = calculatePayrollItem(
      input({
        salary: { monthlyGross: 20000, components: standardComponents },
      }),
    );
    const esi = result.contributions.filter((c) => c.type === 'ESI');
    expect(esi.map((c) => c.amount)).toEqual([150, 650]);
    expect(result.lines.find((l) => l.code === 'ESI_EMP')!.amount).toBe(150);
  });

  it('projects annual income and spreads TDS over the remaining months', () => {
    const result = calculatePayrollItem(
      input({
        ledger: { ...input().ledger, period: payrollPeriod(4, 2026) },
        salary: { monthlyGross: 200000, components: standardComponents },
        statutory: { ...input().statutory, pf: null, esi: null },
        tax: { ...input().tax, monthsLeftIncludingCurrent: 12 },
      }),
    );
    expect(result.tax!.annualGross).toBe(2400000);
    expect(result.tax!.taxableIncome).toBe(2325000);
    expect(result.tax!.totalTax).toBe(292500);
    expect(result.tdsAmount).toBe(24375);
    expect(result.netSalary).toBe(175625);
  });

  it('applies adjustments to earnings, deductions and taxable income', () => {
    const result = calculatePayrollItem(
      input({
        adjustments: [
          {
            type: 'BONUS',
            name: 'Diwali bonus',
            amount: 5000,
            isEarning: true,
            taxable: true,
          },
          {
            type: 'RECOVERY',
            name: 'Advance',
            amount: 2000,
            isEarning: false,
            taxable: false,
          },
        ],
      }),
    );
    expect(result.totalEarnings).toBe(55000);
    expect(result.taxableIncome).toBe(55000);
    expect(result.totalDeductions).toBe(3800);
    expect(result.netSalary).toBe(51200);
  });

  it('refuses to produce a negative net salary', () => {
    expect(() =>
      calculatePayrollItem(
        input({
          adjustments: [
            {
              type: 'RECOVERY',
              name: 'Loan',
              amount: 60000,
              isEarning: false,
              taxable: false,
            },
          ],
        }),
      ),
    ).toThrow(SalaryRuleError);
  });
});
