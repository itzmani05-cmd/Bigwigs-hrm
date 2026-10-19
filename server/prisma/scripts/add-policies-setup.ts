/**
 * One-off, additive rollout of company policy documents: the two permissions
 * and who gets them. Unlike re-running seed.ts it never removes anything a
 * role already has, so edits made on the Roles page survive. Safe to run twice.
 *
 *   npx tsx prisma/scripts/add-policies-setup.ts
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client';

const PERMISSIONS = [
  {
    module: 'policies',
    action: 'read',
    description: 'View and download company policy documents',
  },
  {
    module: 'policies',
    action: 'manage',
    description:
      'Upload, edit, replace and delete company policy documents (leave, overtime, shift...)',
  },
];

// Mirrors rolePermissionMap in seed.ts: everyone can read; HR and the admins manage.
const READ = ['policies:read'];
const MANAGE = ['policies:read', 'policies:manage'];
const GRANTS: Record<string, string[]> = {
  'Super Admin': MANAGE,
  Admin: MANAGE,
  HR: MANAGE,
  'Project Manager': READ,
  'Team Leader': READ,
  Employee: READ,
};

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    const ids = new Map<string, string>();
    for (const entry of PERMISSIONS) {
      const name = `${entry.module}:${entry.action}`;
      const permission = await prisma.permission.upsert({
        where: { name },
        update: { description: entry.description },
        create: { name, ...entry },
      });
      ids.set(name, permission.id);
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
          permissionId: ids.get(name)!,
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
