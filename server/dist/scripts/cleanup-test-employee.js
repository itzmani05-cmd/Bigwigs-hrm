"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../generated/prisma/client");
async function main() {
    const prisma = new client_1.PrismaClient({
        adapter: new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });
    const email = 'attendance-debug-test@example.com';
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        console.log('Nothing to clean up.');
        await prisma.$disconnect();
        return;
    }
    const employee = await prisma.employee.findUnique({ where: { userId: user.id } });
    if (employee) {
        await prisma.workSession.deleteMany({ where: { employeeId: employee.id } });
        await prisma.attendance.deleteMany({ where: { employeeId: employee.id } });
        await prisma.employee.delete({ where: { id: employee.id } });
    }
    await prisma.userRole.deleteMany({ where: { userId: user.id } });
    await prisma.authSession.deleteMany({ where: { userId: user.id } });
    await prisma.user.delete({ where: { id: user.id } });
    console.log('Cleaned up debug test employee/user.');
    await prisma.$disconnect();
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=cleanup-test-employee.js.map