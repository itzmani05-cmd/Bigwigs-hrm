import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { AuditFlagsService, formatReference } from './audit-flags.service';

jest.mock('./audit-flag-scan.service', () => ({
  AuditFlagScanService: class {},
}));

describe('AuditFlagsService', () => {
  const flagFindUnique = jest.fn();
  const flagUpdateMany = jest.fn();
  const eventCreate = jest.fn();
  const userFindUnique = jest.fn();

  const tx = {
    auditFlag: { updateMany: flagUpdateMany, findUnique: flagFindUnique },
    auditFlagEvent: { create: eventCreate },
  };
  const prisma = {
    auditFlag: { findUnique: flagFindUnique },
    user: { findUnique: userFindUnique },
    $transaction: jest.fn((run: (client: typeof tx) => Promise<unknown>) =>
      run(tx),
    ),
  } as any;

  const permissionKeys = new Set<string>();
  const rbac = {
    getUserPermissionKeys: jest.fn(() => Promise.resolve(permissionKeys)),
  } as any;
  const scanner = { lastScan: null } as any;

  let service: AuditFlagsService;
  let get: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();
    permissionKeys.clear();
    service = new AuditFlagsService(prisma, rbac, scanner);
    get = jest.spyOn(service, 'get').mockResolvedValue({ id: 'f-1' } as any);
  });

  it('formats references with a padded prefix', () => {
    expect(formatReference(7)).toBe('AF-0007');
    expect(formatReference(12345)).toBe('AF-12345');
  });

  it('records an event when a flag moves under review', async () => {
    flagUpdateMany.mockResolvedValue({ count: 1 });

    await service.setStatus('f-1', 'UNDER_REVIEW', 'user-1');

    expect(flagUpdateMany).toHaveBeenCalledWith({
      where: { id: 'f-1', status: { in: ['OPEN'] } },
      data: { status: 'UNDER_REVIEW' },
    });
    expect(eventCreate).toHaveBeenCalledWith({
      data: expect.objectContaining({
        flagId: 'f-1',
        actorId: 'user-1',
        action: 'UNDER_REVIEW',
      }),
    });
    expect(get).toHaveBeenCalledWith('f-1');
  });

  it('reports a conflict when the flag is no longer in an allowed state', async () => {
    flagUpdateMany.mockResolvedValue({ count: 0 });
    flagFindUnique.mockResolvedValue({ id: 'f-1' });

    await expect(
      service.dismiss('f-1', { reason: 'Not an issue' }, 'user-1'),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(eventCreate).not.toHaveBeenCalled();
  });

  it('reports a missing flag', async () => {
    flagUpdateMany.mockResolvedValue({ count: 0 });
    flagFindUnique.mockResolvedValue(null);

    await expect(
      service.setStatus('f-1', 'UNDER_REVIEW', 'user-1'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('requires a note to resolve a high-priority flag', async () => {
    flagFindUnique.mockResolvedValue({ priority: 'HIGH' });

    await expect(
      service.resolve(
        'f-1',
        { resolutionType: 'Employee confirmed' },
        'user-1',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(flagUpdateMany).not.toHaveBeenCalled();
  });

  it('clears resolution and dismissal details when reopening', async () => {
    flagUpdateMany.mockResolvedValue({ count: 1 });

    await service.setStatus('f-1', 'OPEN', 'user-1');

    expect(flagUpdateMany).toHaveBeenCalledWith({
      where: {
        id: 'f-1',
        status: { in: ['UNDER_REVIEW', 'RESOLVED', 'DISMISSED'] },
      },
      data: expect.objectContaining({
        status: 'OPEN',
        resolvedAt: null,
        dismissedAt: null,
      }),
    });
  });

  it('only assigns to users who can manage audit flags', async () => {
    userFindUnique.mockResolvedValue({
      id: 'user-2',
      fullName: 'Asha HR',
      email: 'asha@example.com',
      employee: null,
      isActive: true,
    });

    await expect(
      service.assign('f-1', 'user-2', 'user-1'),
    ).rejects.toBeInstanceOf(BadRequestException);

    permissionKeys.add('audit-flags:manage');
    flagUpdateMany.mockResolvedValue({ count: 1 });

    await service.assign('f-1', 'user-2', 'user-1');

    expect(eventCreate).toHaveBeenCalledWith({
      data: expect.objectContaining({
        action: 'ASSIGNED',
        label: 'Assigned to Asha HR',
      }),
    });
  });
});
