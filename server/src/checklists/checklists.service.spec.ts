import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { ChecklistsService } from './checklists.service';

const item = (over: Record<string, unknown> = {}) => ({
  id: 'i1',
  checklistId: 'c1',
  title: 'Item',
  description: null,
  sortOrder: 0,
  kind: 'MANUAL',
  autoCheckKey: null,
  assigneeRole: 'HR',
  isRequired: true,
  dueDate: null,
  status: 'PENDING',
  completedAt: null,
  completedBy: null,
  note: null,
  ...over,
});

describe('ChecklistsService', () => {
  const prisma = {
    employee: { findUnique: jest.fn() },
    employeeChecklist: {
      findUnique: jest.fn(),
      findUniqueOrThrow: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
    },
    employeeChecklistItem: { findUnique: jest.fn(), update: jest.fn() },
    checklistTemplate: { findFirst: jest.fn(), create: jest.fn() },
    $transaction: jest.fn(),
  };
  const autoChecks = { has: jest.fn(), evaluate: jest.fn() };
  let service: ChecklistsService;

  beforeEach(() => {
    jest.resetAllMocks();
    service = new ChecklistsService(prisma as any, autoChecks as any);
  });

  it('does not let people mark a system-verified item done by hand', async () => {
    prisma.employeeChecklistItem.findUnique.mockResolvedValue({
      ...item({ kind: 'AUTO', autoCheckKey: 'FIRST_LOGIN' }),
      checklist: { id: 'c1', status: 'IN_PROGRESS' },
    });

    await expect(service.updateItem('i1', 'u1', 'DONE')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(prisma.employeeChecklistItem.update).not.toHaveBeenCalled();
  });

  it('completes the checklist once every required item is closed', async () => {
    prisma.employeeChecklistItem.findUnique.mockResolvedValue({
      ...item(),
      checklist: { id: 'c1', status: 'IN_PROGRESS' },
    });
    prisma.employeeChecklistItem.update.mockResolvedValue({});
    const open = {
      id: 'c1',
      employeeId: 'e1',
      status: 'IN_PROGRESS',
      items: [
        item({ status: 'DONE' }),
        item({ id: 'i2', status: 'SKIPPED' }),
        item({ id: 'i3', isRequired: false, status: 'PENDING' }),
      ],
    };
    prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(open);
    prisma.employeeChecklist.update.mockResolvedValue({
      ...open,
      status: 'COMPLETED',
    });

    const result = await service.updateItem('i1', 'u1', 'DONE');

    expect(prisma.employeeChecklist.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: 'COMPLETED' }),
      }),
    );
    expect(result.progress).toEqual({ done: 2, total: 2, percent: 100 });
  });

  it('refuses to start a second checklist of the same type', async () => {
    prisma.employee.findUnique.mockResolvedValue({
      id: 'e1',
      joiningDate: new Date('2026-10-01'),
    });
    prisma.employeeChecklist.findUnique.mockResolvedValue({ id: 'c1' });

    await expect(service.start('e1', 'ONBOARDING')).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('startQuietly swallows failures so employee creation cannot break', async () => {
    prisma.employee.findUnique.mockResolvedValue(null);

    await expect(
      service.startQuietly('missing', 'ONBOARDING'),
    ).resolves.toBeUndefined();
  });

  describe('employee self-service', () => {
    const own = (over: Record<string, unknown> = {}) => ({
      ...item({ assigneeRole: 'EMPLOYEE' }),
      checklist: { type: 'ONBOARDING', employee: { userId: 'u-me' } },
      ...over,
    });

    it('lets an employee tick a manual step assigned to them', async () => {
      prisma.employeeChecklistItem.findUnique
        .mockResolvedValueOnce(own())
        .mockResolvedValueOnce({
          ...item({ assigneeRole: 'EMPLOYEE' }),
          checklist: { id: 'c1', status: 'IN_PROGRESS' },
        });
      prisma.employeeChecklistItem.update.mockResolvedValue({});
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue({
        id: 'c1',
        employeeId: 'e1',
        status: 'IN_PROGRESS',
        items: [
          item({ status: 'DONE', assigneeRole: 'EMPLOYEE' }),
          item({ id: 'i2' }),
        ],
      });

      await service.updateOwnItem('i1', 'u-me', 'DONE');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalled();
    });

    it("hides someone else's checklist item", async () => {
      prisma.employeeChecklistItem.findUnique.mockResolvedValue(
        own({
          checklist: { type: 'ONBOARDING', employee: { userId: 'u-other' } },
        }),
      );

      await expect(
        service.updateOwnItem('i1', 'u-me', 'DONE'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('keeps HR and system steps out of the employee reach', async () => {
      prisma.employeeChecklistItem.findUnique.mockResolvedValue(
        own({ assigneeRole: 'HR' }),
      );

      await expect(
        service.updateOwnItem('i1', 'u-me', 'DONE'),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(prisma.employeeChecklistItem.update).not.toHaveBeenCalled();
    });

    it('does not let an employee skip a step', async () => {
      prisma.employeeChecklistItem.findUnique.mockResolvedValue(own());

      await expect(
        service.updateOwnItem('i1', 'u-me', 'SKIPPED'),
      ).rejects.toBeInstanceOf(ForbiddenException);
    });
  });
});
