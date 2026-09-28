import type { Prisma } from '../../../generated/prisma/client';
import type { QueryPayrollReportDto } from '../dto/query-payroll-report.dto';

/**
 * Builds the shared `PayrollItem` where-clause used by every report that is
 * scoped to a payroll run (register, payslips, PF/ESI/PT, CTC, leave/LOP,
 * bank transfer). `scopedEmployeeId` is the caller's own employeeId for a
 * self-service request (null when the caller holds the read-all bypass), and
 * always wins over a caller-supplied `employeeId` filter.
 */
export function buildPayrollItemWhere(
  query: QueryPayrollReportDto,
  scopedEmployeeId: string | null,
): Prisma.PayrollItemWhereInput {
  const employeeFilters: Prisma.EmployeeWhereInput = {};
  if (query.departmentId) {
    employeeFilters.departmentId = query.departmentId;
  }
  if (query.employmentType) {
    employeeFilters.employmentType = query.employmentType;
  }
  if (query.location) {
    employeeFilters.workLocation = query.location;
  }
  if (query.salaryStructureId) {
    employeeFilters.salaries = {
      some: { salaryStructureId: query.salaryStructureId, isActive: true },
    };
  }

  const runFilters: Prisma.PayrollRunWhereInput = {};
  if (query.payrollMonth) {
    runFilters.payrollMonth = query.payrollMonth;
  }
  if (query.payrollYear) {
    runFilters.payrollYear = query.payrollYear;
  }
  if (query.payrollRunStatus) {
    runFilters.status = query.payrollRunStatus;
  }
  if (query.periodStart || query.periodEnd) {
    runFilters.periodStart = query.periodStart
      ? { gte: new Date(query.periodStart) }
      : undefined;
    runFilters.periodEnd = query.periodEnd
      ? { lte: new Date(query.periodEnd) }
      : undefined;
  }

  return {
    payrollRunId: query.payrollRunId,
    status: query.payrollItemStatus,
    employeeId: scopedEmployeeId ?? query.employeeId,
    employee: Object.keys(employeeFilters).length ? employeeFilters : undefined,
    payrollRun: Object.keys(runFilters).length ? runFilters : undefined,
  };
}

export const EMPLOYEE_SUMMARY_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  employmentType: true,
  employmentStatus: true,
  workLocation: true,
  department: { select: { id: true, name: true, code: true } },
  designation: { select: { id: true, name: true, code: true } },
} as const satisfies Prisma.EmployeeSelect;

export function employeeDisplayName(employee: {
  firstName: string;
  lastName: string | null;
  displayName: string | null;
}): string {
  return (
    employee.displayName ??
    [employee.firstName, employee.lastName].filter(Boolean).join(' ')
  );
}
