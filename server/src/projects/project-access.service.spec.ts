import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { ProjectAccessService } from './project-access.service';

describe('ProjectAccessService', () => {
  const employeeFindUnique = jest.fn();
  const projectMemberFindFirst = jest.fn();
  const projectFindUnique = jest.fn();
  const getUserPermissionKeys = jest.fn();

  const prisma = {
    employee: { findUnique: employeeFindUnique },
    projectMember: { findFirst: projectMemberFindFirst },
    project: { findUnique: projectFindUnique },
    board: { findUnique: jest.fn() },
    boardGroup: { findUnique: jest.fn() },
    task: { findUnique: jest.fn() },
    taskComment: { findUnique: jest.fn() },
    taskAttachment: { findUnique: jest.fn() },
  } as any;

  const rbac = { getUserPermissionKeys } as any;

  let service: ProjectAccessService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ProjectAccessService(prisma, rbac);
  });

  describe('requireEmployeeId', () => {
    it('returns the employee id for a linked account', async () => {
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      await expect(service.requireEmployeeId('user-1')).resolves.toBe('emp-1');
    });

    it('throws Forbidden when the user has no employee profile', async () => {
      employeeFindUnique.mockResolvedValue(null);
      await expect(service.requireEmployeeId('user-1')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });
  });

  describe('assertMember', () => {
    it('denies a user with no membership in the project', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      projectMemberFindFirst.mockResolvedValue(null);

      await expect(
        service.assertMember('project-1', 'user-1'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('denies a user whose membership is inactive (left the project)', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      // An inactive membership is filtered out at the query level, so the
      // active-only lookup simply finds nothing.
      projectMemberFindFirst.mockResolvedValue(null);

      await expect(
        service.assertMember('project-1', 'user-1'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('allows an active member', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      projectMemberFindFirst.mockResolvedValue({
        isActive: true,
        role: 'MEMBER',
      });

      const result = await service.assertMember('project-1', 'user-1');
      expect(result).toEqual({ employeeId: 'emp-1', isElevated: false });
    });

    it('bypasses membership entirely for a caller holding projects:read-all', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set(['projects:read-all']));
      projectFindUnique.mockResolvedValue({ id: 'project-1' });

      const result = await service.assertMember('project-1', 'user-admin');
      expect(result).toEqual({ employeeId: null, isElevated: true });
      expect(projectMemberFindFirst).not.toHaveBeenCalled();
    });

    it('404s the bypass path when the project itself does not exist', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set(['projects:read-all']));
      projectFindUnique.mockResolvedValue(null);

      await expect(
        service.assertMember('missing', 'user-admin'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('assertManager / assertRole', () => {
    it('denies a plain MEMBER trying to perform a manager-only action', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      projectMemberFindFirst.mockResolvedValue({
        isActive: true,
        role: 'MEMBER',
      });

      await expect(
        service.assertManager('project-1', 'user-1'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });

    it('allows an OWNER', async () => {
      getUserPermissionKeys.mockResolvedValue(new Set());
      employeeFindUnique.mockResolvedValue({ id: 'emp-1' });
      projectMemberFindFirst.mockResolvedValue({
        isActive: true,
        role: 'OWNER',
      });

      await expect(
        service.assertManager('project-1', 'user-1'),
      ).resolves.toEqual({
        employeeId: 'emp-1',
        isElevated: false,
      });
    });
  });

  describe('cross-resource lookups (IDOR prevention)', () => {
    it('resolves a task’s own projectId rather than trusting a caller-supplied one', async () => {
      prisma.task.findUnique.mockResolvedValue({
        group: { board: { projectId: 'project-real' } },
      });
      await expect(service.projectIdForTask('task-1')).resolves.toBe(
        'project-real',
      );
      expect(prisma.task.findUnique).toHaveBeenCalledWith({
        where: { id: 'task-1' },
        select: {
          group: { select: { board: { select: { projectId: true } } } },
        },
      });
    });

    it('404s when the referenced task does not exist', async () => {
      prisma.task.findUnique.mockResolvedValue(null);
      await expect(service.projectIdForTask('missing')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });
});
