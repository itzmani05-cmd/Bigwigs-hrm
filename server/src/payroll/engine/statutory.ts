import type {
  ContributionSide,
  StatutoryType,
} from '../../../generated/prisma/client';
import { ceilRupee, round2, roundRupee } from './money';

/** EPS and EDLI are always computed on wages capped at this statutory ceiling. */
export const EPS_WAGE_CEILING = 15000;
export const EPS_RATE = 8.33;
export const EDLI_RATE = 0.5;

export interface RateRule {
  ruleVersion: string;
  employeeRate: number | null;
  employerRate: number | null;
  wageCeiling: number | null;
}

export interface ProfessionalTaxSlab {
  ruleId: string;
  stateCode: string;
  minimumSalary: number;
  maximumSalary: number | null;
  taxAmount: number;
  frequency: string;
}

export interface ContributionDraft {
  type: StatutoryType;
  side: ContributionSide;
  subType: string | null;
  wageBase: number;
  rate: number;
  amount: number;
  ruleVersion: string | null;
  calculationDescription: string;
}

/**
 * Employee PF on PF wages (capped at the rule's wage ceiling, if any).
 * The employer's share is split the way EPFO books it: EPS (8.33% of wages up
 * to ₹15,000) goes to the pension scheme and the rest to EPF; EDLI is an
 * additional employer charge.
 */
export function computePf(pfWage: number, rule: RateRule): ContributionDraft[] {
  if (pfWage <= 0) return [];
  const wageBase = round2(
    rule.wageCeiling ? Math.min(pfWage, rule.wageCeiling) : pfWage,
  );
  const pensionWage = Math.min(pfWage, EPS_WAGE_CEILING);
  const contributions: ContributionDraft[] = [];

  const employeeRate = rule.employeeRate ?? 0;
  if (employeeRate > 0) {
    contributions.push({
      type: 'PF',
      side: 'EMPLOYEE',
      subType: 'EPF',
      wageBase,
      rate: employeeRate,
      amount: roundRupee((wageBase * employeeRate) / 100),
      ruleVersion: rule.ruleVersion,
      calculationDescription: `${employeeRate}% of PF wage ${wageBase}`,
    });
  }

  const employerRate = rule.employerRate ?? 0;
  if (employerRate > 0) {
    const employerShare = roundRupee((wageBase * employerRate) / 100);
    const eps = Math.min(
      roundRupee((pensionWage * EPS_RATE) / 100),
      employerShare,
    );
    contributions.push(
      {
        type: 'PF',
        side: 'EMPLOYER',
        subType: 'EPF',
        wageBase,
        rate: round2(employerRate - EPS_RATE),
        amount: employerShare - eps,
        ruleVersion: rule.ruleVersion,
        calculationDescription: `${employerRate}% of PF wage ${wageBase}, less EPS`,
      },
      {
        type: 'PF',
        side: 'EMPLOYER',
        subType: 'EPS',
        wageBase: round2(pensionWage),
        rate: EPS_RATE,
        amount: eps,
        ruleVersion: rule.ruleVersion,
        calculationDescription: `${EPS_RATE}% of pension wage ${round2(pensionWage)}`,
      },
      {
        type: 'PF',
        side: 'EMPLOYER',
        subType: 'EDLI',
        wageBase: round2(pensionWage),
        rate: EDLI_RATE,
        amount: roundRupee((pensionWage * EDLI_RATE) / 100),
        ruleVersion: rule.ruleVersion,
        calculationDescription: `${EDLI_RATE}% of wage ${round2(pensionWage)}`,
      },
    );
  }
  return contributions;
}

/**
 * ESI applies only while the employee's full monthly gross is within the
 * rule's wage ceiling (₹21,000 today). Contributions are rounded up.
 */
export function computeEsi(
  esiWage: number,
  monthlyGross: number,
  rule: RateRule,
): ContributionDraft[] {
  if (esiWage <= 0) return [];
  if (rule.wageCeiling !== null && monthlyGross > rule.wageCeiling) return [];
  const wageBase = round2(esiWage);
  const contributions: ContributionDraft[] = [];
  for (const [side, rate] of [
    ['EMPLOYEE', rule.employeeRate],
    ['EMPLOYER', rule.employerRate],
  ] as const) {
    if (!rate) continue;
    contributions.push({
      type: 'ESI',
      side,
      subType: null,
      wageBase,
      rate,
      amount: ceilRupee((wageBase * rate) / 100),
      ruleVersion: rule.ruleVersion,
      calculationDescription: `${rate}% of ESI wage ${wageBase}`,
    });
  }
  return contributions;
}

/** Months a non-monthly PT slab is collected in: half-yearly in Sep and Mar, yearly in Mar. */
const PT_COLLECTION_MONTHS: Record<string, number[]> = {
  HALF_YEARLY: [9, 3],
  YEARLY: [3],
  ANNUAL: [3],
};

export function computeProfessionalTax(
  ptWage: number,
  month: number,
  slab: ProfessionalTaxSlab | null,
): ContributionDraft[] {
  if (!slab || ptWage <= 0) return [];
  if (ptWage < slab.minimumSalary) return [];
  if (slab.maximumSalary !== null && ptWage > slab.maximumSalary) return [];
  const frequency = slab.frequency.toUpperCase();
  const months = PT_COLLECTION_MONTHS[frequency];
  if (months && !months.includes(month)) return [];
  return [
    {
      type: 'PROFESSIONAL_TAX',
      side: 'EMPLOYEE',
      subType: slab.stateCode,
      wageBase: round2(ptWage),
      rate: 0,
      amount: roundRupee(slab.taxAmount),
      ruleVersion: slab.ruleId,
      calculationDescription: `${slab.stateCode} slab ${slab.minimumSalary}–${slab.maximumSalary ?? '∞'} (${frequency.toLowerCase()})`,
    },
  ];
}

/** Matches an employee's free-text state against a PT rule's state code or authority name. */
export const stateMatches = (
  employeeState: string | null | undefined,
  rule: { stateCode: string; authorityName: string | null },
) => {
  const state = employeeState?.trim().toLowerCase();
  if (!state) return false;
  return (
    state === rule.stateCode.trim().toLowerCase() ||
    (rule.authorityName ?? '').toLowerCase().includes(state)
  );
};
