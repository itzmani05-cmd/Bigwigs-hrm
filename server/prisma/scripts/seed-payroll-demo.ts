/**
 * Demo data to learn how payroll works. Creates six made-up employees, gives
 * each a salary, then runs payroll through the app's real services, so every
 * figure comes from the same engine the app uses:
 *
 *   - every month of the current financial year before this one is calculated,
 *     approved and finalized (older ones paid and published, the latest one
 *     left unpaid so you can try "Mark as paid" yourself);
 *   - the current month is calculated and waiting for approval.
 *
 * It needs the base payroll setup first (components, PF/ESI/TDS rules, the
 * STANDARD structure):  npx tsx prisma/scripts/add-payroll-setup.ts
 *
 * Safe to run twice: existing demo employees and existing runs are skipped.
 * Everything it creates uses @bigwigs-demo.test emails and DEMO### employee
 * codes, so it is easy to spot. Finalized runs are locked by the database, so
 * they cannot be deleted; run this against a development database only.
 *
 *   npm run seed:payroll-demo -- --yes
 */
import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import * as bcrypt from 'bcryptjs';
import { AppModule } from '../../src/app.module';
import { PayrollEmployeesService } from '../../src/payroll/payroll-employees.service';
import { PayrollRunsService } from '../../src/payroll/payroll-runs.service';
import { PrismaService } from '../../src/prisma/prisma.service';

const DEMO_DOMAIN = 'bigwigs-demo.test';
const DEMO_PASSWORD = 'Demo@12345';

// --- date helpers (UTC, "YYYY-MM-DD" keys) -----------------------------------

interface Month {
  year: number;
  month: number; // 1-12
}

const pad = (n: number) => String(n).padStart(2, '0');
const key = (year: number, month: number, day: number) =>
  `${year}-${pad(month)}-${pad(day)}`;
const lastDay = ({ year, month }: Month) =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();
const dayOfWeek = (k: string) => new Date(`${k}T00:00:00Z`).getUTCDay();
const isWeekday = (k: string) => ![0, 6].includes(dayOfWeek(k));
const addMonths = ({ year, month }: Month, delta: number): Month => {
  const index = year * 12 + (month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
};
const sameMonth = (a: Month, b: Month) =>
  a.year === b.year && a.month === b.month;
const label = ({ year, month }: Month) =>
  new Date(Date.UTC(year, month - 1, 1)).toLocaleString('en-IN', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
/** First weekday on or after `day` in the month. */
const weekdayFrom = (m: Month, day: number) => {
  let d = day;
  while (!isWeekday(key(m.year, m.month, d))) d += 1;
  return key(m.year, m.month, d);
};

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
const PREVIOUS = addMonths(CURRENT, -1);

/** Months of this financial year that come before the current one. */
const PAST_MONTHS: Month[] = [];
for (let m = FY_START; !sameMonth(m, CURRENT); m = addMonths(m, 1))
  PAST_MONTHS.push(m);

// --- the demo people ---------------------------------------------------------

interface DemoEmployee {
  code: string;
  first: string;
  last: string;
  state: string;
  joiningDate: string;
  monthlyGross: number;
  /** What this person is there to demonstrate. */
  story: string;
}

const EMPLOYEES: DemoEmployee[] = [
  {
    code: 'DEMO001',
    first: 'Aarav',
    last: 'Mehta',
    state: 'Karnataka',
    joiningDate: '2025-06-02',
    monthlyGross: 110000,
    story:
      'Typical salary on the NEW tax regime (the default): PF, Professional Tax and TDS. Compare with Diya, who earns the same.',
  },
  {
    code: 'DEMO002',
    first: 'Diya',
    last: 'Nair',
    state: 'Karnataka',
    joiningDate: '2025-03-10',
    monthlyGross: 110000,
    story:
      'Same salary as Aarav, but a verified OLD-regime tax declaration (rent, 80C, medical). Her TDS line differs because the regime changes taxable income.',
  },
  {
    code: 'DEMO003',
    first: 'Kabir',
    last: 'Singh',
    state: 'Karnataka',
    joiningDate: '2025-09-01',
    monthlyGross: 18000,
    story:
      'Gross is under 21,000, so ESI applies; too low for Professional Tax or TDS. One absent day (loss of pay).',
  },
  {
    code: 'DEMO004',
    first: 'Meera',
    last: 'Iyer',
    state: 'Maharashtra',
    joiningDate: '2025-01-13',
    monthlyGross: 32000,
    story:
      'Two absent days (loss of pay) and approved overtime, paid in the month its date falls in. Maharashtra, so the Maharashtra Professional Tax rule applies.',
  },
  {
    code: 'DEMO005',
    first: 'Rohan',
    last: 'Das',
    state: 'Karnataka',
    joiningDate: weekdayFrom(PREVIOUS, 10),
    monthlyGross: 60000,
    story: `Joined mid-month (${weekdayFrom(PREVIOUS, 10)}), so ${label(PREVIOUS)} is pro-rated; full pay from the month after.`,
  },
  {
    code: 'DEMO006',
    first: 'Sana',
    last: 'Khan',
    state: 'Karnataka',
    joiningDate: '2024-11-04',
    monthlyGross: 120000,
    story:
      'Salary revision part-way through the year (1,00,000 then 1,20,000): the history is kept and payslips change from that month. Highest earner, so the largest TDS.',
  },
];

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
    stateCode: 'MH',
    authorityName: 'Maharashtra State Tax on Professions Act',
    minimumSalary: 10000,
    maximumSalary: null,
    taxAmount: 200,
  },
];

// --- main --------------------------------------------------------------------

const log = (message = '') => console.log(message);

async function main() {
  if (!process.argv.includes('--yes')) {
    const host = (process.env.DATABASE_URL ?? '')
      .replace(/^.*@/, '')
      .replace(/\/.*$/, '');
    log(
      `This adds demo employees and payroll runs to the database at: ${host || '(DATABASE_URL not set)'}`,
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

    // 1. Prerequisites from add-payroll-setup.ts ------------------------------
    const structure = await prisma.salaryStructure.findUnique({
      where: { code: 'STANDARD' },
    });
    const pf = await prisma.payrollStatutoryRule.findFirst({
      where: { type: 'PF', isActive: true },
    });
    const employeeRole = await prisma.role.findUnique({
      where: { name: 'Employee' },
    });
    const admin = await prisma.userRole.findFirst({
      where: { revokedAt: null, role: { name: { in: ['Super Admin', 'HR'] } } },
      select: { userId: true },
    });
    const missing = [
      !structure && 'the STANDARD salary structure',
      !pf && 'the PF statutory rule',
      !employeeRole && 'the "Employee" role',
      !admin && 'a Super Admin or HR user',
    ].filter(Boolean);
    if (missing.length) {
      throw new Error(
        `Missing ${missing.join(', ')}. Run the base seed (prisma/seed.ts) and "npx tsx prisma/scripts/add-payroll-setup.ts" first.`,
      );
    }
    const actorId = admin!.userId;

    // 2. Professional Tax slabs (the app ships none; they are state-specific) --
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

    // 3. Employees, logins, salaries -------------------------------------------
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
    const ids = new Map<string, string>();
    for (const person of EMPLOYEES) {
      const email =
        `${person.first}.${person.last}@${DEMO_DOMAIN}`.toLowerCase();
      const existing = await prisma.employee.findUnique({
        where: { employeeCode: person.code },
      });
      if (existing) {
        ids.set(person.code, existing.id);
        log(`Kept ${person.code} ${person.first} ${person.last}`);
        continue;
      }
      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          fullName: `${person.first} ${person.last}`,
          isVerified: true,
        },
      });
      await prisma.userRole.create({
        data: {
          userId: user.id,
          roleId: employeeRole!.id,
          assignedBy: actorId,
          assignedAt: new Date(),
        },
      });
      const employee = await prisma.employee.create({
        data: {
          userId: user.id,
          employeeCode: person.code,
          firstName: person.first,
          lastName: person.last,
          displayName: `${person.first} ${person.last}`,
          employmentType: 'FULL_TIME',
          joiningDate: new Date(`${person.joiningDate}T00:00:00Z`),
          personalInfo: { create: { state: person.state, country: 'India' } },
        },
      });
      ids.set(person.code, employee.id);

      const salaryStart =
        person.joiningDate > key(FY_START.year, 4, 1)
          ? person.joiningDate
          : key(FY_START.year, 4, 1);
      const revisedFrom = key(
        addMonths(CURRENT, -2).year,
        addMonths(CURRENT, -2).month,
        1,
      );
      const revises = person.code === 'DEMO006' && revisedFrom > salaryStart;
      await salaries.assign(
        employee.id,
        {
          salaryStructureId: structure!.id,
          monthlyGross: revises ? 100000 : person.monthlyGross,
          effectiveFrom: salaryStart,
          reason: 'Demo data: starting salary',
        },
        actorId,
      );
      if (revises) {
        await salaries.assign(
          employee.id,
          {
            salaryStructureId: structure!.id,
            monthlyGross: person.monthlyGross,
            effectiveFrom: revisedFrom,
            reason: 'Demo data: annual revision',
          },
          actorId,
        );
      }
      log(
        `Created ${person.code} ${person.first} ${person.last}  (login: ${email})`,
      );
    }

    // 4. Things that change a payslip --------------------------------------------
    const idOf = (code: string) => ids.get(code)!;
    const month = (offsetFromCurrent: number) =>
      addMonths(CURRENT, offsetFromCurrent);

    // Loss of pay: an explicit ABSENT mark on a working day. (No attendance row
    // is NOT treated as absence; HR has to mark it.)
    const absences: Array<[string, Month, number]> = [
      ['DEMO003', PAST_MONTHS.at(-2) ?? PREVIOUS, 7],
      ['DEMO004', PAST_MONTHS.at(-2) ?? PREVIOUS, 12],
      ['DEMO004', PAST_MONTHS.at(-2) ?? PREVIOUS, 13],
      ['DEMO001', CURRENT, 8],
    ];
    for (const [code, m, day] of absences) {
      const date = weekdayFrom(m, day);
      await prisma.attendance.upsert({
        where: {
          employeeId_attendanceDate: {
            employeeId: idOf(code),
            attendanceDate: new Date(`${date}T00:00:00Z`),
          },
        },
        update: {},
        create: {
          employeeId: idOf(code),
          attendanceDate: new Date(`${date}T00:00:00Z`),
          status: 'ABSENT',
        },
      });
    }

    // Approved overtime is paid in whichever run covers its date.
    const otDate = weekdayFrom(PREVIOUS, 18);
    const hasOvertime = await prisma.payrollOvertime.findFirst({
      where: { employeeId: idOf('DEMO004') },
    });
    if (!hasOvertime) {
      await prisma.payrollOvertime.create({
        data: {
          employeeId: idOf('DEMO004'),
          overtimeDate: new Date(`${otDate}T00:00:00Z`),
          hours: 4,
          ratePerHour: 300,
          amount: 1200,
          isApproved: true,
          reason: 'Demo data: month-end release support',
        },
      });
    }

    // A verified old-regime declaration for Diya.
    await prisma.taxDeclaration.upsert({
      where: {
        employeeId_financialYear: {
          employeeId: idOf('DEMO002'),
          financialYear: FINANCIAL_YEAR,
        },
      },
      update: {},
      create: {
        employeeId: idOf('DEMO002'),
        financialYear: FINANCIAL_YEAR,
        taxRegime: 'OLD',
        status: 'VERIFIED',
        rentPaid: 180000,
        investments: 120000,
        medicalInsurance: 20000,
        notes: 'Demo data',
        submittedAt: new Date(),
        verifiedAt: new Date(),
      },
    });

    // 5. Payroll runs --------------------------------------------------------------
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
        `${label(CURRENT)}: ${result.calculated} employees → calculated, waiting for your approval`,
      );
    } else {
      log(`Kept ${label(CURRENT)} run`);
    }

    // 6. What to look at ---------------------------------------------------------------
    log();
    log('Done. Where to look (sign in as a Super Admin or HR user):');
    log('  Payroll → Payroll Runs ......... the runs and their statuses');
    log(
      `  Payroll → ${label(CURRENT)} run ... click a person to see every earning, deduction and the days paid`,
    );
    log('  Payroll → Employees ............ salaries (Sana shows a revision)');
    log(
      "  Payroll → Tax Declarations ..... Diya's verified old-regime declaration",
    );
    log(
      '  Payroll → Statutory Rules ...... PF / ESI / TDS rules and the Professional Tax slabs',
    );
    log();
    log(
      `Employee logins use the password ${DEMO_PASSWORD} (open "My Payslips" as one of them):`,
    );
    for (const person of EMPLOYEES) {
      log(
        `  ${person.first}.${person.last}@${DEMO_DOMAIN}`
          .toLowerCase()
          .padEnd(46) + person.story,
      );
    }
  } finally {
    await app.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
