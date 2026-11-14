export interface FieldChange {
  field: string;
  label: string;
  from: string | null;
  to: string | null;
}

interface Named {
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  displayName?: string | null;
}

interface TrackedEmployee {
  firstName?: string | null;
  lastName?: string | null;
  displayName?: string | null;
  employmentType?: string | null;
  workLocation?: string | null;
  exitDate?: Date | null;
  joiningDate?: Date | null;
  department?: Named | null;
  designation?: Named | null;
  shift?: Named | null;
  reportingManager?: Named | null;
}

const personName = (person: Named | null | undefined) =>
  person
    ? person.displayName ||
      [person.firstName, person.lastName].filter(Boolean).join(' ') ||
      null
    : null;

const dateKey = (value: Date | null | undefined) =>
  value ? value.toISOString().slice(0, 10) : null;

/**
 * Human-readable before/after values for the profile fields people care about
 * in a history view. Stored on the EMPLOYEE_UPDATED audit entry (names, not
 * ids, so the entry stays readable after the related record is renamed).
 */
export function diffEmployee(
  before: TrackedEmployee,
  after: TrackedEmployee,
): FieldChange[] {
  const pairs: Array<[string, string, string | null, string | null]> = [
    ['name', 'Name', personName(before), personName(after)],
    [
      'department',
      'Department',
      before.department?.name ?? null,
      after.department?.name ?? null,
    ],
    [
      'designation',
      'Designation',
      before.designation?.name ?? null,
      after.designation?.name ?? null,
    ],
    ['shift', 'Shift', before.shift?.name ?? null, after.shift?.name ?? null],
    [
      'employmentType',
      'Employment type',
      before.employmentType ?? null,
      after.employmentType ?? null,
    ],
    [
      'reportingManager',
      'Reporting manager',
      personName(before.reportingManager),
      personName(after.reportingManager),
    ],
    [
      'workLocation',
      'Work location',
      before.workLocation ?? null,
      after.workLocation ?? null,
    ],
    [
      'joiningDate',
      'Joining date',
      dateKey(before.joiningDate),
      dateKey(after.joiningDate),
    ],
    [
      'exitDate',
      'Exit date',
      dateKey(before.exitDate),
      dateKey(after.exitDate),
    ],
  ];
  return pairs
    .filter(([, , from, to]) => from !== to)
    .map(([field, label, from, to]) => ({ field, label, from, to }));
}
