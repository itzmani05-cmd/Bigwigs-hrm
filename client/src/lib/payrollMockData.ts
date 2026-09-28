// Static sample data for the Payroll module UI. The backend only exposes
// payroll *reports* so far (see server/src/payroll-reports) — payroll runs,
// salary structures, components, statutory rules and tax declarations have
// no CRUD API yet, so these screens render this placeholder data until that
// backend work lands.

export interface MockPayrollRun {
  month: string
  year: number
  payPeriod: string
  status: 'FINALIZED' | 'IN_PROGRESS' | 'DRAFT' | 'CANCELLED'
  employees: number
  netSalary: number
  createdBy: string
  createdOn: string
}

export const mockPayrollRuns: MockPayrollRun[] = [
  { month: 'September', year: 2026, payPeriod: '01 Sep – 30 Sep 2026', status: 'DRAFT', employees: 0, netSalary: 0, createdBy: 'System Admin', createdOn: 'Sep 10, 2026, 10:15 AM' },
  { month: 'August', year: 2026, payPeriod: '01 Aug – 31 Aug 2026', status: 'IN_PROGRESS', employees: 6, netSalary: 842000, createdBy: 'System Admin', createdOn: 'Aug 28, 2026, 02:30 PM' },
  { month: 'July', year: 2026, payPeriod: '01 Jul – 31 Jul 2026', status: 'FINALIZED', employees: 6, netSalary: 838500, createdBy: 'System Admin', createdOn: 'Jul 29, 2026, 11:20 AM' },
  { month: 'June', year: 2026, payPeriod: '01 Jun – 30 Jun 2026', status: 'FINALIZED', employees: 6, netSalary: 835200, createdBy: 'System Admin', createdOn: 'Jun 28, 2026, 04:10 PM' },
  { month: 'May', year: 2026, payPeriod: '01 May – 31 May 2026', status: 'FINALIZED', employees: 6, netSalary: 831600, createdBy: 'System Admin', createdOn: 'May 29, 2026, 09:45 AM' },
  { month: 'April', year: 2026, payPeriod: '01 Apr – 30 Apr 2026', status: 'FINALIZED', employees: 6, netSalary: 828400, createdBy: 'System Admin', createdOn: 'Apr 29, 2026, 10:00 AM' },
  { month: 'March', year: 2026, payPeriod: '01 Mar – 31 Mar 2026', status: 'CANCELLED', employees: 0, netSalary: 0, createdBy: 'System Admin', createdOn: 'Mar 25, 2026, 03:15 PM' },
  { month: 'February', year: 2026, payPeriod: '01 Feb – 28 Feb 2026', status: 'FINALIZED', employees: 6, netSalary: 822300, createdBy: 'System Admin', createdOn: 'Feb 27, 2026, 11:10 AM' },
]

export const payrollSummaryChart = [
  { month: 'Apr 2026', netSalary: 500000, deductions: 150000, employerContribution: 100000 },
  { month: 'May 2026', netSalary: 520000, deductions: 155000, employerContribution: 102000 },
  { month: 'Jun 2026', netSalary: 515000, deductions: 152000, employerContribution: 101000 },
  { month: 'Jul 2026', netSalary: 530000, deductions: 158000, employerContribution: 104000 },
  { month: 'Aug 2026', netSalary: 545000, deductions: 162000, employerContribution: 106000 },
  { month: 'Sep 2026', netSalary: 0, deductions: 0, employerContribution: 0 },
]

export interface MockPayrollEmployee {
  name: string
  email: string
  employeeId: string
  department: string
  designation: string
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'INTERN' | 'CONTRACT'
  status: 'ACTIVE' | 'ON_LEAVE' | 'INACTIVE'
  grossSalary: number
}

export const mockPayrollEmployees: MockPayrollEmployee[] = [
  { name: 'Rahul Sharma', email: 'rahul.sharma@company.com', employeeId: 'EMP001', department: 'Engineering', designation: 'Senior Developer', employmentType: 'FULL_TIME', status: 'ACTIVE', grossSalary: 85000 },
  { name: 'Priya Patel', email: 'priya.patel@company.com', employeeId: 'EMP002', department: 'Product', designation: 'Product Manager', employmentType: 'FULL_TIME', status: 'ACTIVE', grossSalary: 120000 },
  { name: 'Amit Kumar', email: 'amit.kumar@company.com', employeeId: 'EMP003', department: 'Design', designation: 'UI/UX Designer', employmentType: 'FULL_TIME', status: 'ACTIVE', grossSalary: 70000 },
  { name: 'Sneha Reddy', email: 'sneha.reddy@company.com', employeeId: 'EMP004', department: 'HR', designation: 'HR Executive', employmentType: 'FULL_TIME', status: 'ON_LEAVE', grossSalary: 60000 },
  { name: 'Vikram Singh', email: 'vikram.singh@company.com', employeeId: 'EMP005', department: 'Finance', designation: 'Accounts Executive', employmentType: 'FULL_TIME', status: 'ACTIVE', grossSalary: 55000 },
  { name: 'Kavya Nair', email: 'kavya.nair@company.com', employeeId: 'EMP006', department: 'Marketing', designation: 'Marketing Specialist', employmentType: 'FULL_TIME', status: 'ACTIVE', grossSalary: 65000 },
]

export interface MockSalaryStructure {
  name: string
  code: string
  description: string
  employmentType: string
  departments: string
  totalComponents: number
  effectiveFrom: string
  effectiveTo: string
  status: 'ACTIVE' | 'INACTIVE'
  employees: number
}

export const mockSalaryStructures: MockSalaryStructure[] = [
  { name: 'Software Engineer', code: 'SDE-2025', description: 'Salary structure for SDE roles', employmentType: 'FULL_TIME', departments: 'Engineering', totalComponents: 6, effectiveFrom: 'Jan 1, 2025', effectiveTo: 'Present', status: 'ACTIVE', employees: 3 },
  { name: 'Product Team', code: 'PRD-2025', description: 'Salary structure for product roles', employmentType: 'FULL_TIME', departments: 'Product', totalComponents: 6, effectiveFrom: 'Jan 1, 2025', effectiveTo: 'Present', status: 'ACTIVE', employees: 1 },
  { name: 'HR Team', code: 'HR-2025', description: 'Salary structure for HR roles', employmentType: 'FULL_TIME', departments: 'HR', totalComponents: 5, effectiveFrom: 'Jan 1, 2025', effectiveTo: 'Present', status: 'ACTIVE', employees: 1 },
  { name: 'Finance Team', code: 'FIN-2025', description: 'Salary structure for finance roles', employmentType: 'FULL_TIME', departments: 'Finance', totalComponents: 5, effectiveFrom: 'Jan 1, 2025', effectiveTo: 'Present', status: 'ACTIVE', employees: 1 },
  { name: 'Internship', code: 'INT-2025', description: 'Salary structure for interns', employmentType: 'INTERN', departments: 'All Departments', totalComponents: 4, effectiveFrom: 'Jan 1, 2025', effectiveTo: 'Dec 31, 2025', status: 'INACTIVE', employees: 0 },
]

export interface MockSalaryComponent {
  name: string
  code: string
  type: 'EARNING' | 'DEDUCTION' | 'EMPLOYER_CONTRIBUTION'
  calculationType: string
  taxable: boolean
  pf: boolean
  esi: boolean
  pt: boolean
  tds: boolean
  active: boolean
}

export const mockSalaryComponents: MockSalaryComponent[] = [
  { name: 'Basic Salary', code: 'BASIC', type: 'EARNING', calculationType: 'FIXED', taxable: true, pf: true, esi: true, pt: true, tds: true, active: true },
  { name: 'House Rent Allowance', code: 'HRA', type: 'EARNING', calculationType: 'PERCENTAGE_OF_BASIC', taxable: true, pf: true, esi: false, pt: true, tds: true, active: true },
  { name: 'Special Allowance', code: 'SPA', type: 'EARNING', calculationType: 'BALANCE', taxable: true, pf: true, esi: true, pt: true, tds: true, active: true },
  { name: 'Conveyance Allowance', code: 'CONV', type: 'EARNING', calculationType: 'FIXED', taxable: true, pf: false, esi: false, pt: true, tds: false, active: true },
  { name: 'LTA', code: 'LTA', type: 'EARNING', calculationType: 'MANUAL', taxable: true, pf: false, esi: false, pt: false, tds: true, active: true },
  { name: 'Bonus', code: 'BONUS', type: 'EARNING', calculationType: 'MANUAL', taxable: true, pf: false, esi: false, pt: false, tds: true, active: true },
  { name: 'Provident Fund (Employee)', code: 'PF_EMP', type: 'DEDUCTION', calculationType: 'PERCENTAGE_OF_BASIC', taxable: false, pf: true, esi: false, pt: false, tds: false, active: true },
  { name: 'ESI (Employee)', code: 'ESI_EMP', type: 'DEDUCTION', calculationType: 'PERCENTAGE_OF_GROSS', taxable: false, pf: false, esi: true, pt: false, tds: false, active: true },
  { name: 'Professional Tax', code: 'PT', type: 'DEDUCTION', calculationType: 'FIXED', taxable: false, pf: false, esi: false, pt: true, tds: false, active: true },
  { name: 'TDS (Income Tax)', code: 'TDS', type: 'DEDUCTION', calculationType: 'MANUAL', taxable: false, pf: false, esi: false, pt: false, tds: true, active: true },
  { name: 'Provident Fund (Employer)', code: 'PF_ER', type: 'EMPLOYER_CONTRIBUTION', calculationType: 'PERCENTAGE_OF_BASIC', taxable: false, pf: true, esi: false, pt: false, tds: false, active: true },
  { name: 'ESI (Employer)', code: 'ESI_ER', type: 'EMPLOYER_CONTRIBUTION', calculationType: 'PERCENTAGE_OF_GROSS', taxable: false, pf: false, esi: true, pt: false, tds: false, active: true },
]

export interface MockStatutoryRule {
  name: string
  type: 'PF' | 'ESI' | 'PROFESSIONAL_TAX' | 'TDS'
  applicability: string
  thresholdRange: string
  rateSlab: string
  effectiveFrom: string
  effectiveTo: string
  status: 'ACTIVE' | 'EXPIRED'
}

export const mockStatutoryRules: MockStatutoryRule[] = [
  { name: "Employees' Provident Fund (EPF)", type: 'PF', applicability: 'Employees (≥ 20)', thresholdRange: '₹15,000 (wage ceiling)', rateSlab: '12% (Employee) / 12% (Employer)', effectiveFrom: 'Jan 1, 2024', effectiveTo: '—', status: 'ACTIVE' },
  { name: "Employees' Pension Scheme (EPS)", type: 'PF', applicability: 'Employees (≥ 20)', thresholdRange: '₹15,000 (wage ceiling)', rateSlab: '8.33% (Employer)', effectiveFrom: 'Jan 1, 2024', effectiveTo: '—', status: 'ACTIVE' },
  { name: 'EDLI', type: 'PF', applicability: 'Employees (≥ 20)', thresholdRange: '—', rateSlab: '0.50% (Employer)', effectiveFrom: 'Jan 1, 2024', effectiveTo: '—', status: 'ACTIVE' },
  { name: "Employees' State Insurance (ESI)", type: 'ESI', applicability: 'Employees (≤ 21,000)', thresholdRange: '₹21,000 (monthly)', rateSlab: '0.75% (Employee) / 3.25% (Employer)', effectiveFrom: 'Jan 1, 2024', effectiveTo: '—', status: 'ACTIVE' },
  { name: 'Professional Tax - Tamil Nadu', type: 'PROFESSIONAL_TAX', applicability: 'All Employees', thresholdRange: '₹12,500 - ₹15,000', rateSlab: '₹200 / month', effectiveFrom: 'Apr 1, 2024', effectiveTo: '—', status: 'ACTIVE' },
  { name: 'Professional Tax - Karnataka', type: 'PROFESSIONAL_TAX', applicability: 'All Employees', thresholdRange: '₹15,000 - ₹25,000', rateSlab: '₹200 / month', effectiveFrom: 'Apr 1, 2024', effectiveTo: '—', status: 'ACTIVE' },
  { name: 'TDS - FY 2024-25 (New Regime)', type: 'TDS', applicability: 'All Employees', thresholdRange: 'As per IT slabs', rateSlab: 'Income Tax Slabs', effectiveFrom: 'Apr 1, 2024', effectiveTo: 'Mar 31, 2025', status: 'ACTIVE' },
  { name: 'TDS - FY 2023-24 (Old Regime)', type: 'TDS', applicability: 'All Employees', thresholdRange: 'As per IT slabs', rateSlab: 'Income Tax Slabs', effectiveFrom: 'Apr 1, 2023', effectiveTo: 'Mar 31, 2024', status: 'EXPIRED' },
]

export interface MockTaxDeclaration {
  name: string
  email: string
  employeeId: string
  department: string
  regime: 'OLD' | 'NEW'
  declarationAmount: number
  status: 'SUBMITTED' | 'PENDING' | 'REJECTED'
  submittedOn: string
  verifiedBy: string
}

export const mockTaxDeclarations: MockTaxDeclaration[] = [
  { name: 'Rahul Sharma', email: 'rahul.sharma@company.com', employeeId: 'EMP001', department: 'Engineering', regime: 'OLD', declarationAmount: 180000, status: 'SUBMITTED', submittedOn: 'Jul 15, 2025', verifiedBy: 'Priya Patel' },
  { name: 'Priya Patel', email: 'priya.patel@company.com', employeeId: 'EMP002', department: 'Product', regime: 'NEW', declarationAmount: 75000, status: 'SUBMITTED', submittedOn: 'Jul 12, 2025', verifiedBy: 'Amit Kumar' },
  { name: 'Amit Kumar', email: 'amit.kumar@company.com', employeeId: 'EMP003', department: 'Design', regime: 'NEW', declarationAmount: 125000, status: 'PENDING', submittedOn: '—', verifiedBy: '—' },
  { name: 'Sneha Reddy', email: 'sneha.reddy@company.com', employeeId: 'EMP004', department: 'HR', regime: 'OLD', declarationAmount: 210000, status: 'SUBMITTED', submittedOn: 'Jul 10, 2025', verifiedBy: 'Priya Patel' },
  { name: 'Vikram Singh', email: 'vikram.singh@company.com', employeeId: 'EMP005', department: 'Finance', regime: 'NEW', declarationAmount: 0, status: 'REJECTED', submittedOn: 'Jul 8, 2025', verifiedBy: 'Amit Kumar' },
  { name: 'Kavya Nair', email: 'kavya.nair@company.com', employeeId: 'EMP006', department: 'Marketing', regime: 'NEW', declarationAmount: 95000, status: 'SUBMITTED', submittedOn: 'Jul 5, 2025', verifiedBy: 'Priya Patel' },
]

export const formatInr = (value: number) =>
  `₹${value.toLocaleString('en-IN')}`

export const avatarPalette = [
  'bg-primary/10 text-primary',
  'bg-secondary/10 text-secondary',
  'bg-success/10 text-success-text',
  'bg-warning/10 text-warning-text',
  'bg-danger/10 text-danger-text',
  'bg-info/10 text-info-text',
]

export const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
