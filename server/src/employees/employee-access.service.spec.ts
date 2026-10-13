import { ForbiddenException } from '@nestjs/common';
import {
  ELEVATED_DOCUMENT_KEYS,
  ELEVATED_EMPLOYEE_KEYS,
  EmployeeAccessService,
} from './employee-access.service';

const user = { id: 'user-1' } as never;

const make = (keys: string[], ownerUserId: string | null) => {
  const prisma = {
    employee: {
      findUnique: jest
        .fn()
        .mockResolvedValue(
          ownerUserId === null ? null : { userId: ownerUserId },
        ),
    },
  };
  const rbac = {
    getUserPermissionKeys: jest.fn().mockResolvedValue(new Set(keys)),
  };
  return {
    service: new EmployeeAccessService(prisma as never, rbac as never),
    prisma,
  };
};

describe('EmployeeAccessService', () => {
  it('lets an employee work on their own record', async () => {
    const { service } = make(['employee-documents:read'], 'user-1');
    await expect(
      service.assertSelfOrElevated(user, 'emp-1', ELEVATED_DOCUMENT_KEYS),
    ).resolves.toBeUndefined();
  });

  it("refuses an employee another person's record", async () => {
    const { service } = make(['employee-documents:read'], 'someone-else');
    await expect(
      service.assertSelfOrElevated(user, 'emp-2', ELEVATED_DOCUMENT_KEYS),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('refuses a record that does not exist rather than revealing it', async () => {
    const { service } = make([], null);
    await expect(
      service.assertSelfOrElevated(user, 'nope', ELEVATED_EMPLOYEE_KEYS),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('lets HR and admins reach any record without a lookup', async () => {
    const { service, prisma } = make(['employees:update'], 'someone-else');
    await expect(
      service.assertSelfOrElevated(user, 'emp-2', ELEVATED_EMPLOYEE_KEYS),
    ).resolves.toBeUndefined();
    expect(prisma.employee.findUnique).not.toHaveBeenCalled();
  });

  it('treats document verifiers as elevated for documents only', async () => {
    const verifier = make(['employee-documents:verify'], 'someone-else');
    await expect(
      verifier.service.assertSelfOrElevated(
        user,
        'emp-2',
        ELEVATED_DOCUMENT_KEYS,
      ),
    ).resolves.toBeUndefined();

    const sameKeyOnPersonalInfo = make(
      ['employee-documents:verify'],
      'someone-else',
    );
    await expect(
      sameKeyOnPersonalInfo.service.assertSelfOrElevated(
        user,
        'emp-2',
        ELEVATED_EMPLOYEE_KEYS,
      ),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });
});
