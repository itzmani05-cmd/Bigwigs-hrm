import { ConflictException, NotFoundException } from '@nestjs/common';
import { ProjectMembersService } from './project-members.service';

describe('ProjectMembersService', () => {
  const employeeFindUnique = jest.fn();
  const memberFindUnique = jest.fn();
  const memberFindFirst = jest.fn();
  const memberFindMany = jest.fn();
  const memberCreate = jest.fn();
  const memberUpdate = jest.fn();
  const memberCount = jest.fn();

  const prisma = {
    employee: { findUnique: employeeFindUnique },
    projectMember: {
      findUnique: memberFindUnique,
      findFirst: memberFindFirst,
      findMany: memberFindMany,
      create: memberCreate,
      update: memberUpdate,
      count: memberCount,
    },
  } as any;

  const access = {
    assertMember: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
    assertManager: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
  } as any;

  let service: ProjectMembersService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ProjectMembersService(prisma, access);
  });

  it('rejects adding an employee who is already an active member', async () => {
    employeeFindUnique.mockResolvedValue({ id: 'emp-2' });
    memberFindFirst.mockResolvedValue({
      id: 'm1',
      isActive: true,
      role: 'MEMBER',
    });

    await expect(
      service.add('p1', { employeeId: 'emp-2' } as any, 'user-1'),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(memberCreate).not.toHaveBeenCalled();
  });

  it('rejects adding an employee that does not exist', async () => {
    employeeFindUnique.mockResolvedValue(null);

    await expect(
      service.add('p1', { employeeId: 'ghost' } as any, 'user-1'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('creates a new membership row when a previous (inactive) membership exists', async () => {
    employeeFindUnique.mockResolvedValue({ id: 'emp-2' });
    // The active-only lookup finds nothing even though an old inactive row
    // exists — a partial unique index allows a second, fresh row.
    memberFindFirst.mockResolvedValue(null);
    memberCreate.mockResolvedValue({
      id: 'm2',
      isActive: true,
      role: 'MEMBER',
    });

    await service.add('p1', { employeeId: 'emp-2' }, 'user-1');

    expect(memberUpdate).not.toHaveBeenCalled();
    expect(memberCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ role: 'MEMBER' }),
      }),
    );
  });

  it('creates a brand-new membership when none existed before', async () => {
    employeeFindUnique.mockResolvedValue({ id: 'emp-2' });
    memberFindFirst.mockResolvedValue(null);
    memberCreate.mockResolvedValue({
      id: 'm2',
      isActive: true,
      role: 'VIEWER',
    });

    await service.add('p1', { employeeId: 'emp-2', role: 'VIEWER' }, 'user-1');

    expect(memberCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ role: 'VIEWER' }),
      }),
    );
  });

  it('refuses to remove the last remaining OWNER of a project', async () => {
    memberFindUnique.mockResolvedValue({
      id: 'm1',
      projectId: 'p1',
      isActive: true,
      role: 'OWNER',
    });
    memberCount.mockResolvedValue(0);

    await expect(service.remove('p1', 'm1', 'user-1')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(memberUpdate).not.toHaveBeenCalled();
  });

  it('allows removing an OWNER when another OWNER remains', async () => {
    memberFindUnique.mockResolvedValue({
      id: 'm1',
      projectId: 'p1',
      isActive: true,
      role: 'OWNER',
    });
    memberCount.mockResolvedValue(1);
    memberUpdate.mockResolvedValue({});

    await service.remove('p1', 'm1', 'user-1');
    expect(memberUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ isActive: false }),
      }),
    );
  });
});
