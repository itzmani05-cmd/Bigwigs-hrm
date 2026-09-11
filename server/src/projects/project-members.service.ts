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

    const existing = await this.prisma.projectMember.findUnique({
      where: {
        projectId_employeeId: { projectId, employeeId: dto.employeeId },
      },
    });
    if (existing && existing.isActive) {
      throw new ConflictException('This employee is already a project member');
    }

    if (existing) {
      return this.prisma.projectMember.update({
        where: { id: existing.id },
        data: {
          isActive: true,
          role: dto.role ?? existing.role,
          joinedAt: new Date(),
          leftAt: null,
        },
        include: MEMBER_INCLUDE,
      });
    }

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
