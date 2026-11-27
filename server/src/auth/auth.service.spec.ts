import {
  BadRequestException,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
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
    // Active role count: signed-up users with none are still awaiting approval.
    userRole: { count: jest.fn().mockResolvedValue(1), findMany: jest.fn() },
    employee: { findUnique: jest.fn(), update: jest.fn() },
    bankDetailChangeRequest: { count: jest.fn() },
    policyDocument: { count: jest.fn().mockResolvedValue(0) },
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
    { getUserPermissionKeys: jest.fn().mockResolvedValue(new Set()) } as never,
    {
      notify: jest.fn(),
      usersWithPermission: jest.fn().mockResolvedValue([]),
    } as never,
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

  describe('login', () => {
    const activeUser = () => ({
      id: 'u1',
      email: 'a@x.com',
      isActive: true,
      passwordHash: bcrypt.hashSync('Correct1', 4),
      failedLoginAttempts: 0,
      lockedUntil: null,
    });

    it('issues a token, stores only its hash, and never returns the password hash', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(activeUser());

      const result = await service.login(
        { email: 'a@x.com', password: 'Correct1' },
        { ipAddress: '1.2.3.4', userAgent: 'jest' },
      );

      expect(result.accessToken).toBe('jwt');
      expect(result.user).not.toHaveProperty('passwordHash');
      const session = prisma.authSession.create.mock.calls[0][0].data;
      expect(session).toMatchObject({
        userId: 'u1',
        ipAddress: '1.2.3.4',
        userAgent: 'jest',
      });
      expect(session.tokenHash).toBe(service.hashToken('jwt'));
      expect(session.tokenHash).not.toBe('jwt');
      expect(session.expiresAt.getTime()).toBeGreaterThan(Date.now());
      expect(prisma.user.update).toHaveBeenCalledWith({
        where: { id: 'u1' },
        data: { lastLoginAt: expect.any(Date) },
      });
    });

    it('refuses to sign in an account that has no role yet (awaiting approval)', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue(activeUser());
      prisma.userRole.count.mockResolvedValue(0);

      await expect(
        service.login({ email: 'a@x.com', password: 'Correct1' }),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(prisma.authSession.create).not.toHaveBeenCalled();
    });

    it('rejects a deactivated account even with the right password', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValue({
        ...activeUser(),
        isActive: false,
      });

      await expect(
        service.login({ email: 'a@x.com', password: 'Correct1' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
      expect(prisma.authSession.create).not.toHaveBeenCalled();
    });

    it('gives the same error for a wrong password and an unknown email', async () => {
      const { service, prisma } = makeService();
      prisma.user.findFirst.mockResolvedValueOnce(activeUser());
      const wrongPassword = await service
        .login({ email: 'a@x.com', password: 'nope1234' })
        .catch((error: Error) => error);
      prisma.user.findFirst.mockResolvedValueOnce(null);
      const unknownEmail = await service
        .login({ email: 'no@x.com', password: 'nope1234' })
        .catch((error: Error) => error);

      expect((wrongPassword as Error).message).toBe(
        (unknownEmail as Error).message,
      );
      expect(prisma.authSession.create).not.toHaveBeenCalled();
    });

    it('revokes the session on logout', async () => {
      const { service, prisma } = makeService();

      await service.logout('jwt');

      expect(prisma.authSession.updateMany).toHaveBeenCalledWith({
        where: { tokenHash: service.hashToken('jwt'), revokedAt: null },
        data: { revokedAt: expect.any(Date) },
      });
    });
  });

  describe('reset password token checks', () => {
    const attempt = (token: object | null) => {
      const ctx = makeService();
      ctx.prisma.passwordResetToken.findUnique.mockResolvedValue(token);
      return {
        ...ctx,
        result: ctx.service.resetPassword({
          token: 'raw',
          password: 'NewPassword1',
        }),
      };
    };

    it.each([
      ['unknown', null],
      [
        'already used',
        {
          userId: 'u1',
          usedAt: new Date(),
          expiresAt: new Date(Date.now() + 60_000),
        },
      ],
      [
        'expired',
        { userId: 'u1', usedAt: null, expiresAt: new Date(Date.now() - 1000) },
      ],
    ])('rejects a %s token and changes nothing', async (_label, token) => {
      const { result, prisma, mail } = attempt(token);

      await expect(result).rejects.toBeInstanceOf(BadRequestException);
      expect(prisma.$transaction).not.toHaveBeenCalled();
      expect(mail.sendPasswordChangedEmail).not.toHaveBeenCalled();
    });

    it('looks the token up by its hash, never the raw value', async () => {
      const { service, prisma } = makeService();
      prisma.passwordResetToken.findUnique.mockResolvedValue(null);

      await service
        .resetPassword({ token: 'raw', password: 'NewPassword1' })
        .catch(() => undefined);

      expect(prisma.passwordResetToken.findUnique).toHaveBeenCalledWith({
        where: { tokenHash: service.hashToken('raw') },
      });
    });

    it('clears a lockout and the failure count when the password is reset', async () => {
      const { service, prisma } = makeService();
      prisma.passwordResetToken.findUnique.mockResolvedValue({
        userId: 'u1',
        usedAt: null,
        expiresAt: new Date(Date.now() + 60_000),
      });

      await service.resetPassword({ token: 'raw', password: 'NewPassword1' });

      const data = prisma.user.update.mock.calls[0][0].data;
      expect(data).toMatchObject({ failedLoginAttempts: 0, lockedUntil: null });
      expect(data.passwordHash).not.toBe('NewPassword1');
      expect(bcrypt.compareSync('NewPassword1', data.passwordHash)).toBe(true);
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

  describe('first-login account setup', () => {
    const user = { id: 'u1', email: 'a@x.com' } as never;
    const completeInfo = {
      dateOfBirth: new Date('1990-03-15'),
      gender: 'Male',
      phone: '+91 9876543210',
      addressLine1: '12 North Street',
      city: 'Trichy',
      state: 'Tamil Nadu',
      postalCode: '620012',
    };
    const employee = (over: object = {}) => ({
      id: 'e1',
      employeeCode: 'BW1034',
      firstName: 'R',
      lastName: 'Sharma',
      displayName: null,
      profilePhotoUrl: null,
      setupCompletedAt: null,
      personalInfo: completeInfo,
      emergencyContacts: [{ id: 'c1' }],
      bankDetail: null,
      ...over,
    });

    it('holds a new employee at the setup but never an Admin or Super Admin', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(employee());
      prisma.userRole.findMany.mockResolvedValue([
        { role: { name: 'Employee' } },
      ]);
      expect((await service.getCurrentUserProfile(user)).setupRequired).toBe(
        true,
      );

      prisma.userRole.findMany.mockResolvedValue([{ role: { name: 'Admin' } }]);
      expect((await service.getCurrentUserProfile(user)).setupRequired).toBe(
        false,
      );
    });

    it('lets an employee who finished the setup straight in', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(
        employee({ setupCompletedAt: new Date() }),
      );
      prisma.userRole.findMany.mockResolvedValue([
        { role: { name: 'Employee' } },
      ]);
      expect((await service.getCurrentUserProfile(user)).setupRequired).toBe(
        false,
      );
    });

    it('refuses to complete while required details are missing', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(
        employee({ personalInfo: null }),
      );
      await expect(service.completeSetup(user)).rejects.toBeInstanceOf(
        BadRequestException,
      );

      prisma.employee.findUnique.mockResolvedValue(
        employee({ emergencyContacts: [] }),
      );
      await expect(service.completeSetup(user)).rejects.toBeInstanceOf(
        BadRequestException,
      );

      prisma.employee.findUnique.mockResolvedValue(employee());
      prisma.bankDetailChangeRequest.count.mockResolvedValue(0);
      await expect(service.completeSetup(user)).rejects.toBeInstanceOf(
        BadRequestException,
      );
      expect(prisma.employee.update).not.toHaveBeenCalled();
    });

    it('refuses to complete while a company policy is unacknowledged', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(employee());
      prisma.bankDetailChangeRequest.count.mockResolvedValue(1);
      prisma.policyDocument.count.mockResolvedValueOnce(2);
      await expect(service.completeSetup(user)).rejects.toBeInstanceOf(
        BadRequestException,
      );
      expect(prisma.employee.update).not.toHaveBeenCalled();
    });

    it('completes once details are in and bank details are only pending approval', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(employee());
      prisma.bankDetailChangeRequest.count.mockResolvedValue(1);
      await service.completeSetup(user);
      expect(prisma.employee.update).toHaveBeenCalledWith({
        where: { id: 'e1' },
        data: { setupCompletedAt: expect.any(Date) as Date },
      });
    });

    it.each(Object.keys(completeInfo))(
      'requires the personal detail %s',
      async (field) => {
        const { service, prisma } = makeService();
        prisma.employee.findUnique.mockResolvedValue(
          employee({ personalInfo: { ...completeInfo, [field]: null } }),
        );
        prisma.bankDetailChangeRequest.count.mockResolvedValue(1);

        await expect(service.completeSetup(user)).rejects.toThrow(
          /personal details/,
        );
        expect(prisma.employee.update).not.toHaveBeenCalled();
      },
    );

    it('accepts bank details that HR has already approved', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(
        employee({ bankDetail: { id: 'b1' } }),
      );
      prisma.bankDetailChangeRequest.count.mockResolvedValue(0);

      await service.completeSetup(user);

      expect(prisma.employee.update).toHaveBeenCalledTimes(1);
    });

    // `prisma` has no document tables here, so reading one would throw: the
    // setup completes without any identity or employment document on file.
    it('does not require any uploaded document', async () => {
      const { service, prisma } = makeService();
      prisma.employee.findUnique.mockResolvedValue(
        employee({ bankDetail: { id: 'b1' } }),
      );
      prisma.bankDetailChangeRequest.count.mockResolvedValue(0);

      await expect(service.completeSetup(user)).resolves.toBeUndefined();
    });
  });
});
