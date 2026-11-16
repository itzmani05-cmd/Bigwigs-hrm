import { ForbiddenException } from '@nestjs/common';
import { CsrfOriginGuard } from './csrf-origin.guard';

const run = (
  method: string,
  headers: Record<string, string> = {},
  type = 'http',
) =>
  new CsrfOriginGuard().canActivate({
    getType: () => type,
    switchToHttp: () => ({ getRequest: () => ({ method, headers }) }),
  } as never);

describe('CsrfOriginGuard', () => {
  const original = process.env.CLIENT_URL;
  beforeEach(() => {
    process.env.CLIENT_URL = 'https://app.example.com/, https://hr.example.com';
  });
  afterAll(() => {
    if (original === undefined) delete process.env.CLIENT_URL;
    else process.env.CLIENT_URL = original;
  });

  it.each(['GET', 'HEAD', 'OPTIONS'])(
    'never blocks safe method %s, whatever the origin',
    (method) => {
      expect(run(method, { origin: 'https://evil.example' })).toBe(true);
    },
  );

  it.each(['POST', 'PUT', 'PATCH', 'DELETE'])(
    'refuses %s from a foreign origin',
    (method) => {
      expect(() => run(method, { origin: 'https://evil.example' })).toThrow(
        ForbiddenException,
      );
    },
  );

  it('refuses the literal "null" origin (sandboxed iframes, file:// pages)', () => {
    expect(() => run('POST', { origin: 'null' })).toThrow(ForbiddenException);
  });

  it('refuses look-alike origins (suffix, prefix, different scheme or port)', () => {
    for (const origin of [
      'https://app.example.com.evil.example',
      'https://evilapp.example.com',
      'http://app.example.com',
      'https://app.example.com:8443',
    ]) {
      expect(() => run('POST', { origin })).toThrow(ForbiddenException);
    }
  });

  it('allows every configured web-app origin, with or without a trailing slash', () => {
    expect(run('POST', { origin: 'https://app.example.com' })).toBe(true);
    expect(run('POST', { origin: 'https://app.example.com/' })).toBe(true);
    expect(run('DELETE', { origin: 'https://hr.example.com' })).toBe(true);
  });

  it('allows API clients that send no Origin header', () => {
    expect(run('POST', {})).toBe(true);
  });

  it('allows the API own origin (Swagger UI)', () => {
    expect(
      run('POST', {
        origin: 'http://localhost:3000',
        host: 'localhost:3000',
      }),
    ).toBe(true);
  });

  it('ignores non-HTTP contexts', () => {
    expect(run('POST', { origin: 'https://evil.example' }, 'ws')).toBe(true);
  });

  it('falls back to the local dev client when CLIENT_URL is unset', () => {
    delete process.env.CLIENT_URL;
    expect(run('POST', { origin: 'http://localhost:5173' })).toBe(true);
    expect(() => run('POST', { origin: 'https://evil.example' })).toThrow(
      ForbiddenException,
    );
  });
});
