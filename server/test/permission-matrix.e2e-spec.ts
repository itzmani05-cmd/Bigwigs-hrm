import 'dotenv/config';
import * as fs from 'fs';
import * as path from 'path';
import { METHOD_METADATA, PATH_METADATA } from '@nestjs/common/constants';
import { RequestMethod } from '@nestjs/common';
import { ModulesContainer } from '@nestjs/core';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Full role x endpoint permission matrix, executed over HTTP.
 *
 * For every discovered route (testing/tools/endpoints.json) and every seeded
 * role (plus a user with no role at all) the request is sent with placeholder
 * ids and an empty body, and the answer is compared with what the role's
 * permissions in the database imply:
 *
 *   - the route requires permissions the role lacks  -> must be 403 "Missing permission(s)"
 *   - the role holds every permission the route needs -> must NOT be 401, and must
 *     NOT be refused for a missing permission (400 / 404 / service-level 403 are fine)
 *   - routes with no declared permission              -> must not be refused for a missing permission
 *
 * The outcome is written to testing/results/permission-matrix.json.
 */
jest.setTimeout(900_000);

interface Endpoint {
  method: string;
  route: string;
  auth: string;
}

const ROLES = [
  'Super Admin',
  'Admin',
  'HR',
  'Project Manager',
  'Team Leader',
  'Employee',
] as const;

const PERMISSIONS_KEY = 'permissions'; // see src/rbac/require-permissions.decorator.ts

/**
 * The permissions each route really requires, read from the running app's own
 * decorator metadata (handler first, then the controller class), so class-level
 * @RequirePermissions are honoured exactly as PermissionsGuard honours them.
 */
/** Long-lived SSE streams: a request never completes, and the static extractor does not list them. */
const STREAMS = new Set([
  'GET /api/v1/notifications/stream',
  'GET /api/v1/chat/channels/:channelId/events',
]);
/** Routes that check their permission inline in the service instead of with @RequirePermissions. */
const INLINE_PERMISSION: Record<string, string[]> = {
  'DELETE /api/v1/employees/:employeeId/documents/:documentId': [
    'employee-documents:delete',
  ],
};

const INLINE_PERMISSION_KEYS: Record<string, true> = Object.fromEntries(
  Object.keys(INLINE_PERMISSION).map((k) => [k.replace('/api/v1', ''), true]),
);

const discoverRoutes = (app: any) => {
  const found = new Map<string, string[]>();
  const join = (...parts: Array<string | string[] | undefined>) =>
    '/' +
    parts
      .flatMap((p) => (Array.isArray(p) ? p : [p]))
      .map((p) => (p ?? '').replace(/^\/+|\/+$/g, ''))
      .filter(Boolean)
      .join('/');
  for (const mod of app.get(ModulesContainer).values()) {
    for (const ctrl of mod.controllers.values()) {
      const cls = ctrl.metatype;
      if (!cls) continue;
      const base = Reflect.getMetadata(PATH_METADATA, cls);
      for (const name of Object.getOwnPropertyNames(cls.prototype)) {
        const handler = cls.prototype[name];
        if (typeof handler !== 'function') continue;
        const method = Reflect.getMetadata(METHOD_METADATA, handler);
        if (method === undefined) continue;
        const sub = Reflect.getMetadata(PATH_METADATA, handler);
        const required: string[] =
          Reflect.getMetadata(PERMISSIONS_KEY, handler) ??
          Reflect.getMetadata(PERMISSIONS_KEY, cls) ??
          [];
        found.set(
          `${RequestMethod[method]} ${join('api/v1', base, sub)}`,
          required,
        );
      }
    }
  }
  for (const k of STREAMS) found.delete(k);
  for (const [k, v] of Object.entries(INLINE_PERMISSION)) found.set(k, v);
  return found;
};

suite('Permission matrix: every role x every route (e2e)', () => {
  let h: Harness;
  let prisma: any;
  const agents = new Map<string, Agent>();
  const keysByRole = new Map<string, Set<string>>();
  const listed: Endpoint[] = JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, '../../testing/tools/endpoints.json'),
      'utf8',
    ),
  );
  let endpoints: Endpoint[] = [];
  let routeRequires = new Map<string, string[]>();

  // Not part of the permission model: public auth endpoints, and logout (it would end the session under test).
  const SKIP = (e: Endpoint) =>
    e.route.startsWith('/api/v1/auth/') ||
    e.route === '/api/v1' ||
    e.route === '/api/v1/';

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    routeRequires = discoverRoutes(h.app);
    endpoints = [...routeRequires.keys()].map((k) => {
      const [method, route] = k.split(' ');
      return { method, route, auth: '' };
    });
    for (const role of ROLES) {
      const slug = role.toLowerCase().replace(/ /g, '');
      await h.makeUser(`${slug}-${stamp}@e2e.test`, role, {
        code: `${slug.slice(0, 4)}${stamp}`.toUpperCase(),
        first: slug,
        joining: '2020-01-01',
      });
      agents.set(role, await h.signIn(`${slug}-${stamp}@e2e.test`));
      const rows = await prisma.rolePermission.findMany({
        where: { role: { name: role }, permission: {} },
        include: { permission: true },
      });
      keysByRole.set(
        role,
        new Set(
          rows.map((r: any) => `${r.permission.module}:${r.permission.action}`),
        ),
      );
    }
    // A signed-in user who holds no role at all. Signing in without a role is
    // refused (the account is waiting for approval), so the role is revoked
    // after the session starts.
    const bare = await h.makeUser(`norole-${stamp}@e2e.test`, 'Employee');
    agents.set('(no role)', await h.signIn(`norole-${stamp}@e2e.test`));
    await prisma.userRole.updateMany({
      where: { userId: bare.user.id },
      data: { revokedAt: new Date() },
    });
    keysByRole.set('(no role)', new Set());
  }, 180_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  it('the running app and the static endpoint inventory describe the same routes', () => {
    const norm = (m: string, r: string) =>
      `${m.toUpperCase()} ${r.replace(/\/$/, '') || '/'}`;
    const staticSet = new Set(listed.map((e) => norm(e.method, e.route)));
    const runtimeSet = new Set(endpoints.map((e) => norm(e.method, e.route)));
    const onlyStatic = [...staticSet].filter((x) => !runtimeSet.has(x));
    const onlyRuntime = [...runtimeSet].filter((x) => !staticSet.has(x));
    expect({ onlyStatic, onlyRuntime }).toEqual({
      onlyStatic: [],
      onlyRuntime: [],
    });
  });

  it('the seeded roles are what the matrix assumes (no empty roles)', () => {
    for (const role of ROLES)
      expect(keysByRole.get(role)!.size).toBeGreaterThan(10);
  });

  it(`${endpoints.length} routes x ${ROLES.length + 1} principals behave exactly as their permissions say`, async () => {
    const failures: string[] = [];
    const matrix: Record<string, Record<string, string>> = {};
    let sent = 0;
    const tally = { allowedChecks: 0, deniedChecks: 0, openChecks: 0 };

    for (const e of endpoints.filter((x) => !SKIP(x))) {
      const key = `${e.method} ${e.route.replace('/api/v1', '')}`;
      const required = routeRequires.get(`${e.method} ${e.route}`) ?? [];
      const url = e.route.replace(/:[A-Za-z]+/g, NIL);
      matrix[key] = {};
      for (const principal of [...ROLES, '(no role)']) {
        if (sent++ % 60 === 0) h.resetThrottle();
        const granted = keysByRole.get(principal)!;
        const missing = required.filter((k) => !granted.has(k));
        const res = await (agents.get(principal)! as any)
          [e.method.toLowerCase()](url)
          .timeout({ response: 8000, deadline: 12000 })
          .send({})
          .catch((err: any) => ({
            status: 0,
            body: { message: `no answer: ${err.message}` },
          }));
        const message = JSON.stringify(res.body?.message ?? '');
        const refusedForPermission =
          res.status === 403 && /Missing permission/.test(message);
        matrix[key][principal] =
          `${res.status}${refusedForPermission ? '*' : ''}`;

        if (required.length > 0 && missing.length > 0) {
          tally.deniedChecks++;
          if (
            !refusedForPermission &&
            !(res.status === 403 && key in INLINE_PERMISSION_KEYS)
          )
            failures.push(
              `DENY  ${principal} ${key} needs [${missing}] -> got ${res.status} ${message.slice(0, 60)}`,
            );
        } else if (required.length > 0) {
          tally.allowedChecks++;
          if (res.status === 401 || refusedForPermission)
            failures.push(
              `ALLOW ${principal} holds [${required}] ${key} -> got ${res.status} ${message.slice(0, 60)}`,
            );
        } else {
          tally.openChecks++;
          if (res.status === 401 || refusedForPermission)
            failures.push(`OPEN  ${principal} ${key} -> got ${res.status}`);
        }
        if (res.status >= 500)
          failures.push(`5XX   ${principal} ${key} -> ${res.status}`);
      }
    }

    fs.mkdirSync(path.resolve(__dirname, '../../testing/results'), {
      recursive: true,
    });
    fs.writeFileSync(
      path.resolve(__dirname, '../../testing/results/permission-matrix.json'),
      JSON.stringify(
        {
          generatedBy: 'server/test/permission-matrix.e2e-spec.ts',
          routes: Object.keys(matrix).length,
          principals: [...ROLES, '(no role)'],
          checks: tally,
          failures,
          legend:
            'status code per principal; "*" = refused with "Missing permission(s)"',
          matrix,
        },
        null,
        1,
      ),
    );
    expect(failures).toEqual([]);
  });
});
