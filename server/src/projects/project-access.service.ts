import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';

const PROJECT_READ_ALL_PERMISSION = 'projects:read-all';

interface AccessResult {
  employeeId: string | null;
  isElevated: boolean;
}

@Injectable()
export class ProjectAccessService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rbacService: RbacService,
  ) {}

  async requireEmployeeId(userId: string): Promise<string> {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }
    return employee.id;
  }

  async hasFullAccess(userId: string): Promise<boolean> {
    const keys = await this.rbacService.getUserPermissionKeys(userId);
    return keys.has(PROJECT_READ_ALL_PERMISSION);
  }

  private async getMembership(projectId: string, employeeId: string) {
    return this.prisma.projectMember.findFirst({
      where: { projectId, employeeId, isActive: true },
    });
  }

  private async assertProjectExists(projectId: string) {
    const exists = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!exists) {
      throw new NotFoundException('Project not found');
    }
  }

  /** Any active member, or a caller holding the read-all bypass permission. */
  async assertMember(projectId: string, userId: string): Promise<AccessResult> {
    const fullAccess = await this.hasFullAccess(userId);
    if (fullAccess) {
      await this.assertProjectExists(projectId);
      return { employeeId: null, isElevated: true };
    }

    const employeeId = await this.requireEmployeeId(userId);
    const membership = await this.getMembership(projectId, employeeId);
    if (!membership || !membership.isActive) {
      throw new ForbiddenException('You are not a member of this project');
    }
    return { employeeId, isElevated: false };
  }

  /**
   * Anyone who may change project content (tasks, comments, assignees,
   * attachments): OWNER, MANAGER or MEMBER. VIEWERs "follow along, read-only".
   */
  async assertWriter(projectId: string, userId: string): Promise<AccessResult> {
    const fullAccess = await this.hasFullAccess(userId);
    if (fullAccess) {
      await this.assertProjectExists(projectId);
      return { employeeId: null, isElevated: true };
    }
    const employeeId = await this.requireEmployeeId(userId);
    const membership = await this.getMembership(projectId, employeeId);
    if (!membership || !membership.isActive) {
      throw new ForbiddenException('You are not a member of this project');
    }
    if (membership.role === 'VIEWER') {
      throw new ForbiddenException(
        'Viewers have read-only access to this project',
      );
    }
    return { employeeId, isElevated: false };
  }

  /** Only OWNER/MANAGER-level members (or the read-all bypass) may proceed. */
  async assertManager(
    projectId: string,
    userId: string,
  ): Promise<AccessResult> {
    return this.assertRole(projectId, userId, ['OWNER', 'MANAGER']);
  }

  async assertRole(
    projectId: string,
    userId: string,
    roles: string[],
  ): Promise<AccessResult> {
    const fullAccess = await this.hasFullAccess(userId);
    if (fullAccess) {
      await this.assertProjectExists(projectId);
      return { employeeId: null, isElevated: true };
    }

    const employeeId = await this.requireEmployeeId(userId);
    const membership = await this.getMembership(projectId, employeeId);
    if (
      !membership ||
      !membership.isActive ||
      !roles.includes(membership.role)
    ) {
      throw new ForbiddenException(
        'You do not have the required project role for this action',
      );
    }
    return { employeeId, isElevated: false };
  }

  async projectIdForBoard(boardId: string): Promise<string> {
    const board = await this.prisma.board.findUnique({
      where: { id: boardId },
      select: { projectId: true },
    });
    if (!board) {
      throw new NotFoundException('Board not found');
    }
    return board.projectId;
  }

  async projectIdForGroup(
    groupId: string,
  ): Promise<{ projectId: string; boardId: string }> {
    const group = await this.prisma.boardGroup.findUnique({
      where: { id: groupId },
      select: { boardId: true, board: { select: { projectId: true } } },
    });
    if (!group) {
      throw new NotFoundException('Board group not found');
    }
    return { projectId: group.board.projectId, boardId: group.boardId };
  }

  async projectIdForTask(taskId: string): Promise<string> {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      select: { group: { select: { board: { select: { projectId: true } } } } },
    });
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task.group.board.projectId;
  }

  async projectIdForComment(commentId: string): Promise<string> {
    const comment = await this.prisma.taskComment.findUnique({
      where: { id: commentId },
      select: {
        task: {
          select: {
            group: { select: { board: { select: { projectId: true } } } },
          },
        },
      },
    });
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    return comment.task.group.board.projectId;
  }

  async projectIdForAttachment(attachmentId: string): Promise<string> {
    const attachment = await this.prisma.taskAttachment.findUnique({
      where: { id: attachmentId },
      select: {
        task: {
          select: {
            group: { select: { board: { select: { projectId: true } } } },
          },
        },
      },
    });
    if (!attachment) {
      throw new NotFoundException('Attachment not found');
    }
    return attachment.task.group.board.projectId;
  }
}
