import { ConflictException, NotFoundException } from '@nestjs/common';
import { TaskAssigneesService } from './task-assignees.service';

describe('TaskAssigneesService', () => {
  const projectMemberFindUnique = jest.fn();
  const assigneeFindUnique = jest.fn();
  const assigneeCreate = jest.fn();
  const assigneeDelete = jest.fn();

  const prisma = {
    projectMember: { findUnique: projectMemberFindUnique },
    taskAssignee: {
      findUnique: assigneeFindUnique,
      create: assigneeCreate,
      delete: assigneeDelete,
    },
  } as any;

  const access = {
    projectIdForTask: jest.fn().mockResolvedValue('p1'),
    assertMember: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
  } as any;

  let service: TaskAssigneesService;

  beforeEach(() => {
    jest.clearAllMocks();
    access.projectIdForTask.mockResolvedValue('p1');
    access.assertMember.mockResolvedValue({
      employeeId: 'emp-1',
      isElevated: false,
    });
    service = new TaskAssigneesService(prisma, access);
  });

  it('rejects assigning someone who is not an active project member', async () => {
    projectMemberFindUnique.mockResolvedValue(null);

    await expect(
      service.add('task-1', { employeeId: 'emp-outsider' } as any, 'user-1'),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(assigneeCreate).not.toHaveBeenCalled();
  });

  it('rejects assigning a project member whose membership was deactivated', async () => {
    projectMemberFindUnique.mockResolvedValue({ isActive: false });

    await expect(
      service.add('task-1', { employeeId: 'emp-left' } as any, 'user-1'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects a duplicate assignment', async () => {
    projectMemberFindUnique.mockResolvedValue({ isActive: true });
    assigneeFindUnique.mockResolvedValue({ id: 'existing' });

    await expect(
      service.add('task-1', { employeeId: 'emp-2' } as any, 'user-1'),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(assigneeCreate).not.toHaveBeenCalled();
  });

  it('assigns a valid, not-yet-assigned active member', async () => {
    projectMemberFindUnique.mockResolvedValue({ isActive: true });
    assigneeFindUnique.mockResolvedValue(null);
    assigneeCreate.mockResolvedValue({
      id: 'a1',
      taskId: 'task-1',
      employeeId: 'emp-2',
    });

    const result = await service.add(
      'task-1',
      { employeeId: 'emp-2' },
      'user-1',
    );
    expect(result.employeeId).toBe('emp-2');
    expect(assigneeCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          taskId: 'task-1',
          employeeId: 'emp-2',
          assignedBy: 'user-1',
        }),
      }),
    );
  });

  it('404s when removing an assignment that does not exist', async () => {
    assigneeFindUnique.mockResolvedValue(null);
    await expect(
      service.remove('task-1', 'emp-2', 'user-1'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
