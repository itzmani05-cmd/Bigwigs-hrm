"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../../generated/prisma/client");
const PERMISSIONS = [
    { module: 'assets', action: 'read', description: 'View the company asset register' },
    { module: 'assets', action: 'create', description: 'Add assets to the register' },
    { module: 'assets', action: 'update', description: 'Edit assets and manage their documents' },
    { module: 'assets', action: 'delete', description: 'Delete assets that have no history' },
    { module: 'assets', action: 'assign', description: 'Assign assets to employees and take them back' },
    { module: 'assets', action: 'maintain', description: 'Send assets for repair and close repair jobs' },
    { module: 'assets', action: 'retire', description: 'Retire and restore assets' },
    { module: 'asset-setup', action: 'manage', description: 'Manage asset categories, locations and vendors' },
    { module: 'asset-requests', action: 'review', description: 'Approve or reject employee asset requests' },
    { module: 'my-assets', action: 'read', description: 'View the assets assigned to you' },
    {
        module: 'my-assets',
        action: 'request',
        description: 'Request assets, report issues and ask for returns or replacements',
    },
];
const MANAGER = PERMISSIONS.filter((p) => p.module !== 'my-assets').map((p) => `${p.module}:${p.action}`);
const SELF_SERVICE = ['my-assets:read', 'my-assets:request'];
const GRANTS = {
    'Super Admin': [...MANAGER, ...SELF_SERVICE],
    Admin: [...MANAGER, ...SELF_SERVICE],
    HR: [...MANAGER, ...SELF_SERVICE],
    'Project Manager': SELF_SERVICE,
    'Team Leader': SELF_SERVICE,
    Employee: SELF_SERVICE,
};
const CATEGORIES = [
    { name: 'Laptop', code: 'LAP' },
    { name: 'Monitor', code: 'MON' },
    { name: 'Keyboard', code: 'KBD' },
    { name: 'Mouse', code: 'MSE' },
    { name: 'Mobile', code: 'PHN' },
    { name: 'Printer', code: 'PRN' },
    { name: 'Chair', code: 'CHR' },
    { name: 'Table', code: 'TBL' },
    { name: 'Desk', code: 'DSK' },
    { name: 'Cabinet', code: 'CAB' },
];
async function main() {
    const prisma = new client_1.PrismaClient({
        adapter: new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });
    try {
        const byName = new Map();
        for (const entry of PERMISSIONS) {
            const name = `${entry.module}:${entry.action}`;
            const permission = await prisma.permission.upsert({
                where: { name },
                update: { description: entry.description },
                create: { name, ...entry },
            });
            byName.set(name, permission.id);
        }
        console.log(`Upserted ${PERMISSIONS.length} permissions`);
        for (const [roleName, names] of Object.entries(GRANTS)) {
            const role = await prisma.role.findUnique({ where: { name: roleName } });
            if (!role) {
                console.log(`Skipped role "${roleName}" (not found)`);
                continue;
            }
            const { count } = await prisma.rolePermission.createMany({
                data: names.map((name) => ({ roleId: role.id, permissionId: byName.get(name) })),
                skipDuplicates: true,
            });
            console.log(`Granted ${count} new permission(s) to ${roleName}`);
        }
        for (const category of CATEGORIES) {
            await prisma.assetCategory.upsert({
                where: { code: category.code },
                update: {},
                create: category,
            });
        }
        console.log(`Ensured ${CATEGORIES.length} asset categories`);
    }
    finally {
        await prisma.$disconnect();
    }
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=add-asset-permissions.js.map