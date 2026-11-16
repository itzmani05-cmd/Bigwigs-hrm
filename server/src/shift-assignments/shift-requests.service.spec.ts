import { ForbiddenException } from '@nestjs/common';
import { ShiftRequestsService } from './shift-requests.service';

const person = (
  id: string,
  userId: string,
  managerUserId: string | null = null,
) => ({
  id,
  userId,
  employeeCode: id.toUpperCase(),
  firstName: id,
  lastName: null,
  displayName: null,
  reportingManager: managerUserId ? { id: 'mgr', userId: managerUserId } : null,
});

const morning = { id: 'morning', name: 'Morning' };
const night = { id: 'night', name: 'Night' };

describe('ShiftRequestsService', () => {
  const requestCreate = jest.fn();
  const requestFindUnique = jest.fn();
  const requestUpdate = jest.fn();
  // Decisions are claimed atomically with updateMany (see BUG-012).
  const requestUpdateMany = jest.fn(() => Promise.resolve({ count: 1 }));
  const employeeFindUnique = jest.fn();
  const notify = jest.fn();
  const assignWithin = jest.fn();
  const permissions = new Set<string>();

  const prisma = {
    shiftChangeRequest: {
      create: requestCreate,
      findUnique: requestFindUnique,
      update: requestUpdate,
      updateMany: requestUpdateMany,
    },
    employee: { findUnique: employeeFindUnique },
    shift: { findUnique: jest.fn() },
  } as any;
  const rbac = {
    getUserPermissionKeys: jest.fn(() => Promise.resolve(permissions)),
  } as any;
  const assignments = {
    uniformShift: jest.fn((employeeId: string) =>
      Promise.resolve(employeeId === 'ann' ? morning : night),
    ),
    runTogether: jest.fn(async (work: (tx: unknown) => Promise<unknown>) =>
      work({}),
    ),
    assignWithin,
    assign: jest.fn(),
    syncCurrent: jest.fn(),
  } as any;
  const notifications = {
    notify,
    usersWithPermission: jest.fn(() => Promise.resolve(['hr-user'])),
  } as any;

  let service: ShiftRequestsService;

  beforeEach(() => {
    jest.clearAllMocks();
    permissions.clear();
    jest.useFakeTimers().setSystemTime(new Date('2026-11-10T08:00:00Z'));
    service = new ShiftRequestsService(
      prisma,
      rbac,
      assignments,
      notifications,
    );
  });

  afterEach(() => jest.useRealTimers());

  const swapRow = (status: string) => ({
    id: 'req-1',
    type: 'SWAP',
    status,
    requesterId: 'ann',
    partnerId: 'bob',
    shiftId: null,
    shift: null,
    effectiveFrom: new Date('2026-11-17T00:00:00Z'),
    effectiveTo: new Date('2026-11-23T00:00:00Z'),
    reason: null,
    decisionNote: null,
    createdAt: new Date(),
    decidedAt: null,
    requester: person('ann', 'ann-user', 'mgr-user'),
    partner: person('bob', 'bob-user', 'mgr-user'),
  });

  it('starts a swap by asking the colleague first', async () => {
    employeeFindUnique
      .mockResolvedValueOnce({ id: 'ann', firstName: 'ann' })
      .mockResolvedValueOnce({ id: 'bob', employmentStatus: 'ACTIVE' });
    requestCreate.mockResolvedValue(swapRow('PENDING_PARTNER'));

    await service.create('ann-user', {
      type: 'SWAP',
      partnerEmployeeId: 'bob',
      effectiveFrom: '2026-11-17',
      effectiveTo: '2026-11-23',
    } as any);

    expect(requestCreate.mock.calls[0][0].data.status).toBe('PENDING_PARTNER');
    expect(notify.mock.calls[0][0]).toEqual(['bob-user']);
  });

  it('refuses a swap between people on the same shift', async () => {
    assignments.uniformShift.mockResolvedValue(morning);
    employeeFindUnique
      .mockResolvedValueOnce({ id: 'ann', firstName: 'ann' })
      .mockResolvedValueOnce({ id: 'bob', employmentStatus: 'ACTIVE' });

    await expect(
      service.create('ann-user', {
        type: 'SWAP',
        partnerEmployeeId: 'bob',
        effectiveFrom: '2026-11-17',
        effectiveTo: '2026-11-23',
      } as any),
    ).rejects.toThrow('nothing to swap');
    assignments.uniformShift.mockImplementation((id: string) =>
      Promise.resolve(id === 'ann' ? morning : night),
    );
  });

  it('lets HR approve and trades the two shifts', async () => {
    permissions.add('attendance:correct');
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));
    requestUpdate.mockResolvedValue(swapRow('APPROVED'));

    await service.decide('hr-user', 'req-1', true, undefined);

    expect(assignWithin).toHaveBeenCalledTimes(2);
    const byEmployee = Object.fromEntries(
      assignWithin.mock.calls.map((c) => [c[1], c[2].shiftId]),
    );
    expect(byEmployee).toEqual({ ann: 'night', bob: 'morning' });
    expect(
      (requestUpdateMany.mock.calls[0] as any)[0].data.status,
    ).toBe('APPROVED');
  });

  it('does not let the people involved approve their own swap', async () => {
    permissions.add('shifts:update');
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));

    await expect(
      service.decide('ann-user', 'req-1', true, undefined),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(assignWithin).not.toHaveBeenCalled();
  });

  it('lets HR approve with attendance:correct and tells them about new requests', async () => {
    permissions.add('attendance:correct');
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));
    requestUpdate.mockResolvedValue(swapRow('APPROVED'));

    await expect(
      service.decide('hr-user', 'req-1', true, undefined),
    ).resolves.toBeDefined();

    notifications.usersWithPermission.mockClear();
    requestFindUnique.mockResolvedValue(swapRow('PENDING_PARTNER'));
    requestUpdate.mockResolvedValue(swapRow('PENDING_APPROVAL'));
    employeeFindUnique.mockResolvedValue({ id: 'bob', firstName: 'bob' });
    await service.respondAsPartner('bob-user', 'req-1', true);
    const asked = notifications.usersWithPermission.mock.calls.map(
      (c: string[]) => c[0],
    );
    expect(asked).toEqual(
      expect.arrayContaining(['shifts:update', 'attendance:correct']),
    );
  });

  it('does not let the reporting manager decide, only HR', async () => {
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));

    await expect(
      service.decide('mgr-user', 'req-1', true, undefined),
    ).rejects.toBeInstanceOf(ForbiddenException);
    expect(assignWithin).not.toHaveBeenCalled();
  });

  it('does not let an unrelated employee decide', async () => {
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));

    await expect(
      service.decide('stranger-user', 'req-1', true, undefined),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('moves an accepted swap on to manager approval', async () => {
    employeeFindUnique.mockResolvedValue({ id: 'bob', firstName: 'bob' });
    requestFindUnique.mockResolvedValue(swapRow('PENDING_PARTNER'));
    requestUpdate.mockResolvedValue(swapRow('PENDING_APPROVAL'));

    await service.respondAsPartner('bob-user', 'req-1', true);

    expect(
      (requestUpdateMany.mock.calls[0] as any)[0].data.status,
    ).toBe('PENDING_APPROVAL');
    const told = notify.mock.calls.flatMap((c) => c[0]);
    expect(told).toEqual(expect.arrayContaining(['ann-user', 'hr-user']));
  });

  it('refuses a decision when someone else already decided (claim lost)', async () => {
    permissions.add('attendance:correct');
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));
    requestUpdateMany.mockResolvedValueOnce({ count: 0 });

    await expect(
      service.decide('hr-user', 'req-1', true, undefined),
    ).rejects.toThrow('no longer waiting');
    expect(assignWithin).not.toHaveBeenCalled();
  });

  it('puts the request back to pending when the approved change cannot be applied', async () => {
    permissions.add('attendance:correct');
    requestFindUnique.mockResolvedValue(swapRow('PENDING_APPROVAL'));
    assignWithin.mockRejectedValueOnce(new Error('overlap'));

    await expect(
      service.decide('hr-user', 'req-1', true, undefined),
    ).rejects.toThrow('overlap');
    expect(requestUpdate.mock.calls.at(-1)![0].data.status).toBe(
      'PENDING_APPROVAL',
    );
  });
});
