import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  HttpException,
  HttpStatus,
  Logger,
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
import { getSessionLifetimeMs } from './session-config';

const RESET_TOKEN_TTL_MINUTES = 30;
const PASSWORD_SALT_ROUNDS = 10;
const MAX_FAILED_LOGINS = 5;
const LOCKOUT_MINUTES = 15;

// Compared against when the email is unknown, so a miss costs as much time as
// a wrong password and response time can't reveal which emails are registered.
let dummyHash: string | undefined;
const getDummyHash = () =>
  (dummyHash ??= bcrypt.hashSync('not-a-real-password', PASSWORD_SALT_ROUNDS));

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
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly mailService: MailService,
    private readonly rbacService: RbacService,
  ) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.findUserByEmail(email);
    // Always run a comparison, even for an unknown email (see getDummyHash).
    const passwordMatches = await bcrypt.compare(
      password,
      user?.passwordHash ?? getDummyHash(),
    );
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (user.lockedUntil && user.lockedUntil > new Date()) {
      const minutes = Math.ceil(
        (user.lockedUntil.getTime() - Date.now()) / 60_000,
      );
      throw new HttpException(
        `Too many failed sign-in attempts. Try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    if (!passwordMatches) {
      await this.recordFailedLogin(user);
      throw new UnauthorizedException('Invalid email or password');
    }

    if (user.failedLoginAttempts > 0 || user.lockedUntil) {
      await this.prisma.user.update({
        where: { id: user.id },
        data: { failedLoginAttempts: 0, lockedUntil: null },
      });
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
          expiresAt: new Date(Date.now() + getSessionLifetimeMs()),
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
    this.assertSignupAllowed(dto.email);

    const existing = await this.findUserByEmail(dto.email);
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
          expiresAt: new Date(Date.now() + getSessionLifetimeMs()),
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
    // The session row is keyed by a hash of the token, and a JWT is otherwise
    // identical for the same user within one second (same claims, same `iat`).
    // A unique id keeps two sign-ins in the same second from colliding.
    return this.jwtService.sign(payload, { jwtid: crypto.randomUUID() });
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

  /**
   * Always resolves immediately and identically, whether or not the account
   * exists, so response time can't be used to discover registered emails. The
   * token is created and mailed in the background.
   */
  forgotPassword(email: string): Promise<void> {
    void this.issueResetToken(email).catch((error) =>
      this.logger.error(`Password reset failed for ${email}: ${String(error)}`),
    );
    return Promise.resolve();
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
    const now = new Date();

    const [user] = await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: resetToken.userId },
        // A reset also clears any lockout from earlier failed sign-ins.
        data: { passwordHash, failedLoginAttempts: 0, lockedUntil: null },
      }),
      // Consume this token and any other outstanding ones for the user.
      this.prisma.passwordResetToken.updateMany({
        where: { userId: resetToken.userId, usedAt: null },
        data: { usedAt: now },
      }),
      // Sign out everywhere: a stolen session must not survive a reset.
      this.prisma.authSession.updateMany({
        where: { userId: resetToken.userId, revokedAt: null },
        data: { revokedAt: now },
      }),
    ]);

    // Lets the owner spot a reset they didn't make. Never throws.
    void this.mailService.sendPasswordChangedEmail(user.email);
  }

  private async issueResetToken(email: string): Promise<void> {
    const user = await this.findUserByEmail(email);
    if (!user || !user.isActive) {
      return;
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = this.hashToken(rawToken);
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60_000);

    // Only the newest link should work.
    await this.prisma.$transaction([
      this.prisma.passwordResetToken.updateMany({
        where: { userId: user.id, usedAt: null },
        data: { usedAt: new Date() },
      }),
      this.prisma.passwordResetToken.create({
        data: { tokenHash, userId: user.id, expiresAt },
      }),
    ]);

    // CLIENT_URL may list several origins; links go to the first.
    const clientUrl = (
      this.config.get<string>('CLIENT_URL') ?? 'http://localhost:5173'
    )
      .split(',')[0]
      .trim()
      .replace(/\/$/, '');
    const resetUrl = `${clientUrl}/reset-password?token=${rawToken}`;
    await this.mailService.sendPasswordResetEmail(user.email, resetUrl);
  }

  /** Counts a wrong password and locks the account after too many in a row. */
  private async recordFailedLogin(user: User): Promise<void> {
    // An expired lock starts a fresh count.
    const previous =
      user.lockedUntil && user.lockedUntil <= new Date()
        ? 0
        : user.failedLoginAttempts;
    const attempts = previous + 1;
    const locked = attempts >= MAX_FAILED_LOGINS;
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: locked ? 0 : attempts,
        lockedUntil: locked
          ? new Date(Date.now() + LOCKOUT_MINUTES * 60_000)
          : null,
      },
    });
  }

  /** Case-insensitive, so accounts created before emails were normalised still match. */
  private findUserByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { email: { equals: email.trim(), mode: 'insensitive' } },
    });
  }

  /**
   * Self-registration is open unless SIGNUP_ALLOWED_DOMAINS (comma-separated,
   * e.g. "company.com,corp.company.com") is set, which limits it to those
   * email domains.
   */
  private assertSignupAllowed(email: string): void {
    const allowed = (process.env.SIGNUP_ALLOWED_DOMAINS ?? '')
      .split(',')
      .map((domain) => domain.trim().toLowerCase().replace(/^@/, ''))
      .filter(Boolean);
    if (allowed.length === 0) return;

    const domain = email.slice(email.lastIndexOf('@') + 1).toLowerCase();
    if (!allowed.includes(domain)) {
      throw new ForbiddenException(
        'Sign up is limited to approved company email addresses',
      );
    }
  }

  hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
