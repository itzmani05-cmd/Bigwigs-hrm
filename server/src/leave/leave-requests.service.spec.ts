import { BadRequestException, NotFoundException } from '@nestjs/common';
import { LeaveRequestsService } from './leave-requests.service';

/**
 * Behavioural tests for LeaveRequestsService against a small in-memory Prisma
 * stand-in. The fake keeps real state (balances, requests, approvals) so the
 * tests assert on the numbers an employee would actually see, and every call
 * yields to the event loop so concurrent requests genuinely interleave.
 * Supports plain values and { increment | decrement } updates, and updateMany
 * with `gte` / equality filters, like Prisma does.
 */
const tick = () => new Promise<void>((resolve) => setImmediate(resolve));
const num = (v: unknown) => Number(v);

const matches = (row: any, where: any): boolean =>
  Object.entries(where ?? {}).every(([key, cond]) => {
    if (cond === undefined) return true; // Prisma ignores undefined filters
    if (cond && typeof cond === 'object' && !(cond instanceof Date)) {
      const c = cond as any;
      if ('in' in c) return c.in.includes(row[key]);
      if ('gte' in c && !(num(row[key]) >= num(c.gte))) return false;
      if ('lte' in c && !(row[key] <= c.lte)) return false;
      if ('gt' in c && !(row[key] > c.gt)) return false;
      if ('lt' in c && !(row[key] < c.lt)) return false;
      return true;
    }
    return row[key] === cond;
  });

const applyData = (row: any, data: any) => {
  for (const [key, value] of Object.entries(data)) {
    if (value && typeof value === 'object' && !(value instanceof Date)) {
      const v = value as any;
      if ('increment' in v) row[key] = num(row[key]) + num(v.increment);
      else if ('decrement' in v) row[key] = num(row[key]) - num(v.decrement);
      else row[key] = value;
    } else row[key] = value;
  }
};

interface World {
  balances: any[];
  requests: any[];
  approvals: any[];
  holidays: any[];
  employees: any[];
  leaveTypes: any[];
}

const build = (init: Partial<World> = {}) => {
  const world: World = {
    balances: [],
    requests: [],
    approvals: [],
    holidays: [],
    employees: [
      { id: 'emp-1', userId: 'user-1' },
      { id: 'hr-1', userId: 'hr-user' },
    ],
    leaveTypes: [{ id: 'lt-casual', name: 'Casual', isActive: true }],
    ...init,
  };
  let seq = 0;
  const model = (rows: () => any[], extra: Record<string, any> = {}) => ({
    findUnique: async ({ where }: any) => {
      await tick();
      if (where.employeeId_leaveTypeId_year) {
        const k = where.employeeId_leaveTypeId_year;
        return (
          rows().find(
            (r) =>
              r.employeeId === k.employeeId &&
              r.leaveTypeId === k.leaveTypeId &&
              r.year === k.year,
          ) ?? null
        );
      }
      const r = rows().find((x) => matches(x, where));
      return r ? { ...r } : null;
    },
    findUniqueOrThrow: async ({ where }: any) => {
      await tick();
      const r = rows().find((x) => matches(x, where));
      if (!r) throw new Error('No record found');
      return { ...r };
    },
    findMany: async ({ where }: any = {}) => {
      await tick();
      return rows()
        .filter((r) => matches(r, where))
        .map((r) => ({ ...r }));
    },
    update: async ({ where, data }: any) => {
      await tick();
      const r = rows().find((x) => matches(x, where));
      if (!r) throw new Error('Record to update not found');
      applyData(r, data);
      return { ...r };
    },
    updateMany: async ({ where, data }: any) => {
      await tick();
      const hit = rows().filter((r) => matches(r, where));
      hit.forEach((r) => applyData(r, data));
      return { count: hit.length };
    },
    ...extra,
  });

  const prisma: any = {
    employee: {
      findUnique: async ({ where }: any) => {
        await tick();
        return world.employees.find((e) => matches(e, where)) ?? null;
      },
    },
    leaveType: {
      findUnique: async ({ where }: any) => {
        await tick();
        return world.leaveTypes.find((t) => t.id === where.id) ?? null;
      },
    },
    holiday: {
      findMany: async () => {
        await tick();
        return world.holidays;
      },
    },
    leaveBalance: model(() => world.balances),
    leaveApproval: {
      create: async ({ data }: any) => {
        await tick();
        const row = { id: `ap-${++seq}`, ...data };
        world.approvals.push(row);
        return row;
      },
    },
    leaveRequest: model(() => world.requests, {
      create: async ({ data }: any) => {
        await tick();
        const row = {
          id: `req-${++seq}`,
          status: 'PENDING',
          approvals: [],
          ...data,
        };
        world.requests.push(row);
        return { ...row };
      },
    }),
  };
  prisma.$transaction = (fn: (tx: unknown) => Promise<unknown>) => fn(prisma);
  return { world, service: new LeaveRequestsService(prisma as never) };
};

const balance = (over: Partial<any> = {}) => ({
  id: 'bal-1',
  employeeId: 'emp-1',
  leaveTypeId: 'lt-casual',
  year: 2026,
  allocatedDays: 12,
  usedDays: 0,
  pendingDays: 0,
  remainingDays: 12,
  ...over,
});

// 2026-11-23 is a Monday.
const apply = (over: Partial<any> = {}) => ({
  leaveTypeId: 'lt-casual',
  startDate: '2026-11-23',
  endDate: '2026-11-23',
  ...over,
});

describe('LeaveRequestsService.workingDuration', () => {
  it('counts only working days: Fri-Mon over a weekend is 2', async () => {
    const { service } = build();
    expect(
      await service.workingDuration('2026-11-20', '2026-11-23', false),
    ).toBe(2);
  });

  it('excludes mandatory holidays but not optional ones', async () => {
    const { service, world } = build();
    world.holidays = [{ holidayDate: new Date('2026-11-24T00:00:00Z') }];
    expect(
      await service.workingDuration('2026-11-23', '2026-11-25', false),
    ).toBe(2);
  });

  it('is 0.5 for a single half-day', async () => {
    const { service } = build();
    expect(
      await service.workingDuration('2026-11-23', '2026-11-23', true),
    ).toBe(0.5);
  });

  it('subtracts half a day for each half-day edge', async () => {
    const { service } = build();
    expect(
      await service.workingDuration(
        '2026-11-23',
        '2026-11-25',
        false,
        true,
        true,
      ),
    ).toBe(2);
  });

  it('rejects a half-day request spanning several days', async () => {
    const { service } = build();
    await expect(
      service.workingDuration('2026-11-23', '2026-11-24', true),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects a request that falls entirely on a weekend', async () => {
    const { service } = build();
    await expect(
      service.workingDuration('2026-11-21', '2026-11-22', false),
    ).rejects.toThrow(/weekends or holidays/);
  });

  it('rejects a half-day edge placed on a weekend', async () => {
    const { service } = build();
    await expect(
      service.workingDuration('2026-11-21', '2026-11-24', false, true, false),
    ).rejects.toThrow(/can't be a half day/);
  });

  it('boundary: 366 days is accepted, 367 is refused', async () => {
    const { service } = build();
    await expect(
      service.workingDuration('2026-01-01', '2027-01-01', false),
    ).resolves.toBeGreaterThan(0);
    await expect(
      service.workingDuration('2026-01-01', '2027-01-02', false),
    ).rejects.toThrow(/at most 366/);
  });
});

describe('LeaveRequestsService.apply', () => {
  it('holds the days: remaining goes down, pending goes up', async () => {
    const { service, world } = build({ balances: [balance()] });
    const created = await service.apply('user-1', apply());
    expect(num(created.durationDays)).toBe(1);
    expect(world.balances[0]).toMatchObject({
      pendingDays: 1,
      remainingDays: 11,
      usedDays: 0,
    });
  });

  it('fails when the user has no employee profile', async () => {
    const { service } = build();
    await expect(service.apply('ghost', apply())).rejects.toThrow(
      /no employee profile/,
    );
  });

  it('fails for an unknown or inactive leave type', async () => {
    const { service, world } = build({ balances: [balance()] });
    await expect(
      service.apply('user-1', apply({ leaveTypeId: 'nope' })),
    ).rejects.toBeInstanceOf(NotFoundException);
    world.leaveTypes[0].isActive = false;
    await expect(service.apply('user-1', apply())).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('rejects an end date before the start date', async () => {
    const { service } = build({ balances: [balance()] });
    await expect(
      service.apply(
        'user-1',
        apply({ startDate: '2026-11-24', endDate: '2026-11-23' }),
      ),
    ).rejects.toThrow(/before start/);
  });

  it('rejects when there is no balance row for the year', async () => {
    const { service } = build();
    await expect(service.apply('user-1', apply())).rejects.toThrow(
      /Not enough leave balance/,
    );
  });

  it('boundary: exactly the remaining balance is allowed, one half-day more is not', async () => {
    const { service } = build({ balances: [balance({ remainingDays: 1 })] });
    await expect(service.apply('user-1', apply())).resolves.toBeDefined();
    const second = build({ balances: [balance({ remainingDays: 0.5 })] });
    await expect(second.service.apply('user-1', apply())).rejects.toThrow(
      /Not enough leave balance/,
    );
  });

  it('REGRESSION: two simultaneous applications can never spend more than the balance', async () => {
    // 1 day left, two requests for 1 day each sent at the same moment.
    const { service, world } = build({
      balances: [balance({ remainingDays: 1 })],
    });
    const results = await Promise.allSettled([
      service.apply(
        'user-1',
        apply({ startDate: '2026-11-23', endDate: '2026-11-23' }),
      ),
      service.apply(
        'user-1',
        apply({ startDate: '2026-11-24', endDate: '2026-11-24' }),
      ),
    ]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect(num(world.balances[0].remainingDays)).toBeGreaterThanOrEqual(0);
    expect(num(world.balances[0].pendingDays)).toBe(1);
  });

  it('REGRESSION: the same dates cannot be requested twice (overlap)', async () => {
    const { service } = build({ balances: [balance()] });
    await service.apply('user-1', apply());
    await expect(service.apply('user-1', apply())).rejects.toThrow(/overlap/i);
  });

  it('REGRESSION: a partly overlapping range is refused', async () => {
    const { service } = build({ balances: [balance()] });
    await service.apply(
      'user-1',
      apply({ startDate: '2026-11-23', endDate: '2026-11-25' }),
    );
    await expect(
      service.apply(
        'user-1',
        apply({ startDate: '2026-11-25', endDate: '2026-11-26' }),
      ),
    ).rejects.toThrow(/overlap/i);
  });

  it('a rejected or cancelled request does not block re-applying for the same dates', async () => {
    const { service, world } = build({ balances: [balance()] });
    const first = await service.apply('user-1', apply());
    await service.cancel(first.id, 'user-1');
    expect(world.requests[0].status).toBe('CANCELLED');
    await expect(service.apply('user-1', apply())).resolves.toBeDefined();
  });

  it('a morning and an afternoon half-day on the same date are both allowed', async () => {
    const { service } = build({ balances: [balance()] });
    await service.apply(
      'user-1',
      apply({ isHalfDay: true, halfDayType: 'FIRST_HALF' }),
    );
    await expect(
      service.apply(
        'user-1',
        apply({ isHalfDay: true, halfDayType: 'SECOND_HALF' }),
      ),
    ).resolves.toBeDefined();
  });

  it('REGRESSION: the balance year is the calendar year of the leave date, whatever the server timezone', async () => {
    // 1 Jan 2027 00:00 UTC is still 31 Dec 2026 in any negative-offset zone.
    // Jest cannot change the real process timezone, so emulate a UTC-8 server:
    // local getters see the instant shifted back eight hours.
    const utc8 = (d: Date) => new Date(d.getTime() - 8 * 3_600_000);
    const spy = jest
      .spyOn(Date.prototype, 'getFullYear')
      .mockImplementation(function (this: Date) {
        return utc8(this).getUTCFullYear();
      });
    try {
      expect(new Date('2027-01-01').getFullYear()).toBe(2026); // guard: emulation applied
      const { service, world } = build({
        balances: [balance({ year: 2027, remainingDays: 5 })],
      });
      await service.apply(
        'user-1',
        apply({ startDate: '2027-01-01', endDate: '2027-01-01' }),
      );
      expect(world.balances[0].pendingDays).toBe(1);
    } finally {
      spy.mockRestore();
    }
  });
});

describe('LeaveRequestsService decisions', () => {
  const pending = async () => {
    const ctx = build({ balances: [balance()] });
    const req = await ctx.service.apply(
      'user-1',
      apply({ startDate: '2026-11-23', endDate: '2026-11-24' }),
    );
    return { ...ctx, req };
  };

  it('approve moves pending days to used and records the approver', async () => {
    const { service, world, req } = await pending();
    const out = await service.approve(req.id, 'hr-user', { comments: 'ok' });
    expect(out.status).toBe('APPROVED');
    expect(world.balances[0]).toMatchObject({
      pendingDays: 0,
      usedDays: 2,
      remainingDays: 10,
    });
    expect(world.approvals).toHaveLength(1);
    expect(world.approvals[0]).toMatchObject({
      status: 'APPROVED',
      approverId: 'hr-1',
    });
  });

  it('reject restores the full balance', async () => {
    const { service, world, req } = await pending();
    await service.reject(req.id, 'hr-user', {});
    expect(world.balances[0]).toMatchObject({
      pendingDays: 0,
      usedDays: 0,
      remainingDays: 12,
    });
    expect(world.requests[0].status).toBe('REJECTED');
  });

  it('cannot decide a request twice', async () => {
    const { service, req } = await pending();
    await service.approve(req.id, 'hr-user', {});
    await expect(service.reject(req.id, 'hr-user', {})).rejects.toThrow(
      /Only pending/,
    );
    await expect(service.approve(req.id, 'hr-user', {})).rejects.toThrow(
      /Only pending/,
    );
  });

  it('unknown request is a 404', async () => {
    const { service } = build({ balances: [balance()] });
    await expect(service.approve('nope', 'hr-user', {})).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('REGRESSION: two approvers clicking at once approve the request exactly once', async () => {
    const { service, world, req } = await pending();
    const results = await Promise.allSettled([
      service.approve(req.id, 'hr-user', {}),
      service.approve(req.id, 'hr-user', {}),
    ]);
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    expect(world.balances[0]).toMatchObject({
      pendingDays: 0,
      usedDays: 2,
      remainingDays: 10,
    });
    expect(world.approvals).toHaveLength(1);
  });

  it('REGRESSION: approve racing reject cannot leave a half-applied balance', async () => {
    const { service, world, req } = await pending();
    await Promise.allSettled([
      service.approve(req.id, 'hr-user', {}),
      service.reject(req.id, 'hr-user', {}),
    ]);
    const b = world.balances[0];
    const status = world.requests[0].status;
    if (status === 'APPROVED')
      expect(b).toMatchObject({
        pendingDays: 0,
        usedDays: 2,
        remainingDays: 10,
      });
    else
      expect(b).toMatchObject({
        pendingDays: 0,
        usedDays: 0,
        remainingDays: 12,
      });
    expect(world.approvals).toHaveLength(1);
  });

  it('REGRESSION: approve racing the employee cancelling stays consistent', async () => {
    const { service, world, req } = await pending();
    await Promise.allSettled([
      service.approve(req.id, 'hr-user', {}),
      service.cancel(req.id, 'user-1'),
    ]);
    const b = world.balances[0];
    const total = num(b.pendingDays) + num(b.usedDays) + num(b.remainingDays);
    expect(total).toBe(12); // days are never created or destroyed
    expect(num(b.pendingDays)).toBe(0);
    expect(num(b.remainingDays)).toBeGreaterThanOrEqual(0);
  });
});

describe('LeaveRequestsService.cancel', () => {
  it('cancelling a pending request restores remaining days', async () => {
    const { service, world } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await service.cancel(req.id, 'user-1');
    expect(world.balances[0]).toMatchObject({
      pendingDays: 0,
      remainingDays: 12,
    });
  });

  it('cancelling an approved request gives back used days', async () => {
    const { service, world } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await service.approve(req.id, 'hr-user', {});
    await service.cancel(req.id, 'user-1');
    expect(world.balances[0]).toMatchObject({ usedDays: 0, remainingDays: 12 });
  });

  it("refuses to cancel someone else's request", async () => {
    const { service } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await expect(service.cancel(req.id, 'hr-user')).rejects.toThrow(
      /only cancel your own/,
    );
  });

  it('refuses to cancel a rejected or already cancelled request', async () => {
    const { service } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await service.reject(req.id, 'hr-user', {});
    await expect(service.cancel(req.id, 'user-1')).rejects.toThrow(
      /Only pending or approved/,
    );
  });

  it('REGRESSION: cancelling twice at once restores the balance only once', async () => {
    const { service, world } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await Promise.allSettled([
      service.cancel(req.id, 'user-1'),
      service.cancel(req.id, 'user-1'),
    ]);
    expect(world.balances[0]).toMatchObject({
      pendingDays: 0,
      remainingDays: 12,
    });
  });
});

describe('LeaveRequestsService.sendBack', () => {
  it('REGRESSION: a sent-back request releases its held days (it can no longer be approved)', async () => {
    const { service, world } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await service.sendBack(req.id, 'hr-user', { comments: 'add a reason' });
    expect(world.requests[0].status).toBe('SENT_BACK');
    expect(world.balances[0]).toMatchObject({
      pendingDays: 0,
      remainingDays: 12,
    });
  });

  it('REGRESSION: a sent-back request stops blocking its dates', async () => {
    const { service } = build({ balances: [balance()] });
    const req = await service.apply('user-1', apply());
    await service.sendBack(req.id, 'hr-user', {});
    await expect(service.apply('user-1', apply())).resolves.toBeDefined();
  });
});

describe('LeaveRequestsService.pendingApprovals', () => {
  it('flags a request whose first day has passed undecided (21 Nov scenario)', async () => {
    const { service, world } = build({ balances: [balance({ year: 2020 })] });
    const past = new Date();
    past.setUTCDate(past.getUTCDate() - 3);
    const future = new Date();
    future.setUTCDate(future.getUTCDate() + 10);
    world.requests.push(
      {
        id: 'r-old',
        status: 'PENDING',
        employeeId: 'emp-1',
        startDate: past,
        endDate: past,
        appliedAt: past,
      },
      {
        id: 'r-new',
        status: 'PENDING',
        employeeId: 'emp-1',
        startDate: future,
        endDate: future,
        appliedAt: past,
      },
    );
    const out = await service.pendingApprovals();
    expect(out.find((r) => r.id === 'r-old')?.isOverdue).toBe(true);
    expect(out.find((r) => r.id === 'r-new')?.isOverdue).toBe(false);
  });
});

describe('Leave balance after a decision', () => {
  const numbers = (row: any) => ({
    used: num(row.usedDays),
    pending: num(row.pendingDays),
    remaining: num(row.remainingDays),
  });

  it('a half-day moves exactly 0.5 from pending to used on approval', async () => {
    const { service, world } = build({ balances: [balance()] });

    const request = await service.apply(
      'user-1',
      apply({ isHalfDay: true, halfDayType: 'FIRST_HALF' }),
    );
    expect(numbers(world.balances[0])).toEqual({
      used: 0,
      pending: 0.5,
      remaining: 11.5,
    });

    await service.approve(request.id, 'hr-user', {});
    expect(numbers(world.balances[0])).toEqual({
      used: 0.5,
      pending: 0,
      remaining: 11.5,
    });
  });

  it('an approved week charges only its working days, less a half-day edge', async () => {
    const { service, world } = build({
      balances: [balance()],
      holidays: [{ holidayDate: new Date('2026-11-25T00:00:00.000Z') }],
    });

    // Mon 23 to Fri 27, Wednesday a holiday, Friday only half a day: 3.5 days.
    const request = await service.apply(
      'user-1',
      apply({ endDate: '2026-11-27', endHalfDay: true }),
    );
    await service.approve(request.id, 'hr-user', {});

    expect(numbers(world.balances[0])).toEqual({
      used: 3.5,
      pending: 0,
      remaining: 8.5,
    });
  });

  it('cancelling an approved half-day gives the 0.5 back', async () => {
    const { service, world } = build({ balances: [balance()] });
    const request = await service.apply(
      'user-1',
      apply({ isHalfDay: true, halfDayType: 'SECOND_HALF' }),
    );
    await service.approve(request.id, 'hr-user', {});

    await service.cancel(request.id, 'user-1');

    expect(numbers(world.balances[0])).toEqual({
      used: 0,
      pending: 0,
      remaining: 12,
    });
  });
});

describe('Leave overlap boundaries', () => {
  const booked = async () => {
    const world = build({ balances: [balance()] });
    // Mon 23 to Wed 25 November.
    await world.service.apply('user-1', apply({ endDate: '2026-11-25' }));
    return world;
  };

  it('refuses a request that only touches the last booked day', async () => {
    const { service, world } = await booked();

    await expect(
      service.apply(
        'user-1',
        apply({ startDate: '2026-11-25', endDate: '2026-11-26' }),
      ),
    ).rejects.toThrow(/overlaps/);
    expect(world.requests).toHaveLength(1);
  });

  it('accepts a request starting the day after', async () => {
    const { service, world } = await booked();

    await service.apply(
      'user-1',
      apply({ startDate: '2026-11-26', endDate: '2026-11-26' }),
    );

    expect(world.requests).toHaveLength(2);
  });

  it('refuses the same half of a day twice', async () => {
    const { service, world } = build({ balances: [balance()] });
    const morning = apply({ isHalfDay: true, halfDayType: 'FIRST_HALF' });
    await service.apply('user-1', morning);

    await expect(service.apply('user-1', morning)).rejects.toThrow(/overlaps/);
    expect(world.requests).toHaveLength(1);
  });
});

describe('Cancelling leave that has already been taken', () => {
  // NOT ENFORCED TODAY (testing/06-bug-report.md, OBS-004): cancel() looks at
  // the status only, so approved leave from the past can still be cancelled and
  // its days returned. `it.failing` records the intended rule without changing
  // behaviour; once cancel() enforces it, Jest reports this test and it should
  // become a plain `it`.
  it.failing('is refused, and the used days stay used', async () => {
    const { service, world } = build({
      balances: [balance({ year: 2020, usedDays: 1, remainingDays: 11 })],
      requests: [
        {
          id: 'taken',
          employeeId: 'emp-1',
          leaveTypeId: 'lt-casual',
          status: 'APPROVED',
          startDate: new Date('2020-01-06T00:00:00.000Z'),
          endDate: new Date('2020-01-06T00:00:00.000Z'),
          durationDays: 1,
          approvals: [],
        },
      ],
    });

    await expect(service.cancel('taken', 'user-1')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(num(world.balances[0].usedDays)).toBe(1);
  });
});
