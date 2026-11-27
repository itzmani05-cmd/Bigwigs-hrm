import { type INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AuditService } from '../audit/audit.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EmployeesController } from '../employees/employees.controller';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RbacService } from '../rbac/rbac.service';
import { ChecklistTemplatesService } from './checklist-templates.service';
import { ChecklistsController } from './checklists.controller';
import { ChecklistsService } from './checklists.service';

const UUID = '1b4e28ba-2fa1-41d2-883f-0016d3cca427';

describe('ChecklistsController (HTTP)', () => {
  const checklists = {
    mine: jest.fn(),
    updateOwnItem: jest.fn(),
    get: jest.fn(),
    start: jest.fn(),
    updateItem: jest.fn(),
  };
  const templates = { list: jest.fn(), replaceItems: jest.fn() };
  const rbac = { getUserPermissionKeys: jest.fn() };
  const audit = { log: jest.fn() };
  let app: INestApplication<App>;

  const grant = (...keys: string[]) =>
    rbac.getUserPermissionKeys.mockResolvedValue(new Set(keys));
  const http = () => request(app.getHttpServer());

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ChecklistsController],
      providers: [
        { provide: ChecklistsService, useValue: checklists },
        { provide: ChecklistTemplatesService, useValue: templates },
        { provide: AuditService, useValue: audit },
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
    // Set before every test: the describe below resets all mocks, which in a
    // different test order would wipe defaults given at declaration.
    checklists.mine.mockResolvedValue(null);
    checklists.updateOwnItem.mockResolvedValue({});
    checklists.get.mockResolvedValue(null);
    checklists.start.mockResolvedValue({ employeeId: UUID });
    checklists.updateItem.mockResolvedValue({ employeeId: UUID });
    templates.list.mockResolvedValue({});
    templates.replaceItems.mockResolvedValue({});
    grant();
  });

  it('ON-HTTP-01 any signed-in employee can read their own onboarding checklist', async () => {
    await http().get('/checklists/mine').expect(200);
    expect(checklists.mine).toHaveBeenCalledWith('user-1');
  });

  it('ON-HTTP-02 an employee can tick their own step, but only DONE/PENDING/SKIPPED/BLOCKED are valid', async () => {
    await http()
      .patch(`/checklists/mine/items/${UUID}`)
      .send({ status: 'DONE' })
      .expect(200);
    await http()
      .patch(`/checklists/mine/items/${UUID}`)
      .send({ status: 'FINISHED' })
      .expect(400);
    await http()
      .patch('/checklists/mine/items/not-a-uuid')
      .send({ status: 'DONE' })
      .expect(400);
  });

  it("ON-HTTP-03 reading someone else's checklist needs checklists:read", async () => {
    await http().get(`/employees/${UUID}/checklists/ONBOARDING`).expect(403);
    grant('checklists:read');
    await http().get(`/employees/${UUID}/checklists/ONBOARDING`).expect(200);
    await http().get(`/employees/${UUID}/checklists/OFFBOARDING`).expect(200);
  });

  it('ON-HTTP-04 only ONBOARDING and OFFBOARDING are valid checklist types', async () => {
    grant('checklists:read');
    await http().get(`/employees/${UUID}/checklists/PROBATION`).expect(400);
  });

  it('ON-HTTP-05 starting a checklist needs checklists:manage and is audited', async () => {
    grant('checklists:read');
    await http()
      .post(`/employees/${UUID}/checklists/ONBOARDING/start`)
      .expect(403);
    grant('checklists:manage');
    await http()
      .post(`/employees/${UUID}/checklists/ONBOARDING/start`)
      .expect(201);
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'CHECKLIST_STARTED' }),
    );
  });

  it('ON-HTTP-06 completing a step needs checklists:update and is audited', async () => {
    await http()
      .patch(`/checklist-items/${UUID}`)
      .send({ status: 'DONE' })
      .expect(403);
    grant('checklists:update');
    await http()
      .patch(`/checklist-items/${UUID}`)
      .send({ status: 'DONE' })
      .expect(200);
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'CHECKLIST_ITEM_UPDATED' }),
    );
  });

  it('ON-HTTP-07 a step note over 1000 characters is refused', async () => {
    grant('checklists:update');
    await http()
      .patch(`/checklist-items/${UUID}`)
      .send({ status: 'DONE', note: 'x'.repeat(1001) })
      .expect(400);
  });

  it('ON-HTTP-08 editing templates needs checklists:manage', async () => {
    await http().get('/checklist-templates').expect(403);
    await http()
      .put(`/checklist-templates/${UUID}/items`)
      .send({ items: [] })
      .expect(403);
    grant('checklists:manage');
    await http().get('/checklist-templates').expect(200);
  });
});

describe('Employee creation starts onboarding', () => {
  const employees = { create: jest.fn() };
  const audit = { log: jest.fn() };
  const checklists = { startQuietly: jest.fn() };
  let controller: EmployeesController;

  beforeEach(() => {
    jest.resetAllMocks();
    controller = new EmployeesController(
      employees as any,
      audit as any,
      checklists as any,
    );
  });

  it('ON-NEW-01 a new employee gets an onboarding checklist', async () => {
    employees.create.mockResolvedValue({ id: 'e1' });

    await controller.create({} as any, { id: 'u-hr' } as any);

    expect(checklists.startQuietly).toHaveBeenCalledWith('e1', 'ONBOARDING');
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'EMPLOYEE_CREATED' }),
    );
  });

  it('ON-NEW-02 a failed creation does not start a checklist', async () => {
    employees.create.mockRejectedValue(new Error('duplicate email'));

    await expect(
      controller.create({} as any, { id: 'u-hr' } as any),
    ).rejects.toThrow('duplicate email');

    expect(checklists.startQuietly).not.toHaveBeenCalled();
  });
});
