/**
 * Payroll for the two-shift crew (the 30 SHF people from seed-two-shift-data.ts).
 *
 * Gives each person a salary on the STANDARD structure, adds a few things that change a payslip
 * (approved night-shift overtime, two verified old-regime tax declarations), then runs payroll
 * through the app's real services so every figure comes from the same engine the app uses:
 *
 *   - the three months before this one are calculated, approved and finalized (the first two
 *     are also paid with payslips published; the latest is left unpaid so "Mark as paid" can be tried);
 *   - the current month is calculated and waiting for approval.
 *
 * Loss of pay comes from the ABSENT attendance days already in the database.
 * Needs the base payroll setup (add-payroll-setup.ts) and seed-two-shift-data.ts.
 * Safe to run twice: existing salaries, declarations, overtime and runs are skipped.
 * Finalized runs are locked by the database; run this against a development database only.
 *
 *   npx tsx prisma/scripts/seed-two-shift-payroll.ts --yes
 */
import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../src/app.module';
import { PayrollEmployeesService } from '../../src/payroll/payroll-employees.service';
import { PayrollRunsService } from '../../src/payroll/payroll-runs.service';
import { PrismaService } from '../../src/prisma/prisma.service';

interface Month {
  year: number;
  month: number; // 1-12
}

const pad = (n: number) => String(n).padStart(2, '0');
const key = (year: number, month: number, day: number) =>
  `${year}-${pad(month)}-${pad(day)}`;
const lastDay = ({ year, month }: Month) =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();
const addMonths = ({ year, month }: Month, delta: number): Month => {
  const index = year * 12 + (month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
};
const label = ({ year, month }: Month) =>
  new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en-IN', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

const today = new Date();
const CURRENT: Month = {
  year: today.getUTCFullYear(),
  month: today.getUTCMonth() + 1,
};
const FY_START: Month = {
  year: CURRENT.month >= 4 ? CURRENT.year : CURRENT.year - 1,
  month: 4,
};
const FINANCIAL_YEAR = `${FY_START.year}-${FY_START.year + 1}`;
/** The three months before this one, oldest first. */
const PAST_MONTHS: Month[] = [
  addMonths(CURRENT, -3),
  addMonths(CURRENT, -2),
  addMonths(CURRENT, -1),
];

const hash = (text: string) => {
  let h = 2166136261;
  for (const c of text) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const rng = (seed: string) => {
  let a = hash(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// The database allows one active Professional Tax slab per state at a time.
const PT_RULES = [
  {
    stateCode: 'KA',
    authorityName:
      'Karnataka Tax on Professions, Trades, Callings and Employments Act',
    minimumSalary: 25000,
    maximumSalary: null,
    taxAmount: 200,
  },
  {
    stateCode: 'TN',
    authorityName: 'Tamil Nadu Municipal Laws (Professional Tax)',
    minimumSalary: 21000,
    maximumSalary: null,
    taxAmount: 208,
  },
];

const SALARY_BANDS = [
  19500, 20500, 27000, 31000, 36000, 42000, 48000, 55000, 62000,
];

const log = (message = '') => console.log(message);

async function main() {
  if (!process.argv.includes('--yes')) {
    const host = (process.env.DATABASE_URL ?? '')
      .replace(/^.*@/, '')
      .replace(/\/.*$/, '');
    log(
      `This adds salaries and payroll runs for the SHF people to: ${host || '(DATABASE_URL not set)'}`,
    );
    log(
      'Finalized payroll runs cannot be deleted afterwards. Use a development database.',
    );
    log('Re-run with --yes to continue.');
    process.exit(1);
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to add demo data with NODE_ENV=production.');
  }

  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error'],
  });
  try {
    const prisma = app.get(PrismaService, { strict: false });
    const salaries = app.get(PayrollEmployeesService, { strict: false });
    const runs = app.get(PayrollRunsService, { strict: false });

    // 1. Prerequisites ------------------------------------------------------------
    const structure = await prisma.salaryStructure.findUnique({
      where: { code: 'STANDARD' },
    });
    const pf = await prisma.payrollStatutoryRule.findFirst({
      where: { type: 'PF', isActive: true },
    });
    const admin = await prisma.userRole.findFirst({
      where: { revokedAt: null, role: { name: { in: ['Super Admin', 'HR'] } } },
      select: { userId: true },
    });
    const missing = [
      !structure && 'the STANDARD salary structure',
      !pf && 'the PF statutory rule',
      !admin && 'a Super Admin or HR user',
    ].filter(Boolean);
    if (missing.length) {
      throw new Error(
        `Missing ${missing.join(', ')}. Run "npx tsx prisma/scripts/add-payroll-setup.ts" first.`,
      );
    }
    const actorId = admin!.userId;

    const people = await prisma.employee.findMany({
      where: { employeeCode: { startsWith: 'SHF' } },
      select: {
        id: true,
        employeeCode: true,
        joiningDate: true,
        shift: { select: { code: true } },
      },
      orderBy: { employeeCode: 'asc' },
    });
    if (people.length < 30)
      throw new Error(
        'Run seed-two-shift-data.ts first (expected 30 SHF employees).',
      );

    // 2. Professional Tax slabs ---------------------------------------------------------
    for (const rule of PT_RULES) {
      const exists = await prisma.professionalTaxRule.findFirst({
        where: { stateCode: rule.stateCode, isActive: true },
      });
      if (!exists) {
        await prisma.professionalTaxRule.create({
          data: {
            ...rule,
            frequency: 'MONTHLY',
            effectiveFrom: new Date(`${FY_START.year}-04-01T00:00:00Z`),
          },
        });
        log(
          `Created Professional Tax slab ${rule.stateCode} from ₹${rule.minimumSalary}`,
        );
      }
    }

    // 3. Salaries ---------------------------------------------------------------------------
    const fyStart = key(FY_START.year, 4, 1);
    let assigned = 0;
    for (const person of people) {
      const hasSalary = await prisma.employeeSalary.count({
        where: { employeeId: person.id },
      });
      if (hasSalary > 0) continue;
      const r = rng(`${person.employeeCode}:salary`);
      const leader = ['SHF101', 'SHF301'].includes(person.employeeCode);
      const monthlyGross = leader
        ? 85000
        : SALARY_BANDS[Math.floor(r() * SALARY_BANDS.length)];
      const joined = person.joiningDate.toISOString().slice(0, 10);
      await salaries.assign(
        person.id,
        {
          salaryStructureId: structure!.id,
          monthlyGross,
          effectiveFrom: joined > fyStart ? joined : fyStart,
          reason: 'Demo data: starting salary',
        },
        actorId,
      );
      assigned += 1;
    }
    log(`Salaries assigned: ${assigned}`);

    // 4. Things that change a payslip ---------------------------------------------------------
    // Approved night-shift overtime in each of the past months for three night-crew people.
    const night = people.filter((p) => p.shift?.code === 'NGT').slice(1, 4);
    let overtime = 0;
    for (const person of night) {
      for (const m of PAST_MONTHS) {
        const date = new Date(`${key(m.year, m.month, 18)}T00:00:00Z`);
        const exists = await prisma.payrollOvertime.findFirst({
          where: { employeeId: person.id, overtimeDate: date },
        });
        if (exists) continue;
        const hours =
          2 + Math.floor(rng(`${person.employeeCode}:${m.month}:ot`)() * 5);
        await prisma.payrollOvertime.create({
          data: {
            employeeId: person.id,
            overtimeDate: date,
            hours,
            ratePerHour: 250,
            amount: hours * 250,
            isApproved: true,
            reason: 'Demo data: extra night-shift cover',
          },
        });
        overtime += 1;
      }
    }
    log(`Overtime entries: ${overtime}`);

    // Two verified old-regime declarations.
    for (const person of people.slice(5, 7)) {
      await prisma.taxDeclaration.upsert({
        where: {
          employeeId_financialYear: {
            employeeId: person.id,
            financialYear: FINANCIAL_YEAR,
          },
        },
        update: {},
        create: {
          employeeId: person.id,
          financialYear: FINANCIAL_YEAR,
          taxRegime: 'OLD',
          status: 'VERIFIED',
          rentPaid: 150000,
          investments: 100000,
          medicalInsurance: 18000,
          notes: 'Demo data',
          submittedAt: new Date(),
          verifiedAt: new Date(),
        },
      });
    }

    // 5. Payroll runs -------------------------------------------------------------------------------
    const exists = (m: Month) =>
      prisma.payrollRun.findUnique({
        where: {
          payrollMonth_payrollYear: {
            payrollMonth: m.month,
            payrollYear: m.year,
          },
        },
      });

    for (const [index, m] of PAST_MONTHS.entries()) {
      const existing = await exists(m);
      if (existing && existing.status !== 'CANCELLED') {
        log(`Kept ${label(m)} run (${existing.status})`);
        continue;
      }
      const isLatest = index === PAST_MONTHS.length - 1;
      const payDate = key(m.year, m.month, lastDay(m));
      const created = await runs.create(
        { payrollMonth: m.month, payrollYear: m.year, payDate },
        actorId,
      );
      const result = await runs.calculate(created.id, actorId);
      await runs.approve(created.id, actorId);
      await runs.finalize(created.id, 'BANK_TRANSFER', actorId);
      if (!isLatest) {
        await runs.markPaid(
          created.id,
          {
            method: 'BANK_TRANSFER',
            transactionRef: `DEMO-${m.year}${pad(m.month)}`,
            paidAt: `${payDate}T10:00:00Z`,
          },
          actorId,
        );
        await runs.publishPayslips(created.id, undefined, actorId);
      }
      log(
        `${label(m)}: ${result.calculated} employees → finalized${isLatest ? '' : ', paid, payslips published'}`,
      );
    }

    if (!(await exists(CURRENT))) {
      const created = await runs.create(
        {
          payrollMonth: CURRENT.month,
          payrollYear: CURRENT.year,
          payDate: key(CURRENT.year, CURRENT.month, lastDay(CURRENT)),
        },
        actorId,
      );
      const result = await runs.calculate(created.id, actorId);
      log(
        `${label(CURRENT)}: ${result.calculated} employees → calculated, waiting for approval`,
      );
    } else {
      log(`Kept ${label(CURRENT)} run`);
    }
    log(
      '\nDone. See Payroll → Payroll Runs, Employees, Tax Declarations and Statutory Rules.',
    );
  } finally {
    await app.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
