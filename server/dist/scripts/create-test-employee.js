"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const adapter_pg_1 = require("@prisma/adapter-pg");
const bcrypt = __importStar(require("bcryptjs"));
const client_1 = require("../generated/prisma/client");
async function main() {
    const prisma = new client_1.PrismaClient({
        adapter: new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });
    const email = 'attendance-debug-test@example.com';
    const password = 'Passw0rd!23';
    const role = await prisma.role.findUnique({ where: { name: 'Employee' } });
    if (!role)
        throw new Error('Employee role not found — has the seed script run?');
    const existingUser = await prisma.user.findUnique({ where: { email } });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = existingUser
        ? await prisma.user.update({ where: { id: existingUser.id }, data: { passwordHash, isActive: true } })
        : await prisma.user.create({ data: { email, passwordHash, fullName: 'Attendance Debug' } });
    const existingEmployee = await prisma.employee.findUnique({ where: { userId: user.id } });
    const employee = existingEmployee ??
        (await prisma.employee.create({
            data: {
                userId: user.id,
                employeeCode: `DEBUG-${Date.now()}`,
                firstName: 'Attendance',
                lastName: 'Debug',
                joiningDate: new Date(),
            },
        }));
    const existingUserRole = await prisma.userRole.findUnique({
        where: { userId_roleId: { userId: user.id, roleId: role.id } },
    });
    if (!existingUserRole) {
        await prisma.userRole.create({ data: { userId: user.id, roleId: role.id, assignedAt: new Date() } });
    }
    else if (existingUserRole.revokedAt) {
        await prisma.userRole.update({ where: { id: existingUserRole.id }, data: { revokedAt: null } });
    }
    await prisma.workSession.deleteMany({ where: { employeeId: employee.id } });
    await prisma.attendance.deleteMany({ where: { employeeId: employee.id } });
    console.log(JSON.stringify({ email, password, employeeId: employee.id, userId: user.id }));
    await prisma.$disconnect();
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=create-test-employee.js.map