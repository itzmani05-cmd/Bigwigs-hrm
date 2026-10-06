import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { AddTeamMemberDto } from './dto/add-team-member.dto';
import type { CreateTeamDto } from './dto/create-team.dto';
import type { UpdateTeamDto } from './dto/update-team.dto';

const PERSON_SELECT = {
  id: true,
  employeeCode: true,
  firstName: true,
  lastName: true,
  displayName: true,
  profilePhotoUrl: true,
} as const;

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.team.findMany({
      include: {
        department: { select: { id: true, name: true } },
        teamLeader: { select: PERSON_SELECT },
        _count: { select: { members: { where: { isActive: true } } } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async get(id: string) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: {
        department: { select: { id: true, name: true } },
        teamLeader: { select: PERSON_SELECT },
        // Former members are kept as history rows; only show current ones.
        members: {
          where: { isActive: true },
          include: { employee: { select: PERSON_SELECT } },
          orderBy: { joinedAt: 'asc' },
        },
      },
    });
    if (!team) {
      throw new NotFoundException('Team not found');
    }
    return team;
  }

  async create(dto: CreateTeamDto) {
    await this.assertCodeFree(dto.code);
    return this.prisma.team.create({ data: dto });
  }

  async update(id: string, dto: UpdateTeamDto) {
    await this.get(id);
    if (dto.code) {
      await this.assertCodeFree(dto.code, id);
    }
    return this.prisma.team.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const team = await this.get(id);
    if (team.members.length > 0) {
      throw new ConflictException(
        'Remove the members from this team (or deactivate it) before deleting it',
      );
    }
    // Past-membership rows reference the team, so they go with it.
    await this.prisma.$transaction([
      this.prisma.teamMember.deleteMany({ where: { teamId: id } }),
      this.prisma.team.delete({ where: { id } }),
    ]);
  }

  async listMembers(teamId: string) {
    await this.get(teamId);
    return this.prisma.teamMember.findMany({
      where: { teamId, isActive: true },
      include: { employee: { select: PERSON_SELECT } },
    });
  }

  async addMember(teamId: string, dto: AddTeamMemberDto) {
    await this.get(teamId);
    const employee = await this.prisma.employee.findUnique({
      where: { id: dto.employeeId },
      select: { id: true },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const active = await this.prisma.teamMember.findFirst({
      where: { teamId, employeeId: dto.employeeId, isActive: true },
    });
    if (active) {
      throw new ConflictException('Employee is already a member of this team');
    }

    // Always insert a new row (rather than reactivating an old one) so each
    // join/leave stint is preserved as its own history row. A partial unique
    // index on (team_id, employee_id) WHERE is_active keeps at most one
    // active row per pair.
    return this.prisma.teamMember.create({
      data: { teamId, employeeId: dto.employeeId, joinedAt: new Date() },
    });
  }

  async removeMember(teamId: string, employeeId: string) {
    const existing = await this.prisma.teamMember.findFirst({
      where: { teamId, employeeId, isActive: true },
    });
    if (!existing) {
      throw new NotFoundException(
        'This employee is not an active member of the team',
      );
    }

    await this.prisma.teamMember.update({
      where: { id: existing.id },
      data: { isActive: false, leftAt: new Date() },
    });
  }

  private async assertCodeFree(code: string, excludeId?: string) {
    const existing = await this.prisma.team.findFirst({
      where: { code, id: excludeId ? { not: excludeId } : undefined },
    });
    if (existing) {
      throw new ConflictException('A team with this code already exists');
    }
  }
}
