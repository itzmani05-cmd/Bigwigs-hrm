import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { CreateProjectDto } from './dto/create-project.dto';
import type { QueryProjectsDto } from './dto/query-projects.dto';
import type { UpdateProjectDto } from './dto/update-project.dto';

const PROJECT_OWNER_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
} as const;

const PROJECT_INCLUDE = {
  owner: { select: PROJECT_OWNER_SELECT },
  _count: {
    select: { members: true, boards: true, tasks: true, targets: true },
  },
} as const;

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(query: QueryProjectsDto, userId: string) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const fullAccess = await this.access.hasFullAccess(userId);

    const where = {
      status: query.status,
      priority: query.priority,
      OR: query.search
        ? [
            { name: { contains: query.search, mode: 'insensitive' as const } },
            {
              projectCode: {
                contains: query.search,
                mode: 'insensitive' as const,
              },
            },
          ]
        : undefined,
      members: fullAccess
        ? undefined
        : {
            some: {
              employeeId: await this.access.requireEmployeeId(userId),
              isActive: true,
            },
          },
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.project.findMany({
        where,
        include: PROJECT_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.project.count({ where }),
    ]);

    return { items, total, page, limit };
  }

  async get(id: string, userId: string) {
    await this.access.assertMember(id, userId);

    const project = await this.prisma.project.findUnique({
      where: { id },
      include: PROJECT_INCLUDE,
    });
    if (!project) {
      throw new NotFoundException('Project not found');
    }

    const [totalTasks, completedTasks] = await Promise.all([
      this.prisma.task.count({ where: { projectId: id, isArchived: false } }),
      this.prisma.task.count({
        where: { projectId: id, isArchived: false, group: { isDone: true } },
      }),
    ]);

    return {
      ...project,
      taskProgress: {
        total: totalTasks,
        completed: completedTasks,
        percent:
          totalTasks === 0
            ? 0
            : Math.round((completedTasks / totalTasks) * 100),
      },
    };
  }

  async create(dto: CreateProjectDto, userId: string) {
    await this.assertCodeFree(dto.projectCode);

    const fullAccess = await this.access.hasFullAccess(userId);
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    const employeeId = employee?.id ?? null;

    if (!fullAccess && !employeeId) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          name: dto.name,
          description: dto.description,
          projectCode: dto.projectCode,
          status: dto.status,
          priority: dto.priority,
          startDate: dto.startDate ? new Date(dto.startDate) : undefined,
          endDate: dto.endDate ? new Date(dto.endDate) : undefined,
          ownerId: dto.ownerId ?? employeeId ?? undefined,
          createdBy: userId,
          updatedBy: userId,
        },
        include: PROJECT_INCLUDE,
      });

      // An elevated caller with no employee profile of their own can still
      // create the project, but has no employee identity to enroll as a member.
      if (employeeId) {
        await tx.projectMember.create({
          data: {
            projectId: project.id,
            employeeId,
            role: 'OWNER',
            joinedAt: new Date(),
          },
        });
      }

      return project;
    });
  }

  async update(id: string, dto: UpdateProjectDto, userId: string) {
    await this.access.assertManager(id, userId);
    if (dto.projectCode) {
      await this.assertCodeFree(dto.projectCode, id);
    }

    return this.prisma.project.update({
      where: { id },
      data: {
        name: dto.name,
        description: dto.description,
        projectCode: dto.projectCode,
        status: dto.status,
        priority: dto.priority,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        ownerId: dto.ownerId,
        isArchived: dto.isArchived,
        updatedBy: userId,
      },
      include: PROJECT_INCLUDE,
    });
  }

  async remove(id: string, userId: string) {
    await this.access.assertRole(id, userId, ['OWNER']);
    await this.prisma.project.delete({ where: { id } });
  }

  private async assertCodeFree(projectCode: string, excludeId?: string) {
    const existing = await this.prisma.project.findFirst({
      where: { projectCode, id: excludeId ? { not: excludeId } : undefined },
    });
    if (existing) {
      throw new ConflictException('A project with this code already exists');
    }
  }
}
