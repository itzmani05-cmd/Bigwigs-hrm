import {
  PAYROLL_REPORTS_READ_ALL_PERMISSION,
  PAYROLL_REPORTS_READ_PERMISSION,
} from '../payroll-report-access.service';

export type ReportCategory = 'PAYROLL' | 'STATUTORY' | 'FINANCE';

export interface PayrollReportMetadata {
  id: string;
  name: string;
  description: string;
  category: ReportCategory;
  supportedFormats: Array<'JSON' | 'CSV'>;
  /** Every report requires at least this permission. */
  permission: string;
  /**
   * Whether an employee holding only `payroll-reports:read` (not `-read-all`)
   * may fetch their own record from this report. Organization-wide reports
   * (register, department payroll, bank transfer, statutory filings,
   * summary) never support self-service access.
   */
  supportsSelfAccess: boolean;
}

/**
 * Single source of truth for "what payroll reports exist" — the metadata
 * endpoint (`GET /payroll/reports/types`) and each route's permission
 * requirement both read from this catalog instead of duplicating the list.
 */
export const PAYROLL_REPORT_CATALOG: readonly PayrollReportMetadata[] = [
  {
    id: 'payroll-register',
    name: 'Payroll Register',
    description:
      'Complete per-employee payroll register for a payroll run: attendance, earnings, deductions, statutory contributions and net pay.',
    category: 'PAYROLL',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_ALL_PERMISSION,
    supportsSelfAccess: false,
  },
  {
    id: 'payslips',
    name: 'Payslip Report',
    description:
      'Individual, multi-employee or full payroll-run payslip breakdown with earnings, deductions, statutory contributions and CTC.',
    category: 'PAYROLL',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'employee-salary-summary',
    name: 'Employee Salary Summary',
    description:
      'Current and historical salary structure assignment per employee with monthly/annual gross and CTC.',
    category: 'PAYROLL',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'department-payroll',
    name: 'Department-wise Payroll',
    description:
      'Payroll totals aggregated by department for a payroll run, with an organization-level total.',
    category: 'PAYROLL',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_ALL_PERMISSION,
    supportsSelfAccess: false,
  },
  {
    id: 'bank-transfer',
    name: 'Bank Transfer File',
    description:
      'Payable bank-transfer records for a payroll run (masked account numbers). Generating this file never changes payment status.',
    category: 'FINANCE',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_ALL_PERMISSION,
    supportsSelfAccess: false,
  },
  {
    id: 'pf',
    name: 'PF Report',
    description:
      'Provident Fund wage base and employee/employer contributions as calculated by payroll, by payroll run.',
    category: 'STATUTORY',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'esi',
    name: 'ESI Report',
    description:
      'ESI wage base and employee/employer contributions as calculated by payroll, by payroll run.',
    category: 'STATUTORY',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'professional-tax',
    name: 'Professional Tax Report',
    description:
      'Professional tax deducted per employee as calculated by payroll, by payroll run.',
    category: 'STATUTORY',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'tds',
    name: 'TDS Report',
    description:
      'Annual tax computation and monthly TDS deducted per employee for a financial year, as calculated by the tax computation service.',
    category: 'STATUTORY',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'ctc',
    name: 'Cost to Company Report',
    description:
      'Monthly/annual CTC and employer contribution breakdown per employee for a payroll run.',
    category: 'FINANCE',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'employee-loans',
    name: 'Employee Loan Report',
    description:
      'Loan/advance-related payroll deductions. The schema has no dedicated loan ledger, so this reports the raw LOAN/ADVANCE payroll adjustments rather than a computed outstanding balance.',
    category: 'FINANCE',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
  {
    id: 'leave-lop',
    name: 'Leave / LOP Report',
    description:
      'Loss-of-pay days and amount per employee for a payroll run, with a breakdown by LOP source.',
    category: 'PAYROLL',
    supportedFormats: ['JSON', 'CSV'],
    permission: PAYROLL_REPORTS_READ_PERMISSION,
    supportsSelfAccess: true,
  },
] as const;

export function findReportMetadata(
  id: string,
): PayrollReportMetadata | undefined {
  return PAYROLL_REPORT_CATALOG.find((report) => report.id === id);
}
