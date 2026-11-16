import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateDesignationDto } from './dto/create-designation.dto';
import type { UpdateDesignationDto } from './dto/update-designation.dto';

@Injectable()
export class DesignationsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.designation.findMany({ orderBy: { name: 'asc' } });
  }

  async get(id: string) {
    const designation = await this.prisma.designation.findUnique({
      where: { id },
    });
    if (!designation) {
      throw new NotFoundException('Designation not found');
    }
    return designation;
  }

  async create(dto: CreateDesignationDto) {
    await this.assertCodeFree(dto.code);
    return this.prisma.designation.create({ data: dto });
  }

  async update(id: string, dto: UpdateDesignationDto) {
    await this.get(id);
    if (dto.code) {
      await this.assertCodeFree(dto.code, id);
    }
    return this.prisma.designation.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.get(id);
    // ON DELETE SET NULL would silently strip the designation from everyone who holds it.
    const holders = await this.prisma.employee.count({
      where: { designationId: id },
    });
    if (holders > 0) {
      throw new ConflictException(
        'This designation is still in use. Deactivate it instead of deleting it.',
      );
    }
    try {
      await this.prisma.designation.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'designation');
    }
  }

  private async assertCodeFree(code: string, excludeId?: string) {
    const existing = await this.prisma.designation.findFirst({
      where: { code, id: excludeId ? { not: excludeId } : undefined },
    });
    if (existing) {
      throw new ConflictException(
        'A designation with this code already exists',
      );
    }
  }
}
