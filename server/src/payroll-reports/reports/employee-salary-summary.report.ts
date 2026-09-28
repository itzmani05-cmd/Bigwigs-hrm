import type { Prisma } from '../../../generated/prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';
import { nullableDecimalToNumber } from '../util/decimal.util';
import {
  EMPLOYEE_SUMMARY_SELECT,
  employeeDisplayName,
} from '../util/payroll-item-where.util';
import { resolveSort } from '../util/sort.util';

export const SALARY_SUMMARY_SORT_FIELDS = [
  'employeeCode',
  'effectiveFrom',
  'monthlyCtc',
] as const;

const INCLUDE = {
  employee: { select: EMPLOYEE_SUMMARY_SELECT },
  salaryStructure: { select: { id: true, name: true, code: true } },
} as const;

export async function generateEmployeeSalarySummary(
  prisma: PrismaService,
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;

  const employeeFilters: Prisma.EmployeeWhereInput = {};
  if (query.departmentId) {
    employeeFilters.departmentId = query.departmentId;
  }
  if (query.employmentType) {
    employeeFilters.employmentType = query.employmentType;
  }

  const where: Prisma.EmployeeSalaryWhereInput = {
    employeeId: scopedEmployeeId ?? query.employeeId,
    salaryStructureId: query.salaryStructureId,
    employee: Object.keys(employeeFilters).length ? employeeFilters : undefined,
  };

  const sort = resolveSort(
    query.sortBy,
    query.sortOrder,
    SALARY_SUMMARY_SORT_FIELDS,
    'effectiveFrom',
  );
  const orderBy: Prisma.EmployeeSalaryOrderByWithRelationInput =
    sort.field === 'employeeCode'
      ? { employee: { employeeCode: sort.order } }
      : { [sort.field]: sort.order };

  const [items, total] = await prisma.$transaction([
    prisma.employeeSalary.findMany({
      where,
      include: INCLUDE,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.employeeSalary.count({ where }),
  ]);

  const rows = items.map((item) => ({
    employeeId: item.employee.id,
    employeeCode: item.employee.employeeCode,
    employeeName: employeeDisplayName(item.employee),
    department: item.employee.department?.name ?? null,
    designation: item.employee.designation?.name ?? null,
    employmentType: item.employee.employmentType,
    salaryStructure: item.salaryStructure.name,
    salaryStructureCode: item.salaryStructure.code,
    monthlyGross: nullableDecimalToNumber(item.monthlyGross),
    annualGross: nullableDecimalToNumber(item.annualGross),
    monthlyCtc: nullableDecimalToNumber(item.monthlyCtc),
    annualCtc: nullableDecimalToNumber(item.annualCtc),
    effectiveFrom: item.effectiveFrom,
    effectiveTo: item.effectiveTo,
    status: item.isActive ? 'ACTIVE' : 'INACTIVE',
  }));

  return { items: rows, total, page, limit };
}

export type EmployeeSalarySummaryRow = Awaited<
  ReturnType<typeof generateEmployeeSalarySummary>
>['items'][number];

export const EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS: {
  header: string;
  value: (row: EmployeeSalarySummaryRow) => string | number;
}[] = [
  { header: 'Employee Code', value: (r) => r.employeeCode },
  { header: 'Employee Name', value: (r) => r.employeeName },
  { header: 'Department', value: (r) => r.department ?? '' },
  { header: 'Designation', value: (r) => r.designation ?? '' },
  { header: 'Employment Type', value: (r) => r.employmentType ?? '' },
  { header: 'Salary Structure', value: (r) => r.salaryStructure },
  { header: 'Monthly Gross', value: (r) => r.monthlyGross ?? '' },
  { header: 'Annual Gross', value: (r) => r.annualGross ?? '' },
  { header: 'Monthly CTC', value: (r) => r.monthlyCtc ?? '' },
  { header: 'Annual CTC', value: (r) => r.annualCtc ?? '' },
  {
    header: 'Effective From',
    value: (r) => r.effectiveFrom.toISOString().slice(0, 10),
  },
  {
    header: 'Effective To',
    value: (r) =>
      r.effectiveTo ? r.effectiveTo.toISOString().slice(0, 10) : '',
  },
  { header: 'Status', value: (r) => r.status },
];
