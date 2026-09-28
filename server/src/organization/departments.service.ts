import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { rethrowIfInUse } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateDepartmentDto } from './dto/create-department.dto';
import type { UpdateDepartmentDto } from './dto/update-department.dto';

@Injectable()
export class DepartmentsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.department.findMany({ orderBy: { name: 'asc' } });
  }

  async get(id: string) {
    const department = await this.prisma.department.findUnique({
      where: { id },
    });
    if (!department) {
      throw new NotFoundException('Department not found');
    }
    return department;
  }

  async create(dto: CreateDepartmentDto) {
    await this.assertCodeAndNameFree(dto.code, dto.name);
    return this.prisma.department.create({ data: dto });
  }

  async update(id: string, dto: UpdateDepartmentDto) {
    await this.get(id);
    if (dto.code || dto.name) {
      await this.assertCodeAndNameFree(dto.code, dto.name, id);
    }
    return this.prisma.department.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.get(id);
    try {
      await this.prisma.department.delete({ where: { id } });
    } catch (error) {
      rethrowIfInUse(error, 'department');
    }
  }

  private async assertCodeAndNameFree(
    code?: string,
    name?: string,
    excludeId?: string,
  ) {
    if (!code && !name) {
      return;
    }
    const existing = await this.prisma.department.findFirst({
      where: {
        id: excludeId ? { not: excludeId } : undefined,
        OR: [code ? { code } : undefined, name ? { name } : undefined].filter(
          Boolean,
        ) as object[],
      },
    });
    if (existing) {
      throw new ConflictException(
        'A department with this name or code already exists',
      );
    }
  }
}
