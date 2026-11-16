import {
  computeAnnualTax,
  computeTaxableIncome,
  monthlyTds,
} from './income-tax';
import { computeEsi, computePf, computeProfessionalTax } from './statutory';
import { ceilRupee, round2, roundRupee } from './money';

/**
 * Independent verification of payroll arithmetic. Every expected number below
 * was worked out by hand from the rule (slab tables, 12% / 8.33% / 0.5% PF
 * split, 0.75% / 3.25% ESI, ...) and NOT copied from the code's own output,
 * so a drift in the implementation shows up as a failure here.
 */

describe('income tax, new regime (FY2025-26 slabs)', () => {
  // slabs: 0-4L 0%, 4-8L 5%, 8-12L 10%, 12-16L 15%, 16-20L 20%, 20-24L 25%, >24L 30%; cess 4%
  it.each([
    [0, 0],
    [400_000, 0],
    [1_200_000, 0], // 20,000 + 40,000 = 60,000 tax, fully rebated (87A)
    [1_210_000, 10_400], // tax 61,500; marginal relief caps it at the 10,000 above 12L; +4% cess
    [1_500_000, 109_200], // 20,000 + 40,000 + 45,000 = 105,000; +4% cess
    [2_400_000, 312_000], // 20,000 + 40,000 + 60,000 + 80,000 + 100,000 = 300,000; +4%
    [6_000_000, 1_578_720], // 300,000 + 30% of 36L = 1,380,000; 10% surcharge; +4% cess
  ])('taxable income %i -> total tax %i', (income, expected) => {
    expect(computeAnnualTax(income, 'NEW').totalTax).toBe(expected);
  });

  it('never returns negative tax for negative or zero income', () => {
    expect(computeAnnualTax(-5_000, 'NEW').totalTax).toBe(0);
  });

  it('tax never decreases as income rises (no cliff that makes a raise lose money)', () => {
    let previous = 0;
    for (let income = 0; income <= 8_000_000; income += 25_000) {
      const { totalTax } = computeAnnualTax(income, 'NEW');
      expect(totalTax).toBeGreaterThanOrEqual(previous);
      previous = totalTax;
    }
  });

  it('a raise never costs more than the raise plus 4% cess (marginal relief around 12L and the surcharge steps)', () => {
    // Marginal relief caps tax + surcharge at the income above the threshold; cess is then added on top (10,000 -> 10,400).
    for (const around of [1_200_000, 5_000_000, 10_000_000, 20_000_000]) {
      const before = computeAnnualTax(around, 'NEW').totalTax;
      const after = computeAnnualTax(around + 10_000, 'NEW').totalTax;
      expect(after - before).toBeLessThanOrEqual(10_400);
    }
  });
});

describe('income tax, old regime', () => {
  it.each([
    [250_000, 0],
    [500_000, 0], // 12,500 tax fully rebated
    [1_000_000, 117_000], // 12,500 + 100,000 = 112,500; +4% cess
    [1_500_000, 273_000], // 12,500 + 100,000 + 30% of 5L = 262,500; +4% cess
  ])('taxable income %i -> total tax %i', (income, expected) => {
    expect(computeAnnualTax(income, 'OLD').totalTax).toBe(expected);
  });

  it('the old regime has no marginal relief: ₹1 above 5L loses the whole rebate (documented law)', () => {
    // 12,500.20 * 1.04 = 13,000.208 -> 13,000
    expect(computeAnnualTax(500_001, 'OLD').totalTax).toBe(13_000);
  });
});

describe('taxable income', () => {
  it('new regime: only the 75,000 standard deduction', () => {
    const r = computeTaxableIncome({
      regime: 'NEW',
      annualGross: 1_000_000,
      annualBasic: 500_000,
      annualHra: 200_000,
      annualEmployeePf: 60_000,
      annualProfessionalTax: 2_400,
      declaration: null,
    });
    expect(r).toEqual({
      exemptions: 0,
      deductions: 75_000,
      taxableIncome: 925_000,
    });
  });

  it('standard deduction never exceeds gross pay', () => {
    const r = computeTaxableIncome({
      regime: 'NEW',
      annualGross: 50_000,
      annualBasic: 25_000,
      annualHra: 10_000,
      annualEmployeePf: 0,
      annualProfessionalTax: 0,
      declaration: null,
    });
    expect(r.taxableIncome).toBe(0);
    expect(r.deductions).toBe(50_000);
  });

  it('old regime: HRA exemption is the least of HRA, rent - 10% basic, 40% basic; 80C is capped at 1.5L', () => {
    // basic 600,000 | HRA 240,000 | rent 300,000 -> min(240,000, 300,000-60,000=240,000, 240,000) = 240,000
    const r = computeTaxableIncome({
      regime: 'OLD',
      annualGross: 1_200_000,
      annualBasic: 600_000,
      annualHra: 240_000,
      annualEmployeePf: 72_000,
      annualProfessionalTax: 2_400,
      declaration: {
        rentPaid: 300_000,
        homeLoanInterest: 250_000,
        investments: 100_000,
        insurancePremium: 0,
        medicalInsurance: 40_000,
        otherDeductions: 0,
        otherExemptions: 0,
      },
    });
    // deductions: std 50,000 + PT 2,400 + 80C min(150,000, 72,000+100,000) 150,000 + 80D min(25,000, 40,000) 25,000 + 24(b) min(200,000, 250,000) 200,000
    expect(r.exemptions).toBe(240_000);
    expect(r.deductions).toBe(427_400);
    expect(r.taxableIncome).toBe(1_200_000 - 240_000 - 427_400);
  });

  it('old regime: no rent paid means no HRA exemption (never negative)', () => {
    const r = computeTaxableIncome({
      regime: 'OLD',
      annualGross: 600_000,
      annualBasic: 300_000,
      annualHra: 120_000,
      annualEmployeePf: 0,
      annualProfessionalTax: 0,
      declaration: {
        rentPaid: 0,
        homeLoanInterest: 0,
        investments: 0,
        insurancePremium: 0,
        medicalInsurance: 0,
        otherDeductions: 0,
        otherExemptions: 0,
      },
    });
    expect(r.exemptions).toBe(0);
  });
});

describe('monthly TDS', () => {
  it('spreads what is still owed over the months left, never negative, never divides by zero', () => {
    expect(monthlyTds(120_000, 0, 12)).toBe(10_000);
    expect(monthlyTds(120_000, 50_000, 7)).toBe(10_000);
    expect(monthlyTds(120_000, 130_000, 3)).toBe(0); // over-deducted: stop, do not refund through TDS
    expect(monthlyTds(1_000, 0, 0)).toBe(1_000);
  });
});

describe('provident fund', () => {
  const rule = {
    ruleVersion: 'v1',
    employeeRate: 12,
    employerRate: 12,
    wageCeiling: 15_000,
  };
  const amount = (
    list: ReturnType<typeof computePf>,
    side: string,
    sub: string,
  ) => list.find((c) => c.side === side && c.subType === sub)?.amount;

  it('above the ceiling: employee 1,800; employer EPS 1,250 (EPFO cap), EPF 550, EDLI 75', () => {
    const pf = computePf(30_000, rule);
    expect(amount(pf, 'EMPLOYEE', 'EPF')).toBe(1_800);
    expect(amount(pf, 'EMPLOYER', 'EPS')).toBe(1_250); // 15,000 x 8.33% = 1,249.50 -> 1,250
    expect(amount(pf, 'EMPLOYER', 'EPF')).toBe(550);
    expect(amount(pf, 'EMPLOYER', 'EDLI')).toBe(75);
  });

  it('below the ceiling: wage 12,000 -> employee 1,440; EPS 1,000; EPF 440; EDLI 60', () => {
    const pf = computePf(12_000, rule);
    expect(amount(pf, 'EMPLOYEE', 'EPF')).toBe(1_440);
    expect(amount(pf, 'EMPLOYER', 'EPS')).toBe(1_000); // 999.6 -> 1,000
    expect(amount(pf, 'EMPLOYER', 'EPF')).toBe(440);
    expect(amount(pf, 'EMPLOYER', 'EDLI')).toBe(60);
  });

  it("the employer's EPF + EPS always equals 12% of the wage base", () => {
    for (const wage of [1, 999, 7_777, 12_345, 15_000, 15_001, 99_999]) {
      const pf = computePf(wage, rule);
      const base = Math.min(wage, 15_000);
      expect(
        (amount(pf, 'EMPLOYER', 'EPF') ?? 0) +
          (amount(pf, 'EMPLOYER', 'EPS') ?? 0),
      ).toBe(Math.round(base * 0.12));
    }
  });

  it('no wage, no contribution', () => {
    expect(computePf(0, rule)).toEqual([]);
    expect(computePf(-100, rule)).toEqual([]);
  });

  it('without a ceiling the employee share follows the full wage, EPS stays capped at 15,000', () => {
    const pf = computePf(50_000, { ...rule, wageCeiling: null });
    expect(amount(pf, 'EMPLOYEE', 'EPF')).toBe(6_000);
    expect(amount(pf, 'EMPLOYER', 'EPS')).toBe(1_250);
    expect(amount(pf, 'EMPLOYER', 'EPF')).toBe(4_750);
  });
});

describe('ESI', () => {
  const rule = {
    ruleVersion: 'v1',
    employeeRate: 0.75,
    employerRate: 3.25,
    wageCeiling: 21_000,
  };
  const pair = (wage: number, gross: number) => {
    const list = computeEsi(wage, gross, rule);
    return [
      list.find((c) => c.side === 'EMPLOYEE')?.amount,
      list.find((c) => c.side === 'EMPLOYER')?.amount,
    ];
  };

  it('20,000 -> 150 / 650 (exact values are not pushed up by float noise)', () => {
    expect(pair(20_000, 20_000)).toEqual([150, 650]);
  });
  it('rounds up: 18,333 -> 137.4975 -> 138 and 595.8225 -> 596', () => {
    expect(pair(18_333, 18_333)).toEqual([138, 596]);
  });
  it('boundary: gross exactly 21,000 is covered, 21,001 is not', () => {
    expect(computeEsi(21_000, 21_000, rule)).toHaveLength(2);
    expect(computeEsi(21_000, 21_001, rule)).toEqual([]);
  });
  it('applies on the full monthly gross, not on the LOP-reduced pay', () => {
    // paid 15,000 after LOP but contractual gross 25,000 -> not eligible
    expect(computeEsi(15_000, 25_000, rule)).toEqual([]);
  });
  it('no ESI wage -> nothing', () => {
    expect(computeEsi(0, 10_000, rule)).toEqual([]);
  });
});

describe('professional tax', () => {
  const slab = (frequency: string) => ({
    ruleId: 'r1',
    stateCode: 'TN',
    minimumSalary: 21_000,
    maximumSalary: 30_000,
    taxAmount: 200,
    frequency,
  });
  it('monthly slab applies every month inside its salary band, inclusive of both ends', () => {
    expect(computeProfessionalTax(21_000, 5, slab('MONTHLY'))[0].amount).toBe(
      200,
    );
    expect(computeProfessionalTax(30_000, 5, slab('MONTHLY'))[0].amount).toBe(
      200,
    );
    expect(computeProfessionalTax(20_999, 5, slab('MONTHLY'))).toEqual([]);
    expect(computeProfessionalTax(30_001, 5, slab('MONTHLY'))).toEqual([]);
  });
  it('half-yearly is collected only in September and March; yearly only in March', () => {
    const months = (f: string) =>
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(
        (m) => computeProfessionalTax(25_000, m, slab(f)).length > 0,
      );
    expect(months('HALF_YEARLY')).toEqual([3, 9]);
    expect(months('YEARLY')).toEqual([3]);
    expect(months('MONTHLY')).toHaveLength(12);
  });
  it('no slab -> no tax', () => {
    expect(computeProfessionalTax(25_000, 5, null)).toEqual([]);
  });
});

describe('money rounding', () => {
  it('round2 handles classic float traps', () => {
    expect(round2(1.005)).toBe(1.01);
    expect(round2(2.675)).toBe(2.68);
    expect(round2(0.1 + 0.2)).toBe(0.3);
    expect(round2(1234.565)).toBe(1234.57);
  });
  it('ceilRupee rounds up only a real fraction', () => {
    expect(ceilRupee(150.00000000000003)).toBe(150);
    expect(ceilRupee(150.01)).toBe(151);
  });
  it('roundRupee: nearest, halves up', () => {
    expect(roundRupee(1249.5)).toBe(1250);
    expect(roundRupee(1249.49)).toBe(1249);
  });
});
