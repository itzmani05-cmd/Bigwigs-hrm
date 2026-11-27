/**
 * Gives TEST001 a salary and finalized, paid, published payslips for the two
 * most recent full months. Uses the app's real payroll services.
 *   nest build && node dist/prisma/scripts/seed-test-payslips.js
 */
import 'dotenv/config';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../src/app.module';
import { PayrollEmployeesService } from '../../src/payroll/payroll-employees.service';
import { PayrollRunsService } from '../../src/payroll/payroll-runs.service';
import { PrismaService } from '../../src/prisma/prisma.service';

const pad = (n: number) => String(n).padStart(2, '0');

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error'],
  });
  try {
    const prisma = app.get(PrismaService, { strict: false });
    const salaries = app.get(PayrollEmployeesService, { strict: false });
    const runs = app.get(PayrollRunsService, { strict: false });
    const emp = await prisma.employee.findUnique({
      where: { employeeCode: 'TEST001' },
    });
    const structure = await prisma.salaryStructure.findUnique({
      where: { code: 'STANDARD' },
    });
    const admin = await prisma.userRole.findFirst({
      where: { revokedAt: null, role: { name: { in: ['Super Admin', 'HR'] } } },
      select: { userId: true },
    });
    if (!emp || !structure || !admin)
      throw new Error('Missing TEST001, STANDARD structure or an admin user');

    const now = new Date();
    const months = [2, 1].map((back) => {
      const d = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - back, 1),
      );
      return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1 };
    });
    const start = `${months[0].year}-${pad(months[0].month)}-01`;

    const has = await prisma.employeeSalary.findFirst({
      where: { employeeId: emp.id },
    });
    if (!has) {
      await salaries.assign(
        emp.id,
        {
          salaryStructureId: structure.id,
          monthlyGross: 60000,
          effectiveFrom: start,
          reason: 'Test data: starting salary',
        },
        admin.userId,
      );
      console.log('Salary assigned: 60,000/month from', start);
    }

    for (const m of months) {
      const existing = await prisma.payrollRun.findUnique({
        where: {
          payrollMonth_payrollYear: {
            payrollMonth: m.month,
            payrollYear: m.year,
          },
        },
      });
      if (existing && existing.status !== 'CANCELLED') {
        console.log(
          `Run ${m.month}/${m.year} already ${existing.status}; left alone`,
        );
        continue;
      }
      const last = new Date(Date.UTC(m.year, m.month, 0)).getUTCDate();
      const payDate = `${m.year}-${pad(m.month)}-${pad(last)}`;
      const run = await runs.create(
        { payrollMonth: m.month, payrollYear: m.year, payDate },
        admin.userId,
      );
      const r = await runs.calculate(run.id, admin.userId);
      await runs.approve(run.id, admin.userId);
      await runs.finalize(run.id, 'BANK_TRANSFER', admin.userId);
      await runs.markPaid(
        run.id,
        {
          method: 'BANK_TRANSFER',
          transactionRef: `TEST-${m.year}${pad(m.month)}`,
          paidAt: `${payDate}T10:00:00Z`,
        },
        admin.userId,
      );
      await runs.publishPayslips(run.id, undefined, admin.userId);
      console.log(
        `${m.month}/${m.year}: ${r.calculated} employee(s) paid, payslips published`,
      );
    }
  } finally {
    await app.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
