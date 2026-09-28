import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { User } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import type { LoginDto } from './dto/login.dto';
import type { RegisterDto } from './dto/register.dto';
import type { ResetPasswordDto } from './dto/reset-password.dto';
import { MailService } from './mail.service';
export type SafeUser = Omit<User, 'passwordHash'>;
export interface CurrentUserProfile {
    user: SafeUser;
    employeeId: string | null;
    permissions: string[];
    roles: string[];
    displayName: string | null;
}
interface RequestMeta {
    ipAddress?: string;
    userAgent?: string;
}
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    private readonly config;
    private readonly mailService;
    private readonly rbacService;
    constructor(prisma: PrismaService, jwtService: JwtService, config: ConfigService, mailService: MailService, rbacService: RbacService);
    validateUser(email: string, password: string): Promise<User>;
    login(dto: LoginDto, meta?: RequestMeta): Promise<{
        accessToken: string;
        user: SafeUser;
    }>;
    register(dto: RegisterDto, meta?: RequestMeta): Promise<{
        accessToken: string;
        user: SafeUser;
    }>;
    logout(accessToken: string): Promise<void>;
    signAccessToken(user: User): string;
    toSafeUser(user: User): SafeUser;
    getCurrentUserProfile(user: User): Promise<CurrentUserProfile>;
    forgotPassword(email: string): Promise<void>;
    resetPassword(dto: ResetPasswordDto): Promise<void>;
    hashToken(token: string): string;
}
export {};
