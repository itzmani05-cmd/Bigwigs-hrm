import {
  computeEsi,
  computePf,
  computeProfessionalTax,
  stateMatches,
} from './statutory';

const pfRule = {
  ruleVersion: 'EPF-2024',
  employeeRate: 12,
  employerRate: 12,
  wageCeiling: 15000,
};

describe('computePf', () => {
  it('caps PF wages at the ceiling and splits the employer share into EPF/EPS/EDLI', () => {
    const rows = computePf(25000, pfRule);
    const by = (side: string, subType: string) =>
      rows.find((r) => r.side === side && r.subType === subType)!;
    expect(by('EMPLOYEE', 'EPF').amount).toBe(1800);
    expect(by('EMPLOYER', 'EPS').amount).toBe(1250);
    expect(by('EMPLOYER', 'EPF').amount).toBe(550);
    expect(by('EMPLOYER', 'EDLI').amount).toBe(75);
  });

  it('uses actual wages when below the ceiling', () => {
    const rows = computePf(10000, pfRule);
    expect(rows.find((r) => r.side === 'EMPLOYEE')!.amount).toBe(1200);
  });

  it('returns nothing for zero PF wages', () => {
    expect(computePf(0, pfRule)).toEqual([]);
  });
});

describe('computeEsi', () => {
  const esiRule = {
    ruleVersion: 'ESI-2024',
    employeeRate: 0.75,
    employerRate: 3.25,
    wageCeiling: 21000,
  };

  it('rounds contributions up to the next rupee', () => {
    const rows = computeEsi(18333, 18333, esiRule);
    expect(rows.map((r) => r.amount)).toEqual([138, 596]);
  });

  it('does not apply above the gross ceiling', () => {
    expect(computeEsi(20000, 25000, esiRule)).toEqual([]);
  });
});

describe('computeProfessionalTax', () => {
  const slab = {
    ruleId: 'r1',
    stateCode: 'TN',
    minimumSalary: 12500,
    maximumSalary: null,
    taxAmount: 208,
    frequency: 'MONTHLY',
  };

  it('applies a monthly slab when wages are in range', () => {
    expect(computeProfessionalTax(20000, 9, slab)[0].amount).toBe(208);
    expect(computeProfessionalTax(10000, 9, slab)).toEqual([]);
  });

  it('collects half-yearly slabs only in September and March', () => {
    const halfYearly = { ...slab, frequency: 'HALF_YEARLY', taxAmount: 1250 };
    expect(computeProfessionalTax(20000, 8, halfYearly)).toEqual([]);
    expect(computeProfessionalTax(20000, 9, halfYearly)[0].amount).toBe(1250);
  });

  it('matches states by code or authority name', () => {
    const rule = { stateCode: 'TN', authorityName: 'Tamil Nadu' };
    expect(stateMatches('tn', rule)).toBe(true);
    expect(stateMatches('Tamil Nadu', rule)).toBe(true);
    expect(stateMatches('Kerala', rule)).toBe(false);
    expect(stateMatches(null, rule)).toBe(false);
  });
});
