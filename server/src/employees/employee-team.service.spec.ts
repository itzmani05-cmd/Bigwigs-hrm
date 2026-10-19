import { NotFoundException } from '@nestjs/common';
import { EmployeeTeamService } from './employee-team.service';

const person = (id: string, firstName: string) => ({
  id,
  firstName,
  lastName: null,
  displayName: null,
  designation: { name: 'Engineer' },
});

describe('EmployeeTeamService', () => {
  const findUnique = jest.fn();
  const service = new EmployeeTeamService({
    employee: { findUnique },
  } as never);

  it('lists the manager and teammates, leaving the employee out of the members', async () => {
    findUnique.mockResolvedValue({
      reportingManager: person('mgr', 'Maya'),
      teamMemberships: [
        {
          joinedAt: new Date('2026-10-01'),
          team: {
            id: 't1',
            name: 'Platform',
            code: 'PLAT',
            department: { name: 'Engineering' },
            teamLeader: person('lead', 'Liam'),
            members: [
              { employee: person('me', 'Koki') },
              { employee: person('b', 'Zed') },
              { employee: person('a', 'Ann') },
            ],
          },
        },
      ],
    });

    const result = await service.get('me');

    expect(result.reportingManager).toMatchObject({ id: 'mgr', name: 'Maya' });
    expect(result.teams).toHaveLength(1);
    expect(result.teams[0].leader).toMatchObject({ name: 'Liam' });
    expect(result.teams[0].members.map((m) => m.name)).toEqual(['Ann', 'Zed']);
  });

  it('returns empty results for someone with no team or manager', async () => {
    findUnique.mockResolvedValue({
      reportingManager: null,
      teamMemberships: [],
    });
    expect(await service.get('me')).toEqual({
      reportingManager: null,
      teams: [],
    });
  });

  it('404s for an unknown employee', async () => {
    findUnique.mockResolvedValue(null);
    await expect(service.get('nope')).rejects.toBeInstanceOf(NotFoundException);
  });
});
