import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateShiftDto } from './dto/create-shift.dto';
import type { UpdateShiftDto } from './dto/update-shift.dto';

@Injectable()
export class ShiftsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.shift.findMany({ orderBy: { name: 'asc' } });
  }

  async get(id: string) {
    const shift = await this.prisma.shift.findUnique({ where: { id } });
    if (!shift) {
      throw new NotFoundException('Shift not found');
    }
    return shift;
  }

  async create(dto: CreateShiftDto) {
    await this.assertCodeFree(dto.code);
    return this.prisma.shift.create({
      data: {
        ...dto,
        startTime: this.toTime(dto.startTime),
        endTime: this.toTime(dto.endTime),
      },
    });
  }

  async update(id: string, dto: UpdateShiftDto) {
    await this.get(id);
    if (dto.code) {
      await this.assertCodeFree(dto.code, id);
    }
    return this.prisma.shift.update({
      where: { id },
      data: {
        ...dto,
        startTime: dto.startTime ? this.toTime(dto.startTime) : undefined,
        endTime: dto.endTime ? this.toTime(dto.endTime) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.get(id);
    try {
      await this.prisma.shift.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'shift');
    }
  }

  private toTime(value: string): Date {
    return new Date(`1970-01-01T${value}:00.000Z`);
  }

  private async assertCodeFree(code: string, excludeId?: string) {
    const existing = await this.prisma.shift.findFirst({
      where: { code, id: excludeId ? { not: excludeId } : undefined },
    });
    if (existing) {
      throw new ConflictException('A shift with this code already exists');
    }
  }
}
