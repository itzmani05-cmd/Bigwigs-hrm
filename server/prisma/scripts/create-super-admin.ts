/**
 * Creates the Super Admin account (admin@company.com) that the demo-data scripts expect,
 * plus an HR and a Project Manager login, in a FRESH local database only.
 * Safe to re-run: skips any email that already exists.
 *
 *   DATABASE_URL=postgresql://postgres@127.0.0.1:5432/bigwigs_demo node dist/prisma/scripts/create-super-admin.js
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { PrismaClient } from '../../generated/prisma/client';

const PASSWORD = 'Demo@12345';

const ACCOUNTS = [
  {
    email: 'admin@company.com',
    role: 'Super Admin',
    fullName: 'Super Admin',
    first: 'Super',
    last: 'Admin',
    code: 'EMP001',
  },
  {
    email: 'hr.user@company.com',
    role: 'HR',
    fullName: 'Hema Raman',
    first: 'Hema',
    last: 'Raman',
    code: 'EMP002',
  },
  {
    email: 'pm.user@company.com',
    role: 'Project Manager',
    fullName: 'Pranav Menon',
    first: 'Pranav',
    last: 'Menon',
    code: 'EMP003',
  },
];

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    const passwordHash = await bcrypt.hash(PASSWORD, 10);
    let firstUserId: string | null = null;
    for (const account of ACCOUNTS) {
      const existing = await prisma.user.findUnique({
        where: { email: account.email },
      });
      if (existing) {
        firstUserId ??= existing.id;
        console.log(`${account.email} already exists.`);
        continue;
      }
      const role = await prisma.role.findUnique({
        where: { name: account.role },
      });
      if (!role)
        throw new Error(
          `"${account.role}" role missing; run the base seed first.`,
        );
      const user = await prisma.user.create({
        data: {
          email: account.email,
          passwordHash,
          fullName: account.fullName,
          isVerified: true,
          isActive: true,
        },
      });
      firstUserId ??= user.id;
      await prisma.userRole.create({
        data: {
          userId: user.id,
          roleId: role.id,
          assignedBy: firstUserId,
          assignedAt: new Date(),
        },
      });
      const joined = new Date();
      joined.setUTCMonth(joined.getUTCMonth() - 6, 1);
      joined.setUTCHours(0, 0, 0, 0);
      await prisma.employee.create({
        data: {
          userId: user.id,
          employeeCode: account.code,
          firstName: account.first,
          lastName: account.last,
          displayName: account.fullName,
          employmentType: 'FULL_TIME',
          joiningDate: joined,
          personalInfo: { create: { state: 'Tamil Nadu', country: 'India' } },
        },
      });
      console.log(`Created ${account.email} (${account.role}).`);
    }
    console.log(`Password for all: ${PASSWORD}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
