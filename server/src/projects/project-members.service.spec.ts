import { ConflictException, NotFoundException } from '@nestjs/common';
import { ProjectMembersService } from './project-members.service';

describe('ProjectMembersService', () => {
  const employeeFindUnique = jest.fn();
  const memberFindUnique = jest.fn();
  const memberFindMany = jest.fn();
  const memberCreate = jest.fn();
  const memberUpdate = jest.fn();
  const memberCount = jest.fn();

  const prisma = {
    employee: { findUnique: employeeFindUnique },
    projectMember: {
      findUnique: memberFindUnique,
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
    memberFindUnique.mockResolvedValue({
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

  it('re-activates a previously-removed member instead of erroring', async () => {
    employeeFindUnique.mockResolvedValue({ id: 'emp-2' });
    memberFindUnique.mockResolvedValue({
      id: 'm1',
      isActive: false,
      role: 'MEMBER',
    });
    memberUpdate.mockResolvedValue({
      id: 'm1',
      isActive: true,
      role: 'MEMBER',
    });

    await service.add('p1', { employeeId: 'emp-2' }, 'user-1');

    expect(memberUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ isActive: true, leftAt: null }),
      }),
    );
    expect(memberCreate).not.toHaveBeenCalled();
  });

  it('creates a brand-new membership when none existed before', async () => {
    employeeFindUnique.mockResolvedValue({ id: 'emp-2' });
    memberFindUnique.mockResolvedValue(null);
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
