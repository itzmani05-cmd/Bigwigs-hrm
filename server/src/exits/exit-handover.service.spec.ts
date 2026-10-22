import { BadRequestException, ConflictException } from '@nestjs/common';
import { ExitHandoverService } from './exit-handover.service';

const person = (over: Record<string, unknown> = {}) => ({
  id: 'new',
  userId: 'u-new',
  employmentStatus: 'ACTIVE',
  reportingManagerId: null,
  firstName: 'Meera',
  lastName: null,
  displayName: null,
  ...over,
});

describe('ExitHandoverService', () => {
  const tx = {
    employee: {
      findUniqueOrThrow: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
    },
    team: { updateMany: jest.fn() },
    project: { updateMany: jest.fn() },
    taskAssignee: {
      findMany: jest.fn(),
      deleteMany: jest.fn(),
      updateMany: jest.fn(),
    },
    leaveApproval: { findMany: jest.fn(), updateMany: jest.fn() },
  };
  const prisma = {
    employeeExit: { findUnique: jest.fn(), findFirst: jest.fn() },
    employee: { findUnique: jest.fn() },
    $transaction: jest.fn(),
  };
  const audit = { log: jest.fn() };
  const notifications = { notify: jest.fn() };
  let service: ExitHandoverService;

  beforeEach(() => {
    jest.resetAllMocks();
    prisma.$transaction.mockImplementation((fn: any) => fn(tx));
    prisma.employeeExit.findUnique.mockResolvedValue({
      status: 'NOTICE_PERIOD',
      employeeId: 'arun',
      employee: { firstName: 'Arun', lastName: null, displayName: null },
    });
    prisma.employeeExit.findFirst.mockResolvedValue(null);
    prisma.employee.findUnique.mockResolvedValue(person());
    tx.employee.updateMany.mockResolvedValue({ count: 3 });
    tx.team.updateMany.mockResolvedValue({ count: 1 });
    tx.project.updateMany.mockResolvedValue({ count: 2 });
    tx.taskAssignee.findMany
      .mockResolvedValueOnce([
        { id: 'a1', taskId: 't1' },
        { id: 'a2', taskId: 't2' },
      ])
      .mockResolvedValueOnce([{ taskId: 't2' }]);
    tx.leaveApproval.findMany.mockResolvedValue([
      { id: 'l1', leaveRequest: { employeeId: 'x' } },
      { id: 'l2', leaveRequest: { employeeId: 'new' } },
    ]);
    service = new ExitHandoverService(
      prisma as any,
      audit as any,
      notifications as any,
    );
  });

  it('moves everything to the new manager and tells them', async () => {
    const result = await service.handover(
      'x1',
      { newManagerId: 'new' },
      'u-hr',
    );

    expect(result).toMatchObject({
      reports: 3,
      teams: 1,
      projects: 2,
      tasks: 2,
      approvals: 1,
      skippedApprovals: 1,
    });
    // t2 is already theirs, so only the duplicate is dropped, not moved.
    expect(tx.taskAssignee.deleteMany).toHaveBeenCalledWith({
      where: { id: { in: ['a2'] } },
    });
    expect(tx.taskAssignee.updateMany).toHaveBeenCalledWith({
      where: { id: { in: ['a1'] } },
      data: { employeeId: 'new' },
    });
    expect(tx.leaveApproval.updateMany).toHaveBeenCalledWith({
      where: { id: { in: ['l1'] } },
      data: { approverId: 'new' },
    });
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'EXIT_HANDOVER' }),
    );
    expect(notifications.notify).toHaveBeenCalledWith(
      ['u-new'],
      expect.objectContaining({ type: 'EXIT_HANDOVER' }),
    );
  });

  it('only moves what was selected', async () => {
    await service.handover(
      'x1',
      {
        newManagerId: 'new',
        include: {
          teams: false,
          projects: false,
          tasks: false,
          approvals: false,
        },
      },
      'u-hr',
    );

    expect(tx.employee.updateMany).toHaveBeenCalled();
    expect(tx.team.updateMany).not.toHaveBeenCalled();
    expect(tx.project.updateMany).not.toHaveBeenCalled();
    expect(tx.leaveApproval.updateMany).not.toHaveBeenCalled();
  });

  it('stops a new manager who reports to the leaver from managing themself', async () => {
    prisma.employee.findUnique.mockResolvedValue(
      person({ reportingManagerId: 'arun' }),
    );
    tx.employee.findUniqueOrThrow.mockResolvedValue({
      reportingManagerId: 'boss',
    });

    await service.handover('x1', { newManagerId: 'new' }, 'u-hr');

    expect(tx.employee.update).toHaveBeenCalledWith({
      where: { id: 'new' },
      data: { reportingManagerId: 'boss' },
    });
    expect(tx.employee.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ id: { not: 'new' } }),
      }),
    );
  });

  it('refuses the leaver, a leaving manager and a finished exit', async () => {
    await expect(
      service.handover('x1', { newManagerId: 'arun' }, 'u-hr'),
    ).rejects.toBeInstanceOf(BadRequestException);

    prisma.employeeExit.findFirst.mockResolvedValue({ id: 'other' });
    await expect(
      service.handover('x1', { newManagerId: 'new' }, 'u-hr'),
    ).rejects.toBeInstanceOf(ConflictException);

    prisma.employeeExit.findUnique.mockResolvedValue({
      status: 'CLEARED',
      employeeId: 'arun',
      employee: {},
    });
    await expect(
      service.handover('x1', { newManagerId: 'new' }, 'u-hr'),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
