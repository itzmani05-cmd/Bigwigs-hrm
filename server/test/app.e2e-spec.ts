import 'dotenv/config';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { Harness, bootstrap, suite } from './helpers/payroll-harness';

/**
 * Smoke test for the booted app. It only makes unauthenticated requests, but it
 * still runs on the shared harness: a throwaway local database clone and the
 * mailer forced off, so it can never reach the database or SMTP account in .env.
 * Skipped unless PAYROLL_E2E_DATABASE_URL points at a local template database.
 */
suite('App (e2e)', () => {
  let h: Harness;
  let app: INestApplication<App>;

  beforeAll(async () => {
    h = await bootstrap();
    app = h.app as INestApplication<App>;
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  it('serves the health route under the API prefix', () => {
    return request(app.getHttpServer())
      .get('/api/v1')
      .expect(200)
      .expect('Hello World!');
  });

  it('does not serve routes outside the API prefix', () => {
    return request(app.getHttpServer()).get('/').expect(404);
  });

  it('rejects /auth/me without a session', () => {
    return request(app.getHttpServer()).get('/api/v1/auth/me').expect(401);
  });

  it('rejects an invalid login payload before touching the database', () => {
    return request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email: 'not-an-email' })
      .expect(400);
  });

  it('protects data routes from anonymous callers', () => {
    return request(app.getHttpServer()).get('/api/v1/employees').expect(401);
  });

  describe('forgot and reset password', () => {
    it('rejects an invalid email', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/forgot-password')
        .send({ email: 'not-an-email' })
        .expect(400);
    });

    it('answers an unknown address like any other, so accounts cannot be discovered', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/v1/auth/forgot-password')
        .send({ email: 'nobody-e2e@example.invalid' })
        .expect(200);

      expect(res.body).toEqual({
        message:
          'If an account exists for that email, a reset link has been sent.',
      });
    });

    it('rejects a weak new password before looking at the token', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/reset-password')
        .send({ token: 'whatever', password: 'short' })
        .expect(400);
    });

    it('rejects an unknown reset token', () => {
      return request(app.getHttpServer())
        .post('/api/v1/auth/reset-password')
        .send({ token: 'not-a-real-token', password: 'NewPassword1!' })
        .expect(400);
    });
  });
});
