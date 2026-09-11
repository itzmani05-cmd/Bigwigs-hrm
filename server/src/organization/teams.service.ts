import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { AddTeamMemberDto } from './dto/add-team-member.dto';
import type { CreateTeamDto } from './dto/create-team.dto';
import type { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.team.findMany({
      include: { department: true, teamLeader: true },
      orderBy: { name: 'asc' },
    });
  }

  async get(id: string) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: {
        department: true,
        teamLeader: true,
        members: { include: { employee: true } },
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
    await this.get(id);
    await this.prisma.team.delete({ where: { id } });
  }

  async listMembers(teamId: string) {
    await this.get(teamId);
    return this.prisma.teamMember.findMany({
      where: { teamId, isActive: true },
      include: { employee: true },
    });
  }

  async addMember(teamId: string, dto: AddTeamMemberDto) {
    await this.get(teamId);

    const existing = await this.prisma.teamMember.findUnique({
      where: { teamId_employeeId: { teamId, employeeId: dto.employeeId } },
    });
    if (existing && existing.isActive) {
      throw new ConflictException('Employee is already a member of this team');
    }

    if (existing) {
      return this.prisma.teamMember.update({
        where: { id: existing.id },
        data: { isActive: true, joinedAt: new Date(), leftAt: null },
      });
    }

    return this.prisma.teamMember.create({
      data: { teamId, employeeId: dto.employeeId, joinedAt: new Date() },
    });
  }

  async removeMember(teamId: string, employeeId: string) {
    const existing = await this.prisma.teamMember.findUnique({
      where: { teamId_employeeId: { teamId, employeeId } },
    });
    if (!existing || !existing.isActive) {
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
