/**
 * Creates one test employee (TEST001) with ~2 months of attendance.
 * Safe to re-run: skips if the employee already exists.
 *   npx ts-node prisma/scripts/seed-test-employee.ts
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { PrismaClient } from '../../generated/prisma/client';

const CODE = 'TEST001';
const EMAIL = 'test.employee@bigwigs-demo.test';
const PASSWORD = 'Test@12345';

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    if (await prisma.employee.findUnique({ where: { employeeCode: CODE } })) {
      console.log(`${CODE} already exists.`);
    } else {
      const role = await prisma.role.findUnique({
        where: { name: 'Employee' },
      });
      if (!role) throw new Error('"Employee" role missing; run the base seed.');
      const admin = await prisma.userRole.findFirst({
        where: {
          revokedAt: null,
          role: { name: { in: ['Super Admin', 'HR'] } },
        },
        select: { userId: true },
      });
      const user = await prisma.user.create({
        data: {
          email: EMAIL,
          passwordHash: await bcrypt.hash(PASSWORD, 10),
          fullName: 'Test Employee',
          isVerified: true,
          isActive: true,
        },
      });
      await prisma.userRole.create({
        data: {
          userId: user.id,
          roleId: role.id,
          assignedBy: admin?.userId ?? user.id,
          assignedAt: new Date(),
        },
      });
      const start = new Date();
      start.setUTCMonth(start.getUTCMonth() - 2, 1);
      start.setUTCHours(0, 0, 0, 0);
      const emp = await prisma.employee.create({
        data: {
          userId: user.id,
          employeeCode: CODE,
          firstName: 'Test',
          lastName: 'Employee',
          displayName: 'Test Employee',
          employmentType: 'FULL_TIME',
          joiningDate: start,
          personalInfo: { create: { state: 'Tamil Nadu', country: 'India' } },
        },
      });

      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      let n = 0;
      for (
        let d = new Date(start);
        d < today;
        d.setUTCDate(d.getUTCDate() + 1)
      ) {
        const dow = d.getUTCDay();
        if (dow === 0 || dow === 6) continue;
        n++;
        const date = new Date(d);
        // Deterministic variety: every 11th day absent, every 7th late, every 13th early checkout.
        const status =
          n % 11 === 0
            ? 'ABSENT'
            : n % 7 === 0
              ? 'LATE'
              : n % 13 === 0
                ? 'EARLY_CHECKOUT'
                : 'PRESENT';
        if (status === 'ABSENT') {
          await prisma.attendance.create({
            data: { employeeId: emp.id, attendanceDate: date, status },
          });
          continue;
        }
        const late = status === 'LATE' ? 25 : 0;
        // 09:30 IST = 04:00 UTC; shift ends 18:30 IST (12:30 UTC), or 15:30 IST if early.
        const inAt = new Date(date.getTime() + (4 * 60 + late) * 60000);
        const outAt = new Date(
          date.getTime() + (status === 'EARLY_CHECKOUT' ? 10 : 12.5) * 3600000,
        );
        const breakMin = 45;
        const work =
          Math.round((outAt.getTime() - inAt.getTime()) / 60000) - breakMin;
        const att = await prisma.attendance.create({
          data: {
            employeeId: emp.id,
            attendanceDate: date,
            status,
            checkInAt: inAt,
            checkOutAt: outAt,
            lateMinutes: late,
            totalWorkMinutes: work,
            totalBreakMinutes: breakMin,
          },
        });
        await prisma.workSession.create({
          data: {
            employeeId: emp.id,
            attendanceId: att.id,
            startedAt: inAt,
            endedAt: outAt,
            durationMinutes: work + breakMin,
          },
        });
      }
      console.log(`Created ${CODE} with ${n} weekdays of attendance.`);
    }
    console.log(`Login: ${EMAIL}\nPassword: ${PASSWORD}\nEmployee ID: ${CODE}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
