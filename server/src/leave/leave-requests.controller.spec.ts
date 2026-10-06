import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { AuditService } from '../audit/audit.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { LeaveRequestsController } from './leave-requests.controller';
import { LeaveRequestsService } from './leave-requests.service';

describe('GET /leave-requests filters', () => {
  const service = { list: jest.fn().mockResolvedValue([]) };
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [LeaveRequestsController],
      providers: [
        { provide: LeaveRequestsService, useValue: service },
        { provide: AuditService, useValue: { log: jest.fn() } },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(PermissionsGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() => app.close());
  beforeEach(() => service.list.mockClear());

  it('lists every request when no filter is given', async () => {
    await request(app.getHttpServer()).get('/leave-requests').expect(200);
    expect(service.list).toHaveBeenCalledWith(undefined, undefined);
  });

  it('passes valid filters through', async () => {
    const employeeId = '1b4e28ba-2fa1-41d2-883f-0016d3cca427';
    await request(app.getHttpServer())
      .get(`/leave-requests?status=APPROVED&employeeId=${employeeId}`)
      .expect(200);
    expect(service.list).toHaveBeenCalledWith(employeeId, 'APPROVED');
  });

  it('rejects an unknown status with 400 instead of a database error', async () => {
    await request(app.getHttpServer())
      .get('/leave-requests?status=MAYBE')
      .expect(400);
    expect(service.list).not.toHaveBeenCalled();
  });

  it('rejects a malformed employee id with 400', async () => {
    await request(app.getHttpServer())
      .get('/leave-requests?employeeId=123')
      .expect(400);
    expect(service.list).not.toHaveBeenCalled();
  });
});
