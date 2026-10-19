import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { SettlementService } from './settlement.service';

describe('SettlementService', () => {
  const prisma = {
    employeeExit: { findUnique: jest.fn() },
    employeeSalary: { findFirst: jest.fn() },
    payrollItem: { findFirst: jest.fn() },
    leaveBalance: { findMany: jest.fn() },
    finalSettlement: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
    },
    finalSettlementLine: {
      count: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
  };
  const audit = { log: jest.fn().mockResolvedValue(undefined) };
  let service: SettlementService;

  beforeEach(() => {
    jest.resetAllMocks();
    audit.log.mockResolvedValue(undefined);
    service = new SettlementService(prisma as any, audit as any);
  });

  it('will not prepare a settlement before the exit is approved', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue({
      id: 'x1',
      status: 'SUBMITTED',
      employee: { joiningDate: new Date() },
    });

    await expect(service.generate('x1', 'u1')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(prisma.finalSettlement.create).not.toHaveBeenCalled();
  });

  it('needs a salary on record to suggest anything', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue({
      id: 'x1',
      employeeId: 'e1',
      status: 'NOTICE_PERIOD',
      approvedLastDay: new Date('2026-10-15'),
      employee: { joiningDate: new Date('2024-01-01') },
    });
    prisma.finalSettlement.findUnique.mockResolvedValue(null);
    prisma.employeeSalary.findFirst.mockResolvedValue(null);

    await expect(service.generate('x1', 'u1')).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });

  it('refuses to approve an empty settlement', async () => {
    prisma.finalSettlement.findUnique.mockResolvedValue({
      id: 's1',
      status: 'DRAFT',
    });
    prisma.finalSettlementLine.count.mockResolvedValue(0);

    await expect(service.approve('x1', 'u1')).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });

  it('freezes the lines once the settlement is approved', async () => {
    prisma.finalSettlementLine.findUnique.mockResolvedValue({
      id: 'l1',
      settlementId: 's1',
      code: 'MANUAL',
      settlement: { exitId: 'x1' },
    });
    prisma.finalSettlement.findUnique.mockResolvedValue({
      id: 's1',
      status: 'APPROVED',
    });

    await expect(service.removeLine('l1', 'u1')).rejects.toBeInstanceOf(
      ConflictException,
    );
    expect(prisma.finalSettlementLine.delete).not.toHaveBeenCalled();
  });

  it('only a draft-approved settlement can be marked paid', async () => {
    prisma.finalSettlement.findUnique.mockResolvedValue({ id: 's1' });
    prisma.finalSettlement.updateMany.mockResolvedValue({ count: 0 });

    await expect(service.markPaid('x1', 'UTR123', 'u1')).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('404s when there is no settlement to pay', async () => {
    prisma.finalSettlement.findUnique.mockResolvedValue(null);

    await expect(service.markPaid('x1', 'UTR123', 'u1')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
