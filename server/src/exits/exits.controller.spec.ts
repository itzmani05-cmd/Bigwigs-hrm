import { type INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AuditService } from '../audit/audit.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RbacService } from '../rbac/rbac.service';
import { ExitHandoverService } from './exit-handover.service';
import { ExitTasksService } from './exit-tasks.service';
import { ExitsController } from './exits.controller';
import { ExitsService } from './exits.service';

const UUID = '1b4e28ba-2fa1-41d2-883f-0016d3cca427';

describe('ExitsController (HTTP)', () => {
  const exits = {
    list: jest.fn().mockResolvedValue([]),
    mine: jest.fn().mockResolvedValue(null),
    team: jest.fn().mockResolvedValue([]),
    get: jest.fn().mockResolvedValue({ id: UUID }),
    submit: jest.fn().mockResolvedValue({ id: UUID }),
    managerApprove: jest.fn().mockResolvedValue({ id: UUID }),
    approve: jest.fn().mockResolvedValue({ id: UUID }),
    reject: jest.fn().mockResolvedValue({ id: UUID }),
    withdraw: jest.fn().mockResolvedValue({ id: UUID }),
    revokeAccess: jest.fn().mockResolvedValue({ id: UUID }),
    close: jest.fn().mockResolvedValue({ id: UUID }),
  };
  const tasks = {
    forUser: jest.fn().mockResolvedValue({ roles: [], total: 0 }),
    setStatus: jest.fn().mockResolvedValue(undefined),
  };
  const handover = {
    preview: jest.fn().mockResolvedValue({ reports: [] }),
    handover: jest.fn().mockResolvedValue({ reports: 0 }),
  };
  const rbac = { getUserPermissionKeys: jest.fn() };
  let app: INestApplication<App>;

  const asEmployee = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(['exit:submit']));
  const asHr = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(
      new Set(['exit:submit', 'exit:manage']),
    );
  const asNobody = () =>
    rbac.getUserPermissionKeys.mockResolvedValue(new Set());
  const http = () => request(app.getHttpServer());

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ExitsController],
      providers: [
        { provide: ExitsService, useValue: exits },
        { provide: ExitTasksService, useValue: tasks },
        { provide: ExitHandoverService, useValue: handover },
        { provide: AuditService, useValue: { log: jest.fn() } },
        { provide: RbacService, useValue: rbac },
        PermissionsGuard,
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({
        canActivate: (ctx: {
          switchToHttp: () => { getRequest: () => { user?: unknown } };
        }) => {
          ctx.switchToHttp().getRequest().user = { id: 'user-1' };
          return true;
        },
      })
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();
  });

  afterAll(() => app.close());
  beforeEach(() => {
    jest.clearAllMocks();
    asEmployee();
  });

  describe('routing', () => {
    it('OFF-HTTP-01 GET /exits/tasks is not mistaken for an exit id', async () => {
      await http().get('/exits/tasks').expect(200);
      expect(tasks.forUser).toHaveBeenCalledWith('user-1');
      expect(exits.get).not.toHaveBeenCalled();
    });

    it('OFF-HTTP-02 GET /exits/mine and /exits/team resolve before /:id', async () => {
      await http().get('/exits/mine').expect(200);
      await http().get('/exits/team').expect(200);
      expect(exits.mine).toHaveBeenCalled();
      expect(exits.team).toHaveBeenCalled();
      expect(exits.get).not.toHaveBeenCalled();
    });

    it('OFF-HTTP-03 a malformed exit id is a 400, not a database error', async () => {
      await http().get('/exits/not-a-uuid').expect(400);
      expect(exits.get).not.toHaveBeenCalled();
    });
  });

  describe('permissions', () => {
    it('OFF-PERM-01 an employee can submit, view their own and withdraw', async () => {
      await http().post('/exits').send({ reason: 'Moving on' }).expect(201);
      await http().get('/exits/mine').expect(200);
      await http().post(`/exits/${UUID}/withdraw`).expect(201);
    });

    it('OFF-PERM-02 a user with no exit permission is refused everywhere', async () => {
      asNobody();
      await http().post('/exits').send({ reason: 'Moving on' }).expect(403);
      await http().get('/exits/mine').expect(403);
      await http().get('/exits/tasks').expect(403);
      expect(exits.submit).not.toHaveBeenCalled();
    });

    it.each([
      ['GET', '/exits'],
      ['POST', `/exits/${UUID}/approve`],
      ['POST', `/exits/${UUID}/revoke-access`],
      ['POST', `/exits/${UUID}/close`],
      ['GET', `/exits/${UUID}/handover`],
      ['POST', `/exits/${UUID}/handover`],
    ])('OFF-PERM-03 an ordinary employee cannot %s %s', async (method, url) => {
      const call =
        method === 'GET'
          ? http().get(url)
          : http().post(url).send({ newManagerId: UUID });
      await call.expect(403);
      expect(exits.list).not.toHaveBeenCalled();
      expect(exits.approve).not.toHaveBeenCalled();
      expect(exits.revokeAccess).not.toHaveBeenCalled();
      expect(exits.close).not.toHaveBeenCalled();
      expect(handover.handover).not.toHaveBeenCalled();
    });

    it('OFF-PERM-04 HR can list, approve, revoke, close and hand over', async () => {
      asHr();
      await http().get('/exits').expect(200);
      await http().post(`/exits/${UUID}/approve`).send({}).expect(201);
      await http().post(`/exits/${UUID}/revoke-access`).send({}).expect(201);
      await http().post(`/exits/${UUID}/close`).expect(201);
      await http().get(`/exits/${UUID}/handover`).expect(200);
      await http()
        .post(`/exits/${UUID}/handover`)
        .send({ newManagerId: UUID })
        .expect(201);
    });
  });

  describe('request validation', () => {
    it('OFF-VAL-01 a resignation needs a reason of at least 3 characters', async () => {
      await http().post('/exits').send({}).expect(400);
      await http().post('/exits').send({ reason: 'ab' }).expect(400);
      await http().post('/exits').send({ reason: '   a  ' }).expect(400);
      expect(exits.submit).not.toHaveBeenCalled();
    });

    it('OFF-VAL-02 the reason is trimmed before it is saved', async () => {
      await http()
        .post('/exits')
        .send({ reason: '  Better offer  ' })
        .expect(201);
      expect(exits.submit).toHaveBeenCalledWith(
        expect.objectContaining({ reason: 'Better offer' }),
        'user-1',
      );
    });

    it('OFF-VAL-03 a reason over 2000 characters is refused', async () => {
      await http()
        .post('/exits')
        .send({ reason: 'x'.repeat(2001) })
        .expect(400);
    });

    it('OFF-VAL-04 an invalid last-day date is refused', async () => {
      await http()
        .post('/exits')
        .send({ reason: 'Moving on', requestedLastDay: 'tomorrow' })
        .expect(400);
    });

    it('OFF-VAL-05 an unknown exit type is refused', async () => {
      await http()
        .post('/exits')
        .send({ reason: 'Moving on', type: 'VANISHED' })
        .expect(400);
    });

    it('OFF-VAL-06 rejecting needs a note of at least 3 characters', async () => {
      await http().post(`/exits/${UUID}/reject`).send({}).expect(400);
      await http()
        .post(`/exits/${UUID}/reject`)
        .send({ note: 'no' })
        .expect(400);
      await http()
        .post(`/exits/${UUID}/reject`)
        .send({ note: 'Needed on the launch' })
        .expect(201);
    });

    it('OFF-VAL-07 notice days must be a whole number from 0 to 365', async () => {
      asHr();
      await http()
        .post(`/exits/${UUID}/approve`)
        .send({ noticeDays: -1 })
        .expect(400);
      await http()
        .post(`/exits/${UUID}/approve`)
        .send({ noticeDays: 366 })
        .expect(400);
      await http()
        .post(`/exits/${UUID}/approve`)
        .send({ noticeDays: 1.5 })
        .expect(400);
      await http()
        .post(`/exits/${UUID}/approve`)
        .send({ noticeDays: 0 })
        .expect(201);
      await http()
        .post(`/exits/${UUID}/approve`)
        .send({ noticeDays: 365 })
        .expect(201);
    });

    it('OFF-VAL-08 handover needs a valid new manager id', async () => {
      asHr();
      await http().post(`/exits/${UUID}/handover`).send({}).expect(400);
      await http()
        .post(`/exits/${UUID}/handover`)
        .send({ newManagerId: 'not-a-uuid' })
        .expect(400);
    });

    it('OFF-VAL-09 handover options must be booleans', async () => {
      asHr();
      await http()
        .post(`/exits/${UUID}/handover`)
        .send({ newManagerId: UUID, include: { teams: 'yes' } })
        .expect(400);
      await http()
        .post(`/exits/${UUID}/handover`)
        .send({ newManagerId: UUID, include: { teams: false } })
        .expect(201);
      expect(handover.handover).toHaveBeenCalledWith(
        UUID,
        expect.objectContaining({ include: { teams: false } }),
        'user-1',
      );
    });

    it('OFF-VAL-10 an exit task can only be set to DONE or PENDING', async () => {
      await http()
        .patch(`/exits/tasks/${UUID}`)
        .send({ status: 'SKIPPED' })
        .expect(400);
      await http()
        .patch(`/exits/tasks/${UUID}`)
        .send({ status: 'BLOCKED' })
        .expect(400);
      await http().patch(`/exits/tasks/${UUID}`).send({}).expect(400);
      await http()
        .patch(`/exits/tasks/${UUID}`)
        .send({ status: 'DONE' })
        .expect(200);
      expect(tasks.setStatus).toHaveBeenCalledWith(UUID, 'DONE', 'user-1');
    });

    it('OFF-VAL-11 unknown fields are stripped, so an employee cannot set the status', async () => {
      await http()
        .post('/exits')
        .send({
          reason: 'Moving on',
          status: 'CLOSED',
          approvedLastDay: '2026-01-01',
        })
        .expect(201);
      const dto = exits.submit.mock.calls[0][0];
      expect(dto).not.toHaveProperty('status');
      expect(dto).not.toHaveProperty('approvedLastDay');
    });
  });
});
