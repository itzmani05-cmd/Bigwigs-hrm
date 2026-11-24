/**
 * Creates one Admin user (with a linked employee record) and nothing else.
 * Safe to re-run: skips if the email already exists.
 *   npx nest build && node dist/prisma/scripts/create-admin-user.js
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { PrismaClient } from '../../generated/prisma/client';

const CODE = 'ADM001';
const EMAIL = 'admin@bigwigs-demo.test';
const PASSWORD = 'Demo@12345';

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    if (await prisma.user.findUnique({ where: { email: EMAIL } })) {
      console.log(`${EMAIL} already exists.`);
    } else {
      const role = await prisma.role.findUnique({ where: { name: 'Admin' } });
      if (!role) throw new Error('"Admin" role missing; run the base seed.');
      const superAdmin = await prisma.userRole.findFirst({
        where: { revokedAt: null, role: { name: 'Super Admin' } },
        select: { userId: true },
      });
      const user = await prisma.user.create({
        data: {
          email: EMAIL,
          passwordHash: await bcrypt.hash(PASSWORD, 10),
          fullName: 'Demo Admin',
          isVerified: true,
          isActive: true,
        },
      });
      await prisma.userRole.create({
        data: {
          userId: user.id,
          roleId: role.id,
          assignedBy: superAdmin?.userId ?? user.id,
          assignedAt: new Date(),
        },
      });
      const joined = new Date();
      joined.setUTCHours(0, 0, 0, 0);
      await prisma.employee.create({
        data: {
          userId: user.id,
          employeeCode: CODE,
          firstName: 'Demo',
          lastName: 'Admin',
          displayName: 'Demo Admin',
          employmentType: 'FULL_TIME',
          joiningDate: joined,
          personalInfo: { create: { state: 'Tamil Nadu', country: 'India' } },
        },
      });
      console.log(`Created ${EMAIL} (${CODE}).`);
    }
    console.log(`Login: ${EMAIL}\nPassword: ${PASSWORD}`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
