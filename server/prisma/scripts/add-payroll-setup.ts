/**
 * One-off, additive rollout of payroll processing: its permissions, the
 * standard salary components, current PF/ESI/TDS rules and a starter salary
 * structure. Unlike re-running seed.ts it never removes a role's existing
 * permissions, and it never overwrites components, rules or structures that
 * already exist, so edits made in the app survive. Safe to run twice.
 *
 *   npx tsx prisma/scripts/add-payroll-setup.ts
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  PrismaClient,
  type SalaryCalculationType,
  type SalaryComponentType,
} from '../../generated/prisma/client';

const PERMISSIONS: Array<{
  module: string;
  action: string;
  description: string;
}> = [
  {
    module: 'payroll',
    action: 'read',
    description:
      'View payroll runs, employee salaries, salary setup and tax declarations',
  },
  {
    module: 'payroll',
    action: 'manage',
    description:
      'Manage salary components, structures, statutory rules and employee salaries',
  },
  {
    module: 'payroll',
    action: 'process',
    description: 'Create, calculate, adjust and cancel payroll runs',
  },
  {
    module: 'payroll',
    action: 'approve',
    description: 'Approve, finalize and pay payroll runs, and publish payslips',
  },
  {
    module: 'tax-declarations',
    action: 'verify',
    description:
      "Verify or reject employees' tax declarations, or file one for them",
  },
  {
    module: 'tax-declarations',
    action: 'submit',
    description: 'File your own tax declaration',
  },
];

const MANAGER = PERMISSIONS.map((p) => `${p.module}:${p.action}`);
const SELF_SERVICE = ['tax-declarations:submit'];

// Mirrors rolePermissionMap in seed.ts: payroll admin sits with whoever can
// already read org-wide payroll reports; self-service with payroll-reports:read.
const GRANTS: Record<string, string[]> = {
  'Super Admin': MANAGER,
  HR: MANAGER,
  Employee: SELF_SERVICE,
};

interface ComponentSeed {
  code: string;
  name: string;
  type: SalaryComponentType;
  taxable?: boolean;
  pfApplicable?: boolean;
  esiApplicable?: boolean;
  professionalTaxable?: boolean;
  tdsApplicable?: boolean;
  lopApplicable?: boolean;
  isRecurring?: boolean;
}

const EARNING = {
  taxable: true,
  tdsApplicable: true,
  esiApplicable: true,
  professionalTaxable: true,
};

const COMPONENTS: ComponentSeed[] = [
  {
    code: 'BASIC',
    name: 'Basic Salary',
    type: 'EARNING',
    ...EARNING,
    pfApplicable: true,
  },
  { code: 'HRA', name: 'House Rent Allowance', type: 'EARNING', ...EARNING },
  { code: 'CONV', name: 'Conveyance Allowance', type: 'EARNING', ...EARNING },
  { code: 'SPA', name: 'Special Allowance', type: 'EARNING', ...EARNING },
  {
    code: 'LTA',
    name: 'Leave Travel Allowance',
    type: 'EARNING',
    taxable: true,
    tdsApplicable: true,
    lopApplicable: false,
    isRecurring: false,
  },
  {
    code: 'BONUS',
    name: 'Bonus',
    type: 'EARNING',
    taxable: true,
    tdsApplicable: true,
    lopApplicable: false,
    isRecurring: false,
  },
  // Computed by the payroll engine from statutory rules; never part of a structure.
  {
    code: 'PF_EMP',
    name: 'Provident Fund (Employee)',
    type: 'DEDUCTION',
    pfApplicable: true,
    lopApplicable: false,
  },
  {
    code: 'ESI_EMP',
    name: 'ESI (Employee)',
    type: 'DEDUCTION',
    esiApplicable: true,
    lopApplicable: false,
  },
  {
    code: 'PT',
    name: 'Professional Tax',
    type: 'DEDUCTION',
    professionalTaxable: true,
    lopApplicable: false,
  },
  {
    code: 'TDS',
    name: 'TDS (Income Tax)',
    type: 'DEDUCTION',
    tdsApplicable: true,
    lopApplicable: false,
  },
  {
    code: 'PF_ER',
    name: 'Provident Fund (Employer)',
    type: 'EMPLOYER_CONTRIBUTION',
    pfApplicable: true,
    lopApplicable: false,
  },
  {
    code: 'ESI_ER',
    name: 'ESI (Employer)',
    type: 'EMPLOYER_CONTRIBUTION',
    esiApplicable: true,
    lopApplicable: false,
  },
  {
    code: 'OT',
    name: 'Overtime',
    type: 'EARNING',
    taxable: true,
    tdsApplicable: true,
    lopApplicable: false,
    isRecurring: false,
  },
];

const RULES = [
  {
    type: 'PF' as const,
    name: "Employees' Provident Fund (EPF)",
    ruleVersion: 'EPF-2024',
    employeeRate: 12,
    employerRate: 12,
    wageCeiling: 15000,
    notes:
      'Employer share is split into EPS (8.33% up to ₹15,000) and EPF; EDLI 0.5% is added on top.',
  },
  {
    type: 'ESI' as const,
    name: "Employees' State Insurance (ESI)",
    ruleVersion: 'ESI-2024',
    employeeRate: 0.75,
    employerRate: 3.25,
    wageCeiling: 21000,
    notes: 'Applies while monthly gross is ₹21,000 or less.',
  },
  {
    type: 'TDS' as const,
    name: 'TDS on Salary (Income Tax)',
    ruleVersion: 'IT-FY2025-26',
    employeeRate: null,
    employerRate: null,
    wageCeiling: null,
    notes:
      'Finance Act 2025 slabs. New regime by default; old regime when the employee declares it.',
  },
];

const STRUCTURE: {
  code: string;
  name: string;
  description: string;
  components: Array<{
    code: string;
    calculation: SalaryCalculationType;
    percentage?: number;
    fixedAmount?: number;
  }>;
} = {
  code: 'STANDARD',
  name: 'Standard',
  description:
    'Basic 50% of gross, HRA 40% of basic, ₹1,600 conveyance, balance as special allowance',
  components: [
    { code: 'BASIC', calculation: 'PERCENTAGE_OF_GROSS', percentage: 50 },
    { code: 'HRA', calculation: 'PERCENTAGE_OF_BASIC', percentage: 40 },
    { code: 'CONV', calculation: 'FIXED', fixedAmount: 1600 },
    { code: 'SPA', calculation: 'BALANCE' },
  ],
};

const EFFECTIVE_FROM = new Date('2025-04-01T00:00:00.000Z');

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    const byName = new Map<string, string>();
    for (const entry of PERMISSIONS) {
      const name = `${entry.module}:${entry.action}`;
      const permission = await prisma.permission.upsert({
        where: { name },
        update: { description: entry.description },
        create: { name, ...entry },
      });
      byName.set(name, permission.id);
    }
    console.log(`Upserted ${PERMISSIONS.length} permissions`);

    for (const [roleName, names] of Object.entries(GRANTS)) {
      const role = await prisma.role.findUnique({ where: { name: roleName } });
      if (!role) {
        console.log(`Skipped role "${roleName}" (not found)`);
        continue;
      }
      const { count } = await prisma.rolePermission.createMany({
        data: names.map((name) => ({
          roleId: role.id,
          permissionId: byName.get(name)!,
        })),
        skipDuplicates: true,
      });
      console.log(`Granted ${count} new permission(s) to ${roleName}`);
    }

    const componentIds = new Map<string, string>();
    for (const { code, ...component } of COMPONENTS) {
      const row = await prisma.salaryComponent.upsert({
        where: { code },
        update: {},
        create: { code, ...component },
      });
      componentIds.set(code, row.id);
    }
    console.log(`Ensured ${COMPONENTS.length} salary components`);

    for (const rule of RULES) {
      const existing = await prisma.payrollStatutoryRule.findFirst({
        where: { type: rule.type, isActive: true },
      });
      if (existing) {
        console.log(`Kept existing ${rule.type} rule "${existing.name}"`);
        continue;
      }
      await prisma.payrollStatutoryRule.create({
        data: { ...rule, effectiveFrom: EFFECTIVE_FROM },
      });
      console.log(`Created ${rule.type} rule`);
    }

    const structure = await prisma.salaryStructure.findUnique({
      where: { code: STRUCTURE.code },
    });
    if (structure) {
      console.log(`Kept existing ${STRUCTURE.code} salary structure`);
    } else {
      await prisma.salaryStructure.create({
        data: {
          code: STRUCTURE.code,
          name: STRUCTURE.name,
          description: STRUCTURE.description,
          effectiveFrom: EFFECTIVE_FROM,
          components: {
            create: STRUCTURE.components.map((c, index) => ({
              componentId: componentIds.get(c.code)!,
              calculation: c.calculation,
              percentage: c.percentage,
              fixedAmount: c.fixedAmount,
              displayOrder: index,
            })),
          },
        },
      });
      console.log(`Created ${STRUCTURE.code} salary structure`);
    }
    console.log(
      'Professional tax is state-specific: add your states under Payroll → Statutory Rules.',
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
