import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client';
import { WorkSessionsService } from './work-sessions.service';

describe('WorkSessionsService', () => {
  const attendanceFindUnique = jest.fn();
  const attendanceUpdate = jest.fn();
  const workSessionFindFirst = jest.fn();
  const workSessionFindMany = jest.fn();
  const workSessionFindUnique = jest.fn();
  const workSessionCreate = jest.fn();
  const workSessionUpdate = jest.fn();
  const transaction = jest.fn((arg: unknown) =>
    typeof arg === 'function'
      ? (arg as (tx: unknown) => unknown)(prisma)
      : Promise.all(arg as Promise<unknown>[]),
  );

  const prisma = {
    attendance: { findUnique: attendanceFindUnique, update: attendanceUpdate },
    workSession: {
      findFirst: workSessionFindFirst,
      findMany: workSessionFindMany,
      findUnique: workSessionFindUnique,
      create: workSessionCreate,
      update: workSessionUpdate,
    },
    $transaction: transaction,
  } as any;

  const access = {
    requireEmployeeId: jest.fn().mockResolvedValue('emp-1'),
    assertOwnOrElevated: jest.fn(),
  } as any;

  let service: WorkSessionsService;

  beforeEach(() => {
    jest.clearAllMocks();
    access.requireEmployeeId.mockResolvedValue('emp-1');
    service = new WorkSessionsService(prisma, access);
  });

  describe('start', () => {
    it('starts a new session when checked in, not checked out, and no active session exists', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        employeeId: 'emp-1',
        checkInAt: new Date(),
        checkOutAt: null,
      });
      workSessionFindFirst.mockResolvedValue(null);
      workSessionCreate.mockResolvedValue({ id: 'ws-1' });

      await service.start('att-1', 'user-1');

      expect(workSessionCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            attendanceId: 'att-1',
            employeeId: 'emp-1',
          }),
        }),
      );
    });

    it('rejects starting a second concurrent active session', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        employeeId: 'emp-1',
        checkInAt: new Date(),
        checkOutAt: null,
      });
      workSessionFindFirst.mockResolvedValue({
        id: 'ws-existing',
        endedAt: null,
      });

      await expect(service.start('att-1', 'user-1')).rejects.toBeInstanceOf(
        ConflictException,
      );
      expect(workSessionCreate).not.toHaveBeenCalled();
    });

    it('converts a concurrent duplicate start (DB unique violation) into a ConflictException', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        employeeId: 'emp-1',
        checkInAt: new Date(),
        checkOutAt: null,
      });
      workSessionFindFirst.mockResolvedValue(null);
      workSessionCreate.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
          code: 'P2002',
          clientVersion: '7.10.0',
        }),
      );

      await expect(service.start('att-1', 'user-1')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });

    it('rejects starting a session before checking in', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        employeeId: 'emp-1',
        checkInAt: null,
        checkOutAt: null,
      });

      await expect(service.start('att-1', 'user-1')).rejects.toBeInstanceOf(
        BadRequestException,
      );
    });

    it('rejects starting a session on someone else’s attendance record', async () => {
      attendanceFindUnique.mockResolvedValue({
        id: 'att-1',
        employeeId: 'emp-2',
        checkInAt: new Date(),
        checkOutAt: null,
      });

      await expect(service.start('att-1', 'user-1')).rejects.toBeInstanceOf(
        ForbiddenException,
      );
    });
  });

  describe('end', () => {
    it('computes duration and recomputes the attendance total', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date(Date.now() - 90 * 60_000),
        endedAt: null,
      });
      workSessionUpdate.mockResolvedValue({ id: 'ws-1' });
      workSessionFindMany.mockResolvedValue([{ durationMinutes: 90 }]);

      await service.end('ws-1', 'user-1');

      const updateData = workSessionUpdate.mock.calls[0][0].data;
      expect(updateData.durationMinutes).toBeGreaterThanOrEqual(89);
      expect(updateData.durationMinutes).toBeLessThanOrEqual(91);
      expect(attendanceUpdate).toHaveBeenCalledWith({
        where: { id: 'att-1' },
        data: { totalWorkMinutes: 90 },
      });
    });

    it('rejects ending a session whose start is in the future', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date(Date.now() + 60 * 60_000),
        endedAt: null,
      });

      await expect(service.end('ws-1', 'user-1')).rejects.toBeInstanceOf(
        BadRequestException,
      );
      expect(workSessionUpdate).not.toHaveBeenCalled();
    });

    it('rejects ending an already-ended session', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date(),
        endedAt: new Date(),
      });

      await expect(service.end('ws-1', 'user-1')).rejects.toBeInstanceOf(
        ConflictException,
      );
    });
  });

  describe('update', () => {
    it('rejects moving an open session’s start into the future', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date('2026-03-05T09:00:00.000Z'),
        endedAt: null,
      });

      await expect(
        service.update(
          'ws-1',
          { startedAt: new Date(Date.now() + 3_600_000).toISOString() },
          'user-1',
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
      expect(workSessionUpdate).not.toHaveBeenCalled();
    });

    it('rejects an end time that is not after the start time', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date('2026-03-05T09:00:00.000Z'),
        endedAt: null,
      });

      await expect(
        service.update(
          'ws-1',
          {
            startedAt: '2026-03-05T10:00:00.000Z',
            endedAt: '2026-03-05T09:30:00.000Z',
          },
          'user-1',
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('rejects a correction that overlaps another session on the same attendance day', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date('2026-03-05T09:00:00.000Z'),
        endedAt: null,
      });
      workSessionFindMany.mockResolvedValue([
        {
          id: 'ws-2',
          startedAt: new Date('2026-03-05T11:00:00.000Z'),
          endedAt: new Date('2026-03-05T13:00:00.000Z'),
        },
      ]);

      await expect(
        service.update(
          'ws-1',
          { endedAt: '2026-03-05T12:00:00.000Z' },
          'user-1',
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
    });

    it('accepts a valid correction and recomputes duration + attendance total', async () => {
      workSessionFindUnique.mockResolvedValue({
        id: 'ws-1',
        employeeId: 'emp-1',
        attendanceId: 'att-1',
        startedAt: new Date('2026-03-05T09:00:00.000Z'),
        endedAt: null,
      });
      workSessionFindMany
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([{ durationMinutes: 120 }]);
      workSessionUpdate.mockResolvedValue({ id: 'ws-1' });

      await service.update(
        'ws-1',
        { endedAt: '2026-03-05T11:00:00.000Z' },
        'user-1',
      );

      expect(workSessionUpdate.mock.calls[0][0].data.durationMinutes).toBe(120);
      expect(attendanceUpdate).toHaveBeenCalledWith({
        where: { id: 'att-1' },
        data: { totalWorkMinutes: 120 },
      });
    });
  });
});
