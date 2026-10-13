import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service';

// @nestjs/config ships ESM, which this Jest setup can't load; the service only needs it as a type.
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }));

const makeService = () => {
  const prisma = {
    user: {
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    passwordResetToken: {
      findUnique: jest.fn(),
      updateMany: jest.fn(),
      create: jest.fn(),
    },
    authSession: { updateMany: jest.fn(), create: jest.fn() },
    $transaction: jest.fn().mockResolvedValue([{ email: 'a@x.com' }]),
  };
  const mail = {
    sendPasswordResetEmail: jest.fn(),
    sendPasswordChangedEmail: jest.fn(),
  };
  const config = {
    get: jest.fn().mockReturnValue('https://a.com, https://b.com'),
  };
  const service = new AuthService(
    prisma as never,
    { sign: jest.fn().mockReturnValue('jwt') } as never,
    config as never,
    mail as never,
    {} as never,
  );
  return { service, prisma, mail };
};

describe('AuthService', () => {
  afterEach(() => {
    delete process.env.SIGNUP_ALLOWED_DOMAINS;
  });

  it('limits sign up to SIGNUP_ALLOWED_DOMAINS when set', async () => {
    process.env.SIGNUP_ALLOWED_DOMAINS = 'company.com, @corp.com';
    const { service } = makeService();

    await expect(
      service.register({
        fullName: 'A',
        email: 'a@gmail.com',
        password: 'Password1',
      }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('revokes all sessions and outstanding tokens when a password is reset', async () => {
    const { service, prisma, mail } = makeService();
    prisma.passwordResetToken.findUnique.mockResolvedValue({
      id: 't1',
      userId: 'u1',
      usedAt: null,
      expiresAt: new Date(Date.now() + 60_000),
    });

    await service.resetPassword({ token: 'raw', password: 'NewPassword1' });

    expect(prisma.authSession.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: 'u1', revokedAt: null } }),
    );
    expect(prisma.passwordResetToken.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: 'u1', usedAt: null } }),
    );
    expect(mail.sendPasswordChangedEmail).toHaveBeenCalledWith('a@x.com');
  });

  describe('login lockout', () => {
    const baseUser = (over: object = {}) => ({
      id: 'u1',
      email: 'a@x.com',
      isActive: true,
      passwordHash: bcrypt.hashSync('Correct1', 4),
      failedLoginAttempts: 0,
      lockedUntil: null,
      ...over,
    });

    it('counts a wrong password without locking early', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(
        baseUser({ failedLoginAttempts: 2 }),
      );

      await expect(
        service.validateUser('a@x.com', 'wrong'),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: 'u1' },
        data: { failedLoginAttempts: 3, lockedUntil: null },
      });
    });

    it('locks the account on the fifth wrong password', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(
        baseUser({ failedLoginAttempts: 4 }),
      );

      await expect(
        service.validateUser('a@x.com', 'wrong'),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      const data = prisma.user.update.mock.calls[0][0].data;
      expect(data.failedLoginAttempts).toBe(0);
      expect(data.lockedUntil.getTime()).toBeGreaterThan(Date.now());
    });

    it('refuses even the right password while locked', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(
        baseUser({ lockedUntil: new Date(Date.now() + 5 * 60_000) }),
      );

      await expect(
        service.validateUser('a@x.com', 'Correct1'),
      ).rejects.toMatchObject({
        status: 429,
      });
    });

    it('clears the failure count after a successful login', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(
        baseUser({ failedLoginAttempts: 3 }),
      );

      await service.validateUser('a@x.com', 'Correct1');
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: 'u1' },
        data: { failedLoginAttempts: 0, lockedUntil: null },
      });
    });

    it('rejects an unknown email', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(null);

      await expect(
        service.validateUser('no@x.com', 'whatever1'),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });

  it('invalidates older links and mails the newest one to the first client origin', async () => {
    const { service, prisma, mail } = makeService();
    prisma.user.findFirst.mockResolvedValue({
      id: 'u1',
      email: 'a@x.com',
      isActive: true,
    });

    await service.forgotPassword('a@x.com');
    await new Promise((resolve) => setImmediate(resolve));

    expect(prisma.passwordResetToken.updateMany).toHaveBeenCalled();
    expect(mail.sendPasswordResetEmail).toHaveBeenCalledWith(
      'a@x.com',
      expect.stringMatching(/^https:\/\/a\.com\/reset-password\?token=/),
    );
  });

  it('sends nothing for unknown or inactive accounts', async () => {
    const { service, prisma, mail } = makeService();
    prisma.user.findFirst.mockResolvedValueOnce(null);
    await service.forgotPassword('nobody@x.com');
    prisma.user.findFirst.mockResolvedValueOnce({
      id: 'u2',
      email: 'b@x.com',
      isActive: false,
    });
    await service.forgotPassword('b@x.com');
    await new Promise((resolve) => setImmediate(resolve));

    expect(mail.sendPasswordResetEmail).not.toHaveBeenCalled();
  });
});
