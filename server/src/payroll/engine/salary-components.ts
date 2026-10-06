import type {
  SalaryCalculationType,
  SalaryComponentType,
} from '../../../generated/prisma/client';
import { round2 } from './money';

/** The component every PERCENTAGE_OF_BASIC rule is measured against. */
export const BASIC_CODE = 'BASIC';

export interface ComponentRule {
  componentId: string;
  code: string;
  name: string;
  type: SalaryComponentType;
  calculation: SalaryCalculationType;
  /** SalaryComponent id of the base, for PERCENTAGE_OF_COMPONENT. */
  baseComponentId: string | null;
  fixedAmount: number | null;
  percentage: number | null;
  displayOrder: number;
}

export class SalaryRuleError extends Error {}

/** Earnings and reimbursements make up monthly gross; BALANCE fills the gap to it. */
const countsTowardGross = (type: SalaryComponentType) =>
  type === 'EARNING' || type === 'REIMBURSEMENT';

/**
 * Resolves each component's full-month amount for a given monthly gross.
 * Rules can depend on BASIC, on gross, or on another component, so they're
 * resolved in dependency order; BALANCE components are resolved last and
 * share whatever earnings gross the other earnings leave unallocated.
 */
export function resolveComponentAmounts(
  monthlyGross: number,
  rules: ComponentRule[],
): Map<string, number> {
  const byComponentId = new Map(rules.map((rule) => [rule.componentId, rule]));
  const basic = rules.find((rule) => rule.code === BASIC_CODE);
  const amounts = new Map<string, number>();
  const resolving = new Set<string>();

  const dependencyOf = (rule: ComponentRule): ComponentRule | null => {
    if (rule.calculation === 'PERCENTAGE_OF_BASIC') {
      if (!basic) {
        throw new SalaryRuleError(
          `${rule.name} is a percentage of basic, but the structure has no ${BASIC_CODE} component`,
        );
      }
      return basic;
    }
    if (rule.calculation === 'PERCENTAGE_OF_COMPONENT') {
      const base = rule.baseComponentId
        ? byComponentId.get(rule.baseComponentId)
        : undefined;
      if (!base) {
        throw new SalaryRuleError(
          `${rule.name} is a percentage of a component that is not in the structure`,
        );
      }
      return base;
    }
    return null;
  };

  const resolve = (rule: ComponentRule): number => {
    const known = amounts.get(rule.componentId);
    if (known !== undefined) return known;
    if (rule.calculation === 'BALANCE') {
      throw new SalaryRuleError(
        `${rule.name} is a balance component and can't be used as a base for another component`,
      );
    }
    if (resolving.has(rule.componentId)) {
      throw new SalaryRuleError(
        `Salary components depend on each other in a loop (at ${rule.name})`,
      );
    }
    resolving.add(rule.componentId);

    const pct = (rule.percentage ?? 0) / 100;
    let amount: number;
    switch (rule.calculation) {
      case 'FIXED':
      case 'MANUAL':
        amount = rule.fixedAmount ?? 0;
        break;
      case 'PERCENTAGE_OF_GROSS':
        amount = monthlyGross * pct;
        break;
      case 'PERCENTAGE_OF_BASIC':
      case 'PERCENTAGE_OF_COMPONENT':
        amount = resolve(dependencyOf(rule)!) * pct;
        break;
      default:
        throw new SalaryRuleError(`Unsupported calculation for ${rule.name}`);
    }

    resolving.delete(rule.componentId);
    amounts.set(rule.componentId, round2(amount));
    return amounts.get(rule.componentId)!;
  };

  const balances = rules.filter((rule) => rule.calculation === 'BALANCE');
  for (const rule of rules) {
    if (rule.calculation !== 'BALANCE') resolve(rule);
  }

  if (balances.some((rule) => !countsTowardGross(rule.type))) {
    throw new SalaryRuleError(
      'Only earning components can use the BALANCE calculation',
    );
  }
  const allocated = rules
    .filter(
      (rule) => rule.calculation !== 'BALANCE' && countsTowardGross(rule.type),
    )
    .reduce((total, rule) => total + amounts.get(rule.componentId)!, 0);
  const remaining = round2(monthlyGross - allocated);
  if (remaining < 0) {
    throw new SalaryRuleError(
      `Fixed and percentage earnings add up to ${round2(allocated)}, more than the monthly gross of ${monthlyGross}`,
    );
  }
  balances.forEach((rule, index) => {
    // Split evenly; the last balance component absorbs the rounding remainder.
    const share = round2(remaining / balances.length);
    amounts.set(
      rule.componentId,
      index === balances.length - 1
        ? round2(remaining - share * (balances.length - 1))
        : share,
    );
  });

  return amounts;
}
