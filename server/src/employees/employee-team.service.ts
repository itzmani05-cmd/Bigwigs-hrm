import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const ACTIVE_EMPLOYMENT = ['ACTIVE', 'ON_LEAVE'] as const;

const nameOf = (employee: {
  displayName: string | null;
  firstName: string;
  lastName: string | null;
}) =>
  employee.displayName ??
  [employee.firstName, employee.lastName].filter(Boolean).join(' ');

const PERSON = {
  id: true,
  firstName: true,
  lastName: true,
  displayName: true,
  designation: { select: { name: true } },
} as const;

/**
 * Read-only "who do I work with" view for one employee: their reporting
 * manager and the teams they are in, with each team's leader and members.
 */
@Injectable()
export class EmployeeTeamService {
  constructor(private readonly prisma: PrismaService) {}

  async get(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: {
        reportingManager: { select: PERSON },
        teamMemberships: {
          where: { isActive: true, team: { isActive: true } },
          orderBy: { joinedAt: 'asc' },
          select: {
            joinedAt: true,
            team: {
              select: {
                id: true,
                name: true,
                code: true,
                department: { select: { name: true } },
                teamLeader: { select: PERSON },
                members: {
                  where: {
                    isActive: true,
                    employee: {
                      employmentStatus: { in: [...ACTIVE_EMPLOYMENT] },
                    },
                  },
                  select: { employee: { select: PERSON } },
                },
              },
            },
          },
        },
      },
    });
    if (!employee) {
      throw new NotFoundException('Employee not found');
    }

    const person = (p: {
      id: string;
      firstName: string;
      lastName: string | null;
      displayName: string | null;
      designation: { name: string } | null;
    }) => ({
      id: p.id,
      name: nameOf(p),
      designation: p.designation?.name ?? null,
    });

    return {
      reportingManager: employee.reportingManager
        ? person(employee.reportingManager)
        : null,
      teams: employee.teamMemberships.map(({ joinedAt, team }) => ({
        id: team.id,
        name: team.name,
        code: team.code,
        department: team.department?.name ?? null,
        joinedAt,
        leader: team.teamLeader ? person(team.teamLeader) : null,
        members: team.members
          .map((member) => person(member.employee))
          .filter((member) => member.id !== employeeId)
          .sort((a, b) => a.name.localeCompare(b.name)),
      })),
    };
  }
}
