import { BadRequestException, NotFoundException } from '@nestjs/common';
import { MAX_NOTES_PER_USER, StickyNotesService } from './sticky-notes.service';

describe('StickyNotesService', () => {
  const prisma = {
    stickyNote: {
      findMany: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      createMany: jest.fn(),
      updateMany: jest.fn(),
      deleteMany: jest.fn(),
      findUniqueOrThrow: jest.fn(),
    },
  };
  let service: StickyNotesService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new StickyNotesService(prisma as any);
  });

  it('lists only the caller’s notes, pinned first', async () => {
    prisma.stickyNote.findMany.mockResolvedValue([]);
    prisma.stickyNote.count.mockResolvedValue(2);

    const result = await service.list('user-1');

    expect(prisma.stickyNote.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { userId: 'user-1', isArchived: false },
        orderBy: [{ isPinned: 'desc' }, { updatedAt: 'desc' }],
      }),
    );
    expect(result.archivedCount).toBe(2);
  });

  it('cannot update or delete another user’s note', async () => {
    prisma.stickyNote.updateMany.mockResolvedValue({ count: 0 });
    prisma.stickyNote.deleteMany.mockResolvedValue({ count: 0 });

    await expect(
      service.update('user-1', 'note-of-user-2', { title: 'x' }),
    ).rejects.toBeInstanceOf(NotFoundException);
    await expect(
      service.remove('user-1', 'note-of-user-2'),
    ).rejects.toBeInstanceOf(NotFoundException);
    expect(prisma.stickyNote.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'note-of-user-2', userId: 'user-1' },
      }),
    );
  });

  it('enforces the per-user note limit', async () => {
    prisma.stickyNote.count.mockResolvedValue(MAX_NOTES_PER_USER);

    await expect(
      service.create('user-1', { title: 'One more' }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.stickyNote.create).not.toHaveBeenCalled();
  });

  it('imports browser notes for the caller', async () => {
    prisma.stickyNote.count.mockResolvedValue(0);
    prisma.stickyNote.createMany.mockResolvedValue({ count: 2 });

    const result = await service.import('user-1', {
      notes: [
        { title: 'A', body: 'a', color: 'BLUE', isPinned: true },
        { title: 'B', isArchived: true },
      ],
    });

    expect(result).toEqual({ imported: 2 });
    expect(prisma.stickyNote.createMany).toHaveBeenCalledWith({
      data: [
        expect.objectContaining({
          userId: 'user-1',
          title: 'A',
          isPinned: true,
        }),
        expect.objectContaining({
          userId: 'user-1',
          title: 'B',
          body: '',
          isArchived: true,
        }),
      ],
    });
  });
});
