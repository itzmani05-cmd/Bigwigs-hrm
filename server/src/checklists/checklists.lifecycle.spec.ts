import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { ChecklistsService } from './checklists.service';

const DAY_MS = 24 * 60 * 60 * 1000;
const JOINED = new Date('2026-10-01T00:00:00Z');

const templateItem = (over: Record<string, unknown> = {}) => ({
  title: 'Step',
  description: null,
  sortOrder: 0,
  kind: 'MANUAL',
  autoCheckKey: null,
  assigneeRole: 'HR',
  dueOffsetDays: 3,
  isRequired: true,
  ...over,
});

const row = (over: Record<string, unknown> = {}) => ({
  id: 'c1',
  employeeId: 'e1',
  type: 'ONBOARDING',
  status: 'IN_PROGRESS',
  items: [] as any[],
  ...over,
});

const dbItem = (over: Record<string, unknown> = {}) => ({
  id: 'i1',
  checklistId: 'c1',
  title: 'Step',
  kind: 'MANUAL',
  autoCheckKey: null,
  assigneeRole: 'HR',
  isRequired: true,
  dueDate: null,
  status: 'PENDING',
  note: null,
  ...over,
});

describe('ChecklistsService lifecycle', () => {
  const prisma = {
    employee: { findUnique: jest.fn() },
    employeeChecklist: {
      findUnique: jest.fn(),
      findUniqueOrThrow: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
    employeeChecklistItem: { findUnique: jest.fn(), update: jest.fn() },
    checklistTemplate: { findFirst: jest.fn(), create: jest.fn() },
    $transaction: jest.fn(),
  };
  const autoChecks = { has: jest.fn(), evaluate: jest.fn() };
  let service: ChecklistsService;

  beforeEach(() => {
    jest.resetAllMocks();
    prisma.employee.findUnique.mockResolvedValue({
      id: 'e1',
      joiningDate: JOINED,
    });
    prisma.checklistTemplate.findFirst.mockResolvedValue({
      id: 't1',
      items: [
        templateItem({ title: 'A', dueOffsetDays: 3 }),
        templateItem({ title: 'B', dueOffsetDays: null }),
        templateItem({ title: 'C', dueOffsetDays: -2 }),
      ],
    });
    prisma.$transaction.mockResolvedValue([]);
    // Unless a test says otherwise, saving a checklist returns what was stored plus the change.
    prisma.employeeChecklist.update.mockImplementation(
      async ({ data }: any) => ({
        ...(await prisma.employeeChecklist.findUniqueOrThrow()),
        ...data,
      }),
    );
    service = new ChecklistsService(prisma as any, autoChecks as any);
  });

  const stubGetAfterCreate = (items: any[] = []) => {
    prisma.employeeChecklist.findUnique
      .mockResolvedValueOnce(null) // start(): nothing exists yet
      .mockResolvedValue(row({ items })); // get(): the new checklist
    prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
      row({ items }),
    );
  };

  describe('starting', () => {
    it('ON-CL-01 onboarding due dates count from the joining date', async () => {
      stubGetAfterCreate();

      await service.start('e1', 'ONBOARDING');

      const data = prisma.employeeChecklist.create.mock.calls[0][0].data;
      const due = data.items.create.map((i: any) => i.dueDate);
      expect(due[0]).toEqual(new Date(JOINED.getTime() + 3 * DAY_MS));
      expect(due[1]).toBeNull();
      expect(due[2]).toEqual(new Date(JOINED.getTime() - 2 * DAY_MS));
      expect(data.items.create.map((i: any) => i.title)).toEqual([
        'A',
        'B',
        'C',
      ]);
    });

    it('OFF-CL-01 offboarding due dates count from the last working day, not joining', async () => {
      stubGetAfterCreate();
      const lastDay = new Date('2026-12-31T00:00:00Z');

      await service.start('e1', 'OFFBOARDING', lastDay);

      const data = prisma.employeeChecklist.create.mock.calls[0][0].data;
      expect(data.items.create[0].dueDate).toEqual(
        new Date(lastDay.getTime() + 3 * DAY_MS),
      );
    });

    it('ON-CL-02 creates the default template the first time one is needed', async () => {
      stubGetAfterCreate();
      prisma.checklistTemplate.findFirst.mockResolvedValue(null);
      prisma.checklistTemplate.create.mockResolvedValue({
        id: 't9',
        items: [templateItem()],
      });

      await service.start('e1', 'ONBOARDING');

      expect(prisma.checklistTemplate.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            type: 'ONBOARDING',
            isDefault: true,
          }),
        }),
      );
    });

    it('ON-CL-03 refuses an unknown employee', async () => {
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.start('nope', 'ONBOARDING')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('ON-CL-04 a live checklist blocks a second start', async () => {
      prisma.employeeChecklist.findUnique.mockResolvedValue(row());
      await expect(service.start('e1', 'ONBOARDING')).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(prisma.employeeChecklist.create).not.toHaveBeenCalled();
    });

    it('OFF-CL-02 a cancelled checklist is replaced, so a withdrawn exit can restart', async () => {
      prisma.employeeChecklist.findUnique
        .mockResolvedValueOnce(row({ status: 'CANCELLED' }))
        .mockResolvedValue(row());
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(row());

      await service.start('e1', 'OFFBOARDING', JOINED);

      expect(prisma.employeeChecklist.delete).toHaveBeenCalledWith({
        where: { id: 'c1' },
      });
      expect(prisma.employeeChecklist.create).toHaveBeenCalled();
    });

    it('ON-CL-05 losing a creation race surfaces as a conflict, not a crash', async () => {
      prisma.employeeChecklist.findUnique.mockResolvedValue(null);
      prisma.employeeChecklist.create.mockRejectedValue({ code: 'P2002' });
      await expect(service.start('e1', 'ONBOARDING')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('ON-CL-06 other database errors are not hidden', async () => {
      prisma.employeeChecklist.findUnique.mockResolvedValue(null);
      prisma.employeeChecklist.create.mockRejectedValue(new Error('boom'));
      await expect(service.start('e1', 'ONBOARDING')).rejects.toThrow('boom');
    });

    it('OFF-CL-03 ensure() is a no-op when a live checklist already exists', async () => {
      prisma.employeeChecklist.findUnique.mockResolvedValue(row());
      await service.ensure('e1', 'OFFBOARDING', JOINED);
      expect(prisma.employeeChecklist.create).not.toHaveBeenCalled();
    });

    it('OFF-CL-04 ensure() starts one when none exists or the old one was cancelled', async () => {
      prisma.employeeChecklist.findUnique
        .mockResolvedValueOnce(null) // ensure(): looks first
        .mockResolvedValueOnce(null) // start(): looks again
        .mockResolvedValue(row()); // get(): the new checklist
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(row());
      await service.ensure('e1', 'OFFBOARDING', JOINED);
      expect(prisma.employeeChecklist.create).toHaveBeenCalledTimes(1);
    });

    it('OFF-CL-05 cancel only touches a live checklist of that type', async () => {
      await service.cancel('e1', 'OFFBOARDING');
      expect(prisma.employeeChecklist.updateMany).toHaveBeenCalledWith({
        where: {
          employeeId: 'e1',
          type: 'OFFBOARDING',
          status: { not: 'CANCELLED' },
        },
        data: { status: 'CANCELLED' },
      });
    });
  });

  describe('reading and self-verifying', () => {
    it('ON-CL-07 get() is null when the employee has no checklist', async () => {
      prisma.employeeChecklist.findUnique.mockResolvedValue(null);
      await expect(service.get('e1', 'ONBOARDING')).resolves.toBeNull();
    });

    it('ON-CL-08 mine() is null for a user with no employee profile', async () => {
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.mine('u-nobody')).resolves.toBeNull();
    });

    it('ON-CL-09 a system step flips to DONE once the work is done', async () => {
      const items = [
        dbItem({
          kind: 'AUTO',
          autoCheckKey: 'FIRST_LOGIN',
          status: 'PENDING',
        }),
      ];
      prisma.employeeChecklist.findUnique.mockResolvedValue(row({ items }));
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items }),
      );
      autoChecks.has.mockReturnValue(true);
      autoChecks.evaluate.mockResolvedValue(true);

      await service.get('e1', 'ONBOARDING');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'i1' },
          data: expect.objectContaining({ status: 'DONE' }),
        }),
      );
    });

    it('OFF-CL-06 a system step that was DONE goes back to PENDING when the data changes', async () => {
      const items = [
        dbItem({
          kind: 'AUTO',
          autoCheckKey: 'ASSETS_RETURNED',
          status: 'DONE',
        }),
      ];
      prisma.employeeChecklist.findUnique.mockResolvedValue(row({ items }));
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items }),
      );
      autoChecks.has.mockReturnValue(true);
      autoChecks.evaluate.mockResolvedValue(false);

      await service.get('e1', 'OFFBOARDING');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            status: 'PENDING',
            completedAt: null,
          }),
        }),
      );
    });

    it('ON-CL-10 a system step someone skipped stays skipped', async () => {
      const items = [
        dbItem({
          kind: 'AUTO',
          autoCheckKey: 'FIRST_LOGIN',
          status: 'SKIPPED',
        }),
      ];
      prisma.employeeChecklist.findUnique.mockResolvedValue(row({ items }));
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items }),
      );
      autoChecks.has.mockReturnValue(true);
      autoChecks.evaluate.mockResolvedValue(false);

      await service.get('e1', 'ONBOARDING');

      expect(autoChecks.evaluate).not.toHaveBeenCalled();
      expect(prisma.employeeChecklistItem.update).not.toHaveBeenCalled();
    });

    it('ON-CL-11 progress counts only required steps; optional ones never block', async () => {
      const items = [
        dbItem({ id: 'a', status: 'DONE' }),
        dbItem({ id: 'b', status: 'PENDING' }),
        dbItem({ id: 'c', status: 'PENDING', isRequired: false }),
      ];
      prisma.employeeChecklist.findUnique.mockResolvedValue(row({ items }));
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items }),
      );

      const result = await service.get('e1', 'ONBOARDING');

      expect(result?.progress).toEqual({ done: 1, total: 2, percent: 50 });
    });

    it('ON-CL-12 steps past their due date are flagged overdue, finished ones are not', async () => {
      const past = new Date(Date.now() - 3 * DAY_MS);
      const items = [
        dbItem({ id: 'a', dueDate: past, status: 'PENDING' }),
        dbItem({ id: 'b', dueDate: past, status: 'DONE' }),
        dbItem({ id: 'c', dueDate: new Date(Date.now() + 3 * DAY_MS) }),
        dbItem({ id: 'd', dueDate: null }),
      ];
      prisma.employeeChecklist.findUnique.mockResolvedValue(row({ items }));
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items }),
      );

      const result = await service.get('e1', 'ONBOARDING');

      expect(result?.items.map((i) => i.overdue)).toEqual([
        true,
        false,
        false,
        false,
      ]);
    });

    it('ON-CL-13 an all-optional checklist reads as 100% rather than dividing by zero', async () => {
      const items = [dbItem({ isRequired: false })];
      prisma.employeeChecklist.findUnique.mockResolvedValue(row({ items }));
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items }),
      );

      const result = await service.get('e1', 'ONBOARDING');

      expect(result?.progress.percent).toBe(100);
    });
  });

  describe('updating steps', () => {
    const stubItem = (
      over: Record<string, unknown> = {},
      status = 'IN_PROGRESS',
    ) =>
      prisma.employeeChecklistItem.findUnique.mockResolvedValue({
        ...dbItem(over),
        checklist: { id: 'c1', status },
      });

    it('ON-UP-01 404s for an unknown item', async () => {
      prisma.employeeChecklistItem.findUnique.mockResolvedValue(null);
      await expect(service.updateItem('x', 'u', 'DONE')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('OFF-UP-01 a cancelled checklist cannot be edited', async () => {
      stubItem({}, 'CANCELLED');
      await expect(
        service.updateItem('i1', 'u', 'DONE'),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('ON-UP-02 a manual step can be marked done, recording who and when', async () => {
      stubItem();
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items: [dbItem({ status: 'DONE' })] }),
      );

      await service.updateItem('i1', 'u-hr', 'DONE', 'looks good');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalledWith({
        where: { id: 'i1' },
        data: expect.objectContaining({
          status: 'DONE',
          note: 'looks good',
          completedBy: 'u-hr',
          completedAt: expect.any(Date),
        }),
      });
    });

    it('ON-UP-03 reopening a step clears who completed it', async () => {
      stubItem({ status: 'DONE' });
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items: [dbItem()] }),
      );

      await service.updateItem('i1', 'u-hr', 'PENDING');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalledWith({
        where: { id: 'i1' },
        data: expect.objectContaining({ completedAt: null, completedBy: null }),
      });
    });

    it('ON-UP-04 a system step can be skipped by a person', async () => {
      stubItem({ kind: 'AUTO', autoCheckKey: 'FIRST_LOGIN' });
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items: [dbItem({ status: 'SKIPPED' })] }),
      );

      await service.updateItem('i1', 'u-hr', 'SKIPPED');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalled();
    });

    it('ON-UP-05 blocking a step does not close it', async () => {
      stubItem();
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items: [dbItem({ status: 'BLOCKED' })] }),
      );

      await service.updateItem('i1', 'u-hr', 'BLOCKED');

      expect(prisma.employeeChecklistItem.update).toHaveBeenCalledWith({
        where: { id: 'i1' },
        data: expect.objectContaining({ completedAt: null }),
      });
    });

    it('ON-UP-06 finishing the last required step completes the checklist', async () => {
      stubItem();
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ items: [dbItem({ status: 'DONE' })] }),
      );
      prisma.employeeChecklist.update.mockResolvedValue(
        row({ status: 'COMPLETED', items: [] }),
      );

      await service.updateItem('i1', 'u-hr', 'DONE');

      expect(prisma.employeeChecklist.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            status: 'COMPLETED',
            completedBy: 'u-hr',
          }),
        }),
      );
    });

    it('ON-UP-07 reopening a step on a completed checklist puts it back in progress', async () => {
      stubItem({ status: 'DONE' });
      prisma.employeeChecklist.findUniqueOrThrow.mockResolvedValue(
        row({ status: 'COMPLETED', items: [dbItem({ status: 'PENDING' })] }),
      );
      prisma.employeeChecklist.update.mockResolvedValue(row({ items: [] }));

      await service.updateItem('i1', 'u-hr', 'PENDING');

      expect(prisma.employeeChecklist.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            status: 'IN_PROGRESS',
            completedAt: null,
          }),
        }),
      );
    });
  });
});
