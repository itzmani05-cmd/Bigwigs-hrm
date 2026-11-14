import { ConflictException, NotFoundException } from '@nestjs/common';
import { TeamsService } from './teams.service';

describe('TeamsService', () => {
  const prisma = {
    team: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      delete: jest.fn().mockReturnValue('team.delete'),
    },
    teamMember: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn().mockReturnValue('teamMember.deleteMany'),
    },
    employee: { findUnique: jest.fn() },
    $transaction: jest.fn(),
  };

  const team = (members: unknown[] = []) => ({
    id: 'team-1',
    name: 'Platform',
    members,
  });

  let service: TeamsService;
  beforeEach(() => {
    jest.clearAllMocks();
    service = new TeamsService(prisma as any);
  });

  it('lists teams with a count of current members only', async () => {
    prisma.team.findMany.mockResolvedValue([]);

    await service.list();

    const args = prisma.team.findMany.mock.calls[0][0];
    expect(args.include._count).toEqual({
      select: { members: { where: { isActive: true } } },
    });
  });

  it('lists only teams the person leads or belongs to when given a user', async () => {
    prisma.employee.findUnique.mockResolvedValue({ id: 'emp-1' });
    prisma.team.findMany.mockResolvedValue([]);

    await service.list('user-1');

    expect(prisma.team.findMany.mock.calls[0][0].where).toEqual({
      OR: [
        { teamLeaderId: 'emp-1' },
        { members: { some: { employeeId: 'emp-1', isActive: true } } },
      ],
    });
  });

  it('lists no teams for a user without an employee record', async () => {
    prisma.employee.findUnique.mockResolvedValue(null);
    prisma.team.findMany.mockResolvedValue([]);

    await service.list('user-1');

    expect(prisma.team.findMany.mock.calls[0][0].where).toEqual({
      id: { in: [] },
    });
  });

  it('shows only current members on a team', async () => {
    prisma.team.findUnique.mockResolvedValue(team());

    await service.get('team-1');

    const args = prisma.team.findUnique.mock.calls[0][0];
    expect(args.include.members.where).toEqual({ isActive: true });
  });

  describe('addMember', () => {
    beforeEach(() => prisma.team.findUnique.mockResolvedValue(team()));

    it('404s for an unknown employee instead of failing on the foreign key', async () => {
      prisma.employee.findUnique.mockResolvedValue(null);

      await expect(
        service.addMember('team-1', { employeeId: 'nope' }),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(prisma.teamMember.create).not.toHaveBeenCalled();
    });

    it('refuses someone who is already a member', async () => {
      prisma.employee.findUnique.mockResolvedValue({ id: 'emp-1' });
      prisma.teamMember.findFirst.mockResolvedValue({ id: 'tm-1' });

      await expect(
        service.addMember('team-1', { employeeId: 'emp-1' }),
      ).rejects.toBeInstanceOf(ConflictException);
    });

    it('adds a new membership row', async () => {
      prisma.employee.findUnique.mockResolvedValue({ id: 'emp-1' });
      prisma.teamMember.findFirst.mockResolvedValue(null);

      await service.addMember('team-1', { employeeId: 'emp-1' });

      expect(prisma.teamMember.create.mock.calls[0][0].data).toMatchObject({
        teamId: 'team-1',
        employeeId: 'emp-1',
      });
    });
  });

  it('ends a membership instead of deleting it, keeping history', async () => {
    prisma.teamMember.findFirst.mockResolvedValue({ id: 'tm-1' });

    await service.removeMember('team-1', 'emp-1');

    expect(prisma.teamMember.update.mock.calls[0][0]).toMatchObject({
      where: { id: 'tm-1' },
      data: { isActive: false },
    });
  });
});
