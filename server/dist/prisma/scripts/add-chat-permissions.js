"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../../generated/prisma/client");
const PERMISSIONS = [
    { module: 'chat', action: 'read', description: 'Read company and project chat' },
    { module: 'chat', action: 'post', description: 'Post and edit your own chat messages' },
    { module: 'chat', action: 'moderate', description: 'Delete any message in company and project chat' },
];
const MEMBER = ['chat:read', 'chat:post'];
const MODERATOR = [...MEMBER, 'chat:moderate'];
const GRANTS = {
    'Super Admin': MODERATOR,
    Admin: MODERATOR,
    HR: MODERATOR,
    'Project Manager': MEMBER,
    'Team Leader': MEMBER,
    Employee: MEMBER,
};
async function main() {
    const prisma = new client_1.PrismaClient({
        adapter: new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });
    try {
        const ids = new Map();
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
                data: names.map((name) => ({ roleId: role.id, permissionId: ids.get(name) })),
                skipDuplicates: true,
            });
            console.log(`Granted ${count} new permission(s) to ${roleName}`);
        }
    }
    finally {
        await prisma.$disconnect();
    }
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=add-chat-permissions.js.map