import { ConflictException } from '@nestjs/common';
import {
  type AssignmentRange,
  findCovering,
  planAssignment,
  rotationSegments,
} from './assignment-plan';

const open = (id: string, shiftId: string, from: string) => ({
  id,
  shiftId,
  from,
  to: null,
});

describe('planAssignment', () => {
  it('splits an open-ended assignment around a temporary swap', () => {
    const plan = planAssignment([open('a', 'morning', '2026-01-01')], {
      shiftId: 'night',
      from: '2026-11-17',
      to: '2026-11-23',
    });
    expect(plan.shorten).toEqual([{ id: 'a', to: '2026-11-16' }]);
    expect(plan.remove).toEqual([]);
    expect(plan.create).toEqual([
      { shiftId: 'night', from: '2026-11-17', to: '2026-11-23' },
      { shiftId: 'morning', from: '2026-11-24', to: null },
    ]);
  });

  it('ends the current assignment when a permanent change starts', () => {
    const plan = planAssignment([open('a', 'morning', '2026-01-01')], {
      shiftId: 'night',
      from: '2026-11-17',
      to: null,
    });
    expect(plan.shorten).toEqual([{ id: 'a', to: '2026-11-16' }]);
    expect(plan.create).toEqual([
      { shiftId: 'night', from: '2026-11-17', to: null },
    ]);
  });

  it('replaces an assignment that starts the same day', () => {
    const plan = planAssignment([open('a', 'morning', '2026-11-17')], {
      shiftId: 'night',
      from: '2026-11-17',
      to: null,
    });
    expect(plan.remove).toEqual(['a']);
    expect(plan.shorten).toEqual([]);
  });

  it('keeps the tail of a bounded assignment that runs past the new range', () => {
    const plan = planAssignment(
      [{ id: 'a', shiftId: 'evening', from: '2026-11-01', to: '2026-11-30' }],
      { shiftId: 'night', from: '2026-11-10', to: '2026-11-12' },
    );
    expect(plan.create).toContainEqual({
      shiftId: 'evening',
      from: '2026-11-13',
      to: '2026-11-30',
    });
  });

  it('rejects a range that would swallow a later assignment', () => {
    expect(() =>
      planAssignment(
        [
          open('a', 'morning', '2026-01-01'),
          { id: 'b', shiftId: 'night', from: '2026-12-01', to: '2026-12-07' },
        ],
        { shiftId: 'evening', from: '2026-11-17', to: null },
      ),
    ).toThrow(ConflictException);
  });

  it('allows adjacent, non-overlapping ranges', () => {
    const plan = planAssignment(
      [{ id: 'a', shiftId: 'morning', from: '2026-01-01', to: '2026-11-16' }],
      { shiftId: 'night', from: '2026-11-17', to: '2026-11-23' },
    );
    expect(plan.shorten).toEqual([]);
    expect(plan.remove).toEqual([]);
    expect(plan.create).toHaveLength(1);
  });

  it('rejects an end date before the start date', () => {
    expect(() =>
      planAssignment([], {
        shiftId: 's',
        from: '2026-11-17',
        to: '2026-11-10',
      }),
    ).toThrow('end date');
  });
});

describe('findCovering', () => {
  it('finds the assignment that includes the date', () => {
    const rows = [
      { id: 'a', shiftId: 'm', from: '2026-01-01', to: '2026-11-16' },
      { id: 'b', shiftId: 'n', from: '2026-11-17', to: null },
    ];
    expect(findCovering(rows, '2026-11-16')?.id).toBe('a');
    expect(findCovering(rows, '2026-11-17')?.id).toBe('b');
    expect(findCovering(rows, '2025-12-31')).toBeUndefined();
  });
});

describe('rotationSegments', () => {
  const opts = { startDate: '2026-11-16', weeks: 4, startWeek: 0 };

  it('merges neighbouring weeks on the same shift', () => {
    expect(rotationSegments(['m', 'm', 'n'], { ...opts, weeks: 6 })).toEqual([
      { shiftId: 'm', from: '2026-11-16', to: '2026-11-29' },
      { shiftId: 'n', from: '2026-11-30', to: '2026-12-06' },
      { shiftId: 'm', from: '2026-12-07', to: '2026-12-20' },
      { shiftId: 'n', from: '2026-12-21', to: '2026-12-27' },
    ]);
  });

  it('starts part-way through the cycle', () => {
    const result = rotationSegments(['m', 'e', 'n'], {
      ...opts,
      weeks: 2,
      startWeek: 2,
    });
    expect(result.map((r) => r.shiftId)).toEqual(['n', 'm']);
  });

  it('rejects an empty cycle or zero weeks', () => {
    expect(() => rotationSegments([], opts)).toThrow();
    expect(() => rotationSegments(['m'], { ...opts, weeks: 0 })).toThrow();
  });

  it('plans cleanly on top of a normal open-ended shift', () => {
    // Applying Night (week 1) then Morning (week 2) over a morning employee.
    const segments = rotationSegments(['n', 'm'], { ...opts, weeks: 2 });
    let rows: AssignmentRange[] = [open('base', 'm', '2026-01-01')];
    for (const segment of segments) {
      const plan = planAssignment(rows, segment);
      rows = [
        ...rows
          .filter((r) => !plan.remove.includes(r.id))
          .map((r) => {
            const shorten = plan.shorten.find((x) => x.id === r.id);
            return shorten ? { ...r, to: shorten.to } : r;
          }),
        ...plan.create.map((c, i) => ({ id: `${segment.from}-${i}`, ...c })),
      ];
    }
    const sorted = [...rows].sort((a, b) => a.from.localeCompare(b.from));
    expect(sorted.map((r) => [r.shiftId, r.from, r.to])).toEqual([
      ['m', '2026-01-01', '2026-11-15'],
      ['n', '2026-11-16', '2026-11-22'],
      ['m', '2026-11-23', '2026-11-29'],
      ['m', '2026-11-30', null],
    ]);
  });
});
