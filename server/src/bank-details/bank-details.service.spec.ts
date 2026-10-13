import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  ValidationPipe,
} from '@nestjs/common';
import {
  decryptAccountNumber,
  encryptAccountNumber,
  maskAccountNumber,
} from './bank-crypto';
import { BankDetailsService } from './bank-details.service';
import { RequestBankDetailsChangeDto } from './dto/bank-details.dto';

const pipe = new ValidationPipe({ whitelist: true, transform: true });
const validate = (value: object) =>
  pipe.transform(value, {
    type: 'body',
    metatype: RequestBankDetailsChangeDto,
  }) as Promise<RequestBankDetailsChangeDto>;

const valid = {
  accountHolderName: 'Asha Rao',
  bankName: 'HDFC Bank',
  accountNumber: '50100123456789',
  ifsc: 'HDFC0001234',
  accountType: 'SAVINGS',
};

describe('bank-crypto', () => {
  it('round-trips and never stores the plain number', () => {
    const stored = encryptAccountNumber('50100123456789');
    expect(stored).not.toContain('50100123456789');
    expect(stored.startsWith('v1:')).toBe(true);
    expect(decryptAccountNumber(stored)).toBe('50100123456789');
  });

  it('uses a fresh IV, so equal numbers encrypt differently', () => {
    expect(encryptAccountNumber('123456789')).not.toBe(
      encryptAccountNumber('123456789'),
    );
  });

  it('detects tampering', () => {
    const [v, iv, tag, data] = encryptAccountNumber('123456789').split(':');
    const flipped = Buffer.from(data, 'base64');
    flipped[0] ^= 1;
    expect(() =>
      decryptAccountNumber([v, iv, tag, flipped.toString('base64')].join(':')),
    ).toThrow();
  });

  it('masks all but the last four digits', () => {
    expect(maskAccountNumber('6789')).toBe('XXXXXX6789');
  });
});

describe('RequestBankDetailsChangeDto', () => {
  it('accepts valid details and tidies the input', async () => {
    const dto = await validate({
      ...valid,
      accountNumber: '5010 0123-4567 89',
      ifsc: ' hdfc0001234 ',
      bankName: '  HDFC Bank ',
    });
    expect(dto.accountNumber).toBe('50100123456789');
    expect(dto.ifsc).toBe('HDFC0001234');
    expect(dto.bankName).toBe('HDFC Bank');
  });

  it.each([
    ['a short account number', { accountNumber: '12345' }],
    ['letters in the account number', { accountNumber: '1234ABCD5678' }],
    ['a malformed IFSC', { ifsc: 'HDFC1234567' }],
    ['a blank bank name', { bankName: '   ' }],
    ['an unknown account type', { accountType: 'JOINT' }],
  ])('rejects %s', async (_label, override) => {
    await expect(validate({ ...valid, ...override })).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});

const makeService = () => {
  const prisma = {
    employee: {
      findUnique: jest.fn().mockResolvedValue({ id: 'emp-1' }),
    },
    employeeBankDetail: {
      findUnique: jest.fn().mockResolvedValue(null),
      findMany: jest.fn().mockResolvedValue([]),
      upsert: jest.fn().mockResolvedValue({}),
    },
    bankDetailChangeRequest: {
      findUnique: jest.fn(),
      findFirst: jest.fn().mockResolvedValue(null),
      findMany: jest.fn().mockResolvedValue([]),
      create: jest.fn(({ data }: { data: object }) =>
        Promise.resolve({
          id: 'req-1',
          status: 'PENDING',
          requestedAt: new Date(),
          decidedAt: null,
          decisionNote: null,
          branchName: null,
          ...data,
        }),
      ),
      update: jest.fn(({ data }: { data: object }) =>
        Promise.resolve({
          id: 'req-1',
          requestedAt: new Date(),
          accountHolderName: 'Asha Rao',
          bankName: 'HDFC Bank',
          branchName: null,
          accountLast4: '6789',
          ifsc: 'HDFC0001234',
          accountType: 'SAVINGS',
          decisionNote: null,
          ...data,
        }),
      ),
      updateMany: jest.fn().mockResolvedValue({ count: 0 }),
    },
    $transaction: jest.fn((ops: Promise<unknown>[]) => Promise.all(ops)),
  };
  return { service: new BankDetailsService(prisma as never), prisma };
};

const pendingRequest = (over: object = {}) => ({
  id: 'req-1',
  employeeId: 'emp-1',
  status: 'PENDING',
  requestedById: 'user-emp',
  accountHolderName: 'Asha Rao',
  bankName: 'HDFC Bank',
  branchName: null,
  accountNumberEnc: encryptAccountNumber('50100123456789'),
  accountLast4: '6789',
  ifsc: 'HDFC0001234',
  accountType: 'SAVINGS',
  requestedAt: new Date(),
  decidedAt: null,
  decisionNote: null,
  ...over,
});

describe('BankDetailsService', () => {
  it('stores a change as a pending, encrypted request and supersedes an older one', async () => {
    const { service, prisma } = makeService();
    const dto = await validate(valid);

    const result = await service.requestChange('emp-1', dto, 'user-emp');

    expect(prisma.bankDetailChangeRequest.updateMany).toHaveBeenCalledWith({
      where: { employeeId: 'emp-1', status: 'PENDING' },
      data: expect.objectContaining({ status: 'CANCELLED' }),
    });
    const data = prisma.bankDetailChangeRequest.create.mock.calls[0][0]
      .data as Record<string, string>;
    expect(data.accountNumberEnc).not.toContain('50100123456789');
    expect(decryptAccountNumber(data.accountNumberEnc)).toBe('50100123456789');
    expect(data.accountLast4).toBe('6789');
    expect(data.requestedById).toBe('user-emp');
    // Nothing reaches payroll until approval.
    expect(prisma.employeeBankDetail.upsert).not.toHaveBeenCalled();
    expect(JSON.stringify(result)).not.toContain('50100123456789');
    expect(result.accountNumberMasked).toBe('XXXXXX6789');
  });

  it('refuses a request identical to the approved details', async () => {
    const { service, prisma } = makeService();
    prisma.employeeBankDetail.findUnique.mockResolvedValue({
      accountHolderName: 'Asha Rao',
      bankName: 'HDFC Bank',
      branchName: null,
      accountNumberEnc: encryptAccountNumber('50100123456789'),
      accountLast4: '6789',
      ifsc: 'HDFC0001234',
      accountType: 'SAVINGS',
    });
    await expect(
      service.requestChange('emp-1', await validate(valid), 'user-emp'),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.bankDetailChangeRequest.create).not.toHaveBeenCalled();
  });

  it('never returns the account number from the profile view', async () => {
    const { service, prisma } = makeService();
    prisma.employeeBankDetail.findUnique.mockResolvedValue({
      accountHolderName: 'Asha Rao',
      bankName: 'HDFC Bank',
      branchName: null,
      accountNumberEnc: encryptAccountNumber('50100123456789'),
      accountLast4: '6789',
      ifsc: 'HDFC0001234',
      accountType: 'SAVINGS',
      approvedAt: new Date(),
    });
    prisma.bankDetailChangeRequest.findFirst.mockResolvedValue(
      pendingRequest(),
    );

    const view = await service.getForEmployee('emp-1');
    const json = JSON.stringify(view);

    expect(json).not.toContain('50100123456789');
    expect(json).not.toContain('v1:');
    expect(view.current?.accountNumberMasked).toBe('XXXXXX6789');
    expect(view.pending?.accountNumberMasked).toBe('XXXXXX6789');
  });

  it('approval makes the details current and records who approved', async () => {
    const { service, prisma } = makeService();
    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest(),
    );

    await service.approve('req-1', 'user-hr', 'Checked against cheque');

    const upsert = prisma.employeeBankDetail.upsert.mock.calls[0][0];
    expect(upsert.where).toEqual({ employeeId: 'emp-1' });
    expect(upsert.update.approvedById).toBe('user-hr');
    expect(upsert.update.accountLast4).toBe('6789');
    expect(prisma.bankDetailChangeRequest.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: 'APPROVED',
          decidedById: 'user-hr',
          decisionNote: 'Checked against cheque',
        }),
      }),
    );
  });

  it('does not let anyone approve a change they requested', async () => {
    const { service, prisma } = makeService();
    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest({ requestedById: 'user-hr' }),
    );
    await expect(service.approve('req-1', 'user-hr')).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    await expect(service.reject('req-1', 'user-hr')).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    expect(prisma.employeeBankDetail.upsert).not.toHaveBeenCalled();
  });

  it('rejection leaves the current details untouched', async () => {
    const { service, prisma } = makeService();
    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest(),
    );

    await service.reject('req-1', 'user-hr', 'Name does not match');

    expect(prisma.employeeBankDetail.upsert).not.toHaveBeenCalled();
    expect(prisma.bankDetailChangeRequest.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: 'REJECTED',
          decisionNote: 'Name does not match',
        }),
      }),
    );
  });

  it('cannot decide a request twice', async () => {
    const { service, prisma } = makeService();
    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest({ status: 'APPROVED' }),
    );
    await expect(service.approve('req-1', 'user-hr')).rejects.toBeInstanceOf(
      ConflictException,
    );
  });

  it('lets only the requester cancel, and only while pending', async () => {
    const { service, prisma } = makeService();
    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest(),
    );
    await expect(
      service.cancel('emp-1', 'req-1', 'someone-else'),
    ).rejects.toBeInstanceOf(ForbiddenException);

    await service.cancel('emp-1', 'req-1', 'user-emp');
    expect(prisma.bankDetailChangeRequest.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: 'CANCELLED' }),
      }),
    );

    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest({ status: 'REJECTED' }),
    );
    await expect(
      service.cancel('emp-1', 'req-1', 'user-emp'),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('reveals the full proposed number to reviewers only through revealRequest', async () => {
    const { service, prisma } = makeService();
    prisma.bankDetailChangeRequest.findUnique.mockResolvedValue(
      pendingRequest(),
    );
    const revealed = await service.revealRequest('req-1');
    expect(revealed.accountNumber).toBe('50100123456789');

    prisma.bankDetailChangeRequest.findMany.mockResolvedValue([
      {
        ...pendingRequest(),
        employee: { id: 'emp-1' },
        requestedBy: { fullName: 'Asha', email: 'a@x.com' },
        decidedBy: null,
      },
    ]);
    const queue = await service.listRequests('PENDING');
    expect(JSON.stringify(queue)).not.toContain('50100123456789');
  });

  it('gives payroll the decrypted number for approved details', async () => {
    const { service, prisma } = makeService();
    prisma.employeeBankDetail.findMany.mockResolvedValue([
      {
        employeeId: 'emp-1',
        accountHolderName: 'Asha Rao',
        bankName: 'HDFC Bank',
        branchName: null,
        accountNumberEnc: encryptAccountNumber('50100123456789'),
        accountLast4: '6789',
        ifsc: 'HDFC0001234',
        accountType: 'SAVINGS',
      },
    ]);
    const map = await service.getForPayroll(['emp-1', 'emp-2']);
    expect(map.get('emp-1')?.accountNumber).toBe('50100123456789');
    expect(map.has('emp-2')).toBe(false);
  });
});
