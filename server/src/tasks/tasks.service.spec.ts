import { BadRequestException, NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';

describe('TasksService position reindexing', () => {
  const taskFindUnique = jest.fn();
  const taskFindMany = jest.fn();
  const taskUpdate = jest.fn();
  const taskFindFirst = jest.fn();
  const taskCreate = jest.fn();
  const boardGroupFindUnique = jest.fn();
  // Writes now run in an interactive transaction (advisory lock per column);
  // the stand-in client shares the same task mocks.
  const tx = { $executeRaw: jest.fn(), task: {} as any };
  const transaction = jest.fn();
  const runTransaction = (arg: unknown) =>
    typeof arg === 'function'
      ? (arg as (client: typeof tx) => Promise<unknown>)(tx)
      : Promise.all(arg as Promise<unknown>[]);

  const prisma = {
    task: {
      findUnique: taskFindUnique,
      findMany: taskFindMany,
      update: taskUpdate,
      findFirst: taskFindFirst,
      create: taskCreate,
    },
    boardGroup: { findUnique: boardGroupFindUnique },
    $transaction: transaction,
  } as any;

  const access = {
    projectIdForTask: jest.fn().mockResolvedValue('p1'),
    projectIdForBoard: jest.fn().mockResolvedValue('p1'),
    assertMember: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
    // Write paths go through assertWriter (viewers are read-only); same default here.
    assertWriter: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
  } as any;

  tx.task = prisma.task;

  let service: TasksService;

  beforeEach(() => {
    jest.clearAllMocks();
    access.projectIdForTask.mockResolvedValue('p1');
    access.assertMember.mockResolvedValue({
      employeeId: 'emp-1',
      isElevated: false,
    });
    access.assertWriter.mockResolvedValue({
      employeeId: 'emp-1',
      isElevated: false,
    });
    transaction.mockImplementation(runTransaction);
    taskUpdate.mockResolvedValue({});
    // TasksService.get(), called at the end of move/reorder, re-fetches the
    // task with TASK_DETAIL_INCLUDE (group -> board), which shapeTaskDetail()
    // then flattens back into top-level group/board fields.
    taskFindUnique.mockImplementation(() =>
      Promise.resolve({
        id: 'task-a',
        group: {
          id: 'group-1',
          boardId: 'board-1',
          board: { id: 'board-1', name: 'Board 1', projectId: 'p1' },
        },
      }),
    );
    service = new TasksService(prisma, access);
  });

  describe('create', () => {
    it('stores the project and board the task belongs to', async () => {
      boardGroupFindUnique.mockResolvedValue({ id: 'g1', boardId: 'board-1' });
      taskFindFirst.mockResolvedValue({ position: 2 });
      taskCreate.mockResolvedValue({ id: 't-new' });

      await service.create('board-1', { title: 'New', groupId: 'g1' }, 'u1');

      expect(taskCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            projectId: 'p1',
            boardId: 'board-1',
            groupId: 'g1',
            position: 3,
          }),
        }),
      );
    });
  });

  describe('move', () => {
    it('inserts the task at the requested index and renumbers every sibling', async () => {
      taskFindUnique.mockResolvedValueOnce({
        id: 'task-a',
        group: { boardId: 'board-1' },
        completedAt: null,
      });
      boardGroupFindUnique.mockResolvedValue({
        id: 'group-target',
        boardId: 'board-1',
        isDone: false,
      });
      taskFindMany.mockResolvedValue([
        { id: 'task-b' },
        { id: 'task-c' },
        { id: 'task-d' },
      ]);

      await service.move(
        'task-a',
        { groupId: 'group-target', position: 1 },
        'user-1',
      );

      const calls = taskUpdate.mock.calls.map((call) => call[0]);
      expect(calls).toEqual([
        { where: { id: 'task-b' }, data: { position: 0 } },
        {
          where: { id: 'task-a' },
          data: { position: 1, groupId: 'group-target', completedAt: null },
        },
        { where: { id: 'task-c' }, data: { position: 2 } },
        { where: { id: 'task-d' }, data: { position: 3 } },
      ]);
    });

    it('sets completedAt when the task lands in a "done" group and it had none yet', async () => {
      taskFindUnique.mockResolvedValueOnce({
        id: 'task-a',
        group: { boardId: 'board-1' },
        completedAt: null,
      });
      boardGroupFindUnique.mockResolvedValue({
        id: 'group-done',
        boardId: 'board-1',
        isDone: true,
      });
      taskFindMany.mockResolvedValue([]);

      await service.move('task-a', { groupId: 'group-done' }, 'user-1');

      const activeCall = taskUpdate.mock.calls.find(
        (call) => call[0].where.id === 'task-a',
      );
      expect(activeCall?.[0].data.completedAt).toBeInstanceOf(Date);
    });

    it('clears completedAt when the task is moved out of a "done" group', async () => {
      taskFindUnique.mockResolvedValueOnce({
        id: 'task-a',
        group: { boardId: 'board-1' },
        completedAt: new Date('2026-01-01'),
      });
      boardGroupFindUnique.mockResolvedValue({
        id: 'group-todo',
        boardId: 'board-1',
        isDone: false,
      });
      taskFindMany.mockResolvedValue([]);

      await service.move('task-a', { groupId: 'group-todo' }, 'user-1');

      const activeCall = taskUpdate.mock.calls.find(
        (call) => call[0].where.id === 'task-a',
      );
      expect(activeCall?.[0].data.completedAt).toBeNull();
    });

    it('rejects moving into a group that belongs to a different board', async () => {
      taskFindUnique.mockResolvedValueOnce({
        id: 'task-a',
        group: { boardId: 'board-1' },
        completedAt: null,
      });
      boardGroupFindUnique.mockResolvedValue({
        id: 'group-x',
        boardId: 'other-board',
        isDone: false,
      });

      await expect(
        service.move('task-a', { groupId: 'group-x' } as any, 'user-1'),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(transaction).not.toHaveBeenCalled();
    });

    it('404s when the task itself does not exist', async () => {
      taskFindUnique.mockResolvedValueOnce(null);
      await expect(
        service.move('missing', { groupId: 'group-1' } as any, 'user-1'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('reorder', () => {
    it('renumbers siblings within the same group without touching groupId', async () => {
      taskFindUnique.mockResolvedValueOnce({
        id: 'task-a',
        groupId: 'group-1',
        completedAt: null,
      });
      taskFindMany.mockResolvedValue([{ id: 'task-b' }, { id: 'task-c' }]);

      await service.reorder('task-a', { position: 0 }, 'user-1');

      const calls = taskUpdate.mock.calls.map((call) => call[0]);
      expect(calls).toEqual([
        { where: { id: 'task-a' }, data: { position: 0 } },
        { where: { id: 'task-b' }, data: { position: 1 } },
        { where: { id: 'task-c' }, data: { position: 2 } },
      ]);
    });
  });
});
