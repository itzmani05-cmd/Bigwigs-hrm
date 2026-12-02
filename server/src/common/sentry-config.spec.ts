import { BadRequestException, ForbiddenException } from '@nestjs/common';
import type { ErrorEvent } from '@sentry/nestjs';
import {
  beforeSend,
  buildSentryOptions,
  isExpectedClientError,
  parseSampleRate,
  scrubEvent,
} from './sentry-config';

const makeEvent = (): ErrorEvent =>
  ({
    type: undefined,
    request: {
      url: 'https://api.test/api/v1/auth/reset?token=SECRET',
      query_string: 'token=SECRET',
      cookies: { refresh: 'abc' },
      data: { password: 'hunter2', bankAccount: '123' },
      headers: {
        Authorization: 'Bearer jwt',
        Cookie: 'refresh=abc',
        'User-Agent': 'jest',
      },
    },
    user: { id: 'u1', email: 'a@b.c', ip_address: '1.2.3.4' },
    breadcrumbs: [
      { data: { url: 'https://x/y?otp=123', 'http.query': 'otp=123' } },
    ],
  }) as ErrorEvent;

describe('sentry-config', () => {
  describe('buildSentryOptions', () => {
    it('is disabled without a DSN', () => {
      const o = buildSentryOptions({});
      expect(o.enabled).toBe(false);
      expect(o.dsn).toBeUndefined();
      expect(o.environment).toBe('development');
    });

    it('is enabled with a DSN and honours env/release/rate', () => {
      const o = buildSentryOptions({
        SENTRY_DSN: 'https://k@o.ingest.sentry.io/1',
        SENTRY_ENVIRONMENT: 'staging',
        SENTRY_RELEASE: 'v1',
        SENTRY_TRACES_SAMPLE_RATE: '0.25',
        NODE_ENV: 'production',
      });
      expect(o.enabled).toBe(true);
      expect(o.environment).toBe('staging');
      expect(o.release).toBe('v1');
      expect(o.tracesSampleRate).toBe(0.25);
    });

    it('falls back to NODE_ENV and RENDER_GIT_COMMIT', () => {
      const o = buildSentryOptions({
        SENTRY_DSN: 'https://k@o.ingest.sentry.io/1',
        NODE_ENV: 'production',
        RENDER_GIT_COMMIT: 'abc123',
      });
      expect(o.environment).toBe('production');
      expect(o.release).toBe('abc123');
    });
  });

  describe('parseSampleRate', () => {
    it.each([
      [undefined, 0.1],
      ['', 0.1],
      ['abc', 0.1],
      ['2', 0.1],
      ['-1', 0.1],
      ['0', 0],
      ['1', 1],
      ['0.5', 0.5],
    ])('%p -> %p', (raw, expected) => {
      expect(parseSampleRate(raw, 0.1)).toBe(expected);
    });
  });

  describe('scrubEvent', () => {
    it('removes bodies, cookies, credential headers, queries and PII', () => {
      const e = scrubEvent(makeEvent());
      const json = JSON.stringify(e);
      expect(e.request?.data).toBeUndefined();
      expect(e.request?.cookies).toBeUndefined();
      expect(e.request?.headers).toEqual({ 'User-Agent': 'jest' });
      expect(e.request?.url).toBe('https://api.test/api/v1/auth/reset');
      expect(e.user).toEqual({ id: 'u1' });
      for (const leak of [
        'hunter2',
        'SECRET',
        'Bearer',
        'a@b.c',
        '1.2.3.4',
        'otp=123',
        '123',
      ]) {
        expect(json).not.toContain(leak);
      }
    });
  });

  describe('beforeSend', () => {
    it('drops expected 4xx HttpExceptions', () => {
      for (const ex of [new BadRequestException(), new ForbiddenException()]) {
        expect(isExpectedClientError(ex)).toBe(true);
        expect(beforeSend(makeEvent(), { originalException: ex })).toBeNull();
      }
    });

    it('keeps and scrubs genuine failures', () => {
      const out = beforeSend(makeEvent(), {
        originalException: new Error('boom'),
      });
      expect(out).not.toBeNull();
      expect(out?.request?.data).toBeUndefined();
    });
  });
});
