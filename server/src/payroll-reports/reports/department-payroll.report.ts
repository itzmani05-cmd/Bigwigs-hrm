import { BadRequestException } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';

export const DEPARTMENT_PAYROLL_SORT_FIELDS = [
  'departmentName',
  'employeeCount',
  'netSalary',
  'employerCost',
] as const;
type DepartmentPayrollSortField =
  (typeof DEPARTMENT_PAYROLL_SORT_FIELDS)[number];

const SORT_COLUMN: Record<DepartmentPayrollSortField, Prisma.Sql> = {
  departmentName: Prisma.sql`department_name`,
  employeeCount: Prisma.sql`employee_count`,
  netSalary: Prisma.sql`net_salary`,
  employerCost: Prisma.sql`employer_cost`,
};

interface DepartmentPayrollRawRow {
  department_id: string | null;
  department_name: string | null;
  department_code: string | null;
  employee_count: bigint | number;
  gross_earnings: string | number;
  total_earnings: string | number;
  total_deductions: string | number;
  total_employer_contributions: string | number;
  net_salary: string | number;
  employer_cost: string | number;
}

/**
 * Department is aggregated in the database (not by loading every payroll
 * item into memory) via a raw grouped query — Prisma's query builder cannot
 * `groupBy` on a field (`employee.departmentId`) that lives on a *related*
 * model rather than on PayrollItem itself. All filter values are passed as
 * Prisma.sql parameters (never string-concatenated), so this stays immune to
 * SQL injection despite being raw SQL.
 */
export async function generateDepartmentPayroll(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
) {
  if (!query.payrollRunId && !(query.payrollMonth && query.payrollYear)) {
    throw new BadRequestException(
      'departmentId payroll requires payrollRunId, or both payrollMonth and payrollYear',
    );
  }

  const page = query.page ?? 1;
  const limit = query.limit ?? 50;

  const conditions: Prisma.Sql[] = [Prisma.sql`1=1`];
  if (query.payrollRunId) {
    conditions.push(
      Prisma.sql`pi.payroll_run_id = ${query.payrollRunId}::uuid`,
    );
  }
  if (query.payrollMonth) {
    conditions.push(Prisma.sql`pr.payroll_month = ${query.payrollMonth}`);
  }
  if (query.payrollYear) {
    conditions.push(Prisma.sql`pr.payroll_year = ${query.payrollYear}`);
  }
  if (query.departmentId) {
    conditions.push(Prisma.sql`e.department_id = ${query.departmentId}::uuid`);
  }
  if (query.employmentType) {
    conditions.push(
      Prisma.sql`e.employment_type = ${query.employmentType}::"EmploymentType"`,
    );
  }
  if (query.location) {
    conditions.push(Prisma.sql`e.work_location = ${query.location}`);
  }
  const whereSql = Prisma.join(conditions, ' AND ');

  const sortField: DepartmentPayrollSortField =
    query.sortBy &&
    (DEPARTMENT_PAYROLL_SORT_FIELDS as readonly string[]).includes(query.sortBy)
      ? (query.sortBy as DepartmentPayrollSortField)
      : 'departmentName';
  if (query.sortBy && sortField !== query.sortBy) {
    throw new BadRequestException(
      `Invalid sortBy "${query.sortBy}". Allowed values: ${DEPARTMENT_PAYROLL_SORT_FIELDS.join(', ')}`,
    );
  }
  const sortDirection =
    query.sortOrder === 'desc' ? Prisma.sql`DESC` : Prisma.sql`ASC`;
  const orderColumn = SORT_COLUMN[sortField];

  const rows = await prisma.$queryRaw<DepartmentPayrollRawRow[]>`
    SELECT
      d.id AS department_id,
      COALESCE(d.name, 'Unassigned') AS department_name,
      d.code AS department_code,
      COUNT(DISTINCT pi.employee_id)::int AS employee_count,
      COALESCE(SUM(pi.gross_earnings), 0) AS gross_earnings,
      COALESCE(SUM(pi.total_earnings), 0) AS total_earnings,
      COALESCE(SUM(pi.total_deductions), 0) AS total_deductions,
      COALESCE(SUM(pi.total_employer_contributions), 0) AS total_employer_contributions,
      COALESCE(SUM(pi.net_salary), 0) AS net_salary,
      COALESCE(SUM(pi.employer_cost), 0) AS employer_cost
    FROM payroll_items pi
    JOIN employees e ON e.id = pi.employee_id
    JOIN payroll_runs pr ON pr.id = pi.payroll_run_id
    LEFT JOIN departments d ON d.id = e.department_id
    WHERE ${whereSql}
    GROUP BY d.id, d.name, d.code
    ORDER BY ${orderColumn} ${sortDirection}
    LIMIT ${limit} OFFSET ${(page - 1) * limit}
  `;

  const totalRows = await prisma.$queryRaw<{ count: bigint }[]>`
    SELECT COUNT(*) AS count FROM (
      SELECT d.id
      FROM payroll_items pi
      JOIN employees e ON e.id = pi.employee_id
      JOIN payroll_runs pr ON pr.id = pi.payroll_run_id
      LEFT JOIN departments d ON d.id = e.department_id
      WHERE ${whereSql}
      GROUP BY d.id
    ) grouped
  `;

  const items = rows.map((row) => ({
    departmentId: row.department_id,
    department: row.department_name,
    departmentCode: row.department_code,
    employeeCount: Number(row.employee_count),
    grossEarnings: Number(row.gross_earnings),
    totalEarnings: Number(row.total_earnings),
    totalDeductions: Number(row.total_deductions),
    totalEmployerContributions: Number(row.total_employer_contributions),
    netSalary: Number(row.net_salary),
    employerCost: Number(row.employer_cost),
  }));

  const organizationTotal = items.reduce(
    (acc, row) => ({
      employeeCount: acc.employeeCount + row.employeeCount,
      grossEarnings: acc.grossEarnings + row.grossEarnings,
      totalEarnings: acc.totalEarnings + row.totalEarnings,
      totalDeductions: acc.totalDeductions + row.totalDeductions,
      totalEmployerContributions:
        acc.totalEmployerContributions + row.totalEmployerContributions,
      netSalary: acc.netSalary + row.netSalary,
      employerCost: acc.employerCost + row.employerCost,
    }),
    {
      employeeCount: 0,
      grossEarnings: 0,
      totalEarnings: 0,
      totalDeductions: 0,
      totalEmployerContributions: 0,
      netSalary: 0,
      employerCost: 0,
    },
  );

  return {
    items,
    total: Number(totalRows[0]?.count ?? 0),
    page,
    limit,
    summary: organizationTotal,
  };
}

export type DepartmentPayrollRow = Awaited<
  ReturnType<typeof generateDepartmentPayroll>
>['items'][number];

export const DEPARTMENT_PAYROLL_CSV_COLUMNS: {
  header: string;
  value: (row: DepartmentPayrollRow) => string | number;
}[] = [
  { header: 'Department', value: (r) => r.department ?? '' },
  { header: 'Department Code', value: (r) => r.departmentCode ?? '' },
  { header: 'Employee Count', value: (r) => r.employeeCount },
  { header: 'Gross Earnings', value: (r) => r.grossEarnings },
  { header: 'Total Earnings', value: (r) => r.totalEarnings },
  { header: 'Employee Deductions', value: (r) => r.totalDeductions },
  {
    header: 'Employer Contributions',
    value: (r) => r.totalEmployerContributions,
  },
  { header: 'Net Salary', value: (r) => r.netSalary },
  { header: 'Employer Cost', value: (r) => r.employerCost },
];
