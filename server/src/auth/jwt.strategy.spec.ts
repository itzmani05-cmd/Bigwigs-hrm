import { UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';
// @nestjs/config ships as ESM, which Jest can't load; the strategy only uses it
// as an injection token, and the spec passes its own stand-in.
jest.mock('@nestjs/config', () => ({ ConfigService: class ConfigService {} }));

import { JwtStrategy } from './jwt.strategy';

/**
 * JwtStrategy.validate runs on every authenticated request. These tests pin
 * down what it asks the database for (as little as possible, never the
 * password hash) and that it still rejects every kind of bad session.
 */
describe('JwtStrategy.validate', () => {
  const findUnique = jest.fn();
  const prisma = { authSession: { findUnique } } as any;
  const authService = {
    hashToken: jest.fn((token: string) => `hash(${token})`),
  } as any;
  const config = { getOrThrow: () => 'x'.repeat(48) } as any;

  let strategy: JwtStrategy;

  const future = () => new Date(Date.now() + 60_000);
  const past = () => new Date(Date.now() - 60_000);
  const user = (over: Record<string, unknown> = {}) => ({
    id: 'user-1',
    email: 'a@example.com',
    fullName: 'Asha',
    isActive: true,
    isVerified: true,
    lastLoginAt: null,
    failedLoginAttempts: 0,
    lockedUntil: null,
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
    ...over,
  });
  const session = (over: Record<string, unknown> = {}) => ({
    userId: 'user-1',
    revokedAt: null,
    expiresAt: future(),
    user: user(),
    ...over,
  });
  const requestWith = (headers: Record<string, string> = {}, cookie?: string) =>
    ({
      headers,
      cookies: cookie ? { access_token: cookie } : {},
    }) as unknown as Request;
  const payload = { sub: 'user-1', email: 'a@example.com' };
  const bearer = requestWith({ authorization: 'Bearer tok-1' });

  beforeEach(() => {
    jest.clearAllMocks();
    strategy = new JwtStrategy(config, prisma, authService);
  });

  describe('what it fetches', () => {
    it('never asks for the password hash', async () => {
      findUnique.mockResolvedValue(session());

      await strategy.validate(bearer, payload);

      const args = findUnique.mock.calls[0][0];
      expect(args.select.user).toEqual({ omit: { passwordHash: true } });
      expect(args.include).toBeUndefined();
    });

    it('selects only the session columns it checks', async () => {
      findUnique.mockResolvedValue(session());

      await strategy.validate(bearer, payload);

      const { select } = findUnique.mock.calls[0][0];
      expect(Object.keys(select).sort()).toEqual([
        'expiresAt',
        'revokedAt',
        'user',
        'userId',
      ]);
    });

    it('looks the session up by the hash of the presented token', async () => {
      findUnique.mockResolvedValue(session());

      await strategy.validate(bearer, payload);

      expect(findUnique.mock.calls[0][0].where).toEqual({
        tokenHash: 'hash(tok-1)',
      });
    });

    it('also accepts the token from the cookie', async () => {
      findUnique.mockResolvedValue(session());

      await strategy.validate(requestWith({}, 'cookie-tok'), payload);

      expect(findUnique.mock.calls[0][0].where).toEqual({
        tokenHash: 'hash(cookie-tok)',
      });
    });

    it('makes a single database query', async () => {
      findUnique.mockResolvedValue(session());

      await strategy.validate(bearer, payload);

      expect(findUnique).toHaveBeenCalledTimes(1);
    });
  });

  describe('what it returns', () => {
    it('returns the user, with every field /auth/me shows', async () => {
      findUnique.mockResolvedValue(session());

      const result = await strategy.validate(bearer, payload);

      expect(result).toEqual(user());
      expect(result).not.toHaveProperty('passwordHash');
    });
  });

  describe('what it still rejects', () => {
    const rejects = async (row: unknown) => {
      findUnique.mockResolvedValue(row);
      await expect(strategy.validate(bearer, payload)).rejects.toBeInstanceOf(
        UnauthorizedException,
      );
    };

    it('an unknown session', () => rejects(null));

    it('a revoked session', () => rejects(session({ revokedAt: past() })));

    it('an expired session', () => rejects(session({ expiresAt: past() })));

    it('a session that belongs to someone else', () =>
      rejects(session({ userId: 'user-2' })));

    it('a deactivated user', () =>
      rejects(session({ user: user({ isActive: false }) })));

    it('a request with no token at all', async () => {
      findUnique.mockResolvedValue(null);

      await expect(
        strategy.validate(requestWith(), payload),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });
});
