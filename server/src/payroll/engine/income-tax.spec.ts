import {
  computeAnnualTax,
  computeTaxableIncome,
  monthlyTds,
} from './income-tax';

describe('computeAnnualTax', () => {
  it('fully rebates new-regime income up to 12 lakh', () => {
    const tax = computeAnnualTax(1200000, 'NEW');
    expect(tax.taxBeforeRebate).toBe(60000);
    expect(tax.rebate).toBe(60000);
    expect(tax.totalTax).toBe(0);
  });

  it('applies marginal relief just above the new-regime rebate limit', () => {
    // Slab tax on 12.1L is 61,500; relief caps it at the 10,000 earned above 12L.
    const tax = computeAnnualTax(1210000, 'NEW');
    expect(tax.taxBeforeRebate).toBe(61500);
    expect(tax.totalTax).toBe(10400);
  });

  it('computes new-regime slabs with cess', () => {
    // 20L: 0 + 20k + 40k + 60k + 80k = 2,00,000; +4% cess.
    expect(computeAnnualTax(2000000, 'NEW').totalTax).toBe(208000);
  });

  it('computes old-regime slabs and the 87A rebate', () => {
    expect(computeAnnualTax(500000, 'OLD').totalTax).toBe(0);
    // 10L: 12,500 + 1,00,000 = 1,12,500; +4% cess.
    expect(computeAnnualTax(1000000, 'OLD').totalTax).toBe(117000);
  });

  it('adds surcharge above 50 lakh with marginal relief', () => {
    const atThreshold = computeAnnualTax(5000000, 'NEW');
    expect(atThreshold.surcharge).toBe(0);
    const justAbove = computeAnnualTax(5010000, 'NEW');
    // Without relief the surcharge would be ~1.3L; relief limits it to 10k minus the extra slab tax.
    expect(justAbove.surcharge).toBe(7000);
  });
});

describe('computeTaxableIncome', () => {
  const salary = {
    annualGross: 1200000,
    annualBasic: 600000,
    annualHra: 240000,
    annualEmployeePf: 21600,
    annualProfessionalTax: 2496,
  };

  it('allows only the standard deduction under the new regime', () => {
    expect(
      computeTaxableIncome({ ...salary, regime: 'NEW', declaration: null }),
    ).toEqual({ exemptions: 0, deductions: 75000, taxableIncome: 1125000 });
  });

  it('applies HRA, 80C, 80D, 24(b) and PT under the old regime, with caps', () => {
    const result = computeTaxableIncome({
      ...salary,
      regime: 'OLD',
      declaration: {
        rentPaid: 180000,
        homeLoanInterest: 300000,
        investments: 150000,
        insurancePremium: 0,
        medicalInsurance: 30000,
        otherDeductions: 0,
        otherExemptions: 0,
      },
    });
    // HRA: min(2.4L, 1.8L - 60k, 2.4L) = 1.2L
    expect(result.exemptions).toBe(120000);
    // 50k std + 2,496 PT + 1.5L 80C + 25k 80D + 2L 24(b)
    expect(result.deductions).toBe(427496);
    expect(result.taxableIncome).toBe(652504);
  });
});

describe('monthlyTds', () => {
  it('spreads the remaining tax over the months left', () => {
    expect(monthlyTds(120000, 30000, 9)).toBe(10000);
    expect(monthlyTds(1000, 5000, 3)).toBe(0);
    expect(monthlyTds(1000, 0, 0)).toBe(1000);
  });
});
