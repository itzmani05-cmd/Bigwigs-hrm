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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
const crypto = __importStar(require("node:crypto"));
const prisma_service_1 = require("../prisma/prisma.service");
const rbac_service_1 = require("../rbac/rbac.service");
const mail_service_1 = require("./mail.service");
const RESET_TOKEN_TTL_MINUTES = 30;
const PASSWORD_SALT_ROUNDS = 10;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
let AuthService = class AuthService {
    prisma;
    jwtService;
    config;
    mailService;
    rbacService;
    constructor(prisma, jwtService, config, mailService, rbacService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.config = config;
        this.mailService = mailService;
        this.rbacService = rbacService;
    }
    async validateUser(email, password) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        const passwordMatches = await bcrypt.compare(password, user.passwordHash);
        if (!passwordMatches) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        return user;
    }
    async login(dto, meta = {}) {
        const user = await this.validateUser(dto.email, dto.password);
        const accessToken = this.signAccessToken(user);
        await this.prisma.$transaction([
            this.prisma.authSession.create({
                data: {
                    userId: user.id,
                    tokenHash: this.hashToken(accessToken),
                    ipAddress: meta.ipAddress,
                    userAgent: meta.userAgent,
                    expiresAt: new Date(Date.now() + SESSION_TTL_MS),
                },
            }),
            this.prisma.user.update({
                where: { id: user.id },
                data: { lastLoginAt: new Date() },
            }),
        ]);
        return { accessToken, user: this.toSafeUser(user) };
    }
    async register(dto, meta = {}) {
        const existing = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (existing) {
            throw new common_1.ConflictException('A user with this email already exists');
        }
        const passwordHash = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);
        const user = await this.prisma.user.create({
            data: { email: dto.email, fullName: dto.fullName, passwordHash },
        });
        const accessToken = this.signAccessToken(user);
        await this.prisma.$transaction([
            this.prisma.authSession.create({
                data: {
                    userId: user.id,
                    tokenHash: this.hashToken(accessToken),
                    ipAddress: meta.ipAddress,
                    userAgent: meta.userAgent,
                    expiresAt: new Date(Date.now() + SESSION_TTL_MS),
                },
            }),
            this.prisma.user.update({
                where: { id: user.id },
                data: { lastLoginAt: new Date() },
            }),
        ]);
        return { accessToken, user: this.toSafeUser(user) };
    }
    async logout(accessToken) {
        await this.prisma.authSession.updateMany({
            where: { tokenHash: this.hashToken(accessToken), revokedAt: null },
            data: { revokedAt: new Date() },
        });
    }
    signAccessToken(user) {
        const payload = { sub: user.id, email: user.email };
        return this.jwtService.sign(payload);
    }
    toSafeUser(user) {
        const safeUser = { ...user };
        delete safeUser.passwordHash;
        return safeUser;
    }
    async getCurrentUserProfile(user) {
        const [employee, permissionKeys, userRoles] = await Promise.all([
            this.prisma.employee.findUnique({ where: { userId: user.id } }),
            this.rbacService.getUserPermissionKeys(user.id),
            this.prisma.userRole.findMany({
                where: { userId: user.id, revokedAt: null },
                select: { role: { select: { name: true } } },
            }),
        ]);
        return {
            user: this.toSafeUser(user),
            employeeId: employee?.id ?? null,
            permissions: Array.from(permissionKeys),
            roles: userRoles.map((userRole) => userRole.role.name),
            displayName: employee
                ? employee.displayName ||
                    [employee.firstName, employee.lastName].filter(Boolean).join(' ') ||
                    null
                : null,
        };
    }
    async forgotPassword(email) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) {
            return;
        }
        const rawToken = crypto.randomBytes(32).toString('hex');
        const tokenHash = this.hashToken(rawToken);
        const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60_000);
        await this.prisma.passwordResetToken.create({
            data: { tokenHash, userId: user.id, expiresAt },
        });
        const clientUrl = this.config.get('CLIENT_URL') ?? 'http://localhost:5173';
        const resetUrl = `${clientUrl}/reset-password?token=${rawToken}`;
        await this.mailService.sendPasswordResetEmail(user.email, resetUrl);
    }
    async resetPassword(dto) {
        const tokenHash = this.hashToken(dto.token);
        const resetToken = await this.prisma.passwordResetToken.findUnique({
            where: { tokenHash },
        });
        if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
            throw new common_1.BadRequestException('Invalid or expired reset token');
        }
        const passwordHash = await bcrypt.hash(dto.password, PASSWORD_SALT_ROUNDS);
        await this.prisma.$transaction([
            this.prisma.user.update({
                where: { id: resetToken.userId },
                data: { passwordHash },
            }),
            this.prisma.passwordResetToken.update({
                where: { id: resetToken.id },
                data: { usedAt: new Date() },
            }),
        ]);
    }
    hashToken(token) {
        return crypto.createHash('sha256').update(token).digest('hex');
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        config_1.ConfigService,
        mail_service_1.MailService,
        rbac_service_1.RbacService])
], AuthService);
//# sourceMappingURL=auth.service.js.map