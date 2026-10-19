import 'dotenv/config';
import {
  Agent,
  Harness,
  NIL,
  bootstrap,
  stamp,
  suite,
} from './helpers/payroll-harness';

/**
 * Company policy documents, end to end: real HTTP and database, with an
 * in-memory stand-in for Supabase Storage. See helpers/payroll-harness.ts for
 * how to run it (it needs a prepared template database).
 */
const PDF = (text = 'policy') =>
  Buffer.from(`%PDF-1.4\n% ${text}\n1 0 obj<<>>endobj\n%%EOF`);
const DOCX_MIME =
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

suite('Policy documents (e2e)', () => {
  let h: Harness;
  let hr: Agent;
  let superAdmin: Agent;
  let employee: Agent;
  let manager: Agent;
  const ids: Record<string, string> = {};

  const upload = (
    agent: Agent,
    fields: Record<string, string>,
    file?: { body: Buffer; name: string; type: string },
  ) => {
    let req = agent.post('/api/v1/policies');
    for (const [key, value] of Object.entries(fields)) {
      req = req.field(key, value);
    }
    if (file) {
      req = req.attach('file', file.body, {
        filename: file.name,
        contentType: file.type,
      });
    }
    return req;
  };

  const policyFiles = () =>
    [...h.files.keys()].filter((k) => k.includes('/company-policies/'));

  beforeAll(async () => {
    h = await bootstrap({ fakeStorage: true });
    await h.makeUser(`hr-${stamp}@e2e.test`, 'HR');
    await h.makeUser(`root-${stamp}@e2e.test`, 'Super Admin');
    await h.makeUser(`emp-${stamp}@e2e.test`, 'Employee');
    await h.makeUser(`pm-${stamp}@e2e.test`, 'Project Manager');
    hr = await h.signIn(`hr-${stamp}@e2e.test`);
    superAdmin = await h.signIn(`root-${stamp}@e2e.test`);
    employee = await h.signIn(`emp-${stamp}@e2e.test`);
    manager = await h.signIn(`pm-${stamp}@e2e.test`);
  }, 60_000);

  afterAll(async () => {
    await h?.close();
  }, 30_000);

  describe('who can do what', () => {
    it('needs a login', async () => {
      await h.anonymous().get('/api/v1/policies').expect(401);
      await h.anonymous().get('/api/v1/policies/categories').expect(401);
    });

    it('lets HR and the super admin upload', async () => {
      const first = await upload(
        hr,
        { title: 'Leave policy', category: 'Leave' },
        { body: PDF('leave'), name: 'leave.pdf', type: 'application/pdf' },
      ).expect(201);
      ids.leave = first.body.id;

      await upload(
        superAdmin,
        { title: 'Shift policy', category: 'Shift' },
        { body: PDF('shift'), name: 'shift.pdf', type: 'application/pdf' },
      ).expect(201);
    });

    it('stops an employee and a project manager from uploading, editing or deleting', async () => {
      for (const agent of [employee, manager]) {
        await upload(
          agent,
          { title: 'Sneaky', category: 'Leave' },
          { body: PDF(), name: 's.pdf', type: 'application/pdf' },
        ).expect(403);
        await agent
          .patch(`/api/v1/policies/${ids.leave}`)
          .field('title', 'Hacked')
          .expect(403);
        await agent.delete(`/api/v1/policies/${ids.leave}`).expect(403);
      }
      // Nothing changed.
      const list = await hr.get('/api/v1/policies').expect(200);
      expect(list.body.map((p: any) => p.title)).not.toContain('Hacked');
      expect(list.body.map((p: any) => p.title)).not.toContain('Sneaky');
    });

    it('lets everyone read and download', async () => {
      for (const agent of [employee, manager, hr, superAdmin]) {
        const list = await agent.get('/api/v1/policies').expect(200);
        expect(list.body.length).toBeGreaterThanOrEqual(2);
        const url = await agent
          .get(`/api/v1/policies/${ids.leave}/url`)
          .expect(200);
        expect(url.body.url).toContain('company-policies/');
      }
    });
  });

  describe('what an upload stores and returns', () => {
    it('returns the details but never the storage path', async () => {
      const res = await hr.get('/api/v1/policies').expect(200);
      const leave = res.body.find((p: any) => p.id === ids.leave);
      expect(leave).toMatchObject({
        title: 'Leave policy',
        category: 'Leave',
        fileName: 'leave.pdf',
        mimeType: 'application/pdf',
      });
      expect(typeof leave.fileSize).toBe('number');
      expect(leave.uploadedByName).toContain(stamp);
      expect(leave).not.toHaveProperty('storagePath');
    });

    it('keeps the file under a random name in the policies folder', () => {
      const [first] = policyFiles();
      expect(first).toMatch(/\/company-policies\/[0-9a-f-]{36}\.pdf$/);
      expect(first).not.toContain('leave.pdf');
    });

    it('writes an audit entry for the upload', async () => {
      const entry = await h.prisma.auditLog.findFirst({
        where: { action: 'POLICY_UPLOADED', entityId: ids.leave },
      });
      expect(entry).not.toBeNull();
    });
  });

  describe('categories', () => {
    it('offers the usual ones plus any HR added', async () => {
      await upload(
        hr,
        { title: 'Work from home', category: 'Work From Home' },
        { body: PDF(), name: 'wfh.pdf', type: 'application/pdf' },
      ).expect(201);
      const res = await employee.get('/api/v1/policies/categories').expect(200);
      expect(res.body).toEqual(
        expect.arrayContaining([
          'Leave',
          'Overtime',
          'Shift',
          'Work From Home',
        ]),
      );
      expect(new Set(res.body).size).toBe(res.body.length);
    });

    it('uses the existing spelling when a category is typed in another case', async () => {
      const res = await upload(
        hr,
        { title: 'Overtime rules', category: 'oVERTIME' },
        { body: PDF(), name: 'ot.pdf', type: 'application/pdf' },
      ).expect(201);
      expect(res.body.category).toBe('Overtime');
    });

    it('filters by category and by search text', async () => {
      const leave = await employee
        .get('/api/v1/policies?category=leave')
        .expect(200);
      expect(leave.body.map((p: any) => p.category)).toEqual(['Leave']);

      const search = await employee
        .get('/api/v1/policies?search=OVERTIME')
        .expect(200);
      expect(search.body.map((p: any) => p.title)).toEqual(['Overtime rules']);

      const none = await employee
        .get('/api/v1/policies?search=zzzz-nothing')
        .expect(200);
      expect(none.body).toEqual([]);
    });

    it('lists policies grouped by category, then title', async () => {
      const res = await employee.get('/api/v1/policies').expect(200);
      const keys = res.body.map((p: any) => `${p.category}|${p.title}`);
      expect(keys).toEqual([...keys].sort((a, b) => a.localeCompare(b)));
    });
  });

  describe('rejecting bad uploads', () => {
    const before = () => policyFiles().length;

    it('needs a file, a title and a category', async () => {
      const n = before();
      await upload(hr, { title: 'No file', category: 'Leave' }).expect(400);
      await upload(
        hr,
        { category: 'Leave' },
        { body: PDF(), name: 'a.pdf', type: 'application/pdf' },
      ).expect(400);
      await upload(
        hr,
        { title: 'No category' },
        { body: PDF(), name: 'a.pdf', type: 'application/pdf' },
      ).expect(400);
      await upload(
        hr,
        { title: '   ', category: 'Leave' },
        { body: PDF(), name: 'a.pdf', type: 'application/pdf' },
      ).expect(400);
      expect(before()).toBe(n);
    });

    it('refuses file types that are not documents', async () => {
      const n = before();
      await upload(
        hr,
        { title: 'Picture', category: 'Leave' },
        { body: Buffer.from('x'), name: 'a.png', type: 'image/png' },
      ).expect(415);
      await upload(
        hr,
        { title: 'Script', category: 'Leave' },
        {
          body: Buffer.from('alert(1)'),
          name: 'a.js',
          type: 'text/javascript',
        },
      ).expect(415);
      expect(before()).toBe(n);
    });

    it('refuses a file whose contents are not what it claims to be', async () => {
      const n = before();
      await upload(
        hr,
        { title: 'Disguised', category: 'Leave' },
        {
          body: Buffer.from('MZ\u0090\u0000 not a pdf at all'),
          name: 'invoice.pdf',
          type: 'application/pdf',
        },
      ).expect(415);
      expect(before()).toBe(n);
    });

    it('refuses a file over the 5 MB limit', async () => {
      const n = before();
      const big = Buffer.concat([PDF(), Buffer.alloc(5 * 1024 * 1024 + 10)]);
      const res = await upload(
        hr,
        { title: 'Huge', category: 'Leave' },
        { body: big, name: 'huge.pdf', type: 'application/pdf' },
      );
      expect(res.status).toBe(413);
      expect(JSON.stringify(res.body)).toContain('5 MB');
      expect(before()).toBe(n);
    });

    it('rejects over-long titles and descriptions', async () => {
      await upload(
        hr,
        { title: 't'.repeat(201), category: 'Leave' },
        { body: PDF(), name: 'a.pdf', type: 'application/pdf' },
      ).expect(400);
      await upload(
        hr,
        { title: 'ok', category: 'Leave', description: 'd'.repeat(1001) },
        { body: PDF(), name: 'a.pdf', type: 'application/pdf' },
      ).expect(400);
    });

    it('accepts Word documents', async () => {
      const res = await upload(
        hr,
        { title: 'Conduct code', category: 'Code of Conduct' },
        {
          body: Buffer.concat([
            Buffer.from([0x50, 0x4b, 0x03, 0x04]),
            Buffer.alloc(32),
          ]),
          name: 'conduct.docx',
          type: DOCX_MIME,
        },
      ).expect(201);
      expect(res.body.mimeType).toBe(DOCX_MIME);
    });
  });

  describe('editing', () => {
    it('changes the details without touching the file', async () => {
      const filesBefore = policyFiles().sort();
      const res = await hr
        .patch(`/api/v1/policies/${ids.leave}`)
        .field('title', 'Leave policy 2026')
        .field('description', 'Applies to everyone')
        .expect(200);
      expect(res.body).toMatchObject({
        title: 'Leave policy 2026',
        description: 'Applies to everyone',
        fileName: 'leave.pdf',
      });
      expect(policyFiles().sort()).toEqual(filesBefore);

      // An empty description clears it.
      const cleared = await hr
        .patch(`/api/v1/policies/${ids.leave}`)
        .field('description', '')
        .expect(200);
      expect(cleared.body.description).toBeNull();
    });

    it('replaces the file and removes the old one from storage', async () => {
      const oldFiles = policyFiles();
      const res = await hr
        .patch(`/api/v1/policies/${ids.leave}`)
        .attach('file', PDF('version two'), {
          filename: 'leave-v2.pdf',
          contentType: 'application/pdf',
        })
        .expect(200);
      expect(res.body.fileName).toBe('leave-v2.pdf');

      const now = policyFiles();
      expect(now).toHaveLength(oldFiles.length); // one in, one out
      expect(now.filter((k) => !oldFiles.includes(k))).toHaveLength(1);
      expect(oldFiles.filter((k) => !now.includes(k))).toHaveLength(1);

      const url = await employee
        .get(`/api/v1/policies/${ids.leave}/url`)
        .expect(200);
      const stored = await h.prisma.policyDocument.findUnique({
        where: { id: ids.leave },
      });
      expect(url.body.url).toContain(stored.storagePath);
    });

    it('rejects a replacement that is not a real document', async () => {
      const before = (
        await h.prisma.policyDocument.findUnique({ where: { id: ids.leave } })
      ).storagePath;
      await hr
        .patch(`/api/v1/policies/${ids.leave}`)
        .attach('file', Buffer.from('MZ not a pdf'), {
          filename: 'x.pdf',
          contentType: 'application/pdf',
        })
        .expect(415);
      const after = (
        await h.prisma.policyDocument.findUnique({ where: { id: ids.leave } })
      ).storagePath;
      expect(after).toBe(before);
    });

    it('404s for an unknown policy and 400s for a malformed id', async () => {
      await hr.patch(`/api/v1/policies/${NIL}`).field('title', 'x').expect(404);
      await hr
        .patch('/api/v1/policies/not-a-uuid')
        .field('title', 'x')
        .expect(400);
      await employee.get(`/api/v1/policies/${NIL}/url`).expect(404);
      await employee.get('/api/v1/policies/not-a-uuid/url').expect(400);
    });
  });

  describe('deleting', () => {
    it('removes the record and the stored file', async () => {
      const created = await upload(
        hr,
        { title: 'Temporary', category: 'Other' },
        { body: PDF('temp'), name: 'temp.pdf', type: 'application/pdf' },
      ).expect(201);
      const stored = await h.prisma.policyDocument.findUnique({
        where: { id: created.body.id },
      });
      const key = `employee_details/${stored.storagePath}`;
      expect(
        [...h.files.keys()].some((k) => k.endsWith(stored.storagePath)),
      ).toBe(true);
      void key;

      await hr.delete(`/api/v1/policies/${created.body.id}`).expect(200);

      expect(
        [...h.files.keys()].some((k) => k.endsWith(stored.storagePath)),
      ).toBe(false);
      await employee.get(`/api/v1/policies/${created.body.id}/url`).expect(404);
      const list = await employee.get('/api/v1/policies').expect(200);
      expect(list.body.map((p: any) => p.id)).not.toContain(created.body.id);
      expect(
        await h.prisma.auditLog.count({
          where: { action: 'POLICY_DELETED', entityId: created.body.id },
        }),
      ).toBe(1);
    });

    it('404s when deleting something already gone', async () => {
      await hr.delete(`/api/v1/policies/${NIL}`).expect(404);
    });
  });
});
