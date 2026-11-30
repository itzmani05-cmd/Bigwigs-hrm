import {
  BadRequestException,
  NotFoundException,
  ValidationPipe,
} from '@nestjs/common';
import {
  decryptAccountNumber,
  encryptAccountNumber,
  maskAccountNumber,
} from './bank-crypto';
import { BankDetailsService } from './bank-details.service';
import { SaveBankDetailsDto } from './dto/bank-details.dto';

const pipe = new ValidationPipe({ whitelist: true, transform: true });
const validate = (value: object) =>
  pipe.transform(value, {
    type: 'body',
    metatype: SaveBankDetailsDto,
  }) as Promise<SaveBankDetailsDto>;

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

describe('SaveBankDetailsDto', () => {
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
      upsert: jest.fn(({ create }: { create: object }) =>
        Promise.resolve(create),
      ),
    },
  };
  return { service: new BankDetailsService(prisma as never), prisma };
};

const stored = (over: object = {}) => ({
  employeeId: 'emp-1',
  accountHolderName: 'Asha Rao',
  bankName: 'HDFC Bank',
  branchName: null,
  accountNumberEnc: encryptAccountNumber('50100123456789'),
  accountLast4: '6789',
  ifsc: 'HDFC0001234',
  accountType: 'SAVINGS',
  approvedAt: new Date(),
  ...over,
});

describe('BankDetailsService', () => {
  it('saves the details straight away, with the account number encrypted', async () => {
    const { service, prisma } = makeService();

    const result = await service.save('emp-1', await validate(valid), 'user-1');

    const call = prisma.employeeBankDetail.upsert.mock
      .calls[0][0] as unknown as {
      where: object;
      update: Record<string, string>;
    };
    expect(call.where).toEqual({ employeeId: 'emp-1' });
    expect(call.update.accountNumberEnc).not.toContain('50100123456789');
    expect(decryptAccountNumber(call.update.accountNumberEnc)).toBe(
      '50100123456789',
    );
    expect(call.update.approvedById).toBe('user-1');
    expect(JSON.stringify(result)).not.toContain('50100123456789');
    expect(result.accountNumberMasked).toBe('XXXXXX6789');
  });

  it('refuses to save for an employee who does not exist', async () => {
    const { service, prisma } = makeService();
    prisma.employee.findUnique.mockResolvedValue(null);

    await expect(
      service.save('nobody', await validate(valid), 'user-1'),
    ).rejects.toThrow(NotFoundException);
    expect(prisma.employeeBankDetail.upsert).not.toHaveBeenCalled();
  });

  it('never returns the account number from the profile view', async () => {
    const { service, prisma } = makeService();
    prisma.employeeBankDetail.findUnique.mockResolvedValue(stored());

    const view = await service.getForEmployee('emp-1');
    const json = JSON.stringify(view);

    expect(json).not.toContain('50100123456789');
    expect(json).not.toContain('v1:');
    expect(view.current?.accountNumberMasked).toBe('XXXXXX6789');
  });

  it('gives payroll the decrypted number', async () => {
    const { service, prisma } = makeService();
    prisma.employeeBankDetail.findMany.mockResolvedValue([stored()]);

    const map = await service.getForPayroll(['emp-1', 'emp-2']);

    expect(map.get('emp-1')?.accountNumber).toBe('50100123456789');
    expect(map.has('emp-2')).toBe(false);
  });
});
