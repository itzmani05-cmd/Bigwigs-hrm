/**
 * One-off, additive: lets Team Leaders and Project Managers fill in their own
 * details during account setup (the API limits them to their own record).
 * Never removes anything. Safe to run twice.
 *
 *   npx tsx prisma/scripts/add-signup-setup.ts
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client';

// Mirrors selfServiceProfilePermissions in seed.ts.
const NAMES = [
  'employee-personal-info:read',
  'employee-personal-info:update',
  'employee-emergency-contacts:read',
  'employee-emergency-contacts:create',
  'employee-emergency-contacts:update',
  'employee-emergency-contacts:delete',
  'employee-bank-details:read',
  'employee-bank-details:update',
  'employee-documents:read',
  'employee-documents:create',
];
const ROLES = ['Project Manager', 'Team Leader'];

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    const permissions = await prisma.permission.findMany({
      where: { name: { in: NAMES } },
      select: { id: true },
    });
    if (permissions.length !== NAMES.length) {
      throw new Error('Some permissions are missing; run the base seed first.');
    }
    for (const roleName of ROLES) {
      const role = await prisma.role.findUnique({ where: { name: roleName } });
      if (!role) {
        console.log(`Skipped role "${roleName}" (not found)`);
        continue;
      }
      const { count } = await prisma.rolePermission.createMany({
        data: permissions.map(({ id }) => ({
          roleId: role.id,
          permissionId: id,
        })),
        skipDuplicates: true,
      });
      console.log(`Granted ${count} new permission(s) to ${roleName}`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
