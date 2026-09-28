import { BadRequestException } from '@nestjs/common';
import { generateDepartmentPayroll } from './department-payroll.report';

describe('generateDepartmentPayroll', () => {
  const queryRaw = jest.fn();
  const prisma = { $queryRaw: queryRaw } as any;

  beforeEach(() => jest.clearAllMocks());

  it('requires a payrollRunId or a payrollMonth+payrollYear pair', async () => {
    await expect(
      generateDepartmentPayroll(prisma, {} as any),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(queryRaw).not.toHaveBeenCalled();
  });

  it('aggregates department rows and computes an organization-level total in memory', async () => {
    queryRaw
      .mockResolvedValueOnce([
        {
          department_id: 'dept-1',
          department_name: 'Engineering',
          department_code: 'ENG',
          employee_count: 2,
          gross_earnings: '100000',
          total_earnings: '100000',
          total_deductions: '12000',
          total_employer_contributions: '8000',
          net_salary: '88000',
          employer_cost: '108000',
        },
        {
          department_id: 'dept-2',
          department_name: 'Sales',
          department_code: 'SALES',
          employee_count: 1,
          gross_earnings: '50000',
          total_earnings: '50000',
          total_deductions: '6000',
          total_employer_contributions: '4000',
          net_salary: '44000',
          employer_cost: '54000',
        },
      ])
      .mockResolvedValueOnce([{ count: BigInt(2) }]);

    const result = await generateDepartmentPayroll(prisma, {
      payrollRunId: 'run-1',
    });

    expect(result.items).toHaveLength(2);
    expect(result.total).toBe(2);
    expect(result.summary).toEqual({
      employeeCount: 3,
      grossEarnings: 150000,
      totalEarnings: 150000,
      totalDeductions: 18000,
      totalEmployerContributions: 12000,
      netSalary: 132000,
      employerCost: 162000,
    });
  });

  it('rejects an unwhitelisted sortBy value', async () => {
    await expect(
      generateDepartmentPayroll(prisma, {
        payrollRunId: 'run-1',
        sortBy: 'total_deductions; DROP TABLE departments',
      } as any),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('returns an empty organization total when no payroll items match', async () => {
    queryRaw
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([{ count: BigInt(0) }]);

    const result = await generateDepartmentPayroll(prisma, {
      payrollRunId: 'run-empty',
    });

    expect(result.items).toEqual([]);
    expect(result.summary.employeeCount).toBe(0);
  });
});
