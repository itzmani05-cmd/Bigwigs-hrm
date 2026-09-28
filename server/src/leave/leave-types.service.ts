import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import type { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';

@Injectable()
export class LeaveTypesService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.leaveType.findMany({ orderBy: { name: 'asc' } });
  }

  async get(id: string) {
    const leaveType = await this.prisma.leaveType.findUnique({ where: { id } });
    if (!leaveType) {
      throw new NotFoundException('Leave type not found');
    }
    return leaveType;
  }

  async create(dto: CreateLeaveTypeDto) {
    await this.assertCodeFree(dto.code);
    return this.prisma.leaveType.create({ data: dto });
  }

  async update(id: string, dto: UpdateLeaveTypeDto) {
    await this.get(id);
    if (dto.code) {
      await this.assertCodeFree(dto.code, id);
    }
    return this.prisma.leaveType.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.get(id);
    try {
      await this.prisma.leaveType.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'leave type');
    }
  }

  private async assertCodeFree(code: string, excludeId?: string) {
    const existing = await this.prisma.leaveType.findFirst({
      where: { code, id: excludeId ? { not: excludeId } : undefined },
    });
    if (existing) {
      throw new ConflictException('A leave type with this code already exists');
    }
  }
}
