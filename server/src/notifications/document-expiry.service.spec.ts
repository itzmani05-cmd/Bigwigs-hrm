import { DocumentExpiryService } from './document-expiry.service';

describe('DocumentExpiryService.checkExpiring', () => {
  const now = new Date('2026-10-07T09:00:00Z');
  const employee = {
    id: 'emp-1',
    userId: 'u-priya',
    firstName: 'Priya',
    lastName: 'Raman',
    displayName: null,
  };

  const prisma = { employeeDocument: { findMany: jest.fn() } };
  const notifications = {
    notify: jest.fn(),
    usersWithPermission: jest.fn(),
    alreadyNotified: jest.fn(),
  };

  let service: DocumentExpiryService;
  beforeEach(() => {
    jest.clearAllMocks();
    notifications.usersWithPermission.mockResolvedValue(['u-hr', 'u-priya']);
    notifications.alreadyNotified.mockResolvedValue(false);
    service = new DocumentExpiryService(prisma as any, notifications as any);
  });

  it('looks 30 days ahead, for current employees only', async () => {
    prisma.employeeDocument.findMany.mockResolvedValue([]);

    await service.checkExpiring(now);

    const { where } = prisma.employeeDocument.findMany.mock.calls[0][0];
    expect(where.expiresAt.lte).toEqual(new Date('2026-11-06T09:00:00Z'));
    expect(where.employee).toEqual({
      employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] },
    });
  });

  it('warns the employee by email and HR in-app, without telling the employee twice', async () => {
    prisma.employeeDocument.findMany.mockResolvedValue([
      {
        id: 'doc-1',
        documentName: 'Passport',
        expiresAt: new Date('2026-10-20T00:00:00Z'),
        employee,
      },
    ]);

    await expect(service.checkExpiring(now)).resolves.toBe(1);

    const calls = notifications.notify.mock.calls as Array<
      [string[], Record<string, unknown>]
    >;
    expect(calls).toHaveLength(2);
    expect(calls[0]).toEqual([
      ['u-priya'],
      expect.objectContaining({
        type: 'DOCUMENT_EXPIRING',
        title: 'Your document "Passport" expires on 20 Oct 2026',
        link: '/settings',
        email: true,
        entityId: 'doc-1',
      }),
    ]);
    expect(calls[1]).toEqual([
      ['u-hr'],
      expect.objectContaining({
        title: `Priya Raman's "Passport" expires on 20 Oct 2026`,
        link: '/employees/emp-1',
      }),
    ]);
  });

  it('says "expired" for documents already past their date', async () => {
    prisma.employeeDocument.findMany.mockResolvedValue([
      {
        id: 'doc-1',
        documentName: 'Visa',
        expiresAt: new Date('2026-09-30T00:00:00Z'),
        employee,
      },
    ]);
    notifications.usersWithPermission.mockResolvedValue([]);

    await service.checkExpiring(now);

    expect(notifications.notify.mock.calls[0][1].title).toBe(
      'Your document "Visa" expired on 30 Sept 2026',
    );
  });

  it('sends nothing on later runs once everyone has been told', async () => {
    prisma.employeeDocument.findMany.mockResolvedValue([
      {
        id: 'doc-1',
        documentName: 'Passport',
        expiresAt: new Date('2026-10-20T00:00:00Z'),
        employee,
      },
    ]);
    notifications.alreadyNotified.mockResolvedValue(true);

    await expect(service.checkExpiring(now)).resolves.toBe(0);
    expect(notifications.notify).not.toHaveBeenCalled();
  });
});
