import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { ProjectTargetsService } from './project-targets.service';

describe('ProjectTargetsService', () => {
  const create = jest.fn();
  const update = jest.fn();
  const remove = jest.fn();
  const findUnique = jest.fn();
  const findMany = jest.fn();

  const prisma = {
    projectTarget: { create, update, delete: remove, findUnique, findMany },
  } as any;

  const access = {
    assertMember: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
    assertManager: jest
      .fn()
      .mockResolvedValue({ employeeId: 'emp-1', isElevated: false }),
  } as any;

  let service: ProjectTargetsService;

  beforeEach(() => {
    jest.clearAllMocks();
    access.assertMember.mockResolvedValue({
      employeeId: 'emp-1',
      isElevated: false,
    });
    access.assertManager.mockResolvedValue({
      employeeId: 'emp-1',
      isElevated: false,
    });
    service = new ProjectTargetsService(prisma, access);
  });

  it('computes completion percentage as currentValue / targetValue * 100, rounded', async () => {
    create.mockResolvedValue({
      id: 't1',
      projectId: 'p1',
      targetValue: new Prisma.Decimal(40),
      currentValue: new Prisma.Decimal(30),
      status: 'IN_PROGRESS',
    });

    const target = await service.create(
      'p1',
      { title: 'x', targetValue: 40, currentValue: 30 },
      'user-1',
    );

    expect(target.percentComplete).toBe(75);
    expect(target.targetValue).toBe(40);
    expect(target.currentValue).toBe(30);
  });

  it('caps completion percentage at 100 even if currentValue somehow exceeds targetValue', async () => {
    create.mockResolvedValue({
      id: 't1',
      projectId: 'p1',
      targetValue: new Prisma.Decimal(10),
      currentValue: new Prisma.Decimal(10),
      status: 'IN_PROGRESS',
    });

    const target = await service.create(
      'p1',
      { title: 'x', targetValue: 10 },
      'user-1',
    );
    expect(target.percentComplete).toBe(100);
  });

  it('rejects creating a target whose currentValue exceeds its targetValue', async () => {
    await expect(
      service.create(
        'p1',
        { title: 'x', targetValue: 10, currentValue: 20 } as any,
        'user-1',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(create).not.toHaveBeenCalled();
  });

  it('rejects updating currentValue past the existing targetValue', async () => {
    findUnique.mockResolvedValue({
      id: 't1',
      projectId: 'p1',
      targetValue: new Prisma.Decimal(10),
      currentValue: new Prisma.Decimal(5),
      status: 'IN_PROGRESS',
    });

    await expect(
      service.update('p1', 't1', { currentValue: 999 } as any, 'user-1'),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(update).not.toHaveBeenCalled();
  });

  it('rejects a non-positive targetValue on update', async () => {
    findUnique.mockResolvedValue({
      id: 't1',
      projectId: 'p1',
      targetValue: new Prisma.Decimal(10),
      currentValue: new Prisma.Decimal(5),
      status: 'IN_PROGRESS',
    });

    await expect(
      service.update('p1', 't1', { targetValue: 0 } as any, 'user-1'),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('auto-marks a target COMPLETED once currentValue reaches targetValue', async () => {
    findUnique.mockResolvedValue({
      id: 't1',
      projectId: 'p1',
      targetValue: new Prisma.Decimal(10),
      currentValue: new Prisma.Decimal(5),
      status: 'IN_PROGRESS',
    });
    update.mockImplementation((args) =>
      Promise.resolve({
        id: 't1',
        projectId: 'p1',
        targetValue: new Prisma.Decimal(10),
        currentValue: new Prisma.Decimal(10),
        status: args.data.status,
      }),
    );

    const target = await service.update(
      'p1',
      't1',
      { currentValue: 10 },
      'user-1',
    );
    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: 'COMPLETED' }),
      }),
    );
    expect(target.percentComplete).toBe(100);
  });

  it('404s when the target does not belong to the given project', async () => {
    findUnique.mockResolvedValue({ id: 't1', projectId: 'other-project' });

    await expect(
      service.update('p1', 't1', { title: 'x' } as any, 'user-1'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
