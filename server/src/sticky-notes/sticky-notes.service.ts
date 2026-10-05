import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateStickyNoteDto,
  ImportStickyNotesDto,
  UpdateStickyNoteDto,
} from './dto/sticky-notes.dto';

export const MAX_NOTES_PER_USER = 200;

const NOTE_SELECT = {
  id: true,
  title: true,
  body: true,
  color: true,
  isPinned: true,
  isArchived: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class StickyNotesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string, archived = false) {
    const [notes, archivedCount] = await Promise.all([
      this.prisma.stickyNote.findMany({
        where: { userId, isArchived: archived },
        orderBy: [{ isPinned: 'desc' }, { updatedAt: 'desc' }],
        select: NOTE_SELECT,
      }),
      this.prisma.stickyNote.count({ where: { userId, isArchived: true } }),
    ]);
    return { notes, archivedCount };
  }

  async create(userId: string, dto: CreateStickyNoteDto) {
    await this.assertCapacity(userId, 1);
    return this.prisma.stickyNote.create({
      data: { ...dto, userId },
      select: NOTE_SELECT,
    });
  }

  async update(userId: string, id: string, dto: UpdateStickyNoteDto) {
    const { count } = await this.prisma.stickyNote.updateMany({
      where: { id, userId },
      data: dto,
    });
    if (count === 0) throw new NotFoundException('Note not found');
    return this.prisma.stickyNote.findUniqueOrThrow({
      where: { id },
      select: NOTE_SELECT,
    });
  }

  async remove(userId: string, id: string) {
    const { count } = await this.prisma.stickyNote.deleteMany({
      where: { id, userId },
    });
    if (count === 0) throw new NotFoundException('Note not found');
  }

  async import(userId: string, dto: ImportStickyNotesDto) {
    if (dto.notes.length === 0) return { imported: 0 };
    await this.assertCapacity(userId, dto.notes.length);
    const { count } = await this.prisma.stickyNote.createMany({
      data: dto.notes.map((note) => ({
        userId,
        title: note.title,
        body: note.body ?? '',
        color: note.color,
        isPinned: note.isPinned ?? false,
        isArchived: note.isArchived ?? false,
      })),
    });
    return { imported: count };
  }

  private async assertCapacity(userId: string, adding: number) {
    const existing = await this.prisma.stickyNote.count({ where: { userId } });
    if (existing + adding > MAX_NOTES_PER_USER) {
      throw new BadRequestException(
        `You can keep at most ${MAX_NOTES_PER_USER} notes. Delete some archived notes first.`,
      );
    }
  }
}
