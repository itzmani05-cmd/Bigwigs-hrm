import type {
  PayrollAdjustmentType,
  PayrollLineType,
  TaxRegime,
} from '../../../generated/prisma/client';
import {
  computeAnnualTax,
  computeTaxableIncome,
  monthlyTds,
  TAX_RULE_VERSION,
  type DeclarationAmounts,
} from './income-tax';
import { buildDayLedger, type DayLedger, type LedgerInput } from './lop';
import { round2, sum } from './money';
import {
  BASIC_CODE,
  resolveComponentAmounts,
  SalaryRuleError,
  type ComponentRule,
} from './salary-components';
import {
  computeEsi,
  computePf,
  computeProfessionalTax,
  type ContributionDraft,
  type ProfessionalTaxSlab,
  type RateRule,
} from './statutory';

/**
 * Components the engine itself writes lines for. They're computed from
 * statutory rules (or overtime records), never from a structure's rules.
 */
export const STATUTORY_CODES = {
  PF_EMPLOYEE: 'PF_EMP',
  PF_EMPLOYER: 'PF_ER',
  ESI_EMPLOYEE: 'ESI_EMP',
  ESI_EMPLOYER: 'ESI_ER',
  PROFESSIONAL_TAX: 'PT',
  TDS: 'TDS',
  OVERTIME: 'OT',
} as const;
export const RESERVED_COMPONENT_CODES: string[] =
  Object.values(STATUTORY_CODES);
export const HRA_CODE = 'HRA';

export interface CalculatorComponent extends ComponentRule {
  taxable: boolean;
  pfApplicable: boolean;
  esiApplicable: boolean;
  professionalTaxable: boolean;
  lopApplicable: boolean;
  isRecurring: boolean;
}

export interface AdjustmentInput {
  type: PayrollAdjustmentType;
  name: string;
  amount: number;
  isEarning: boolean;
  taxable: boolean;
}

export interface CalculatorInput {
  ledger: LedgerInput;
  salary: { monthlyGross: number; components: CalculatorComponent[] };
  adjustments: AdjustmentInput[];
  overtimeAmount: number;
  statutory: {
    pf: RateRule | null;
    esi: RateRule | null;
    professionalTax: ProfessionalTaxSlab | null;
    /** TDS is only deducted while an active TDS statutory rule exists. */
    tdsEnabled: boolean;
  };
  tax: {
    regime: TaxRegime;
    declaration: DeclarationAmounts | null;
    /** Taxable income already paid in earlier months of this financial year. */
    ytdTaxableIncome: number;
    ytdTds: number;
    monthsLeftIncludingCurrent: number;
  };
}

export interface LineDraft {
  /** SalaryComponent code; resolved to an id when persisted. */
  code: string;
  componentId: string | null;
  type: PayrollLineType;
  quantity: number | null;
  rate: number | null;
  baseAmount: number | null;
  amount: number;
  description: string;
  displayOrder: number;
}

export interface TaxDraft {
  regime: TaxRegime;
  annualGross: number;
  exemptions: number;
  deductions: number;
  taxableIncome: number;
  taxBeforeRebate: number;
  rebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  taxAlreadyDeducted: number;
  remainingTax: number;
  monthlyTds: number;
  ruleVersion: string;
}

export interface CalculationResult {
  ledger: DayLedger;
  lines: LineDraft[];
  contributions: ContributionDraft[];
  tax: TaxDraft | null;
  tdsAmount: number;
  lopBaseAmount: number;
  lopDailyRate: number;
  lopAmount: number;
  grossEarnings: number;
  totalEarnings: number;
  totalDeductions: number;
  totalEmployerContributions: number;
  netSalary: number;
  employerCost: number;
  pfWage: number;
  esiWage: number;
  taxableIncome: number;
}

const isEarningType = (type: string) =>
  type === 'EARNING' || type === 'REIMBURSEMENT';

const describeRule = (rule: ComponentRule, baseName?: string) => {
  switch (rule.calculation) {
    case 'PERCENTAGE_OF_GROSS':
      return `${rule.percentage}% of gross`;
    case 'PERCENTAGE_OF_BASIC':
      return `${rule.percentage}% of basic`;
    case 'PERCENTAGE_OF_COMPONENT':
      return `${rule.percentage}% of ${baseName ?? 'base component'}`;
    case 'BALANCE':
      return 'Balance of gross';
    case 'MANUAL':
      return 'Manual amount';
    default:
      return 'Fixed amount';
  }
};

const ptAnnualMultiplier = (frequency: string) => {
  const f = frequency.toUpperCase();
  if (f === 'HALF_YEARLY') return 2;
  if (f === 'YEARLY' || f === 'ANNUAL') return 1;
  return 12;
};

/** Calculates one employee's pay for one month. Pure: all data comes in, nothing is persisted. */
export function calculatePayrollItem(
  input: CalculatorInput,
): CalculationResult {
  const ledger = buildDayLedger(input.ledger);
  const { components, monthlyGross } = input.salary;
  const fullAmounts = resolveComponentAmounts(monthlyGross, components);
  const basis = Math.max(ledger.basisDays, 1);
  const payFactor = ledger.paidDays / basis;
  const nameById = new Map(components.map((c) => [c.componentId, c.name]));

  const lines: LineDraft[] = [];
  let lopBaseAmount = 0;
  let lopAmount = 0;
  let pfWage = 0;
  let esiWage = 0;
  let ptWage = 0;
  let monthTaxable = 0;
  let fullMonthRecurringTaxable = 0;

  const ordered = [...components].sort(
    (a, b) => a.displayOrder - b.displayOrder || a.code.localeCompare(b.code),
  );
  for (const component of ordered) {
    const full = fullAmounts.get(component.componentId) ?? 0;
    const prorate = component.lopApplicable && ledger.lopDays > 0;
    const amount = prorate ? round2(full * payFactor) : full;
    const earning = isEarningType(component.type);

    if (earning && component.lopApplicable) {
      lopBaseAmount += full;
      lopAmount += full - amount;
    }
    if (earning) {
      if (component.pfApplicable) pfWage += amount;
      if (component.esiApplicable) esiWage += amount;
      if (component.professionalTaxable) ptWage += amount;
      if (component.taxable) {
        monthTaxable += amount;
        if (component.isRecurring) fullMonthRecurringTaxable += full;
      }
    }
    if (amount === 0 && component.calculation === 'MANUAL') continue;

    const rule = describeRule(
      component,
      component.baseComponentId
        ? nameById.get(component.baseComponentId)
        : undefined,
    );
    lines.push({
      code: component.code,
      componentId: component.componentId,
      type: component.type,
      quantity: prorate ? ledger.paidDays : null,
      rate: prorate ? round2(full / basis) : null,
      baseAmount: full,
      amount,
      description: prorate
        ? `${rule}: ${full} × ${ledger.paidDays}/${ledger.basisDays} paid days`
        : rule,
      displayOrder: component.displayOrder,
    });
  }

  if (input.overtimeAmount > 0) {
    const amount = round2(input.overtimeAmount);
    monthTaxable += amount;
    lines.push({
      code: STATUTORY_CODES.OVERTIME,
      componentId: null,
      type: 'EARNING',
      quantity: null,
      rate: null,
      baseAmount: null,
      amount,
      description: 'Approved overtime',
      displayOrder: 900,
    });
  }

  for (const adjustment of input.adjustments) {
    if (!adjustment.taxable) continue;
    monthTaxable += adjustment.isEarning
      ? adjustment.amount
      : -adjustment.amount;
  }
  monthTaxable = Math.max(0, round2(monthTaxable));

  // Statutory contributions.
  const contributions: ContributionDraft[] = [
    ...(input.statutory.pf ? computePf(pfWage, input.statutory.pf) : []),
    ...(input.statutory.esi
      ? computeEsi(esiWage, monthlyGross, input.statutory.esi)
      : []),
    ...computeProfessionalTax(
      ptWage,
      input.ledger.period.month,
      input.statutory.professionalTax,
    ),
  ];
  const contributionTotal = (
    type: ContributionDraft['type'],
    side: ContributionDraft['side'],
  ) =>
    sum(
      contributions
        .filter((c) => c.type === type && c.side === side)
        .map((c) => c.amount),
    );
  const statutoryLines: Array<[string, PayrollLineType, number, string]> = [
    [
      STATUTORY_CODES.PF_EMPLOYEE,
      'DEDUCTION',
      contributionTotal('PF', 'EMPLOYEE'),
      'Employee PF',
    ],
    [
      STATUTORY_CODES.ESI_EMPLOYEE,
      'DEDUCTION',
      contributionTotal('ESI', 'EMPLOYEE'),
      'Employee ESI',
    ],
    [
      STATUTORY_CODES.PROFESSIONAL_TAX,
      'DEDUCTION',
      contributionTotal('PROFESSIONAL_TAX', 'EMPLOYEE'),
      'Professional tax',
    ],
    [
      STATUTORY_CODES.PF_EMPLOYER,
      'EMPLOYER_CONTRIBUTION',
      contributionTotal('PF', 'EMPLOYER'),
      'Employer PF (EPF + EPS + EDLI)',
    ],
    [
      STATUTORY_CODES.ESI_EMPLOYER,
      'EMPLOYER_CONTRIBUTION',
      contributionTotal('ESI', 'EMPLOYER'),
      'Employer ESI',
    ],
  ];
  statutoryLines.forEach(([code, type, amount, description], index) => {
    if (amount <= 0) return;
    lines.push({
      code,
      componentId: null,
      type,
      quantity: null,
      rate: null,
      baseAmount: null,
      amount,
      description,
      displayOrder: 1000 + index,
    });
  });

  const totalOf = (type: PayrollLineType) =>
    sum(lines.filter((line) => line.type === type).map((line) => line.amount));
  const earningAdjustments = sum(
    input.adjustments.filter((a) => a.isEarning).map((a) => a.amount),
  );
  const deductionAdjustments = sum(
    input.adjustments.filter((a) => !a.isEarning).map((a) => a.amount),
  );

  const grossEarnings = sum(
    lines
      .filter(
        (l) => l.type === 'EARNING' && l.code !== STATUTORY_CODES.OVERTIME,
      )
      .map((l) => l.amount),
  );
  const totalEarnings = sum([
    totalOf('EARNING'),
    totalOf('REIMBURSEMENT'),
    earningAdjustments,
  ]);
  const deductionsBeforeTds = sum([totalOf('DEDUCTION'), deductionAdjustments]);

  // Income tax: project the year from what's been paid so far plus this
  // month, assuming the current recurring salary for the months still ahead.
  let tax: TaxDraft | null = null;
  let tdsAmount = 0;
  if (input.statutory.tdsEnabled) {
    const monthsLeft = input.tax.monthsLeftIncludingCurrent;
    const fullBasic =
      fullAmounts.get(
        components.find((c) => c.code === BASIC_CODE)?.componentId ?? '',
      ) ?? 0;
    const fullHra =
      fullAmounts.get(
        components.find((c) => c.code === HRA_CODE)?.componentId ?? '',
      ) ?? 0;
    const pt = input.statutory.professionalTax;
    const annualGross = round2(
      input.tax.ytdTaxableIncome +
        monthTaxable +
        fullMonthRecurringTaxable * Math.max(monthsLeft - 1, 0),
    );
    const taxable = computeTaxableIncome({
      regime: input.tax.regime,
      annualGross,
      annualBasic: fullBasic * 12,
      annualHra: fullHra * 12,
      annualEmployeePf: contributionTotal('PF', 'EMPLOYEE') * 12,
      annualProfessionalTax: pt
        ? pt.taxAmount * ptAnnualMultiplier(pt.frequency)
        : 0,
      declaration: input.tax.declaration,
    });
    const annual = computeAnnualTax(taxable.taxableIncome, input.tax.regime);
    const due = monthlyTds(annual.totalTax, input.tax.ytdTds, monthsLeft);
    // TDS can't push net pay below zero; the shortfall rolls into later months.
    tdsAmount = Math.max(0, Math.min(due, totalEarnings - deductionsBeforeTds));
    tax = {
      regime: input.tax.regime,
      annualGross,
      ...taxable,
      ...annual,
      taxAlreadyDeducted: round2(input.tax.ytdTds),
      remainingTax: round2(Math.max(0, annual.totalTax - input.tax.ytdTds)),
      monthlyTds: due,
      ruleVersion: TAX_RULE_VERSION,
    };
    if (tdsAmount > 0) {
      lines.push({
        code: STATUTORY_CODES.TDS,
        componentId: null,
        type: 'DEDUCTION',
        quantity: null,
        rate: null,
        baseAmount: null,
        amount: tdsAmount,
        description: `Income tax (${input.tax.regime.toLowerCase()} regime)`,
        displayOrder: 1100,
      });
    }
  }

  const totalDeductions = sum([deductionsBeforeTds, tdsAmount]);
  const netSalary = round2(totalEarnings - totalDeductions);
  if (netSalary < 0) {
    throw new SalaryRuleError(
      `Deductions exceed earnings by ${round2(-netSalary)}`,
    );
  }
  const totalEmployerContributions = totalOf('EMPLOYER_CONTRIBUTION');

  return {
    ledger,
    lines,
    contributions,
    tax,
    tdsAmount,
    lopBaseAmount: round2(lopBaseAmount),
    lopDailyRate: Math.round((lopBaseAmount / basis) * 10000) / 10000,
    lopAmount: round2(lopAmount),
    grossEarnings,
    totalEarnings,
    totalDeductions,
    totalEmployerContributions,
    netSalary,
    employerCost: sum([totalEarnings, totalEmployerContributions]),
    pfWage: round2(pfWage),
    esiWage: round2(esiWage),
    taxableIncome: monthTaxable,
  };
}
