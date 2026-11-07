import { ExitTasksService } from './exit-tasks.service';

/**
 * openTasks() loads one checklist per exit. These tests cover HOW that loading
 * happens (parallel, capped, order-preserving). What the tasks contain is
 * covered in exit-tasks.service.spec.ts.
 */

// Keep in step with CHECKLIST_BATCH_SIZE in exit-tasks.service.ts.
const BATCH_SIZE = 8;

const exitRow = (n: number) => ({
  id: `x${n}`,
  status: 'NOTICE_PERIOD',
  approvedLastDay: new Date('2026-11-30T00:00:00Z'),
  employeeId: `e${n}`,
  employee: {
    firstName: `Emp${n}`,
    lastName: null,
    displayName: null,
    reportingManager: null,
  },
});

const checklistFor = (employeeId: string) => ({
  status: 'IN_PROGRESS',
  items: [
    {
      id: `item-${employeeId}`,
      title: 'Step',
      description: null,
      assigneeRole: 'HR',
      dueDate: null,
      overdue: false,
      isRequired: true,
      status: 'PENDING',
      kind: 'MANUAL',
      autoCheckKey: null,
    },
  ],
});

describe('ExitTasksService.openTasks batching', () => {
  const prisma = { employeeExit: { findMany: jest.fn() } };
  const checklists = { get: jest.fn() };
  let service: ExitTasksService;

  const exits = (count: number) =>
    prisma.employeeExit.findMany.mockResolvedValue(
      Array.from({ length: count }, (_, i) => exitRow(i + 1)),
    );

  /** Makes each get() take a tick, and records how many ran at the same time. */
  const trackConcurrency = () => {
    const stats = { inFlight: 0, peak: 0 };
    checklists.get.mockImplementation(async (employeeId: string) => {
      stats.inFlight += 1;
      stats.peak = Math.max(stats.peak, stats.inFlight);
      await new Promise((resolve) => setTimeout(resolve, 5));
      stats.inFlight -= 1;
      return checklistFor(employeeId);
    });
    return stats;
  };

  beforeEach(() => {
    jest.resetAllMocks();
    service = new ExitTasksService(
      prisma as any,
      checklists as any,
      {} as any,
      {} as any,
      {} as any,
    );
  });

  it('loads a checklist for every exit', async () => {
    exits(20);
    trackConcurrency();

    const tasks = await service.openTasks();

    expect(checklists.get).toHaveBeenCalledTimes(20);
    expect(tasks).toHaveLength(20);
  });

  it('loads checklists in parallel rather than one at a time', async () => {
    exits(5);
    const stats = trackConcurrency();

    await service.openTasks();

    expect(stats.peak).toBeGreaterThan(1);
  });

  it('never has more than one batch in flight', async () => {
    exits(30);
    const stats = trackConcurrency();

    await service.openTasks();

    expect(stats.peak).toBeLessThanOrEqual(BATCH_SIZE);
  });

  it('returns tasks in the same order as the exits', async () => {
    exits(20);
    // Earlier exits finish last, so a naive "push when done" would reorder.
    checklists.get.mockImplementation(async (employeeId: string) => {
      const n = Number(employeeId.slice(1));
      await new Promise((resolve) => setTimeout(resolve, (21 - n) % 7));
      return checklistFor(employeeId);
    });

    const tasks = await service.openTasks();

    expect(tasks.map((t) => t.exit.id)).toEqual(
      Array.from({ length: 20 }, (_, i) => `x${i + 1}`),
    );
  });

  it('skips missing and cancelled checklists without disturbing the rest', async () => {
    exits(10);
    checklists.get.mockImplementation((employeeId: string) => {
      if (employeeId === 'e2') return Promise.resolve(null);
      if (employeeId === 'e9') {
        return Promise.resolve({ status: 'CANCELLED', items: [] });
      }
      return Promise.resolve(checklistFor(employeeId));
    });

    const tasks = await service.openTasks();

    expect(tasks.map((t) => t.exit.id)).toEqual([
      'x1',
      'x3',
      'x4',
      'x5',
      'x6',
      'x7',
      'x8',
      'x10',
    ]);
  });

  it('does nothing when nobody is leaving', async () => {
    exits(0);

    await expect(service.openTasks()).resolves.toEqual([]);
    expect(checklists.get).not.toHaveBeenCalled();
  });
});
