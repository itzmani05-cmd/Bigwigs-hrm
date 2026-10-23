/**
 * One-off, additive rollout of the resignation / offboarding permissions and
 * who gets them. Unlike re-running seed.ts it never removes anything a role
 * already has, so edits made on the Roles page survive. Safe to run twice.
 *
 *   npx tsx prisma/scripts/add-exit-setup.ts
 */
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client';

const PERMISSIONS = [
  {
    module: 'exit',
    action: 'submit',
    description: 'Submit, view and withdraw your own resignation',
  },
  {
    module: 'exit',
    action: 'manage',
    description: 'Approve exits, run offboarding and revoke access',
  },
  {
    module: 'checklists',
    action: 'read',
    description: 'View onboarding and offboarding checklists',
  },
  {
    module: 'checklists',
    action: 'update',
    description: 'Complete, skip or block checklist items',
  },
  {
    module: 'checklists',
    action: 'manage',
    description: 'Start checklists for employees',
  },
];

// Mirrors rolePermissionMap in seed.ts: everyone can resign; HR and the admins run offboarding.
const SUBMIT = ['exit:submit'];
const MANAGE = [
  'exit:submit',
  'exit:manage',
  'checklists:read',
  'checklists:update',
  'checklists:manage',
];
const GRANTS: Record<string, string[]> = {
  'Super Admin': MANAGE,
  Admin: MANAGE,
  HR: MANAGE,
  'Project Manager': SUBMIT,
  'Team Leader': SUBMIT,
  Employee: SUBMIT,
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
