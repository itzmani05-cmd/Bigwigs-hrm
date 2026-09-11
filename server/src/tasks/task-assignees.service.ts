import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import type { AddTaskAssigneeDto } from './dto/add-task-assignee.dto';

const ASSIGNEE_INCLUDE = {
  employee: {
    select: {
      id: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
      profilePhotoUrl: true,
    },
  },
} as const;

@Injectable()
export class TaskAssigneesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(taskId: string, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertMember(projectId, userId);
    return this.prisma.taskAssignee.findMany({
      where: { taskId },
      include: ASSIGNEE_INCLUDE,
      orderBy: { assignedAt: 'asc' },
    });
  }

  async add(taskId: string, dto: AddTaskAssigneeDto, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertMember(projectId, userId);

    const membership = await this.prisma.projectMember.findUnique({
      where: {
        projectId_employeeId: { projectId, employeeId: dto.employeeId },
      },
    });
    if (!membership || !membership.isActive) {
      throw new NotFoundException(
        'Only active project members can be assigned to tasks',
      );
    }

    const existing = await this.prisma.taskAssignee.findUnique({
      where: { taskId_employeeId: { taskId, employeeId: dto.employeeId } },
    });
    if (existing) {
      throw new ConflictException(
        'This employee is already assigned to the task',
      );
    }

    return this.prisma.taskAssignee.create({
      data: { taskId, employeeId: dto.employeeId, assignedBy: userId },
      include: ASSIGNEE_INCLUDE,
    });
  }

  async remove(taskId: string, employeeId: string, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertMember(projectId, userId);

    const existing = await this.prisma.taskAssignee.findUnique({
      where: { taskId_employeeId: { taskId, employeeId } },
    });
    if (!existing) {
      throw new NotFoundException('This employee is not assigned to the task');
    }

    await this.prisma.taskAssignee.delete({ where: { id: existing.id } });
  }
}
