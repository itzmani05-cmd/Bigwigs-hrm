import { buildDayLedger, type LedgerInput } from './lop';
import { payrollPeriod } from './period';

// September 2026: 30 days, starts on a Tuesday, 22 weekdays.
const base = (overrides: Partial<LedgerInput> = {}): LedgerInput => ({
  period: payrollPeriod(9, 2026),
  method: 'CALENDAR_DAYS',
  joiningDate: '2025-01-01',
  exitDate: null,
  holidays: new Set(),
  attendance: [],
  leaves: [],
  ...overrides,
});

describe('buildDayLedger', () => {
  it('pays the full month when there is no loss of pay', () => {
    const ledger = buildDayLedger(base());
    expect(ledger.calendarDays).toBe(30);
    expect(ledger.workingDays).toBe(26);
    expect(ledger.basisDays).toBe(30);
    expect(ledger.lopDays).toBe(0);
    expect(ledger.paidDays).toBe(30);
  });

  it('does not treat a working day without attendance as LOP', () => {
    const ledger = buildDayLedger(
      base({
        attendance: [{ id: 'a1', date: '2026-09-01', status: 'PRESENT' }],
      }),
    );
    expect(ledger.presentDays).toBe(1);
    expect(ledger.lopDays).toBe(0);
  });

  it('counts ABSENT attendance and unpaid leave as LOP, but not paid leave or holidays', () => {
    const ledger = buildDayLedger(
      base({
        holidays: new Set(['2026-09-02']),
        attendance: [
          { id: 'a1', date: '2026-09-01', status: 'ABSENT' },
          // Absent on a holiday is not a loss of pay.
          { id: 'a2', date: '2026-09-02', status: 'ABSENT' },
        ],
        leaves: [
          {
            id: 'l1',
            start: '2026-09-03',
            end: '2026-09-04',
            isHalfDay: false,
            isPaid: false,
          },
          {
            id: 'l2',
            start: '2026-09-07',
            end: '2026-09-07',
            isHalfDay: false,
            isPaid: true,
          },
          {
            id: 'l3',
            start: '2026-09-08',
            end: '2026-09-08',
            isHalfDay: true,
            isPaid: false,
          },
        ],
      }),
    );
    expect(ledger.absentDays).toBe(1);
    expect(ledger.unpaidLeaveDays).toBe(2.5);
    expect(ledger.paidLeaveDays).toBe(1);
    expect(ledger.halfDays).toBe(1);
    expect(ledger.lopDays).toBe(3.5);
    expect(ledger.paidDays).toBe(26.5);
    expect(ledger.lopEntries.map((e) => e.source)).toEqual([
      'ABSENCE',
      'UNPAID_LEAVE',
      'UNPAID_LEAVE',
      'HALF_DAY',
    ]);
  });

  it('treats days before joining as unpaid, per the LOP method basis', () => {
    const calendar = buildDayLedger(base({ joiningDate: '2026-09-16' }));
    expect(calendar.lopDays).toBe(15);
    expect(calendar.paidDays).toBe(15);

    // Sep 1–15 holds 13 working days (Sundays off).
    const working = buildDayLedger(
      base({ joiningDate: '2026-09-16', method: 'WORKING_DAYS' }),
    );
    expect(working.basisDays).toBe(26);
    expect(working.lopDays).toBe(13);
    expect(working.paidDays).toBe(13);
  });

  it('treats days after exit as unpaid', () => {
    const ledger = buildDayLedger(base({ exitDate: '2026-09-20' }));
    expect(ledger.lopDays).toBe(10);
  });

  it('never lets LOP exceed the basis under FIXED_30_DAYS', () => {
    const ledger = buildDayLedger(
      base({
        period: payrollPeriod(8, 2026),
        method: 'FIXED_30_DAYS',
        joiningDate: '2026-08-31',
      }),
    );
    expect(ledger.basisDays).toBe(30);
    expect(ledger.lopDays).toBe(30);
    expect(ledger.paidDays).toBe(0);
  });
});

describe('buildDayLedger: undecided leave', () => {
  it('holds an absence covered by a pending leave request instead of charging it', () => {
    const ledger = buildDayLedger(
      base({
        attendance: [{ id: 'a1', date: '2026-09-21', status: 'ABSENT' }],
        pendingLeaves: [{ start: '2026-09-21', end: '2026-09-21' }],
      }),
    );
    expect(ledger.lopDays).toBe(0);
    expect(ledger.absentDays).toBe(0);
    expect(ledger.heldLeaveDates).toEqual(['2026-09-21']);
  });

  it('charges the same absence once nothing covers it', () => {
    const ledger = buildDayLedger(
      base({
        attendance: [{ id: 'a1', date: '2026-09-21', status: 'ABSENT' }],
      }),
    );
    expect(ledger.lopDays).toBe(1);
    expect(ledger.heldLeaveDates).toEqual([]);
  });
});
