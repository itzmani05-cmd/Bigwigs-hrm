import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { CreateProjectTargetDto } from './dto/create-project-target.dto';
import type { UpdateProjectTargetDto } from './dto/update-project-target.dto';

const toDecimal = (value: number) => new Prisma.Decimal(value);

const withPercent = <
  T extends { targetValue: Prisma.Decimal; currentValue: Prisma.Decimal },
>(
  target: T,
) => {
  const targetValue = target.targetValue.toNumber();
  const currentValue = target.currentValue.toNumber();
  const percent =
    targetValue <= 0
      ? 0
      : Math.min(100, Math.round((currentValue / targetValue) * 100));
  // Prisma Decimal serializes to a string over JSON — convert to plain numbers for the API response.
  return { ...target, targetValue, currentValue, percentComplete: percent };
};

@Injectable()
export class ProjectTargetsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(projectId: string, userId: string) {
    await this.access.assertMember(projectId, userId);
    const targets = await this.prisma.projectTarget.findMany({
      where: { projectId },
      orderBy: { createdAt: 'asc' },
    });
    return targets.map(withPercent);
  }

  async create(projectId: string, dto: CreateProjectTargetDto, userId: string) {
    await this.access.assertManager(projectId, userId);

    if (dto.currentValue !== undefined && dto.currentValue > dto.targetValue) {
      throw new BadRequestException(
        'Current value cannot exceed the target value',
      );
    }

    const target = await this.prisma.projectTarget.create({
      data: {
        projectId,
        title: dto.title,
        description: dto.description,
        targetValue: toDecimal(dto.targetValue),
        currentValue: toDecimal(dto.currentValue ?? 0),
        unit: dto.unit,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        status: dto.status,
        createdBy: userId,
      },
    });
    return withPercent(target);
  }

  async update(
    projectId: string,
    targetId: string,
    dto: UpdateProjectTargetDto,
    userId: string,
  ) {
    await this.access.assertManager(projectId, userId);
    const existing = await this.getOwned(projectId, targetId);

    const nextTargetValue = dto.targetValue ?? existing.targetValue.toNumber();
    const nextCurrentValue =
      dto.currentValue ?? existing.currentValue.toNumber();
    if (nextCurrentValue > nextTargetValue) {
      throw new BadRequestException(
        'Current value cannot exceed the target value',
      );
    }
    if (nextTargetValue <= 0) {
      throw new BadRequestException('Target value must be greater than zero');
    }

    const status =
      dto.status ??
      (nextCurrentValue >= nextTargetValue ? 'COMPLETED' : existing.status);

    const target = await this.prisma.projectTarget.update({
      where: { id: targetId },
      data: {
        title: dto.title,
        description: dto.description,
        targetValue:
          dto.targetValue !== undefined
            ? toDecimal(dto.targetValue)
            : undefined,
        currentValue:
          dto.currentValue !== undefined
            ? toDecimal(dto.currentValue)
            : undefined,
        unit: dto.unit,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        status,
      },
    });
    return withPercent(target);
  }

  async remove(projectId: string, targetId: string, userId: string) {
    await this.access.assertManager(projectId, userId);
    await this.getOwned(projectId, targetId);
    await this.prisma.projectTarget.delete({ where: { id: targetId } });
  }

  private async getOwned(projectId: string, targetId: string) {
    const target = await this.prisma.projectTarget.findUnique({
      where: { id: targetId },
    });
    if (!target || target.projectId !== projectId) {
      throw new NotFoundException('Project target not found');
    }
    return target;
  }
}
