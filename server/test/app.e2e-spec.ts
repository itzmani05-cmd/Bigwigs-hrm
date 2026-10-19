import 'dotenv/config';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

/**
 * Smoke test for the booted app. It needs the same env as the server (a
 * reachable DATABASE_URL, JWT_SECRET, ...) and only makes unauthenticated,
 * read-only requests, so it never writes data.
 */
describe('App (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    // Mirror main.ts so routes and validation behave like production.
    app.use(cookieParser());
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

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
