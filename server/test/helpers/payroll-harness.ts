import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import * as fs from 'fs';
import { Client } from 'pg';
import request from 'supertest';

/**
 * Shared setup for the payroll end-to-end suites.
 *
 * These suites write data (and finalize payroll runs, which the database then
 * refuses to delete), so they never touch a database directly. Point
 * PAYROLL_E2E_DATABASE_URL at a TEMPLATE database: one that is migrated,
 * seeded, and has run prisma/scripts/add-payroll-setup, and that nothing else
 * is connected to. Each spec file clones it into its own throwaway database
 * (CREATE DATABASE ... TEMPLATE ...), runs against the clone, and drops it, so
 * suites are isolated, can run in parallel, and can be re-run any time.
 *
 * Only a local server is accepted unless PAYROLL_E2E_ALLOW_REMOTE=1. The
 * DATABASE_URL in .env is never used.
 *
 *   PAYROLL_E2E_DATABASE_URL=postgresql://postgres@127.0.0.1:54329/hrm_template \
 *     npm run test:e2e -- payroll
 */
export const TARGET = process.env.PAYROLL_E2E_DATABASE_URL;
const local = /@(127\.0\.0\.1|localhost)[:/]/.test(TARGET ?? '');
export const enabled =
  !!TARGET && (local || process.env.PAYROLL_E2E_ALLOW_REMOTE === '1');
export const suite = enabled ? describe : describe.skip;

export const PASSWORD = 'Passw0rd!e2e';
export const stamp = Math.random().toString(36).slice(2, 8);
export const NIL = '00000000-0000-4000-8000-000000000000';

export type Agent = ReturnType<typeof request.agent>;

export interface Harness {
  app: INestApplication;
  prisma: any;
  makeUser: (
    email: string,
    roleName: string,
    employee?: {
      code: string;
      first: string;
      state?: string;
      joining: string;
      exit?: string;
    },
  ) => Promise<{ user: any; employee: any }>;
  signIn: (email: string) => Promise<Agent>;
  /** Forgets all rate-limit hits (the app's login limit is 5/min per IP, global 100/min). */
  resetThrottle: () => void;
  anonymous: () => ReturnType<typeof request>;
  /** Files "uploaded" so far when started with `fakeStorage`, by `bucket/path`. */
  files: Map<string, Buffer>;
  close: () => Promise<void>;
}

export interface BootstrapOptions {
  /** Replace Supabase Storage with an in-memory fake (uploads need no cloud setup). */
  fakeStorage?: boolean;
  /**
   * Clear the rate limiter before every `signIn`, so a spec with many users
   * is not refused by the 5-logins-per-minute limit. Specs that test the
   * limiter itself must not set this.
   */
  resetThrottleOnSignIn?: boolean;
  /** Allow these browser origins (credentialed CORS), for specs that drive a real browser. */
  corsOrigins?: string[];
}

const withAdminConnection = async <T>(fn: (client: Client) => Promise<T>) => {
  const url = new URL(TARGET!);
  url.pathname = '/postgres';
  const client = new Client({ connectionString: url.toString() });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
};

/** Clones the template database; returns the clone's name and URL. */
const cloneTemplate = async () => {
  const template = new URL(TARGET!).pathname.slice(1);
  const name = `${template}_e2e_${stamp}_${Date.now().toString(36)}`;
  await withAdminConnection((c) =>
    c.query(`CREATE DATABASE "${name}" TEMPLATE "${template}"`),
  );
  const url = new URL(TARGET!);
  url.pathname = `/${name}`;
  return { name, url: url.toString() };
};

export const bootstrap = async (
  options: BootstrapOptions = {},
): Promise<Harness> => {
  const clone = await cloneTemplate();
  process.env.DATABASE_URL = clone.url;
  process.env.DIRECT_URL = clone.url;
  // .env carries live SMTP credentials and specs load it via dotenv. A test run
  // must never send real mail, so force the mailer into its "not configured" mode.
  process.env.SMTP_HOST = '';
  process.env.RESEND_API_KEY = '';
  process.env.SMTP_USER = '';
  const { AppModule } = await import('../../src/app.module.js');
  const { PrismaService } = await import('../../src/prisma/prisma.service.js');
  const files = new Map<string, Buffer>();
  const builder = Test.createTestingModule({ imports: [AppModule] });
  if (options.fakeStorage) {
    const { SupabaseStorageService } =
      await import('../../src/storage/supabase-storage.service.js');
    builder.overrideProvider(SupabaseStorageService).useValue({
      upload: (bucket: string, path: string, body: Buffer) => {
        files.set(`${bucket}/${path}`, body);
        return Promise.resolve();
      },
      remove: (bucket: string, paths: string[]) => {
        for (const path of paths) files.delete(`${bucket}/${path}`);
        return Promise.resolve();
      },
      createSignedUrl: (bucket: string, path: string) =>
        files.has(`${bucket}/${path}`)
          ? Promise.resolve(`https://storage.test/${bucket}/${path}?signed=1`)
          : Promise.reject(new Error('missing file')),
    });
  }
  const moduleRef = await builder.compile();
  const app = moduleRef.createNestApplication();
  app.use(cookieParser());
  // Opt-in route recorder for measuring which endpoints the e2e suites really
  // exercise: E2E_ROUTE_LOG=<file> appends "METHOD /route/:pattern STATUS" lines.
  const routeLog = process.env.E2E_ROUTE_LOG;
  if (routeLog) {
    app.use(
      (
        req: { method: string; route?: { path: string } },
        res: { statusCode: number; on: (e: string, f: () => void) => void },
        next: () => void,
      ) => {
        res.on('finish', () => {
          if (req.route?.path) {
            fs.appendFileSync(
              routeLog,
              `${req.method} ${req.route.path} ${res.statusCode}
`,
            );
          }
        });
        next();
      },
    );
  }
  if (options.corsOrigins) {
    app.enableCors({ origin: options.corsOrigins, credentials: true });
  }
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.init();
  const prisma: any = app.get(PrismaService);

  const makeUser: Harness['makeUser'] = async (email, roleName, emp) => {
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: await bcrypt.hash(PASSWORD, 4),
        fullName: email,
        isVerified: true,
      },
    });
    const role = await prisma.role.findUniqueOrThrow({
      where: { name: roleName },
    });
    await prisma.userRole.create({
      data: { userId: user.id, roleId: role.id, assignedAt: new Date() },
    });
    let employee: any = null;
    if (emp) {
      employee = await prisma.employee.create({
        data: {
          userId: user.id,
          employeeCode: emp.code,
          firstName: emp.first,
          lastName: 'E2E',
          employmentType: 'FULL_TIME',
          joiningDate: new Date(`${emp.joining}T00:00:00Z`),
          // Test people are already working in the app; only brand-new hires
          // are sent through the first-login account setup.
          setupCompletedAt: new Date(),
          exitDate: emp.exit ? new Date(`${emp.exit}T00:00:00Z`) : null,
          personalInfo: { create: { state: emp.state ?? null } },
        },
      });
    }
    return { user, employee };
  };

  const resetThrottle = () => {
    const { ThrottlerStorage } = require('@nestjs/throttler');
    const storage: any = app.get(ThrottlerStorage);
    for (const ids of storage.timeoutIds?.values?.() ?? [])
      ids.forEach(clearTimeout);
    storage.timeoutIds?.clear?.();
    storage.storage?.clear?.();
  };

  const signIn: Harness['signIn'] = async (email) => {
    if (options.resetThrottleOnSignIn) resetThrottle();
    const agent = request.agent(app.getHttpServer());
    await agent
      .post('/api/v1/auth/login')
      .send({ email, password: PASSWORD })
      .expect(200);
    return agent;
  };

  return {
    app,
    prisma,
    makeUser,
    signIn,
    resetThrottle,
    anonymous: () => request(app.getHttpServer()),
    files,
    close: async () => {
      // Notifications are sent in the background; let them finish first.
      await new Promise((resolve) => setTimeout(resolve, 3000));
      await app.close();
      await withAdminConnection((c) =>
        c.query(`DROP DATABASE IF EXISTS "${clone.name}" WITH (FORCE)`),
      );
    },
  };
};

/** Looks up a salary component's id by its code. */
export const componentId = async (admin: Agent, code: string) => {
  const list = await admin
    .get('/api/v1/payroll/components?limit=100')
    .expect(200);
  return (list.body.items ?? list.body).find((c: any) => c.code === code)
    .id as string;
};

export const standardStructureId = async (admin: Agent) => {
  const list = await admin.get('/api/v1/payroll/salary-structures').expect(200);
  return (list.body.items ?? list.body).find((s: any) => s.code === 'STANDARD')
    .id as string;
};
