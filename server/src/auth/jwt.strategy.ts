import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import type { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';
import type { JwtPayload } from './jwt-payload.interface';

const tokenExtractor = ExtractJwt.fromExtractors([
  (req: Request) => (req?.cookies?.['access_token'] as string) ?? null,
  ExtractJwt.fromAuthHeaderAsBearerToken(),
]);

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly prisma: PrismaService,
    private readonly authService: AuthService,
  ) {
    super({
      passReqToCallback: true,
      jwtFromRequest: tokenExtractor,
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(req: Request, payload: JwtPayload) {
    const token = tokenExtractor(req);
    // Runs on every authenticated request, so fetch only what is used: the
    // three session columns checked below, and the user without their
    // password hash (nothing downstream needs it; /auth/me strips it anyway).
    const session = await this.prisma.authSession.findUnique({
      where: { tokenHash: this.authService.hashToken(token ?? '') },
      select: {
        userId: true,
        revokedAt: true,
        expiresAt: true,
        user: { omit: { passwordHash: true } },
      },
    });

    if (!session || session.revokedAt || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Session expired or revoked');
    }

    const { user } = session;
    if (session.userId !== payload.sub || !user.isActive) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
