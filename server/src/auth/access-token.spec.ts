import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';

// @nestjs/config ships ESM, which this Jest setup can't load; the service only needs it as a type.
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }));

/** Regression: two sign-ins in the same second used to mint the same token (and violate the unique session hash). */
describe('AuthService.signAccessToken', () => {
  const jwt = new JwtService({
    secret: 'unit-test-secret',
    signOptions: { expiresIn: 600 },
  });
  const service = new AuthService(
    {} as never,
    jwt,
    {} as never,
    {} as never,
    {} as never,
    {} as never,
  );
  const user = { id: 'u-1', email: 'a@x.com' } as never;

  it('issues a different token on every call, even within the same second', () => {
    const tokens = new Set(
      Array.from({ length: 50 }, () => service.signAccessToken(user)),
    );
    expect(tokens.size).toBe(50);
  });

  it('still carries the user id and email, and verifies', () => {
    const payload = jwt.verify<{ sub: string; email: string; jti: string }>(
      service.signAccessToken(user),
    );
    expect(payload).toMatchObject({ sub: 'u-1', email: 'a@x.com' });
    expect(payload.jti).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('hashes distinct tokens to distinct session keys', () => {
    expect(service.hashToken(service.signAccessToken(user))).not.toBe(
      service.hashToken(service.signAccessToken(user)),
    );
  });
});
