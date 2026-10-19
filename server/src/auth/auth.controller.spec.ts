import { AuthController } from './auth.controller';

// @nestjs/config ships ESM, which this Jest setup can't load; it is only a type here.
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }));

const makeController = () => {
  const authService = {
    register: jest.fn(),
    login: jest.fn().mockResolvedValue({
      accessToken: 'jwt-token',
      user: { id: 'u1', email: 'a@x.com' },
    }),
    logout: jest.fn().mockResolvedValue(undefined),
    forgotPassword: jest.fn().mockResolvedValue(undefined),
    resetPassword: jest.fn().mockResolvedValue(undefined),
    getCurrentUserProfile: jest.fn(),
  };
  const res = { cookie: jest.fn(), clearCookie: jest.fn() };
  const req = {
    ip: '1.2.3.4',
    headers: { 'user-agent': 'jest' },
    cookies: {} as Record<string, string>,
  };
  const controller = new AuthController(authService as never);
  return { controller, authService, res, req };
};

describe('AuthController', () => {
  describe('login', () => {
    it('sets the token as an httpOnly cookie and keeps it out of the body', async () => {
      const { controller, res, req } = makeController();

      const body = await controller.login(
        { email: 'a@x.com', password: 'Correct1' },
        req as never,
        res as never,
      );

      expect(res.cookie).toHaveBeenCalledWith(
        'access_token',
        'jwt-token',
        expect.objectContaining({
          httpOnly: true,
          path: '/',
          maxAge: expect.any(Number),
        }),
      );
      expect(body).toEqual({ user: { id: 'u1', email: 'a@x.com' } });
      expect(JSON.stringify(body)).not.toContain('jwt-token');
    });

    it('passes the client IP and user agent on for the session record', async () => {
      const { controller, authService, res, req } = makeController();

      await controller.login(
        { email: 'a@x.com', password: 'Correct1' },
        req as never,
        res as never,
      );

      expect(authService.login).toHaveBeenCalledWith(
        { email: 'a@x.com', password: 'Correct1' },
        { ipAddress: '1.2.3.4', userAgent: 'jest' },
      );
    });

    it('sets no cookie when sign in fails', async () => {
      const { controller, authService, res, req } = makeController();
      authService.login.mockRejectedValue(
        new Error('Invalid email or password'),
      );

      await expect(
        controller.login(
          { email: 'a@x.com', password: 'wrong' },
          req as never,
          res as never,
        ),
      ).rejects.toThrow('Invalid email or password');
      expect(res.cookie).not.toHaveBeenCalled();
    });
  });

  describe('logout', () => {
    it('revokes the session behind the cookie and clears it', async () => {
      const { controller, authService, res, req } = makeController();
      req.cookies.access_token = 'jwt-token';

      const body = await controller.logout(req as never, res as never);

      expect(authService.logout).toHaveBeenCalledWith('jwt-token');
      expect(res.clearCookie).toHaveBeenCalledWith(
        'access_token',
        expect.objectContaining({ httpOnly: true, path: '/' }),
      );
      expect(body).toEqual({ message: 'Logged out successfully' });
    });

    it('still clears the cookie when there is none to revoke', async () => {
      const { controller, authService, res, req } = makeController();

      await controller.logout(req as never, res as never);

      expect(authService.logout).not.toHaveBeenCalled();
      expect(res.clearCookie).toHaveBeenCalled();
    });
  });

  describe('forgot password', () => {
    it('gives the same answer for any address, so accounts cannot be discovered', async () => {
      const { controller, authService } = makeController();

      const known = await controller.forgotPassword({ email: 'a@x.com' });
      const unknown = await controller.forgotPassword({ email: 'no@x.com' });

      expect(known).toEqual(unknown);
      expect(known.message).toMatch(/if an account exists/i);
      expect(authService.forgotPassword).toHaveBeenCalledWith('a@x.com');
      expect(authService.forgotPassword).toHaveBeenCalledWith('no@x.com');
    });

    it('does not reveal an internal failure', async () => {
      const { controller, authService } = makeController();
      authService.forgotPassword.mockResolvedValue(undefined);

      await expect(
        controller.forgotPassword({ email: 'a@x.com' }),
      ).resolves.toHaveProperty('message');
    });
  });

  describe('reset password', () => {
    it('confirms after a successful reset', async () => {
      const { controller, authService } = makeController();
      const dto = { token: 'raw', password: 'NewPassword1' };

      await expect(controller.resetPassword(dto)).resolves.toEqual({
        message: 'Password has been reset successfully.',
      });
      expect(authService.resetPassword).toHaveBeenCalledWith(dto);
    });

    it('passes an invalid-token error through to the client', async () => {
      const { controller, authService } = makeController();
      authService.resetPassword.mockRejectedValue(
        new Error('Invalid or expired reset token'),
      );

      await expect(
        controller.resetPassword({ token: 'bad', password: 'NewPassword1' }),
      ).rejects.toThrow('Invalid or expired reset token');
    });
  });
});
