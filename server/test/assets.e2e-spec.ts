import 'dotenv/config';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Assets over HTTP against a real Postgres clone: setup lists, the register,
 * the lifecycle state machine (assign / return / maintenance / retire / restore),
 * employee self-service requests and their review, documents, and the races
 * that must never leave an asset with two holders or two statuses.
 */
const UPLOADS = fs.mkdtempSync(path.join(os.tmpdir(), 'hrm-qa-uploads-'));
const PNG = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.alloc(64, 1),
]);
const PDF = Buffer.from('%PDF-1.4\n%fake\n');
/** Waits (up to ~2s) for a fire-and-forget side effect such as file clean-up. */
const settled = async (check: () => boolean) => {
  for (let i = 0; i < 40 && !check(); i++)
    await new Promise((r) => setTimeout(r, 50));
};

suite('Assets (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let hr: Agent;
  let ann: Agent;
  let ben: Agent;
  let lead: Agent;
  const emp: Record<string, any> = {};
  let lap: any; // seeded Laptop category
  let n = 0;

  const create = (agent: Agent, extra: object = {}) =>
    agent
      .post('/api/v1/assets')
      .send({ name: `Laptop ${stamp}-${n++}`, categoryId: lap.id, ...extra });
  const newAsset = async (extra: object = {}) =>
    (await create(admin, extra).expect(201)).body;
  const assign = (agent: Agent, id: string, who: string, extra = {}) =>
    agent
      .post(`/api/v1/assets/${id}/assign`)
      .send({ employeeId: emp[who].id, ...extra });
  const row = (id: string) => prisma.asset.findUniqueOrThrow({ where: { id } });
  const activeHolders = (id: string) =>
    prisma.assetAssignment.count({ where: { assetId: id, isActive: true } });

  beforeAll(async () => {
    process.env.UPLOADS_DIR = UPLOADS;
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    await h.makeUser(`adm-${stamp}@e2e.test`, 'Super Admin', {
      code: `AD${stamp}`.toUpperCase(),
      first: 'Ada',
      ...joined,
    });
    await h.makeUser(`hr-${stamp}@e2e.test`, 'HR', {
      code: `HR${stamp}`.toUpperCase(),
      first: 'Hira',
      ...joined,
    });
    for (const w of ['ann', 'ben', 'gone'])
      ({ employee: emp[w] } = await h.makeUser(
        `${w}-${stamp}@e2e.test`,
        'Employee',
        { code: `${w.slice(0, 2)}${stamp}`.toUpperCase(), first: w, ...joined },
      ));
    await h.makeUser(`lead-${stamp}@e2e.test`, 'Team Leader', {
      code: `TL${stamp}`.toUpperCase(),
      first: 'Lee',
      ...joined,
    });
    await prisma.employee.update({
      where: { id: emp.gone.id },
      data: { employmentStatus: 'TERMINATED' },
    });
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    ann = await h.signIn(`ann-${stamp}@e2e.test`);
    ben = await h.signIn(`ben-${stamp}@e2e.test`);
    lead = await h.signIn(`lead-${stamp}@e2e.test`);
    lap = await prisma.assetCategory.findFirstOrThrow({
      where: { code: 'LAP' },
    });
  }, 120_000);

  afterAll(async () => {
    await h?.close();
    fs.rmSync(UPLOADS, { recursive: true, force: true });
  }, 60_000);

  describe('access control', () => {
    it('anonymous callers get 401 everywhere', async () => {
      for (const [m, p] of [
        ['get', '/assets'],
        ['post', '/assets'],
        ['get', `/assets/${NIL}`],
        ['post', `/assets/${NIL}/assign`],
        ['get', '/my-assets'],
        ['get', '/asset-requests'],
        ['get', '/asset-categories'],
      ] as const)
        await (h.anonymous() as any)[m](`/api/v1${p}`).send({}).expect(401);
    });

    it('an employee sees only self-service; the register, setup and review are 403', async () => {
      await ann.get('/api/v1/my-assets').expect(200);
      for (const [m, p] of [
        ['get', '/assets'],
        ['get', '/assets/filters'],
        ['get', `/assets/${NIL}`],
        ['post', '/assets'],
        ['patch', `/assets/${NIL}`],
        ['delete', `/assets/${NIL}`],
        ['post', `/assets/${NIL}/assign`],
        ['post', `/assets/${NIL}/return`],
        ['post', `/assets/${NIL}/maintenance`],
        ['post', `/assets/${NIL}/retire`],
        ['get', '/assets/assignable-employees'],
        ['get', '/asset-requests'],
        ['post', `/asset-requests/${NIL}/approve`],
        ['get', '/asset-categories'],
        ['post', '/asset-categories'],
        ['delete', `/asset-vendors/${NIL}`],
      ] as const)
        await (ann as any)[m](`/api/v1${p}`).send({}).expect(403);
    });

    it('a team leader (no asset permissions) is refused the register but has self-service', async () => {
      await lead.get('/api/v1/assets').expect(403);
      await lead.post('/api/v1/assets').send({}).expect(403);
    });

    it('HR runs the register but cannot do what only Super Admin holds, if anything', async () => {
      await hr.get('/api/v1/assets').expect(200);
      const keys = await prisma.rolePermission.findMany({
        where: {
          role: { name: 'HR' },
          permission: { name: { startsWith: 'assets:' } },
        },
        include: { permission: true },
      });
      expect(keys.length).toBeGreaterThan(0);
    });
  });

  describe('setup lists', () => {
    it('categories: validation, duplicates, update, in-use delete, inactive blocks new assets', async () => {
      await admin
        .post('/api/v1/asset-categories')
        .send({ name: 'x', code: 'ZZ' })
        .expect(400);
      await admin
        .post('/api/v1/asset-categories')
        .send({ name: 'Zed', code: 'z' })
        .expect(400);
      await admin
        .post('/api/v1/asset-categories')
        .send({ name: 'Zed', code: 'TOOLONGCODE1' })
        .expect(400);
      const code = `T${stamp.slice(0, 4)}`.toUpperCase();
      const cat = await admin
        .post('/api/v1/asset-categories')
        .send({ name: `Tool ${stamp}`, code: code.toLowerCase() })
        .expect(201);
      expect(cat.body.code).toBe(code); // normalised to upper-case
      await admin
        .post('/api/v1/asset-categories')
        .send({ name: `Other ${stamp}`, code })
        .expect(409);
      await admin
        .post('/api/v1/asset-categories')
        .send({ name: `Tool ${stamp}`, code: 'OTH1' })
        .expect(409);
      await admin
        .patch(`/api/v1/asset-categories/${cat.body.id}`)
        .send({ code: 'LAP' })
        .expect(409);
      await admin
        .patch(`/api/v1/asset-categories/${NIL}`)
        .send({ name: 'Nope' })
        .expect(404);

      const a = await create(admin, { categoryId: cat.body.id }).expect(201);
      expect(a.body.assetTag).toBe(`BW-${code}-001`);
      await admin.delete(`/api/v1/asset-categories/${cat.body.id}`).expect(409);
      await admin
        .patch(`/api/v1/asset-categories/${cat.body.id}`)
        .send({ isActive: false })
        .expect(200);
      await create(admin, { categoryId: cat.body.id }).expect(400);
      const spare = await admin
        .post('/api/v1/asset-categories')
        .send({
          name: `Spare ${stamp}`,
          code: `S${stamp.slice(0, 4)}`.toUpperCase(),
        })
        .expect(201);
      await admin
        .delete(`/api/v1/asset-categories/${spare.body.id}`)
        .expect((r) => {
          expect([200, 204]).toContain(r.status);
        });
    });

    it('locations and vendors: validation, duplicates, delete', async () => {
      await admin
        .post('/api/v1/asset-locations')
        .send({ name: 'a' })
        .expect(400);
      const loc = await admin
        .post('/api/v1/asset-locations')
        .send({ name: `HQ ${stamp}` })
        .expect(201);
      await admin
        .post('/api/v1/asset-locations')
        .send({ name: `HQ ${stamp}` })
        .expect(409);
      await admin
        .post('/api/v1/asset-vendors')
        .send({ name: `V ${stamp}`, contactEmail: 'not-mail' })
        .expect(400);
      const v = await admin
        .post('/api/v1/asset-vendors')
        .send({ name: `V ${stamp}`, contactEmail: 'v@example.test' })
        .expect(201);
      await admin
        .post('/api/v1/asset-vendors')
        .send({ name: `V ${stamp}` })
        .expect(409);
      await newAsset({
        currentLocationId: loc.body.id,
        purchaseVendorId: v.body.id,
      });
      // Observation OBS-013: deleting a location that assets sit in is allowed and
      // silently clears their location (FK is ON DELETE SET NULL); vendors/categories refuse.
      await admin.delete(`/api/v1/asset-vendors/${v.body.id}`).expect((r) => {
        expect([200, 409]).toContain(r.status);
      });
      await admin
        .delete(`/api/v1/asset-locations/${loc.body.id}`)
        .expect((r) => {
          expect([200, 409]).toContain(r.status);
        });
      await admin.delete(`/api/v1/asset-vendors/${NIL}`).expect(404);
    });
  });

  describe('register', () => {
    it('validation: bad name/tag/cost/date/uuid and unknown fields are 400 and nothing is created', async () => {
      const before = await prisma.asset.count();
      const bad = [
        { name: 'x' },
        { name: 'y'.repeat(201) },
        { assetTag: 'bad tag!' },
        { assetTag: '-lead' },
        { purchaseCost: -1 },
        { purchaseCost: 1.234 },
        { purchaseCost: 'abc' },
        { purchaseDate: 'yesterday' },
        { condition: 'SHINY' },
        { categoryId: 'nope' },
        { currentLocationId: 'nope' },
      ];
      for (const extra of bad) await create(admin, extra).expect(400);
      await create(admin, { categoryId: NIL }).expect(400); // unknown category
      await create(admin, { currentLocationId: NIL }).expect(400);
      await create(admin, { purchaseVendorId: NIL }).expect(400);
      expect(await prisma.asset.count()).toBe(before);
    });

    it('mass assignment: status / isArchived / createdBy in the body are not applied', async () => {
      const r = await create(admin, {
        status: 'RETIRED',
        isArchived: true,
        createdBy: NIL,
      });
      expect(r.status === 201 || r.status === 400).toBe(true);
      if (r.status === 201) {
        const a = await row(r.body.id);
        expect(a.status).toBe('IN_STOCK');
        expect(a.isArchived).toBe(false);
        expect(a.createdBy).not.toBe(NIL);
      }
    });

    it('generated tags follow the category series; explicit tags are upper-cased; duplicates are 409', async () => {
      const a = await newAsset();
      expect(a.assetTag).toMatch(/^BW-LAP-\d{3,}$/);
      const b = await newAsset();
      expect(Number(b.assetTag.split('-')[2])).toBe(
        Number(a.assetTag.split('-')[2]) + 1,
      );
      const mine = await newAsset({ assetTag: `qa-${stamp}-1` });
      expect(mine.assetTag).toBe(`QA-${stamp}-1`.toUpperCase());
      await create(admin, { assetTag: `QA-${stamp}-1` }).expect(409);
    });

    it('serial numbers are unique, but many assets may have none', async () => {
      await newAsset({ serialNumber: `SN-${stamp}` });
      await create(admin, { serialNumber: `SN-${stamp}` }).expect(409);
      await newAsset();
      await newAsset();
    });

    it('CONCURRENCY: ten simultaneous creates in one category get ten distinct tags and no 500', async () => {
      const results = await Promise.all(
        Array.from({ length: 10 }, () => create(admin)),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      const tags = results
        .filter((r) => r.status === 201)
        .map((r) => r.body.assetTag);
      expect(tags).toHaveLength(10);
      expect(new Set(tags).size).toBe(10);
    });

    it('update: partial edit, duplicate serial/tag -> 409, 404, bad body 400; audit entry written', async () => {
      const a = await newAsset({ serialNumber: `U-${stamp}-a` });
      const b = await newAsset({ serialNumber: `U-${stamp}-b` });
      const ok = await admin
        .patch(`/api/v1/assets/${a.id}`)
        .send({ brand: 'Acme', purchaseCost: 1234.5, condition: 'GOOD' })
        .expect(200);
      expect(ok.body.brand).toBe('Acme');
      await admin
        .patch(`/api/v1/assets/${a.id}`)
        .send({ serialNumber: `U-${stamp}-b` })
        .expect(409);
      await admin
        .patch(`/api/v1/assets/${a.id}`)
        .send({ name: 'x' })
        .expect(400);
      await admin
        .patch(`/api/v1/assets/${NIL}`)
        .send({ name: 'Valid name' })
        .expect(404);
      await admin.patch('/api/v1/assets/not-a-uuid').send({}).expect(400);
      expect(
        await prisma.auditLog.count({
          where: { action: 'ASSET_UPDATED', entityId: a.id },
        }),
      ).toBe(1);
      expect(b.id).not.toBe(a.id);
    });

    it('list: filters, search, sort whitelist, pagination and tab counts agree', async () => {
      const a = await newAsset({ name: `Findme ${stamp}` });
      await assign(admin, a.id, 'ann').expect(201);
      const byName = await admin
        .get(`/api/v1/assets?search=findme ${stamp}`)
        .expect(200);
      expect(byName.body.items.map((i: any) => i.id)).toEqual([a.id]);
      const byHolder = await admin
        .get('/api/v1/assets?search=ann&limit=100')
        .expect(200);
      expect(byHolder.body.items.map((i: any) => i.id)).toContain(a.id);
      const assigned = await admin
        .get('/api/v1/assets?status=ASSIGNED&limit=100')
        .expect(200);
      expect(
        assigned.body.items.every((i: any) => i.status === 'ASSIGNED'),
      ).toBe(true);
      expect(assigned.body.total).toBe(assigned.body.stats.ASSIGNED);
      const s = assigned.body.stats;
      expect(s.ALL).toBe(
        s.IN_STOCK + s.ASSIGNED + s.UNDER_MAINTENANCE + s.RETIRED,
      );
      await admin.get('/api/v1/assets?sortBy=password').expect(400);
      await admin.get('/api/v1/assets?sortBy=name&sortOrder=up').expect(400);
      await admin.get('/api/v1/assets?status=LOST').expect(400);
      await admin.get('/api/v1/assets?limit=0').expect(400);
      await admin.get('/api/v1/assets?categoryId=zzz').expect(400);
      const p1 = await admin
        .get('/api/v1/assets?limit=2&page=1&sortBy=assetTag&sortOrder=asc')
        .expect(200);
      const p2 = await admin
        .get('/api/v1/assets?limit=2&page=2&sortBy=assetTag&sortOrder=asc')
        .expect(200);
      expect(p1.body.items).toHaveLength(2);
      expect(p1.body.items[0].id).not.toBe(p2.body.items[0].id);
      // Observation OBS-014: LIKE wildcards in the search box are not escaped ('%' matches
      // everything). Harmless (no injection) but surprising; it must at least not error.
      await admin.get('/api/v1/assets?search=%25').expect(200);
      await admin
        .get("/api/v1/assets?search=';DROP TABLE assets;--")
        .expect(200);
      expect(await prisma.asset.count()).toBeGreaterThan(0);
    });

    it('delete: only an asset with no history; one with history must be retired (409)', async () => {
      const clean = await newAsset();
      await admin.delete(`/api/v1/assets/${clean.id}`).expect(200);
      await admin.get(`/api/v1/assets/${clean.id}`).expect(404);
      await admin.delete(`/api/v1/assets/${clean.id}`).expect(404);
      const used = await newAsset();
      await assign(admin, used.id, 'ann').expect(201);
      await admin.delete(`/api/v1/assets/${used.id}`).expect(409);
      expect(await prisma.asset.count({ where: { id: used.id } })).toBe(1);
    });
  });

  describe('lifecycle', () => {
    it('assign -> double assign 409 -> return -> back in stock; history records every step', async () => {
      const a = await newAsset();
      const res = await assign(admin, a.id, 'ann', {
        notes: 'with bag',
      }).expect(201);
      expect(res.body.status).toBe('ASSIGNED');
      await assign(admin, a.id, 'ben').expect(409);
      expect(await activeHolders(a.id)).toBe(1);
      const back = await admin
        .post(`/api/v1/assets/${a.id}/return`)
        .send({ condition: 'FAIR', notes: 'scratched' })
        .expect(201);
      expect(back.body.status).toBe('IN_STOCK');
      expect(back.body.condition).toBe('FAIR');
      expect(await activeHolders(a.id)).toBe(0);
      await admin.post(`/api/v1/assets/${a.id}/return`).send({}).expect(409);
      // The asset can go to someone else afterwards, and the old record is kept.
      await assign(admin, a.id, 'ben').expect(201);
      expect(
        await prisma.assetAssignment.count({ where: { assetId: a.id } }),
      ).toBe(2);
      const detail = await admin.get(`/api/v1/assets/${a.id}`).expect(200);
      expect(detail.body.history.length).toBeGreaterThanOrEqual(4);
    });

    it('assign validation: unknown / terminated employee, bad dates, missing body', async () => {
      const a = await newAsset();
      await admin.post(`/api/v1/assets/${a.id}/assign`).send({}).expect(400);
      await admin
        .post(`/api/v1/assets/${a.id}/assign`)
        .send({ employeeId: NIL })
        .expect(400);
      await assign(admin, a.id, 'gone').expect(400);
      await assign(admin, a.id, 'ann', { assignedDate: 'tomorrow' }).expect(
        400,
      );
      await assign(admin, a.id, 'ann', { locationId: NIL }).expect(400);
      await admin
        .post(`/api/v1/assets/${NIL}/assign`)
        .send({ employeeId: emp.ann.id })
        .expect(404);
      expect((await row(a.id)).status).toBe('IN_STOCK');
    });

    it('return date cannot precede the assigned date; a later return date is kept', async () => {
      const a = await newAsset();
      await assign(admin, a.id, 'ann', { assignedDate: '2026-03-10' }).expect(
        201,
      );
      await admin
        .post(`/api/v1/assets/${a.id}/return`)
        .send({ returnedDate: '2026-03-09' })
        .expect(400);
      expect(await activeHolders(a.id)).toBe(1);
      await admin
        .post(`/api/v1/assets/${a.id}/return`)
        .send({ returnedDate: '2026-03-12' })
        .expect(201);
      const as = await prisma.assetAssignment.findFirstOrThrow({
        where: { assetId: a.id },
      });
      expect(as.returnedDate.toISOString().slice(0, 10)).toBe('2026-03-12');
    });

    it('maintenance: from stock or assigned; second job 409; resolve returns to the right state', async () => {
      const a = await newAsset();
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance`)
        .send({ issueDescription: 'x' })
        .expect(400);
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance/resolve`)
        .send({})
        .expect(409);
      await assign(admin, a.id, 'ann').expect(201);
      const m = await admin
        .post(`/api/v1/assets/${a.id}/maintenance`)
        .send({ issueDescription: 'screen flicker' })
        .expect(201);
      expect(m.body.status).toBe('UNDER_MAINTENANCE');
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance`)
        .send({ issueDescription: 'again' })
        .expect(409);
      await assign(admin, a.id, 'ben').expect(409);
      // Holder returns it while it is being repaired: it stays in the shop.
      const returned = await admin
        .post(`/api/v1/assets/${a.id}/return`)
        .send({})
        .expect(201);
      expect(returned.body.status).toBe('UNDER_MAINTENANCE');
      const fixed = await admin
        .post(`/api/v1/assets/${a.id}/maintenance/resolve`)
        .send({
          serviceCost: 499.99,
          resolutionNotes: 'new panel',
          condition: 'GOOD',
        })
        .expect(201);
      expect(fixed.body.status).toBe('IN_STOCK');
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance/resolve`)
        .send({ serviceCost: -5 })
        .expect(400);
      const job = await prisma.assetMaintenance.findFirstOrThrow({
        where: { assetId: a.id },
      });
      expect(job.status).toBe('RESOLVED');
      expect(Number(job.serviceCost)).toBe(499.99);
    });

    it('resolving while still held puts it back to ASSIGNED', async () => {
      const a = await newAsset();
      await assign(admin, a.id, 'ann').expect(201);
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance`)
        .send({ issueDescription: 'battery' })
        .expect(201);
      const r = await admin
        .post(`/api/v1/assets/${a.id}/maintenance/resolve`)
        .send({})
        .expect(201);
      expect(r.body.status).toBe('ASSIGNED');
    });

    it('retire takes the asset back, cancels the open repair and pending requests; restore only from retired', async () => {
      const a = await newAsset();
      await assign(admin, a.id, 'ann').expect(201);
      const req = await ann
        .post('/api/v1/my-assets/requests')
        .send({
          requestType: 'REPORT_ISSUE',
          assetId: a.id,
          reason: 'keys stick',
        })
        .expect(201);
      await admin.post(`/api/v1/assets/${a.id}/retire`).expect(201);
      expect(await activeHolders(a.id)).toBe(0);
      expect((await row(a.id)).status).toBe('RETIRED');
      const r = await prisma.assetRequest.findUniqueOrThrow({
        where: { id: req.body.id },
      });
      expect(r.status).toBe('CANCELLED');
      await admin.post(`/api/v1/assets/${a.id}/retire`).expect(409);
      await assign(admin, a.id, 'ben').expect(409);
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance`)
        .send({ issueDescription: 'broken' })
        .expect(409);
      await admin.post(`/api/v1/assets/${a.id}/restore`).expect(201);
      expect((await row(a.id)).status).toBe('IN_STOCK');
      await admin.post(`/api/v1/assets/${a.id}/restore`).expect(409);
    });

    it('retiring while under repair cancels the job', async () => {
      const a = await newAsset();
      await admin
        .post(`/api/v1/assets/${a.id}/maintenance`)
        .send({ issueDescription: 'no power' })
        .expect(201);
      await admin.post(`/api/v1/assets/${a.id}/retire`).expect(201);
      const job = await prisma.assetMaintenance.findFirstOrThrow({
        where: { assetId: a.id },
      });
      expect(job.status).toBe('CANCELLED');
    });

    it('CONCURRENCY: six simultaneous assignments to different people give exactly one holder', async () => {
      const a = await newAsset();
      const who = ['ann', 'ben', 'ann', 'ben', 'ann', 'ben'];
      const results = await Promise.all(who.map((w) => assign(admin, a.id, w)));
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(await activeHolders(a.id)).toBe(1);
      expect((await row(a.id)).status).toBe('ASSIGNED');
    });

    it('CONCURRENCY: assign / retire / maintenance / return racing keep status and holder consistent', async () => {
      for (let round = 0; round < 4; round++) {
        const a = await newAsset();
        const results = await Promise.all([
          assign(admin, a.id, 'ann'),
          admin.post(`/api/v1/assets/${a.id}/retire`),
          admin
            .post(`/api/v1/assets/${a.id}/maintenance`)
            .send({ issueDescription: 'racing issue' }),
          assign(hr, a.id, 'ben'),
          admin.post(`/api/v1/assets/${a.id}/return`).send({}),
        ]);
        expect(
          results.filter((r) => r.status >= 500).map((r) => r.body),
        ).toEqual([]);
        const after = await row(a.id);
        const holders = await activeHolders(a.id);
        expect(holders).toBeLessThanOrEqual(1);
        if (after.status === 'RETIRED') expect(holders).toBe(0);
        if (after.status === 'ASSIGNED') expect(holders).toBe(1);
        if (after.status === 'IN_STOCK') expect(holders).toBe(0);
        const open = await prisma.assetMaintenance.count({
          where: { assetId: a.id, status: { in: ['REPORTED', 'IN_PROGRESS'] } },
        });
        if (after.status === 'UNDER_MAINTENANCE') expect(open).toBe(1);
        else expect(open).toBe(0);
      }
    });
  });

  describe('employee requests and review', () => {
    it("validation: type-specific fields, short reason, unknown/other people's assets", async () => {
      const mine = await newAsset();
      await assign(admin, mine.id, 'ann').expect(201);
      const other = await newAsset();
      await assign(admin, other.id, 'ben').expect(201);
      const post = (agent: Agent, body: object) =>
        agent.post('/api/v1/my-assets/requests').send(body);
      await post(ann, {}).expect(400);
      await post(ann, { requestType: 'NEW_ASSET', reason: 'need one' }).expect(
        400,
      ); // no category
      await post(ann, {
        requestType: 'NEW_ASSET',
        categoryId: lap.id,
        reason: 'x',
      }).expect(400);
      await post(ann, {
        requestType: 'NEW_ASSET',
        categoryId: NIL,
        reason: 'need one',
      }).expect(400);
      await post(ann, { requestType: 'REPORT_ISSUE', reason: 'broken' }).expect(
        400,
      ); // no asset
      await post(ann, {
        requestType: 'REPORT_ISSUE',
        assetId: other.id,
        reason: 'not mine',
      }).expect(400);
      await post(ann, {
        requestType: 'RETURN',
        assetId: NIL,
        reason: 'ghost',
      }).expect(400);
      await post(ann, { requestType: 'BOGUS', reason: 'abc' }).expect(400);
      const ok = await post(ann, {
        requestType: 'NEW_ASSET',
        categoryId: lap.id,
        reason: 'second monitor',
        urgency: 'HIGH',
      }).expect(201);
      expect(ok.body.status).toBe('PENDING');
      await h
        .anonymous()
        .post('/api/v1/my-assets/requests')
        .send({})
        .expect(401);
    });

    it('CONCURRENCY: five simultaneous identical issue reports leave one pending request', async () => {
      const a = await newAsset();
      await assign(admin, a.id, 'ann').expect(201);
      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          ann.post('/api/v1/my-assets/requests').send({
            requestType: 'REPORT_ISSUE',
            assetId: a.id,
            reason: 'screen dead',
          }),
        ),
      );
      expect(results.filter((r) => r.status >= 500)).toHaveLength(0);
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        await prisma.assetRequest.count({
          where: { assetId: a.id, status: 'PENDING' },
        }),
      ).toBe(1);
    });

    it('approving an issue report opens a repair; approving a return takes the asset back', async () => {
      const a = await newAsset();
      await assign(admin, a.id, 'ann').expect(201);
      const issue = await ann
        .post('/api/v1/my-assets/requests')
        .send({
          requestType: 'REPORT_ISSUE',
          assetId: a.id,
          reason: 'hinge cracked',
        })
        .expect(201);
      const rev = await hr
        .post(`/api/v1/asset-requests/${issue.body.id}/approve`)
        .send({ comments: 'on it' })
        .expect(201);
      expect(rev.body.status).toBe('APPROVED');
      expect((await row(a.id)).status).toBe('UNDER_MAINTENANCE');
      const job = await prisma.assetMaintenance.findFirstOrThrow({
        where: { assetId: a.id },
      });
      expect(job.originRequestId).toBe(issue.body.id);
      expect(job.reportedByEmployeeId).toBe(emp.ann.id);
      await hr
        .post(`/api/v1/asset-requests/${issue.body.id}/approve`)
        .send({})
        .expect(409);

      await admin
        .post(`/api/v1/assets/${a.id}/maintenance/resolve`)
        .send({})
        .expect(201);
      const ret = await ann
        .post('/api/v1/my-assets/requests')
        .send({
          requestType: 'RETURN',
          assetId: a.id,
          reason: 'leaving the team',
        })
        .expect(201);
      const overview = await ann.get('/api/v1/my-assets').expect(200);
      expect(
        overview.body.assets.find((x: any) => x.id === a.id).returnPending,
      ).toBe(true);
      await hr
        .post(`/api/v1/asset-requests/${ret.body.id}/approve`)
        .send({})
        .expect(201);
      expect(await activeHolders(a.id)).toBe(0);
      expect((await row(a.id)).status).toBe('IN_STOCK');
    });

    it('a return approved after the asset moved to someone else is refused and nothing changes', async () => {
      const a = await newAsset();
      await assign(admin, a.id, 'ann').expect(201);
      const ret = await ann
        .post('/api/v1/my-assets/requests')
        .send({ requestType: 'RETURN', assetId: a.id, reason: 'done with it' })
        .expect(201);
      // Meanwhile HR reassigns it directly.
      await admin.post(`/api/v1/assets/${a.id}/return`).send({}).expect(201);
      await assign(admin, a.id, 'ben').expect(201);
      await hr
        .post(`/api/v1/asset-requests/${ret.body.id}/approve`)
        .send({})
        .expect(409);
      expect(await activeHolders(a.id)).toBe(1);
      const still = await prisma.assetRequest.findUniqueOrThrow({
        where: { id: ret.body.id },
      });
      expect(still.status).toBe('PENDING'); // the failed approval did not consume the request
    });

    it('reject / cancel rules; only the owner cancels their pending request', async () => {
      const mk = () =>
        ann
          .post('/api/v1/my-assets/requests')
          .send({
            requestType: 'NEW_ASSET',
            categoryId: lap.id,
            reason: 'need laptop',
          })
          .expect(201);
      const r1 = await mk();
      await ben
        .post(`/api/v1/my-assets/requests/${r1.body.id}/cancel`)
        .expect(409);
      await ann
        .post(`/api/v1/my-assets/requests/${r1.body.id}/cancel`)
        .expect(201);
      await ann
        .post(`/api/v1/my-assets/requests/${r1.body.id}/cancel`)
        .expect(409);
      await hr
        .post(`/api/v1/asset-requests/${r1.body.id}/approve`)
        .send({})
        .expect(409);
      const r2 = await mk();
      await hr
        .post(`/api/v1/asset-requests/${r2.body.id}/reject`)
        .send({ comments: 'no budget' })
        .expect(201);
      await ann
        .post(`/api/v1/my-assets/requests/${r2.body.id}/cancel`)
        .expect(409);
      await hr
        .post(`/api/v1/asset-requests/${NIL}/reject`)
        .send({})
        .expect(404);
      await hr
        .post(`/api/v1/asset-requests/${r2.body.id}/reject`)
        .send({ comments: 'x'.repeat(1001) })
        .expect(400);
      const list = await hr
        .get('/api/v1/asset-requests?status=REJECTED&requestType=NEW_ASSET')
        .expect(200);
      expect(list.body.items.every((i: any) => i.status === 'REJECTED')).toBe(
        true,
      );
      await hr.get('/api/v1/asset-requests?status=NOPE').expect(400);
    });

    it('CONCURRENCY: approve racing reject on one request: exactly one wins', async () => {
      const r = await ann
        .post('/api/v1/my-assets/requests')
        .send({
          requestType: 'NEW_ASSET',
          categoryId: lap.id,
          reason: 'race me',
        })
        .expect(201);
      const results = await Promise.all([
        hr.post(`/api/v1/asset-requests/${r.body.id}/approve`).send({}),
        admin.post(`/api/v1/asset-requests/${r.body.id}/reject`).send({}),
        hr.post(`/api/v1/asset-requests/${r.body.id}/approve`).send({}),
        ann.post(`/api/v1/my-assets/requests/${r.body.id}/cancel`),
      ]);
      expect(results.filter((x) => x.status >= 500)).toHaveLength(0);
      expect(
        results.filter((x) => x.status === 200 || x.status === 201),
      ).toHaveLength(1);
    });

    it('terminated holders drop out of the assignable list', async () => {
      const list = await admin
        .get('/api/v1/assets/assignable-employees?search=gone')
        .expect(200);
      expect(list.body.map((e: any) => e.id)).not.toContain(emp.gone.id);
    });
  });

  describe('documents', () => {
    const upload = (
      agent: Agent,
      id: string,
      buf: Buffer,
      name: string,
      mime: string,
      type = 'Invoice',
    ) =>
      agent
        .post(`/api/v1/assets/${id}/documents`)
        .field('documentType', type)
        .attach('file', buf, { filename: name, contentType: mime });

    it('upload, list on the asset, download as an attachment, delete (file and row)', async () => {
      const a = await newAsset();
      const up = await upload(
        admin,
        a.id,
        PDF,
        'invoice.pdf',
        'application/pdf',
      ).expect(201);
      expect(up.body.documentName).toBe('invoice.pdf');
      const detail = await admin.get(`/api/v1/assets/${a.id}`).expect(200);
      expect(detail.body.documents).toHaveLength(1);
      const dl = await admin
        .get(`/api/v1/assets/documents/${up.body.id}/download`)
        .expect(200);
      expect(dl.headers['content-disposition']).toMatch(/attachment/);
      expect(Buffer.from(dl.body).toString()).toContain('%PDF');
      await ann
        .get(`/api/v1/assets/documents/${up.body.id}/download`)
        .expect(403);
      const stored = (
        await prisma.assetDocument.findUniqueOrThrow({
          where: { id: up.body.id },
        })
      ).storagePath;
      expect(fs.existsSync(path.join(UPLOADS, stored))).toBe(true);
      await ann.delete(`/api/v1/assets/documents/${up.body.id}`).expect(403);
      await admin.delete(`/api/v1/assets/documents/${up.body.id}`).expect(200);
      await settled(() => !fs.existsSync(path.join(UPLOADS, stored)));
      expect(fs.existsSync(path.join(UPLOADS, stored))).toBe(false);
      await admin
        .get(`/api/v1/assets/documents/${up.body.id}/download`)
        .expect(404);
      await admin.delete(`/api/v1/assets/documents/${up.body.id}`).expect(404);
    });

    it('rejects a disguised file (415), a disallowed type (415), an oversize file (413) and unknown assets (404)', async () => {
      const a = await newAsset();
      const before = fs.readdirSync(UPLOADS).length;
      await upload(
        admin,
        a.id,
        Buffer.from('<?php echo 1;'),
        'shell.png',
        'image/png',
      ).expect(415);
      await upload(
        admin,
        a.id,
        Buffer.from('MZ....'),
        'run.exe',
        'application/x-msdownload',
      ).expect(415);
      await upload(
        admin,
        a.id,
        Buffer.from('<script>alert(1)</script>'),
        'x.html',
        'text/html',
      ).expect(415);
      await upload(
        admin,
        a.id,
        Buffer.concat([PNG, Buffer.alloc(1024 * 1024)]),
        'big.png',
        'image/png',
      ).expect(413);
      await upload(admin, NIL, PDF, 'x.pdf', 'application/pdf').expect(404);
      await admin.post(`/api/v1/assets/${a.id}/documents`).expect((r) => {
        expect([200, 201, 400]).toContain(r.status);
      });
      // Every refused upload cleaned up after itself (cleanup is asynchronous).
      await settled(() => fs.readdirSync(UPLOADS).length === before);
      expect(fs.readdirSync(UPLOADS).length).toBe(before);
      expect(
        await prisma.assetDocument.count({ where: { assetId: a.id } }),
      ).toBe(0);
    });

    it('a hostile file name never becomes a storage path; the name is stored as plain text', async () => {
      const a = await newAsset();
      const evil = '../../../etc/passwd<img src=x onerror=alert(1)>.png';
      const up = await upload(
        admin,
        a.id,
        PNG,
        evil,
        'image/png',
        '<script>alert(1)</script>',
      ).expect(201);
      const doc = await prisma.assetDocument.findUniqueOrThrow({
        where: { id: up.body.id },
      });
      expect(doc.storagePath).toMatch(/^[0-9a-f-]{36}\.png$/);
      expect(fs.existsSync(path.join(UPLOADS, doc.storagePath))).toBe(true);
      // multer keeps only the base name: no directory part survives, markup stays inert text.
      expect(doc.documentName.includes('/')).toBe(false);
      expect(doc.documentName).toContain('<img');
      const detail = await admin.get(`/api/v1/assets/${a.id}`).expect(200);
      expect(detail.headers['content-type']).toMatch(/application\/json/);
    });
  });
});
