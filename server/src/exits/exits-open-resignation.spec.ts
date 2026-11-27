import { ConflictException } from '@nestjs/common';
import { ExitsService } from './exits.service';

/**
 * One open exit per employee: which earlier exits block a new resignation, and
 * that the check is scoped to the person resigning.
 */
describe('ExitsService: a second resignation', () => {
  const OPEN = ['SUBMITTED', 'MANAGER_APPROVED', 'NOTICE_PERIOD', 'CLEARED'];
  const FINISHED = ['CLOSED', 'REJECTED', 'WITHDRAWN'];

  const build = (existing: { employeeId: string; status: string }[]) => {
    const create = jest.fn().mockResolvedValue({ id: 'new' });
    const tx = {
      $executeRaw: jest.fn(),
      employeeExit: {
        // Filters the stored rows the way the database would.
        findFirst: jest.fn(({ where }) =>
          Promise.resolve(
            existing.find(
              (row) =>
                row.employeeId === where.employeeId &&
                where.status.in.includes(row.status),
            ) ?? null,
          ),
        ),
        create,
      },
    };
    const prisma = {
      employee: {
        findUnique: jest.fn(({ where }) =>
          Promise.resolve(
            where.userId
              ? { id: 'e1' }
              : { id: where.id, employmentStatus: 'ACTIVE' },
          ),
        ),
      },
      $transaction: (fn: (t: typeof tx) => unknown) => fn(tx),
    };
    // Everything after the insert (response mapping) is not under test here.
    const stop = new Error('inserted');
    create.mockRejectedValue(stop);
    const service = new ExitsService(
      prisma as any,
      {
        getUserPermissionKeys: jest
          .fn()
          .mockResolvedValue(new Set(['exit:submit'])),
      } as any,
      { log: jest.fn() } as any,
      {} as any,
      {} as any,
    );
    const submit = () => service.submit({ reason: 'Moving on' }, 'u-emp');
    return { submit, create, stop };
  };

  it.each(OPEN)('is blocked while one is %s', async (status) => {
    const { submit, create } = build([{ employeeId: 'e1', status }]);

    await expect(submit()).rejects.toBeInstanceOf(ConflictException);
    expect(create).not.toHaveBeenCalled();
  });

  it.each(FINISHED)('is allowed after one is %s', async (status) => {
    const { submit, create, stop } = build([{ employeeId: 'e1', status }]);

    await expect(submit()).rejects.toBe(stop);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('is not blocked by a colleague’s open exit', async () => {
    const { submit, create, stop } = build([
      { employeeId: 'e2', status: 'NOTICE_PERIOD' },
    ]);

    await expect(submit()).rejects.toBe(stop);
    expect(create).toHaveBeenCalledTimes(1);
  });
});
