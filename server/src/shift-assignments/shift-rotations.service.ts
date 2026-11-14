import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type {
  CreateRotationDto,
  UpdateRotationDto,
} from './dto/shift-planner.dto';

const INCLUDE = {
  weeks: {
    orderBy: { weekIndex: 'asc' },
    include: {
      shift: {
        select: {
          id: true,
          name: true,
          code: true,
          startTime: true,
          endTime: true,
        },
      },
    },
  },
} satisfies Prisma.ShiftRotationInclude;

@Injectable()
export class ShiftRotationsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.shiftRotation.findMany({
      orderBy: { name: 'asc' },
      include: INCLUDE,
    });
  }

  async create(dto: CreateRotationDto, actorId: string) {
    await this.assertShifts(dto.shiftIds);
    try {
      return await this.prisma.shiftRotation.create({
        data: {
          name: dto.name.trim(),
          description: dto.description?.trim() || null,
          createdBy: actorId,
          weeks: {
            create: dto.shiftIds.map((shiftId, weekIndex) => ({
              shiftId,
              weekIndex,
            })),
          },
        },
        include: INCLUDE,
      });
    } catch (error) {
      this.rethrowDuplicate(error);
    }
  }

  async update(id: string, dto: UpdateRotationDto) {
    await this.get(id);
    if (dto.shiftIds) await this.assertShifts(dto.shiftIds);
    try {
      return await this.prisma.$transaction(async (tx) => {
        if (dto.shiftIds) {
          await tx.shiftRotationWeek.deleteMany({ where: { rotationId: id } });
          await tx.shiftRotationWeek.createMany({
            data: dto.shiftIds.map((shiftId, weekIndex) => ({
              rotationId: id,
              shiftId,
              weekIndex,
            })),
          });
        }
        return tx.shiftRotation.update({
          where: { id },
          data: {
            name: dto.name?.trim(),
            description: dto.description?.trim(),
            isActive: dto.isActive,
          },
          include: INCLUDE,
        });
      });
    } catch (error) {
      this.rethrowDuplicate(error);
    }
  }

  async remove(id: string) {
    await this.get(id);
    await this.prisma.shiftRotation.delete({ where: { id } });
  }

  private async get(id: string) {
    const rotation = await this.prisma.shiftRotation.findUnique({
      where: { id },
    });
    if (!rotation) throw new NotFoundException('Rotation not found');
    return rotation;
  }

  private async assertShifts(shiftIds: string[]) {
    const unique = [...new Set(shiftIds)];
    const found = await this.prisma.shift.findMany({
      where: { id: { in: unique }, isActive: true },
      select: { id: true },
    });
    if (found.length !== unique.length) {
      throw new BadRequestException(
        'Every week must use an existing, active shift',
      );
    }
  }

  private rethrowDuplicate(error: unknown): never {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new ConflictException('A rotation with this name already exists');
    }
    throw error;
  }
}
