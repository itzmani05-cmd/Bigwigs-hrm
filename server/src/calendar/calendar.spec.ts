import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { LeaveRequestsService } from '../leave/leave-requests.service';
import { CalendarService } from './calendar.service';
import { EventsService } from './events.service';
import { HolidaysService } from './holidays.service';

const day = (key: string) => new Date(`${key}T00:00:00.000Z`);

describe('LeaveRequestsService.workingDuration', () => {
  const holidayFindMany = jest.fn();
  const service = new LeaveRequestsService({
    holiday: { findMany: holidayFindMany },
  } as any);

  beforeEach(() => holidayFindMany.mockResolvedValue([]));

  it('counts Saturdays as working days and skips Sundays', async () => {
    await expect(
      service.workingDuration('2026-10-09', '2026-10-12', false),
    ).resolves.toBe(3);
  });

  it('skips holidays', async () => {
    holidayFindMany.mockResolvedValue([{ holidayDate: day('2026-10-20') }]);
    await expect(
      service.workingDuration('2026-10-19', '2026-10-23', false),
    ).resolves.toBe(4);
  });

  it('rejects a range with no working days', async () => {
    await expect(
      service.workingDuration('2026-10-11', '2026-10-11', false),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('allows half days on a single working day only', async () => {
    await expect(
      service.workingDuration('2026-10-12', '2026-10-12', true),
    ).resolves.toBe(0.5);
    await expect(
      service.workingDuration('2026-10-12', '2026-10-13', true),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('takes half off for a half day at the start and/or end of a longer request', async () => {
    // Mon 12 Oct to Tue 13 Oct = 2 working days.
    await expect(
      service.workingDuration('2026-10-12', '2026-10-13', false, true, false),
    ).resolves.toBe(1.5);
    await expect(
      service.workingDuration('2026-10-12', '2026-10-13', false, true, true),
    ).resolves.toBe(1);
    // Mon 12 to Wed 14 = 3 days; half the first day = 2.5. Mon to Thu with both = 3.
    await expect(
      service.workingDuration('2026-10-12', '2026-10-14', false, true, false),
    ).resolves.toBe(2.5);
    await expect(
      service.workingDuration('2026-10-12', '2026-10-15', false, true, true),
    ).resolves.toBe(3);
  });

  it('rejects a start/end half day that falls on a weekend or holiday', async () => {
    // Sun 11 Oct is not worked, so it cannot be a half day.
    await expect(
      service.workingDuration('2026-10-11', '2026-10-13', false, true, false),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      service.workingDuration('2026-10-12', '2026-10-18', false, false, true),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects start/end half days on a single day or alongside a half-day request', async () => {
    await expect(
      service.workingDuration('2026-10-12', '2026-10-12', false, true, false),
    ).rejects.toBeInstanceOf(BadRequestException);
    await expect(
      service.workingDuration('2026-10-12', '2026-10-13', true, false, true),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});

describe('CalendarService leave visibility', () => {
  const leaveFindMany = jest.fn();
  const prisma = {
    holiday: { findMany: jest.fn().mockResolvedValue([]) },
    event: { findMany: jest.fn().mockResolvedValue([]) },
    leaveRequest: { findMany: leaveFindMany },
    employee: { findUnique: jest.fn().mockResolvedValue({ id: 'me' }) },
  } as any;
  const keys = new Set<string>();
  const rbac = {
    getUserPermissionKeys: jest.fn(() => Promise.resolve(keys)),
  } as any;
  const myTeam = {
    teamMemberIds: jest.fn().mockResolvedValue(['emp-2']),
  } as any;
  const service = new CalendarService(prisma, rbac, myTeam);
  const range = { from: '2026-10-01', to: '2026-10-31' };

  beforeEach(() => {
    jest.clearAllMocks();
    keys.clear();
    leaveFindMany.mockResolvedValue([]);
  });

  it('limits leave to yourself and your team', async () => {
    const result = await service.getCombined('user-1', range);

    expect(result.leaveScope).toBe('TEAM');
    expect(leaveFindMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          employeeId: { in: ['me', 'emp-2'] },
          status: 'APPROVED',
          startDate: { lte: day('2026-10-31') },
          endDate: { gte: day('2026-10-01') },
        }),
      }),
    );
  });

  it('shows company-wide leave to attendance:read-all holders', async () => {
    keys.add('attendance:read-all');

    const result = await service.getCombined('user-1', range);

    expect(result.leaveScope).toBe('COMPANY');
    expect(leaveFindMany.mock.calls[0][0].where.employeeId).toBeUndefined();
  });

  it('refuses another employee’s calendar outside your team', async () => {
    await expect(
      service.getForEmployee('user-1', 'emp-9', range),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('rejects oversized ranges', async () => {
    await expect(
      service.getCombined('user-1', { from: '2026-01-01', to: '2027-06-30' }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});

describe('EventsService', () => {
  const prisma = {
    event: {
      findUnique: jest.fn().mockResolvedValue({
        id: 'ev-1',
        startAt: day('2026-10-07'),
        endAt: null,
      }),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn().mockReturnValue('delete-event'),
    },
    eventAttendee: {
      deleteMany: jest.fn().mockReturnValue('delete-attendees'),
    },
    $transaction: jest.fn(),
  } as any;
  const service = new EventsService(prisma);

  it('removes attendees together with the event', async () => {
    await service.remove('ev-1');

    expect(prisma.eventAttendee.deleteMany).toHaveBeenCalledWith({
      where: { eventId: 'ev-1' },
    });
    expect(prisma.$transaction).toHaveBeenCalledWith([
      'delete-attendees',
      'delete-event',
    ]);
  });

  it('rejects an end before the start', () => {
    expect(() =>
      service.create(
        {
          title: 'Town hall',
          startAt: '2026-10-07T10:00:00.000Z',
          endAt: '2026-10-07T09:00:00.000Z',
        },
        'user-1',
      ),
    ).toThrow(BadRequestException);
  });

  it('can clear the end time on update', async () => {
    await service.update('ev-1', { endAt: null });

    expect(prisma.event.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ endAt: null }),
      }),
    );
  });
});

describe('HolidaysService', () => {
  const prisma = {
    holiday: { findFirst: jest.fn(), create: jest.fn() },
  } as any;
  const service = new HolidaysService(prisma);

  it('refuses a duplicate holiday on the same date', async () => {
    prisma.holiday.findFirst.mockResolvedValue({ id: 'h-1' });

    await expect(
      service.create(
        { name: 'Diwali', holidayDate: '2026-11-08', holidayType: 'NATIONAL' },
        'user-1',
      ),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('rejects impossible dates', async () => {
    await expect(
      service.create(
        { name: 'Bad', holidayDate: '2026-02-30', holidayType: 'COMPANY' },
        'user-1',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
