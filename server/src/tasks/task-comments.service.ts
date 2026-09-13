import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from '../projects/project-access.service';
import { RbacService } from '../rbac/rbac.service';
import type { CreateTaskCommentDto } from './dto/create-task-comment.dto';
import type { UpdateTaskCommentDto } from './dto/update-task-comment.dto';

const COMMENT_INCLUDE = {
  author: {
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
export class TaskCommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
    private readonly rbacService: RbacService,
  ) {}

  async list(taskId: string, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    await this.access.assertMember(projectId, userId);
    return this.prisma.taskComment.findMany({
      where: { taskId },
      include: COMMENT_INCLUDE,
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(taskId: string, dto: CreateTaskCommentDto, userId: string) {
    const projectId = await this.access.projectIdForTask(taskId);
    const { employeeId } = await this.access.assertMember(projectId, userId);
    const authorId =
      employeeId ?? (await this.access.requireEmployeeId(userId));

    return this.prisma.taskComment.create({
      data: { taskId, authorId, content: dto.content },
      include: COMMENT_INCLUDE,
    });
  }

  async update(commentId: string, dto: UpdateTaskCommentDto, userId: string) {
    const comment = await this.getComment(commentId);
    const projectId = await this.access.projectIdForComment(commentId);
    const { employeeId } = await this.access.assertMember(projectId, userId);
    // A fully-elevated caller (e.g. projects:read-all) gets employeeId: null from
    // assertMember since it bypasses per-project membership; resolve their real
    // employee id here so authorship can still be checked correctly.
    const effectiveEmployeeId =
      employeeId ?? (await this.access.requireEmployeeId(userId));

    if (comment.authorId !== effectiveEmployeeId) {
      throw new ForbiddenException('You can only edit your own comments');
    }

    return this.prisma.taskComment.update({
      where: { id: commentId },
      data: { content: dto.content },
      include: COMMENT_INCLUDE,
    });
  }

  async remove(commentId: string, userId: string) {
    const comment = await this.getComment(commentId);
    const projectId = await this.access.projectIdForComment(commentId);
    const { employeeId } = await this.access.assertMember(projectId, userId);
    const effectiveEmployeeId =
      employeeId ?? (await this.findEmployeeId(userId));

    if (comment.authorId !== effectiveEmployeeId) {
      const permissions = await this.rbacService.getUserPermissionKeys(userId);
      const canModerate =
        permissions.has('task-comments:moderate') ||
        (await this.access.assertManager(projectId, userId).then(
          () => true,
          () => false,
        ));
      if (!canModerate) {
        throw new ForbiddenException('You can only delete your own comments');
      }
    }

    await this.prisma.taskComment.delete({ where: { id: commentId } });
  }

  private async findEmployeeId(userId: string): Promise<string | null> {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    return employee?.id ?? null;
  }

  private async getComment(commentId: string) {
    const comment = await this.prisma.taskComment.findUnique({
      where: { id: commentId },
    });
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment;
  }
}
