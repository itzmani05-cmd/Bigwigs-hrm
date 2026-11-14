import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/**
 * Complete project history for one employee: every stint on every project,
 * current and past. `ProjectMember` keeps one row per join/leave stint, so
 * someone who left and was re-added shows up as two entries.
 */
@Injectable()
export class EmployeeProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async get(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const [stints, tasks] = await Promise.all([
      this.prisma.projectMember.findMany({
        where: { employeeId },
        orderBy: [{ isActive: 'desc' }, { joinedAt: 'desc' }],
        select: {
          id: true,
          role: true,
          joinedAt: true,
          leftAt: true,
          isActive: true,
          project: {
            select: {
              id: true,
              name: true,
              projectCode: true,
              status: true,
              priority: true,
              isArchived: true,
              startDate: true,
              endDate: true,
              client: { select: { name: true } },
            },
          },
        },
      }),
      this.prisma.task.findMany({
        where: { assignees: { some: { employeeId } } },
        select: {
          completedAt: true,
          group: { select: { board: { select: { projectId: true } } } },
        },
      }),
    ]);

    const taskStats = new Map<
      string,
      { assigned: number; completed: number }
    >();
    for (const task of tasks) {
      const projectId = task.group.board.projectId;
      const stats = taskStats.get(projectId) ?? { assigned: 0, completed: 0 };
      stats.assigned += 1;
      if (task.completedAt) stats.completed += 1;
      taskStats.set(projectId, stats);
    }

    const items = stints.map((stint) => ({
      id: stint.id,
      role: stint.role,
      joinedAt: stint.joinedAt,
      leftAt: stint.leftAt,
      isActive: stint.isActive,
      project: stint.project,
      tasks: taskStats.get(stint.project.id) ?? { assigned: 0, completed: 0 },
    }));

    return {
      summary: {
        total: new Set(stints.map((stint) => stint.project.id)).size,
        active: stints.filter((stint) => stint.isActive).length,
        past: stints.filter((stint) => !stint.isActive).length,
      },
      items,
    };
  }
}
