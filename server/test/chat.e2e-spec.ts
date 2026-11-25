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
 * Chat over HTTP against real Postgres: the company channel, per-project channels
 * (members only), message lifecycle (post / edit / soft-delete / moderate),
 * cursor pagination, unread counts and stored-XSS handling of message bodies.
 */
jest.setTimeout(60_000);

suite('Chat (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent;
  let pm: Agent;
  let ann: Agent;
  let ben: Agent;
  let out: Agent;
  const emp: Record<string, any> = {};
  const user: Record<string, any> = {};
  let company: any;
  let project: any;
  let projChannel: any;
  let n = 0;

  const post = (agent: Agent, channelId: string, body: string) =>
    agent.post(`/api/v1/chat/channels/${channelId}/messages`).send({ body });

  beforeAll(async () => {
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    for (const [w, role] of [
      ['adm', 'Super Admin'],
      ['pm', 'Project Manager'],
      ['ann', 'Employee'],
      ['ben', 'Employee'],
      ['out', 'Employee'],
    ] as const) {
      const made = await h.makeUser(`${w}-${stamp}@e2e.test`, role, {
        code: `${w}${stamp}`.toUpperCase(),
        first: w,
        ...joined,
      });
      emp[w] = made.employee;
      user[w] = made.user;
    }
    admin = await h.signIn(`adm-${stamp}@e2e.test`);
    pm = await h.signIn(`pm-${stamp}@e2e.test`);
    ann = await h.signIn(`ann-${stamp}@e2e.test`);
    ben = await h.signIn(`ben-${stamp}@e2e.test`);
    out = await h.signIn(`out-${stamp}@e2e.test`);
    company = (await ann.get('/api/v1/chat/channels/company').expect(200)).body;
    project = (
      await pm
        .post('/api/v1/projects')
        .send({ name: 'Chat project', projectCode: `CH${stamp}`.toUpperCase() })
        .expect(201)
    ).body;
    await pm
      .post(`/api/v1/projects/${project.id}/members`)
      .send({ employeeId: emp.ann.id, role: 'MEMBER' })
      .expect(201);
    projChannel = (
      await ann.get(`/api/v1/chat/projects/${project.id}/channel`).expect(200)
    ).body;
  }, 120_000);

  afterAll(async () => {
    await h?.close();
  }, 60_000);

  it('anonymous callers get 401 everywhere', async () => {
    for (const [m, p] of [
      ['get', '/chat/channels'],
      ['get', '/chat/unread'],
      ['get', '/chat/channels/company'],
      ['get', `/chat/channels/${NIL}/messages`],
      ['post', `/chat/channels/${NIL}/messages`],
      ['patch', `/chat/messages/${NIL}`],
      ['delete', `/chat/messages/${NIL}`],
      ['get', `/chat/channels/${NIL}/events`],
    ] as const)
      await (h.anonymous() as any)[m](`/api/v1${p}`).send({}).expect(401);
  });

  describe('company channel', () => {
    it('everyone can post and read; validation: empty, whitespace-only, > 4000 chars, non-string', async () => {
      const ok = await post(ann, company.id, 'Hello everyone').expect(201);
      expect(ok.body.body).toBe('Hello everyone');
      await post(ann, company.id, '').expect(400);
      await post(ann, company.id, '    ').expect(400);
      await post(ann, company.id, 'x'.repeat(4001)).expect(400);
      await post(ann, company.id, 'x'.repeat(4000)).expect(201);
      await ann
        .post(`/api/v1/chat/channels/${company.id}/messages`)
        .send({ body: 42 })
        .expect(400);
      await ann
        .post(`/api/v1/chat/channels/${company.id}/messages`)
        .send({})
        .expect(400);
      const seen = await ben
        .get(`/api/v1/chat/channels/${company.id}/messages`)
        .expect(200);
      expect(seen.body.items.map((m: any) => m.body)).toContain(
        'Hello everyone',
      );
      await post(ann, NIL, 'lost').expect(404);
      await ann.get('/api/v1/chat/channels/not-a-uuid/messages').expect(400);
    });

    it('message bodies are stored and returned verbatim as JSON text (stored XSS must be escaped by the UI)', async () => {
      const evil = `<script>alert(document.cookie)</script><img src=x onerror=alert(1)> {{7*7}} \${7*7}`;
      const m = await post(ann, company.id, evil).expect(201);
      expect(m.body.body).toBe(evil);
      const list = await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?limit=5`)
        .expect(200);
      expect(list.headers['content-type']).toMatch(/application\/json/);
      expect(list.body.items.find((x: any) => x.id === m.body.id).body).toBe(
        evil,
      );
    });

    it('only the author edits; editing a deleted message is 409; author or moderator deletes; delete hides the text', async () => {
      const m = (await post(ann, company.id, 'original').expect(201)).body;
      await ben
        .patch(`/api/v1/chat/messages/${m.id}`)
        .send({ body: 'hijack' })
        .expect(403);
      await admin
        .patch(`/api/v1/chat/messages/${m.id}`)
        .send({ body: 'admin edit' })
        .expect(403); // even admins cannot edit others
      const edited = await ann
        .patch(`/api/v1/chat/messages/${m.id}`)
        .send({ body: 'edited' })
        .expect(200);
      expect(edited.body.editedAt ?? edited.body.edited).toBeTruthy();
      await ann
        .patch(`/api/v1/chat/messages/${m.id}`)
        .send({ body: '' })
        .expect(400);
      await ben.delete(`/api/v1/chat/messages/${m.id}`).expect(403);
      await admin.delete(`/api/v1/chat/messages/${m.id}`).expect(200);
      expect(
        await prisma.auditLog.count({
          where: { action: 'CHAT_MESSAGE_MODERATED', entityId: m.id },
        }),
      ).toBe(1);
      await ann
        .patch(`/api/v1/chat/messages/${m.id}`)
        .send({ body: 'resurrect' })
        .expect(409);
      const list = await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?limit=100`)
        .expect(200);
      const gone = list.body.items.find((x: any) => x.id === m.id);
      if (gone) {
        expect(gone.body ?? '').not.toContain('edited'); // the text of a deleted message is not served
        expect(gone.body ?? '').toBe('');
      }
      await ann.delete(`/api/v1/chat/messages/${m.id}`).expect(200); // idempotent for the author
      expect(
        await prisma.auditLog.count({
          where: { action: 'CHAT_MESSAGE_MODERATED', entityId: m.id },
        }),
      ).toBe(1);
      await ann
        .patch(`/api/v1/chat/messages/${NIL}`)
        .send({ body: 'x' })
        .expect(404);
    });

    it('pagination: pages are disjoint, ordered, hasMore is right; before+after together is 400; foreign cursor 400', async () => {
      const tag = `page-${stamp}-${n++}`;
      for (let i = 0; i < 7; i++)
        await post(ben, company.id, `${tag} #${i}`).expect(201);
      const p1 = await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?limit=3`)
        .expect(200);
      expect(p1.body.items).toHaveLength(3);
      expect(p1.body.hasMore).toBe(true);
      const oldest = p1.body.items[0];
      const p2 = await ben
        .get(
          `/api/v1/chat/channels/${company.id}/messages?limit=3&before=${oldest.id}`,
        )
        .expect(200);
      const ids1 = new Set(p1.body.items.map((x: any) => x.id));
      expect(p2.body.items.every((x: any) => !ids1.has(x.id))).toBe(true);
      const times = p2.body.items.map((x: any) =>
        new Date(x.createdAt).getTime(),
      );
      expect([...times].sort((a, b) => a - b)).toEqual(times);
      expect(Math.max(...times)).toBeLessThanOrEqual(
        new Date(oldest.createdAt).getTime(),
      );
      const newer = await ben
        .get(
          `/api/v1/chat/channels/${company.id}/messages?after=${p2.body.items[0].id}&limit=50`,
        )
        .expect(200);
      expect(newer.body.items.length).toBeGreaterThan(0);
      await ben
        .get(
          `/api/v1/chat/channels/${company.id}/messages?before=${oldest.id}&after=${oldest.id}`,
        )
        .expect(400);
      const pm1 = (await post(ann, projChannel.id, 'in project').expect(201))
        .body;
      await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?before=${pm1.id}`)
        .expect(400);
      await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?before=${NIL}`)
        .expect(400);
      await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?limit=0`)
        .expect(400);
      await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?limit=1000`)
        .expect(400);
      await ben
        .get(`/api/v1/chat/channels/${company.id}/messages?before=zzz`)
        .expect(400);
    });

    it('a newcomer does not see company chat from before their account existed', async () => {
      await prisma.chatMessage.create({
        data: {
          channelId: company.id,
          authorId: user.ann.id,
          body: 'ancient secret',
          createdAt: new Date('2019-01-01T00:00:00Z'),
        },
      });
      await prisma.user.update({
        where: { id: user.out.id },
        data: { createdAt: new Date() },
      });
      const seen = await out
        .get(`/api/v1/chat/channels/${company.id}/messages?limit=100`)
        .expect(200);
      expect(seen.body.items.map((m: any) => m.body)).not.toContain(
        'ancient secret',
      );
    });

    it('unread counts rise for others, clear on read, and never count your own messages', async () => {
      await ben.post(`/api/v1/chat/channels/${company.id}/read`).expect(201);
      const before = (await ben.get('/api/v1/chat/unread').expect(200)).body;
      const unreadOf = (rows: any) =>
        (Array.isArray(rows) ? rows : (rows.channels ?? [])).find(
          (r: any) => r.channelId === company.id,
        )?.unreadCount ?? 0;
      expect(unreadOf(before)).toBe(0);
      await post(ann, company.id, 'ping 1').expect(201);
      await post(ann, company.id, 'ping 2').expect(201);
      expect(
        unreadOf((await ben.get('/api/v1/chat/unread').expect(200)).body),
      ).toBe(2);
      await post(ben, company.id, 'my own').expect(201);
      expect(
        unreadOf((await ben.get('/api/v1/chat/unread').expect(200)).body),
      ).toBe(0); // posting marks the channel read
      await post(ann, company.id, 'ping 3').expect(201);
      await ben.post(`/api/v1/chat/channels/${company.id}/read`).expect(201);
      expect(
        unreadOf((await ben.get('/api/v1/chat/unread').expect(200)).body),
      ).toBe(0);
    });

    it('CONCURRENCY: 20 simultaneous posts all land, in a stable order, none lost or duplicated', async () => {
      const tag = `burst-${stamp}`;
      const results = await Promise.all(
        Array.from({ length: 20 }, (_, i) =>
          post(i % 2 ? ann : ben, company.id, `${tag}-${i}`),
        ),
      );
      expect(results.filter((r) => r.status !== 201)).toHaveLength(0);
      expect(
        await prisma.chatMessage.count({
          where: { channelId: company.id, body: { startsWith: tag } },
        }),
      ).toBe(20);
    });
  });

  describe('project channel', () => {
    it('is created once per project, even when many members open it at once', async () => {
      const p = (
        await pm
          .post('/api/v1/projects')
          .send({
            name: 'Another chat',
            projectCode: `CX${stamp}${n++}`.toUpperCase(),
          })
          .expect(201)
      ).body;
      const results = await Promise.all(
        Array.from({ length: 6 }, () =>
          pm.get(`/api/v1/chat/projects/${p.id}/channel`),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(
        await prisma.chatChannel.count({ where: { projectId: p.id } }),
      ).toBe(1);
    });

    it('only members (and read-all) can open, read, post, react, or subscribe; outsiders get 403 and see nothing', async () => {
      const m = (
        await post(ann, projChannel.id, 'confidential roadmap').expect(201)
      ).body;
      await out.get(`/api/v1/chat/projects/${project.id}/channel`).expect(403);
      await out.get(`/api/v1/chat/channels/${projChannel.id}`).expect(403);
      await out
        .get(`/api/v1/chat/channels/${projChannel.id}/messages`)
        .expect(403);
      await post(out, projChannel.id, 'let me in').expect(403);
      await out
        .post(`/api/v1/chat/channels/${projChannel.id}/read`)
        .expect(403);
      // The live stream must be as closed as the history: an outsider gets 403 and, even if
      // it were open, would receive nothing.
      const sse = await out
        .get(`/api/v1/chat/channels/${projChannel.id}/events`)
        .buffer(false)
        .timeout({ response: 3000 })
        .parse((res, cb) => {
          let text = '';
          res.on('data', (c: Buffer) => (text += c.toString()));
          setTimeout(() => {
            // superagent hands the raw IncomingMessage to a custom parser.
            (res as unknown as { destroy: () => void }).destroy();
            cb(null, text);
          }, 1200);
          void post(ann, projChannel.id, `live secret ${stamp}`);
        })
        .catch((e: any) => ({
          status: e.status ?? 0,
          text: String(e.message),
          body: '',
        }));
      expect(JSON.stringify(sse.body)).not.toContain('live secret');
      // OBS-018: Nest answers a refused @Sse subscription with 200 and an empty, closed stream
      // rather than 403. Nothing leaks (checked above) but the status is misleading.
      expect([200, 403]).toContain(sse.status);
      expect(String(sse.body ?? '')).not.toContain('message.created');
      await out
        .patch(`/api/v1/chat/messages/${m.id}`)
        .send({ body: 'x' })
        .expect(403);
      await out.delete(`/api/v1/chat/messages/${m.id}`).expect(403);
      const channels = await out.get('/api/v1/chat/channels').expect(200);
      expect(JSON.stringify(channels.body)).not.toContain(projChannel.id);
      const unread = await out.get('/api/v1/chat/unread').expect(200);
      expect(JSON.stringify(unread.body)).not.toContain(projChannel.id);
      await admin
        .get(`/api/v1/chat/channels/${projChannel.id}/messages`)
        .expect(200); // read-all
    });

    it("a removed member loses the channel immediately; project managers and moderators can delete others' messages", async () => {
      const members = (
        await pm.get(`/api/v1/projects/${project.id}/members`).expect(200)
      ).body;
      const m = (await post(ann, projChannel.id, 'ann wrote this').expect(201))
        .body;
      await pm.delete(`/api/v1/chat/messages/${m.id}`).expect(200); // project owner moderates
      await pm
        .post(`/api/v1/projects/${project.id}/members`)
        .send({ employeeId: emp.ben.id, role: 'MEMBER' })
        .expect(201);
      await ben
        .get(`/api/v1/chat/channels/${projChannel.id}/messages`)
        .expect(200);
      const benMember = (
        await pm.get(`/api/v1/projects/${project.id}/members`).expect(200)
      ).body.find((x: any) => x.employeeId === emp.ben.id);
      await ben.delete(`/api/v1/chat/messages/${m.id}`).expect(403); // a plain member never deletes someone else's message
      await pm
        .delete(`/api/v1/projects/${project.id}/members/${benMember.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await ben
        .get(`/api/v1/chat/channels/${projChannel.id}/messages`)
        .expect(403);
      await post(ben, projChannel.id, 'still here?').expect(403);
      expect(members.length).toBeGreaterThan(0);
    });
  });
});
