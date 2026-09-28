import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectAccessService } from './project-access.service';
import type { AddProjectMemberDto } from './dto/add-project-member.dto';
import type { UpdateProjectMemberDto } from './dto/update-project-member.dto';

const MEMBER_INCLUDE = {
  employee: {
    select: {
      id: true,
      employeeCode: true,
      firstName: true,
      lastName: true,
      displayName: true,
      profilePhotoUrl: true,
      designation: { select: { id: true, name: true } },
      department: { select: { id: true, name: true } },
      user: { select: { id: true, email: true } },
    },
  },
} as const;

@Injectable()
export class ProjectMembersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: ProjectAccessService,
  ) {}

  async list(projectId: string, userId: string) {
    await this.access.assertMember(projectId, userId);
    return this.prisma.projectMember.findMany({
      where: { projectId, isActive: true },
      include: MEMBER_INCLUDE,
      orderBy: { joinedAt: 'asc' },
    });
  }

  async add(projectId: string, dto: AddProjectMemberDto, userId: string) {
    await this.access.assertManager(projectId, userId);

    const employee = await this.prisma.employee.findUnique({
      where: { id: dto.employeeId },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const active = await this.prisma.projectMember.findFirst({
      where: { projectId, employeeId: dto.employeeId, isActive: true },
    });
    if (active) {
      throw new ConflictException('This employee is already a project member');
    }

    // Always insert a new row (rather than reactivating an old one) so each
    // join/leave stint is preserved as its own history row. A partial unique
    // index on (project_id, employee_id) WHERE is_active keeps at most one
    // active row per pair.
    return this.prisma.projectMember.create({
      data: {
        projectId,
        employeeId: dto.employeeId,
        role: dto.role ?? 'MEMBER',
        joinedAt: new Date(),
      },
      include: MEMBER_INCLUDE,
    });
  }

  async updateRole(
    projectId: string,
    memberId: string,
    dto: UpdateProjectMemberDto,
    userId: string,
  ) {
    await this.access.assertManager(projectId, userId);
    const member = await this.getOwned(projectId, memberId);

    if (member.role === 'OWNER' && dto.role !== 'OWNER') {
      const otherOwners = await this.prisma.projectMember.count({
        where: {
          projectId,
          role: 'OWNER',
          isActive: true,
          id: { not: memberId },
        },
      });
      if (otherOwners === 0) {
        throw new ConflictException('A project must have at least one owner');
      }
    }

    return this.prisma.projectMember.update({
      where: { id: memberId },
      data: { role: dto.role },
      include: MEMBER_INCLUDE,
    });
  }

  async remove(projectId: string, memberId: string, userId: string) {
    await this.access.assertManager(projectId, userId);
    const member = await this.getOwned(projectId, memberId);

    if (member.role === 'OWNER') {
      const otherOwners = await this.prisma.projectMember.count({
        where: {
          projectId,
          role: 'OWNER',
          isActive: true,
          id: { not: memberId },
        },
      });
      if (otherOwners === 0) {
        throw new ConflictException(
          'Cannot remove the last owner of a project',
        );
      }
    }

    await this.prisma.projectMember.update({
      where: { id: memberId },
      data: { isActive: false, leftAt: new Date() },
    });
  }

  private async getOwned(projectId: string, memberId: string) {
    const member = await this.prisma.projectMember.findUnique({
      where: { id: memberId },
    });
    if (!member || member.projectId !== projectId || !member.isActive) {
      throw new NotFoundException('Project member not found');
    }
    return member;
  }
}
