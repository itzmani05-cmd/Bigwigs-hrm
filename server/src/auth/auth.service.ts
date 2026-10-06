import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'node:crypto';
import type { User } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import type { LoginDto } from './dto/login.dto';
import type { RegisterDto } from './dto/register.dto';
import type { ResetPasswordDto } from './dto/reset-password.dto';
import type { JwtPayload } from './jwt-payload.interface';
import { MailService } from './mail.service';

const RESET_TOKEN_TTL_MINUTES = 30;
const PASSWORD_SALT_ROUNDS = 10;
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

export type SafeUser = Omit<User, 'passwordHash'>;

export interface CurrentUserProfile {
  user: SafeUser;
  employeeId: string | null;
  permissions: string[];
  /** Names of the user's active roles, e.g. "Project Manager", "Team Leader". */
  roles: string[];
  /** The linked employee's name (display name, else first + last), if any. */
  displayName: string | null;
  /** Set when the linked employee has a profile photo. */
  profilePhotoUrl: string | null;
}

interface RequestMeta {
  ipAddress?: string;
  userAgent?: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly mailService: MailService,
    private readonly rbacService: RbacService,
  ) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return user;
  }

  async login(
    dto: LoginDto,
    meta: RequestMeta = {},
  ): Promise<{ accessToken: string; user: SafeUser }> {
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

  async register(
    dto: RegisterDto,
    meta: RequestMeta = {},
  ): Promise<{ accessToken: string; user: SafeUser }> {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('A user with this email already exists');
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

  async logout(accessToken: string): Promise<void> {
    await this.prisma.authSession.updateMany({
      where: { tokenHash: this.hashToken(accessToken), revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  signAccessToken(user: User): string {
    const payload: JwtPayload = { sub: user.id, email: user.email };
    return this.jwtService.sign(payload);
  }

  toSafeUser(user: User): SafeUser {
    const safeUser: Partial<User> = { ...user };
    delete safeUser.passwordHash;
    return safeUser as SafeUser;
  }

  async getCurrentUserProfile(user: User): Promise<CurrentUserProfile> {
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
      profilePhotoUrl: employee?.profilePhotoUrl ?? null,
    };
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Don't reveal whether an account exists for this email.
      return;
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = this.hashToken(rawToken);
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60_000);

    await this.prisma.passwordResetToken.create({
      data: { tokenHash, userId: user.id, expiresAt },
    });

    const clientUrl =
      this.config.get<string>('CLIENT_URL') ?? 'http://localhost:5173';
    const resetUrl = `${clientUrl}/reset-password?token=${rawToken}`;
    await this.mailService.sendPasswordResetEmail(user.email, resetUrl);
  }

  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    const tokenHash = this.hashToken(dto.token);
    const resetToken = await this.prisma.passwordResetToken.findUnique({
      where: { tokenHash },
    });

    if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
      throw new BadRequestException('Invalid or expired reset token');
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

  hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
