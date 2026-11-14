import { BadRequestException, ConflictException } from '@nestjs/common';
import { addDaysToDateKey } from '../common/timezone.util';

/** A shift assignment range; dates are YYYY-MM-DD keys, `to` null = open-ended. */
export interface AssignmentRange {
  id: string;
  shiftId: string;
  from: string;
  to: string | null;
}

export interface NewAssignment {
  shiftId: string;
  from: string;
  to: string | null;
}

export interface AssignmentPlan {
  /** Existing rows whose end date moves earlier. */
  shorten: { id: string; to: string }[];
  /** Existing rows replaced outright (they started on the same day). */
  remove: string[];
  /** Rows to insert: the new assignment plus any remainder of a split one. */
  create: NewAssignment[];
}

/**
 * Works out how a new assignment fits among an employee's existing ones.
 *
 * A new range may start inside an existing one (the existing one is cut
 * short, and resumes after the new range if it ran longer: a temporary
 * swap), or on the same day as one (that one is replaced). It may never
 * swallow an assignment that starts later inside the new range; that is
 * rejected as an overlap instead of silently deleting a scheduled change.
 */
export function planAssignment(
  existing: AssignmentRange[],
  next: NewAssignment,
): AssignmentPlan {
  if (next.to !== null && next.to < next.from) {
    throw new BadRequestException(
      'The end date cannot be before the start date',
    );
  }

  const plan: AssignmentPlan = {
    shorten: [],
    remove: [],
    create: [{ ...next }],
  };

  const overlapping = existing.filter(
    (row) =>
      (next.to === null || row.from <= next.to) &&
      (row.to === null || row.to >= next.from),
  );

  for (const row of overlapping) {
    if (row.from > next.from) {
      throw new ConflictException(
        `This overlaps a shift assignment starting ${row.from}` +
          `${row.to ? ` and ending ${row.to}` : ''}. Cancel or change that one first.`,
      );
    }

    // The part of `row` after the new range survives as its own assignment.
    const runsPast = next.to !== null && (row.to === null || row.to > next.to);
    if (runsPast) {
      plan.create.push({
        shiftId: row.shiftId,
        from: addDaysToDateKey(next.to as string, 1),
        to: row.to,
      });
    }

    if (row.from === next.from) {
      plan.remove.push(row.id);
    } else {
      plan.shorten.push({ id: row.id, to: addDaysToDateKey(next.from, -1) });
    }
  }

  return plan;
}

/** The assignment covering `dateKey`, if any. */
export function findCovering<T extends AssignmentRange>(
  rows: T[],
  dateKey: string,
): T | undefined {
  return rows.find(
    (row) => row.from <= dateKey && (row.to === null || row.to >= dateKey),
  );
}

/**
 * Turns a weekly cycle into dated assignment segments. Week `k` (counting from
 * `startDate`) works `cycle[(startWeek + k) % cycle.length]`; neighbouring
 * weeks on the same shift are merged into one segment.
 */
export function rotationSegments(
  cycle: string[],
  options: { startDate: string; weeks: number; startWeek: number },
): { shiftId: string; from: string; to: string }[] {
  if (cycle.length === 0) {
    throw new BadRequestException('This rotation has no weeks');
  }
  if (!Number.isInteger(options.weeks) || options.weeks < 1) {
    throw new BadRequestException('Schedule at least one week');
  }

  const segments: { shiftId: string; from: string; to: string }[] = [];
  for (let week = 0; week < options.weeks; week++) {
    const shiftId = cycle[(options.startWeek + week) % cycle.length];
    const from = addDaysToDateKey(options.startDate, week * 7);
    const to = addDaysToDateKey(from, 6);
    const last = segments[segments.length - 1];
    if (last && last.shiftId === shiftId) last.to = to;
    else segments.push({ shiftId, from, to });
  }
  return segments;
}
