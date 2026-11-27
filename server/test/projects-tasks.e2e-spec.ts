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
 * Projects, boards, tasks, comments, assignees, attachments and the shared
 * project sheet, over HTTP against real Postgres. The centre of gravity is the
 * membership model: only members (or holders of projects:read-all) may see or
 * touch a project, and only OWNER/MANAGER members may do the managerial things.
 */
const UPLOADS = fs.mkdtempSync(path.join(os.tmpdir(), 'hrm-qa-proj-'));
const PNG = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.alloc(32, 1),
]);

suite('Projects and tasks (e2e)', () => {
  let h: Harness;
  let prisma: any;
  let admin: Agent; // Super Admin: projects:read-all
  let pm: Agent; // Project Manager (owner of the project)
  let tl: Agent; // Team Leader (member)
  let eve: Agent; // Employee (member, role MEMBER)
  let vic: Agent; // Employee (VIEWER)
  let out: Agent; // Employee, not a member
  const emp: Record<string, any> = {};
  const user: Record<string, any> = {};
  let n = 0;
  let project: any;
  let board: any;
  let groups: any[];

  const code = () => `P${stamp}${n++}`.toUpperCase();
  const mkProject = (agent: Agent, extra: object = {}) =>
    agent
      .post('/api/v1/projects')
      .send({ name: `Proj ${n}`, projectCode: code(), ...extra });
  const addMember = (
    agent: Agent,
    projectId: string,
    who: string,
    role = 'MEMBER',
  ) =>
    agent
      .post(`/api/v1/projects/${projectId}/members`)
      .send({ employeeId: emp[who].id, role });
  const mkTask = (agent: Agent, extra: object = {}) =>
    agent
      .post(`/api/v1/boards/${board.id}/tasks`)
      .send({ title: `Task ${n++}`, ...extra });

  beforeAll(async () => {
    process.env.UPLOADS_DIR = UPLOADS;
    h = await bootstrap({ resetThrottleOnSignIn: true });
    prisma = h.prisma;
    const joined = { joining: '2020-01-01' };
    const people: Array<[string, string]> = [
      ['adm', 'Super Admin'],
      ['pm', 'Project Manager'],
      ['tl', 'Team Leader'],
      ['eve', 'Employee'],
      ['vic', 'Employee'],
      ['out', 'Employee'],
    ];
    for (const [w, role] of people) {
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
    tl = await h.signIn(`tl-${stamp}@e2e.test`);
    eve = await h.signIn(`eve-${stamp}@e2e.test`);
    vic = await h.signIn(`vic-${stamp}@e2e.test`);
    out = await h.signIn(`out-${stamp}@e2e.test`);

    project = (await mkProject(pm).expect(201)).body;
    await addMember(pm, project.id, 'tl', 'MEMBER').expect(201);
    await addMember(pm, project.id, 'eve', 'MEMBER').expect(201);
    await addMember(pm, project.id, 'vic', 'VIEWER').expect(201);
    board = (
      await pm.get(`/api/v1/projects/${project.id}/task-board`).expect(200)
    ).body;
    groups = (await pm.get(`/api/v1/boards/${board.id}/groups`).expect(200))
      .body;
  }, 120_000);

  afterAll(async () => {
    await h?.close();
    fs.rmSync(UPLOADS, { recursive: true, force: true });
  }, 60_000);

  describe('projects', () => {
    it('anonymous 401; creating needs projects:create (employee 403)', async () => {
      await h.anonymous().get('/api/v1/projects').expect(401);
      await eve
        .post('/api/v1/projects')
        .send({ name: 'Nope', projectCode: code() })
        .expect(403);
      await tl
        .post('/api/v1/projects')
        .send({ name: 'Nope', projectCode: code() })
        .expect(403);
    });

    it('creator becomes OWNER member; default board has Done as a done-group', async () => {
      const members = await pm
        .get(`/api/v1/projects/${project.id}/members`)
        .expect(200);
      expect(
        members.body.find((m: any) => m.employeeId === emp.pm.id).role,
      ).toBe('OWNER');
      expect(groups.length).toBeGreaterThanOrEqual(2);
      expect(groups.some((g) => g.isDone)).toBe(true);
    });

    it('validation: short name/code, bad enums/dates/uuids, unknown client; duplicate code 409', async () => {
      await mkProject(pm, { name: 'x' }).expect(400);
      await mkProject(pm, { projectCode: 'x' }).expect(400);
      await mkProject(pm, { status: 'DONE-ISH' }).expect(400);
      await mkProject(pm, { priority: 'URGENT!!' }).expect(400);
      await mkProject(pm, { startDate: 'soon' }).expect(400);
      await mkProject(pm, { clientId: 'x' }).expect(400);
      await mkProject(pm, { clientId: NIL }).expect(400);
      await mkProject(pm, { projectCode: project.projectCode }).expect(409);
    });

    it('a nonexistent owner id is refused cleanly, not with a 500', async () => {
      const r = await mkProject(pm, { ownerId: NIL });
      expect(r.status).toBeLessThan(500);
    });

    it('end date before start date is refused', async () => {
      const r = await mkProject(pm, {
        startDate: '2026-06-10',
        endDate: '2026-06-01',
      });
      expect(r.status).toBe(400);
    });

    it('CONCURRENCY: five simultaneous creates with one project code give one project and no 500', async () => {
      const dup = code();
      const results = await Promise.all(
        Array.from({ length: 5 }, () => mkProject(pm, { projectCode: dup })),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(await prisma.project.count({ where: { projectCode: dup } })).toBe(
        1,
      );
    });

    it('visibility: members and read-all see it; an outsider gets 403 on the project and its summary', async () => {
      await eve.get(`/api/v1/projects/${project.id}`).expect(200);
      await vic.get(`/api/v1/projects/${project.id}`).expect(200);
      await admin.get(`/api/v1/projects/${project.id}`).expect(200);
      await out.get(`/api/v1/projects/${project.id}`).expect(403);
      await out.get(`/api/v1/projects/${project.id}/summary`).expect(403);
      await out.get(`/api/v1/projects/${project.id}/sheet`).expect(403);
      await out.get(`/api/v1/projects/${project.id}/members`).expect(403);
      await admin.get(`/api/v1/projects/${NIL}`).expect(404);
      await eve.get('/api/v1/projects/not-a-uuid').expect(400);
      const mine = await out.get('/api/v1/projects?limit=100').expect(200);
      const items = mine.body.items ?? mine.body;
      expect(items.map((p: any) => p.id)).not.toContain(project.id);
      const all = await admin.get('/api/v1/projects?limit=100').expect(200);
      expect((all.body.items ?? all.body).map((p: any) => p.id)).toContain(
        project.id,
      );
    });

    it('only OWNER/MANAGER (or read-all) may edit; a MEMBER or VIEWER gets 403; delete is owner-only', async () => {
      await pm
        .patch(`/api/v1/projects/${project.id}`)
        .send({ description: 'edited' })
        .expect(200);
      await eve
        .patch(`/api/v1/projects/${project.id}`)
        .send({ description: 'hack' })
        .expect(403);
      await vic
        .patch(`/api/v1/projects/${project.id}`)
        .send({ description: 'hack' })
        .expect(403);
      await out
        .patch(`/api/v1/projects/${project.id}`)
        .send({ description: 'hack' })
        .expect(403);
      await eve.delete(`/api/v1/projects/${project.id}`).expect(403);
      await pm
        .patch(`/api/v1/projects/${project.id}`)
        .send({ projectCode: 'x' })
        .expect(400);
      const other = (await mkProject(pm).expect(201)).body;
      await pm
        .patch(`/api/v1/projects/${project.id}`)
        .send({ projectCode: other.projectCode })
        .expect(409);
      await pm
        .delete(`/api/v1/projects/${other.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await admin.get(`/api/v1/projects/${other.id}`).expect(404);
    });

    it('summary reports task progress that matches the tasks', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const g = (await pm.get(`/api/v1/boards/${b.id}/groups`).expect(200))
        .body;
      const done = g.find((x: any) => x.isDone);
      const todo = g.find((x: any) => !x.isDone);
      for (let i = 0; i < 3; i++)
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: `T${i}`, groupId: todo.id })
          .expect(201);
      const t = (
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: 'finished', groupId: todo.id })
          .expect(201)
      ).body;
      await pm
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: done.id })
        .expect(200);
      const summary = await pm
        .get(`/api/v1/projects/${p.id}/summary`)
        .expect(200);
      const text = JSON.stringify(summary.body);
      expect(text).toMatch(/"total":4|"totalTasks":4/);
      expect(text).toMatch(/"completed":1|"completedTasks":1|"done":1/);
    });

    it('opening the task board twice (and at once) never creates a second board', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      await Promise.all(
        Array.from({ length: 5 }, () =>
          pm.get(`/api/v1/projects/${p.id}/task-board`),
        ),
      );
      expect(await prisma.board.count({ where: { projectId: p.id } })).toBe(1);
    });
  });

  describe('members', () => {
    it('add: duplicate 409, unknown employee 404, bad role 400; only managers manage', async () => {
      await addMember(pm, project.id, 'tl').expect(409);
      await pm
        .post(`/api/v1/projects/${project.id}/members`)
        .send({ employeeId: NIL, role: 'MEMBER' })
        .expect(404);
      await addMember(pm, project.id, 'out', 'GOD').expect(400);
      await addMember(eve, project.id, 'out').expect(403);
      await addMember(out, project.id, 'out', 'OWNER').expect(403); // cannot add oneself as owner
      expect(
        await prisma.projectMember.count({
          where: { projectId: project.id, employeeId: emp.out.id },
        }),
      ).toBe(0);
    });

    it('the last owner can be neither demoted nor removed (409)', async () => {
      const members = (
        await pm.get(`/api/v1/projects/${project.id}/members`).expect(200)
      ).body;
      const owner = members.find((m: any) => m.role === 'OWNER');
      await pm
        .patch(`/api/v1/projects/${project.id}/members/${owner.id}`)
        .send({ role: 'MEMBER' })
        .expect(409);
      await pm
        .delete(`/api/v1/projects/${project.id}/members/${owner.id}`)
        .expect(409);
    });

    it('a removed member immediately loses access to the project, its tasks and comments', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const m = (await addMember(pm, p.id, 'out').expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const t = (
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: 'secret plans' })
          .expect(201)
      ).body;
      await out.get(`/api/v1/tasks/${t.id}`).expect(200);
      await pm
        .delete(`/api/v1/projects/${p.id}/members/${m.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await out.get(`/api/v1/tasks/${t.id}`).expect(403);
      await out.get(`/api/v1/tasks/${t.id}/comments`).expect(403);
      await out.get(`/api/v1/projects/${p.id}`).expect(403);
      await out
        .patch(`/api/v1/tasks/${t.id}`)
        .send({ title: 'pwned' })
        .expect(403);
    });

    it('a member of project A cannot reach project B through ids, members or nested routes', async () => {
      const a = (await mkProject(pm).expect(201)).body;
      const bProj = (await mkProject(tl).expect(403)).body; // team leader cannot create
      void bProj;
      const mine = (await mkProject(pm).expect(201)).body;
      const mb = (
        await pm.get(`/api/v1/projects/${mine.id}/task-board`).expect(200)
      ).body;
      const mt = (
        await pm
          .post(`/api/v1/boards/${mb.id}/tasks`)
          .send({ title: 'B only' })
          .expect(201)
      ).body;
      // eve is only on `project`, not on `mine`.
      await eve.get(`/api/v1/boards/${mb.id}/tasks`).expect(403);
      await eve.get(`/api/v1/tasks/${mt.id}`).expect(403);
      await eve
        .post(`/api/v1/boards/${mb.id}/tasks`)
        .send({ title: 'intruder' })
        .expect(403);
      await eve.get(`/api/v1/projects/${mine.id}/task-board`).expect(403);
      await eve.get(`/api/v1/boards/${mb.id}/groups`).expect(403);
      expect(a.id).toBeDefined();
    });
  });

  describe('tasks', () => {
    it('validation: title, priority, dates, groups from another board', async () => {
      await mkTask(pm, { title: '' }).expect(400);
      await mkTask(pm, { priority: 'ASAP' }).expect(400);
      await mkTask(pm, { dueDate: 'tomorrow' }).expect(400);
      await mkTask(pm, { groupId: NIL }).expect(400);
      await mkTask(pm, { unknownField: 1 }).expect((r) =>
        expect([201, 400]).toContain(r.status),
      );
      await pm
        .post(`/api/v1/boards/${NIL}/tasks`)
        .send({ title: 'x' })
        .expect(404);
      await h
        .anonymous()
        .post(`/api/v1/boards/${board.id}/tasks`)
        .send({ title: 'x' })
        .expect(401);
    });

    it('the due date cannot be before the start date', async () => {
      const r = await mkTask(pm, {
        startDate: '2026-06-10',
        dueDate: '2026-06-01',
      });
      expect(r.status).toBe(400);
    });

    it('members create/update/move; viewers may read but not write; managers delete', async () => {
      const t = (await mkTask(tl).expect(201)).body; // Team Leader member holds tasks:create
      await eve
        .patch(`/api/v1/tasks/${t.id}`)
        .send({ description: 'mine', priority: 'HIGH' })
        .expect(200);
      await vic.get(`/api/v1/tasks/${t.id}`).expect(200);
      // VIEWER role: the project says read-only.
      // (BUG-017: the VIEWER role used to be ignored for writes.)
      await vic
        .patch(`/api/v1/tasks/${t.id}`)
        .send({ title: 'viewer edit' })
        .expect(403);
      expect(
        (await prisma.task.findUniqueOrThrow({ where: { id: t.id } })).title,
      ).not.toBe('viewer edit');
      await vic
        .post(`/api/v1/tasks/${t.id}/comments`)
        .send({ content: 'viewer comment' })
        .expect(403);
      await vic
        .post(`/api/v1/tasks/${t.id}/assignees`)
        .send({ employeeId: emp.vic.id })
        .expect(403);
      await vic
        .post(`/api/v1/boards/${board.id}/tasks`)
        .send({ title: 'viewer create' })
        .expect(403);
      await vic
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: groups[1].id })
        .expect(403);
      await eve.delete(`/api/v1/tasks/${t.id}`).expect(403);
      await tl.delete(`/api/v1/tasks/${t.id}`).expect(403);
      await pm
        .delete(`/api/v1/tasks/${t.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await pm.get(`/api/v1/tasks/${t.id}`).expect(404);
    });

    it('moving to a done-group stamps completedAt; moving back clears it; foreign groups are refused', async () => {
      const done = groups.find((g) => g.isDone);
      const todo = groups.find((g) => !g.isDone);
      const t = (await mkTask(pm, { groupId: todo.id }).expect(201)).body;
      const moved = await pm
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: done.id })
        .expect(200);
      expect(moved.body.completedAt).toBeTruthy();
      const back = await pm
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: todo.id })
        .expect(200);
      expect(back.body.completedAt).toBeNull();
      await pm
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: NIL })
        .expect(400);
      await pm
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: todo.id, position: -1 })
        .expect(400);
      const other = (await mkProject(pm).expect(201)).body;
      const ob = (
        await pm.get(`/api/v1/projects/${other.id}/task-board`).expect(200)
      ).body;
      const og = (await pm.get(`/api/v1/boards/${ob.id}/groups`).expect(200))
        .body;
      await pm
        .patch(`/api/v1/tasks/${t.id}/move`)
        .send({ groupId: og[0].id })
        .expect(400);
    });

    it('positions stay a clean 0..n-1 sequence after create / move / reorder', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const g = (await pm.get(`/api/v1/boards/${b.id}/groups`).expect(200))
        .body;
      const ids: string[] = [];
      for (let i = 0; i < 5; i++)
        ids.push(
          (
            await pm
              .post(`/api/v1/boards/${b.id}/tasks`)
              .send({ title: `S${i}`, groupId: g[0].id })
              .expect(201)
          ).body.id,
        );
      await pm
        .patch(`/api/v1/tasks/${ids[4]}/reorder`)
        .send({ position: 0 })
        .expect(200);
      await pm
        .patch(`/api/v1/tasks/${ids[0]}/move`)
        .send({ groupId: g[1].id, position: 99 })
        .expect(200);
      await pm
        .patch(`/api/v1/tasks/${ids[2]}/reorder`)
        .send({ position: 1 })
        .expect(200);
      for (const group of [g[0], g[1]]) {
        const rows = await prisma.task.findMany({
          where: { groupId: group.id },
          orderBy: { position: 'asc' },
        });
        expect(rows.map((r: any) => r.position)).toEqual(
          rows.map((_: any, i: number) => i),
        );
      }
    });

    it('CONCURRENCY: ten simultaneous task creates in one group get distinct positions', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const g = (await pm.get(`/api/v1/boards/${b.id}/groups`).expect(200))
        .body;
      const results = await Promise.all(
        Array.from({ length: 10 }, (_, i) =>
          pm
            .post(`/api/v1/boards/${b.id}/tasks`)
            .send({ title: `R${i}`, groupId: g[0].id }),
        ),
      );
      expect(results.filter((r) => r.status >= 500)).toHaveLength(0);
      const rows = await prisma.task.findMany({ where: { groupId: g[0].id } });
      expect(rows).toHaveLength(10);
      expect(new Set(rows.map((r: any) => r.position)).size).toBe(10);
    }, 30_000);

    it('archived tasks drop out of the board list but stay readable by id; filters work', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const a = (
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: 'Alpha thing', priority: 'HIGH' })
          .expect(201)
      ).body;
      const z = (
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: 'Zulu thing', priority: 'LOW' })
          .expect(201)
      ).body;
      expect(
        (
          await pm.get(`/api/v1/boards/${b.id}/tasks?search=alpha`).expect(200)
        ).body.map((t: any) => t.id),
      ).toEqual([a.id]);
      expect(
        (
          await pm.get(`/api/v1/boards/${b.id}/tasks?priority=LOW`).expect(200)
        ).body.map((t: any) => t.id),
      ).toEqual([z.id]);
      await pm.get(`/api/v1/boards/${b.id}/tasks?priority=NOPE`).expect(400);
      await pm
        .patch(`/api/v1/tasks/${a.id}`)
        .send({ isArchived: true })
        .expect(200);
      expect(
        (await pm.get(`/api/v1/boards/${b.id}/tasks`).expect(200)).body.map(
          (t: any) => t.id,
        ),
      ).toEqual([z.id]);
      await pm.get(`/api/v1/tasks/${a.id}`).expect(200);
    });
  });

  describe('comments, assignees, attachments', () => {
    let task: any;
    beforeAll(async () => {
      task = (await mkTask(pm).expect(201)).body;
    });

    it('comments: members write, only the author edits, author/moderator/manager deletes; markup is stored as text', async () => {
      const xss = '<img src=x onerror=alert(1)><script>alert(2)</script>';
      const c = await eve
        .post(`/api/v1/tasks/${task.id}/comments`)
        .send({ content: xss })
        .expect(201);
      const read = await pm
        .get(`/api/v1/tasks/${task.id}/comments`)
        .expect(200);
      expect(read.body.find((x: any) => x.id === c.body.id).content).toBe(xss); // stored verbatim; the UI must escape
      expect(read.headers['content-type']).toMatch(/application\/json/);
      await eve
        .post(`/api/v1/tasks/${task.id}/comments`)
        .send({ content: '' })
        .expect(400);
      await tl
        .patch(`/api/v1/comments/${c.body.id}`)
        .send({ content: 'hijack' })
        .expect(403);
      await eve
        .patch(`/api/v1/comments/${c.body.id}`)
        .send({ content: 'fixed typo' })
        .expect(200);
      await vic.delete(`/api/v1/comments/${c.body.id}`).expect(403);
      await out
        .post(`/api/v1/tasks/${task.id}/comments`)
        .send({ content: 'hello' })
        .expect(403);
      await pm
        .delete(`/api/v1/comments/${c.body.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status)); // manager moderates
      await pm.delete(`/api/v1/comments/${c.body.id}`).expect(404);
      await eve
        .patch(`/api/v1/comments/${NIL}`)
        .send({ content: 'x' })
        .expect(404);
    });

    it('assignees: only active members; no duplicates (also under a race); removal', async () => {
      await pm
        .post(`/api/v1/tasks/${task.id}/assignees`)
        .send({ employeeId: emp.out.id })
        .expect(404);
      await pm
        .post(`/api/v1/tasks/${task.id}/assignees`)
        .send({ employeeId: 'zzz' })
        .expect(400);
      const results = await Promise.all(
        Array.from({ length: 5 }, () =>
          pm
            .post(`/api/v1/tasks/${task.id}/assignees`)
            .send({ employeeId: emp.eve.id }),
        ),
      );
      expect(results.filter((r) => r.status >= 500).map((r) => r.body)).toEqual(
        [],
      );
      expect(results.filter((r) => r.status === 201)).toHaveLength(1);
      expect(
        await prisma.taskAssignee.count({ where: { taskId: task.id } }),
      ).toBe(1);
      const list = await eve
        .get(`/api/v1/tasks/${task.id}/assignees`)
        .expect(200);
      expect(list.body).toHaveLength(1);
      await vic
        .post(`/api/v1/tasks/${task.id}/assignees`)
        .send({ employeeId: emp.tl.id })
        .expect(403);
      await pm
        .delete(`/api/v1/tasks/${task.id}/assignees/${emp.eve.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await pm
        .delete(`/api/v1/tasks/${task.id}/assignees/${emp.eve.id}`)
        .expect(404);
    });

    it('a member removed from the project can no longer be added as assignee, and existing assignment is kept as history', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const m = (await addMember(pm, p.id, 'eve').expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const t = (
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: 'x' })
          .expect(201)
      ).body;
      await pm
        .post(`/api/v1/tasks/${t.id}/assignees`)
        .send({ employeeId: emp.eve.id })
        .expect(201);
      await pm
        .delete(`/api/v1/projects/${p.id}/members/${m.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await pm
        .post(`/api/v1/tasks/${t.id}/assignees`)
        .send({ employeeId: emp.eve.id })
        .expect(404);
    });

    it('attachments: upload / list / download / delete with access checks; bad files refused', async () => {
      const up = (agent: Agent, buf: Buffer, name: string, mime: string) =>
        agent
          .post(`/api/v1/tasks/${task.id}/attachments`)
          .attach('file', buf, { filename: name, contentType: mime });
      const ok = await up(eve, PNG, 'shot.png', 'image/png').expect(201);
      await up(
        eve,
        Buffer.from('MZ'),
        'x.exe',
        'application/x-msdownload',
      ).expect(415);
      await up(eve, Buffer.from('<?php'), 'x.png', 'image/png').expect(415);
      await new Promise((r) => setTimeout(r, 800)); // let earlier fire-and-forget clean-ups finish
      const filesBefore = fs.readdirSync(UPLOADS).length;
      await up(vic, PNG, 'v.png', 'image/png').expect(403);
      await up(out, PNG, 'o.png', 'image/png').expect(403);
      // A refused upload must not leave its file behind on disk.
      await new Promise((r) => setTimeout(r, 1500));
      expect(fs.readdirSync(UPLOADS).length).toBe(filesBefore);
      const list = await eve
        .get(`/api/v1/tasks/${task.id}/attachments`)
        .expect(200);
      expect(list.body.map((a: any) => a.id)).toContain(ok.body.id);
      const dl = await eve
        .get(`/api/v1/attachments/${ok.body.id}/download`)
        .expect(200);
      expect(dl.headers['content-disposition']).toMatch(/attachment/);
      await out.get(`/api/v1/attachments/${ok.body.id}/download`).expect(403);
      await vic.delete(`/api/v1/attachments/${ok.body.id}`).expect(403);
      await pm
        .delete(`/api/v1/attachments/${ok.body.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await eve.get(`/api/v1/attachments/${ok.body.id}/download`).expect(404);
    });
  });

  describe('shared sheet (optimistic locking)', () => {
    it('first save needs baseVersion 0; stale versions are 409; viewers cannot save', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      await addMember(pm, p.id, 'vic', 'VIEWER').expect(201);
      await addMember(pm, p.id, 'eve', 'MEMBER').expect(201);
      const first = await pm
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 0, data: { a: 1 } })
        .expect(200);
      expect(first.body.version).toBe(1);
      await pm
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 0, data: { a: 2 } })
        .expect(409);
      await eve
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 1, data: { a: 3 } })
        .expect(200);
      await pm
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 1, data: { a: 4 } })
        .expect(409);
      await vic
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 2, data: { a: 5 } })
        .expect(403);
      await pm
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: -1, data: {} })
        .expect(400);
      await pm
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 2, data: 'not-an-object' })
        .expect(400);
      const got = await vic.get(`/api/v1/projects/${p.id}/sheet`).expect(200);
      expect(got.body).toMatchObject({
        version: 2,
        canEdit: false,
        data: { a: 3 },
      });
    });

    it('CONCURRENCY: five saves on the same base version - exactly one wins, version advances once', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      await pm
        .put(`/api/v1/projects/${p.id}/sheet`)
        .send({ baseVersion: 0, data: { v: 0 } })
        .expect(200);
      const results = await Promise.all(
        Array.from({ length: 5 }, (_, i) =>
          pm
            .put(`/api/v1/projects/${p.id}/sheet`)
            .send({ baseVersion: 1, data: { v: i } }),
        ),
      );
      expect(results.filter((r) => r.status >= 500)).toHaveLength(0);
      expect(results.filter((r) => r.status === 200)).toHaveLength(1);
      expect(
        (
          await prisma.projectSheet.findUniqueOrThrow({
            where: { projectId: p.id },
          })
        ).version,
      ).toBe(2);
    });

    it('CONCURRENCY: two first saves (baseVersion 0) - one wins, the other is a 409, not a 500', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const results = await Promise.all(
        Array.from({ length: 4 }, (_, i) =>
          pm
            .put(`/api/v1/projects/${p.id}/sheet`)
            .send({ baseVersion: 0, data: { v: i } }),
        ),
      );
      expect(results.filter((r) => r.status >= 500)).toHaveLength(0);
      expect(results.filter((r) => r.status === 200)).toHaveLength(1);
    });
  });

  describe('groups', () => {
    it('create / rename / reorder / delete with the "not empty" and "last group" rules', async () => {
      const p = (await mkProject(pm).expect(201)).body;
      const b = (
        await pm.get(`/api/v1/projects/${p.id}/task-board`).expect(200)
      ).body;
      const g = (await pm.get(`/api/v1/boards/${b.id}/groups`).expect(200))
        .body;
      await eve
        .post(`/api/v1/boards/${b.id}/groups`)
        .send({ name: 'Nope' })
        .expect(403);
      await pm
        .post(`/api/v1/boards/${b.id}/groups`)
        .send({ name: '' })
        .expect(400);
      const extra = (
        await pm
          .post(`/api/v1/boards/${b.id}/groups`)
          .send({ name: 'Blocked', color: '#ff0000' })
          .expect(201)
      ).body;
      await pm
        .patch(`/api/v1/groups/${extra.id}`)
        .send({ name: 'Blocked!' })
        .expect(200);
      await pm
        .patch(`/api/v1/boards/${b.id}/groups/reorder`)
        .send({
          groups: [extra.id, ...g.map((x: any) => x.id)].map((id) => ({ id })),
        })
        .expect(200);
      const t = (
        await pm
          .post(`/api/v1/boards/${b.id}/tasks`)
          .send({ title: 'pin', groupId: extra.id })
          .expect(201)
      ).body;
      await pm.delete(`/api/v1/groups/${extra.id}`).expect(409);
      await pm
        .delete(`/api/v1/tasks/${t.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      await pm
        .delete(`/api/v1/groups/${extra.id}`)
        .expect((r) => expect([200, 204]).toContain(r.status));
      for (const x of g.slice(1))
        await pm
          .delete(`/api/v1/groups/${x.id}`)
          .expect((r) => expect([200, 204]).toContain(r.status));
      await pm.delete(`/api/v1/groups/${g[0].id}`).expect(409); // last group
    });
  });
});
