import {
  resolveComponentAmounts,
  SalaryRuleError,
  type ComponentRule,
} from './salary-components';

const rule = (overrides: Partial<ComponentRule>): ComponentRule => ({
  componentId: overrides.code ?? 'x',
  code: 'X',
  name: overrides.code ?? 'X',
  type: 'EARNING',
  calculation: 'FIXED',
  baseComponentId: null,
  fixedAmount: null,
  percentage: null,
  displayOrder: 0,
  ...overrides,
});

describe('resolveComponentAmounts', () => {
  const standard = [
    rule({ code: 'BASIC', calculation: 'PERCENTAGE_OF_GROSS', percentage: 50 }),
    rule({ code: 'HRA', calculation: 'PERCENTAGE_OF_BASIC', percentage: 40 }),
    rule({ code: 'CONV', calculation: 'FIXED', fixedAmount: 1600 }),
    rule({ code: 'SPA', calculation: 'BALANCE' }),
  ];

  it('resolves basic, percentage-of-basic, fixed and balance against gross', () => {
    const amounts = resolveComponentAmounts(50000, standard);
    expect(amounts.get('BASIC')).toBe(25000);
    expect(amounts.get('HRA')).toBe(10000);
    expect(amounts.get('CONV')).toBe(1600);
    expect(amounts.get('SPA')).toBe(13400);
  });

  it('resolves rules regardless of the order they are listed in', () => {
    const amounts = resolveComponentAmounts(50000, [...standard].reverse());
    expect(amounts.get('HRA')).toBe(10000);
    expect(amounts.get('SPA')).toBe(13400);
  });

  it('supports percentage-of-component chains', () => {
    const amounts = resolveComponentAmounts(40000, [
      rule({ code: 'BASIC', calculation: 'FIXED', fixedAmount: 20000 }),
      rule({
        code: 'DA',
        calculation: 'PERCENTAGE_OF_COMPONENT',
        baseComponentId: 'BASIC',
        percentage: 10,
      }),
      rule({
        code: 'DA2',
        calculation: 'PERCENTAGE_OF_COMPONENT',
        baseComponentId: 'DA',
        percentage: 50,
      }),
      rule({ code: 'SPA', calculation: 'BALANCE' }),
    ]);
    expect(amounts.get('DA')).toBe(2000);
    expect(amounts.get('DA2')).toBe(1000);
    expect(amounts.get('SPA')).toBe(17000);
  });

  it('does not count deductions toward gross when computing the balance', () => {
    const amounts = resolveComponentAmounts(30000, [
      rule({ code: 'BASIC', calculation: 'FIXED', fixedAmount: 15000 }),
      rule({
        code: 'CANTEEN',
        type: 'DEDUCTION',
        calculation: 'FIXED',
        fixedAmount: 500,
      }),
      rule({ code: 'SPA', calculation: 'BALANCE' }),
    ]);
    expect(amounts.get('SPA')).toBe(15000);
    expect(amounts.get('CANTEEN')).toBe(500);
  });

  it('rejects earnings that exceed gross', () => {
    expect(() =>
      resolveComponentAmounts(10000, [
        rule({ code: 'BASIC', calculation: 'FIXED', fixedAmount: 12000 }),
        rule({ code: 'SPA', calculation: 'BALANCE' }),
      ]),
    ).toThrow(SalaryRuleError);
  });

  it('rejects dependency loops and missing bases', () => {
    expect(() =>
      resolveComponentAmounts(10000, [
        rule({
          code: 'A',
          calculation: 'PERCENTAGE_OF_COMPONENT',
          baseComponentId: 'B',
          percentage: 10,
        }),
        rule({
          code: 'B',
          calculation: 'PERCENTAGE_OF_COMPONENT',
          baseComponentId: 'A',
          percentage: 10,
        }),
      ]),
    ).toThrow(/loop/);
    expect(() =>
      resolveComponentAmounts(10000, [
        rule({
          code: 'HRA',
          calculation: 'PERCENTAGE_OF_BASIC',
          percentage: 40,
        }),
      ]),
    ).toThrow(/no BASIC/);
  });
});
