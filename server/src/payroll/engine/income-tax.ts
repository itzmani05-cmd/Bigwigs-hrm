import type { TaxRegime } from '../../../generated/prisma/client';
import { round2, roundRupee } from './money';

/**
 * Income-tax rules for salaried individuals below 60, as of the Finance Act
 * 2025 (FY 2025-26 onwards). Slabs change with each Budget, so they live here
 * in one place and every computation records TAX_RULE_VERSION.
 */
export const TAX_RULE_VERSION = 'IT-FY2025-26';

type Slab = [upTo: number, ratePct: number];

const SLABS: Record<TaxRegime, Slab[]> = {
  NEW: [
    [400000, 0],
    [800000, 5],
    [1200000, 10],
    [1600000, 15],
    [2000000, 20],
    [2400000, 25],
    [Infinity, 30],
  ],
  OLD: [
    [250000, 0],
    [500000, 5],
    [1000000, 20],
    [Infinity, 30],
  ],
};

const STANDARD_DEDUCTION: Record<TaxRegime, number> = {
  NEW: 75000,
  OLD: 50000,
};

/** Section 87A: full rebate up to this taxable income (capped at `max`). */
const REBATE: Record<TaxRegime, { incomeLimit: number; max: number }> = {
  NEW: { incomeLimit: 1200000, max: 60000 },
  OLD: { incomeLimit: 500000, max: 12500 },
};

const SURCHARGE: Record<TaxRegime, Slab[]> = {
  NEW: [
    [5000000, 10],
    [10000000, 15],
    [20000000, 25],
  ],
  OLD: [
    [5000000, 10],
    [10000000, 15],
    [20000000, 25],
    [50000000, 37],
  ],
};

const CESS_RATE = 4;

// Old-regime caps.
const SECTION_80C_CAP = 150000;
const SECTION_80D_CAP = 25000;
const SECTION_24B_CAP = 200000;
const PROFESSIONAL_TAX_CAP = 2500;
/** Non-metro HRA cap; the 50% metro rate isn't knowable from employee data. */
const HRA_BASIC_SHARE = 0.4;

const slabTax = (income: number, regime: TaxRegime) => {
  let tax = 0;
  let lower = 0;
  for (const [upTo, rate] of SLABS[regime]) {
    if (income <= lower) break;
    tax += ((Math.min(income, upTo) - lower) * rate) / 100;
    lower = upTo;
  }
  return tax;
};

export interface AnnualTax {
  taxBeforeRebate: number;
  rebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
}

export function computeAnnualTax(
  taxableIncome: number,
  regime: TaxRegime,
): AnnualTax {
  const income = Math.max(0, taxableIncome);
  const tax = slabTax(income, regime);

  const { incomeLimit, max } = REBATE[regime];
  let rebate = 0;
  if (income <= incomeLimit) {
    rebate = Math.min(tax, max);
  } else if (regime === 'NEW' && tax > income - incomeLimit) {
    // Marginal relief: tax can't exceed the income earned above the limit.
    rebate = tax - (income - incomeLimit);
  }
  const afterRebate = tax - rebate;

  let surcharge = 0;
  const bands = SURCHARGE[regime];
  const bandIndex = bands.findLastIndex(([threshold]) => income > threshold);
  if (bandIndex >= 0) {
    const [threshold, rate] = bands[bandIndex];
    const previousRate = bandIndex > 0 ? bands[bandIndex - 1][1] : 0;
    surcharge = (afterRebate * rate) / 100;
    // Marginal relief: crossing a threshold can't cost more than the extra income.
    const ceiling =
      slabTax(threshold, regime) * (1 + previousRate / 100) +
      (income - threshold);
    if (afterRebate + surcharge > ceiling) {
      surcharge = Math.max(0, ceiling - afterRebate);
    }
  }

  const cess = ((afterRebate + surcharge) * CESS_RATE) / 100;
  return {
    taxBeforeRebate: round2(tax),
    rebate: round2(rebate),
    surcharge: round2(surcharge),
    cess: round2(cess),
    totalTax: roundRupee(afterRebate + surcharge + cess),
  };
}

export interface DeclarationAmounts {
  rentPaid: number;
  homeLoanInterest: number;
  investments: number;
  insurancePremium: number;
  medicalInsurance: number;
  otherDeductions: number;
  otherExemptions: number;
}

export interface TaxableIncomeInput {
  regime: TaxRegime;
  annualGross: number;
  annualBasic: number;
  annualHra: number;
  annualEmployeePf: number;
  annualProfessionalTax: number;
  /** Only used under the old regime; the new regime allows none of these. */
  declaration: DeclarationAmounts | null;
}

export interface TaxableIncome {
  exemptions: number;
  deductions: number;
  taxableIncome: number;
}

export function computeTaxableIncome(input: TaxableIncomeInput): TaxableIncome {
  const standard = Math.min(
    STANDARD_DEDUCTION[input.regime],
    input.annualGross,
  );
  if (input.regime === 'NEW') {
    return {
      exemptions: 0,
      deductions: round2(standard),
      taxableIncome: round2(Math.max(0, input.annualGross - standard)),
    };
  }

  const d = input.declaration;
  const hraExemption = d
    ? Math.max(
        0,
        Math.min(
          input.annualHra,
          d.rentPaid - 0.1 * input.annualBasic,
          HRA_BASIC_SHARE * input.annualBasic,
        ),
      )
    : 0;
  const exemptions = hraExemption + (d?.otherExemptions ?? 0);

  const deductions =
    standard +
    Math.min(input.annualProfessionalTax, PROFESSIONAL_TAX_CAP) +
    Math.min(
      SECTION_80C_CAP,
      input.annualEmployeePf +
        (d?.investments ?? 0) +
        (d?.insurancePremium ?? 0),
    ) +
    Math.min(SECTION_80D_CAP, d?.medicalInsurance ?? 0) +
    Math.min(SECTION_24B_CAP, d?.homeLoanInterest ?? 0) +
    (d?.otherDeductions ?? 0);

  return {
    exemptions: round2(exemptions),
    deductions: round2(deductions),
    taxableIncome: round2(
      Math.max(0, input.annualGross - exemptions - deductions),
    ),
  };
}

/** Spreads the tax still owed for the year evenly over the months left, this one included. */
export const monthlyTds = (
  totalTax: number,
  alreadyDeducted: number,
  monthsLeftIncludingCurrent: number,
) =>
  roundRupee(
    Math.max(0, totalTax - alreadyDeducted) /
      Math.max(1, monthsLeftIncludingCurrent),
  );
