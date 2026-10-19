import { BoardsService } from './boards.service';

describe('BoardsService.getOrCreateTaskBoard', () => {
  const tx = {
    $executeRaw: jest.fn(),
    board: { findFirst: jest.fn(), create: jest.fn() },
    boardGroup: { createMany: jest.fn() },
  };
  const prisma = {
    $transaction: jest.fn((fn: (client: typeof tx) => unknown) => fn(tx)),
    board: {
      findUnique: jest.fn().mockResolvedValue({ id: 'board-1', groups: [] }),
    },
  } as any;
  const access = {
    assertMember: jest.fn().mockResolvedValue({ employeeId: 'emp-1' }),
    projectIdForBoard: jest.fn().mockResolvedValue('p1'),
  } as any;

  let service: BoardsService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new BoardsService(prisma, access);
  });

  it("returns the project's existing first board without creating one", async () => {
    tx.board.findFirst.mockResolvedValue({ id: 'board-1' });

    const board = await service.getOrCreateTaskBoard('p1', 'u1');

    expect(access.assertMember).toHaveBeenCalledWith('p1', 'u1');
    expect(tx.board.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { projectId: 'p1', isArchived: false },
        orderBy: { position: 'asc' },
      }),
    );
    expect(tx.board.create).not.toHaveBeenCalled();
    expect(board.id).toBe('board-1');
  });

  it('creates a default board with the default columns when the project has none', async () => {
    tx.board.findFirst.mockResolvedValue(null);
    tx.board.create.mockResolvedValue({ id: 'board-1' });

    await service.getOrCreateTaskBoard('p1', 'u1');

    expect(tx.$executeRaw).toHaveBeenCalled();
    expect(tx.board.create).toHaveBeenCalledWith({
      data: { projectId: 'p1', name: 'Tasks', position: 0, createdBy: 'u1' },
    });
    const groups = tx.boardGroup.createMany.mock.calls[0][0].data;
    expect(groups.map((group: { name: string }) => group.name)).toEqual([
      'To Do',
      'In Progress',
      'Review',
      'Done',
    ]);
    expect(
      groups.every((group: { boardId: string }) => group.boardId === 'board-1'),
    ).toBe(true);
  });

  it('rejects non-members before touching boards', async () => {
    access.assertMember.mockRejectedValueOnce(new Error('Forbidden'));

    await expect(service.getOrCreateTaskBoard('p1', 'u1')).rejects.toThrow(
      'Forbidden',
    );
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });
});
