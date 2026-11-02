import { ChecklistAutoChecksService } from './checklist-auto-checks.service';
import { DEFAULT_ITEMS } from './checklist.defaults';

describe('ChecklistAutoChecksService', () => {
  const prisma = {
    employeePersonalInfo: { findUnique: jest.fn() },
    employeeEmergencyContact: { count: jest.fn() },
    employeeDocument: { count: jest.fn() },
    employee: { findUnique: jest.fn() },
    teamMember: { count: jest.fn() },
    employeeSalary: { count: jest.fn() },
    assetAssignment: { count: jest.fn() },
    exitLetter: { findMany: jest.fn() },
    team: { count: jest.fn() },
    project: { count: jest.fn() },
    taskAssignee: { count: jest.fn() },
    leaveRequest: { count: jest.fn() },
    finalSettlement: { count: jest.fn() },
  };
  let service: ChecklistAutoChecksService;

  beforeEach(() => {
    jest.resetAllMocks();
    service = new ChecklistAutoChecksService(prisma as any);
  });

  describe('onboarding checks', () => {
    it('ON-AC-01 personal info needs date of birth, phone and address', async () => {
      prisma.employeePersonalInfo.findUnique.mockResolvedValue({
        dateOfBirth: new Date(),
        phone: '999',
        addressLine1: 'x',
      });
      await expect(
        service.evaluate('PERSONAL_INFO_FILLED', 'e1'),
      ).resolves.toBe(true);

      prisma.employeePersonalInfo.findUnique.mockResolvedValue({
        dateOfBirth: new Date(),
        phone: '999',
        addressLine1: null,
      });
      await expect(
        service.evaluate('PERSONAL_INFO_FILLED', 'e1'),
      ).resolves.toBe(false);

      prisma.employeePersonalInfo.findUnique.mockResolvedValue(null);
      await expect(
        service.evaluate('PERSONAL_INFO_FILLED', 'e1'),
      ).resolves.toBe(false);
    });

    it('ON-AC-02 emergency contact needs at least one contact', async () => {
      prisma.employeeEmergencyContact.count.mockResolvedValue(1);
      await expect(
        service.evaluate('EMERGENCY_CONTACT_EXISTS', 'e1'),
      ).resolves.toBe(true);
      prisma.employeeEmergencyContact.count.mockResolvedValue(0);
      await expect(
        service.evaluate('EMERGENCY_CONTACT_EXISTS', 'e1'),
      ).resolves.toBe(false);
    });

    it('ON-AC-03 documents uploaded needs at least one document', async () => {
      prisma.employeeDocument.count.mockResolvedValue(2);
      await expect(service.evaluate('DOCUMENTS_UPLOADED', 'e1')).resolves.toBe(
        true,
      );
      prisma.employeeDocument.count.mockResolvedValue(0);
      await expect(service.evaluate('DOCUMENTS_UPLOADED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('ON-AC-04 documents verified needs documents and none unverified', async () => {
      prisma.employeeDocument.count
        .mockResolvedValueOnce(3)
        .mockResolvedValueOnce(0);
      await expect(service.evaluate('DOCUMENTS_VERIFIED', 'e1')).resolves.toBe(
        true,
      );

      prisma.employeeDocument.count
        .mockResolvedValueOnce(3)
        .mockResolvedValueOnce(1);
      await expect(service.evaluate('DOCUMENTS_VERIFIED', 'e1')).resolves.toBe(
        false,
      );

      // No documents at all is not "verified".
      prisma.employeeDocument.count
        .mockResolvedValueOnce(0)
        .mockResolvedValueOnce(0);
      await expect(service.evaluate('DOCUMENTS_VERIFIED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('ON-AC-05 team assigned needs a team membership and a reporting manager', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        reportingManagerId: 'm1',
      });
      prisma.teamMember.count.mockResolvedValue(1);
      await expect(service.evaluate('TEAM_ASSIGNED', 'e1')).resolves.toBe(true);

      prisma.teamMember.count.mockResolvedValue(0);
      await expect(service.evaluate('TEAM_ASSIGNED', 'e1')).resolves.toBe(
        false,
      );

      prisma.employee.findUnique.mockResolvedValue({
        reportingManagerId: null,
      });
      prisma.teamMember.count.mockResolvedValue(1);
      await expect(service.evaluate('TEAM_ASSIGNED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('ON-AC-06 salary assigned needs an active salary', async () => {
      prisma.employeeSalary.count.mockResolvedValue(1);
      await expect(service.evaluate('SALARY_ASSIGNED', 'e1')).resolves.toBe(
        true,
      );
      prisma.employeeSalary.count.mockResolvedValue(0);
      await expect(service.evaluate('SALARY_ASSIGNED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('ON-AC-07 asset assigned needs an active assignment', async () => {
      prisma.assetAssignment.count.mockResolvedValue(1);
      await expect(service.evaluate('ASSET_ASSIGNED', 'e1')).resolves.toBe(
        true,
      );
      prisma.assetAssignment.count.mockResolvedValue(0);
      await expect(service.evaluate('ASSET_ASSIGNED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('ON-AC-08 first login needs a recorded login time', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        user: { lastLoginAt: new Date() },
      });
      await expect(service.evaluate('FIRST_LOGIN', 'e1')).resolves.toBe(true);
      prisma.employee.findUnique.mockResolvedValue({
        user: { lastLoginAt: null },
      });
      await expect(service.evaluate('FIRST_LOGIN', 'e1')).resolves.toBe(false);
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.evaluate('FIRST_LOGIN', 'e1')).resolves.toBe(false);
    });
  });

  describe('offboarding checks', () => {
    it('OFF-AC-01 leadership handed over needs no team and no active project', async () => {
      prisma.team.count.mockResolvedValue(0);
      prisma.project.count.mockResolvedValue(0);
      await expect(
        service.evaluate('LEADERSHIP_HANDED_OVER', 'e1'),
      ).resolves.toBe(true);

      prisma.team.count.mockResolvedValue(1);
      await expect(
        service.evaluate('LEADERSHIP_HANDED_OVER', 'e1'),
      ).resolves.toBe(false);

      prisma.team.count.mockResolvedValue(0);
      prisma.project.count.mockResolvedValue(1);
      await expect(
        service.evaluate('LEADERSHIP_HANDED_OVER', 'e1'),
      ).resolves.toBe(false);
    });

    it('OFF-AC-02 open tasks reassigned needs zero unfinished assignments', async () => {
      prisma.taskAssignee.count.mockResolvedValue(0);
      await expect(
        service.evaluate('OPEN_TASKS_REASSIGNED', 'e1'),
      ).resolves.toBe(true);
      prisma.taskAssignee.count.mockResolvedValue(4);
      await expect(
        service.evaluate('OPEN_TASKS_REASSIGNED', 'e1'),
      ).resolves.toBe(false);
    });

    it('OFF-AC-03 no pending leave needs zero pending or sent-back requests', async () => {
      prisma.leaveRequest.count.mockResolvedValue(0);
      await expect(service.evaluate('NO_PENDING_LEAVE', 'e1')).resolves.toBe(
        true,
      );
      prisma.leaveRequest.count.mockResolvedValue(2);
      await expect(service.evaluate('NO_PENDING_LEAVE', 'e1')).resolves.toBe(
        false,
      );
    });

    it('OFF-AC-04 assets returned needs no active assignment', async () => {
      prisma.assetAssignment.count.mockResolvedValue(0);
      await expect(service.evaluate('ASSETS_RETURNED', 'e1')).resolves.toBe(
        true,
      );
      prisma.assetAssignment.count.mockResolvedValue(1);
      await expect(service.evaluate('ASSETS_RETURNED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('OFF-AC-05 settlement approved needs an approved or paid settlement', async () => {
      prisma.finalSettlement.count.mockResolvedValue(1);
      await expect(service.evaluate('SETTLEMENT_APPROVED', 'e1')).resolves.toBe(
        true,
      );
      prisma.finalSettlement.count.mockResolvedValue(0);
      await expect(service.evaluate('SETTLEMENT_APPROVED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('OFF-AC-06 letters issued needs both relieving and experience', async () => {
      prisma.exitLetter.findMany.mockResolvedValue([
        { type: 'RELIEVING' },
        { type: 'EXPERIENCE' },
      ]);
      await expect(service.evaluate('LETTERS_ISSUED', 'e1')).resolves.toBe(
        true,
      );
      prisma.exitLetter.findMany.mockResolvedValue([{ type: 'RELIEVING' }]);
      await expect(service.evaluate('LETTERS_ISSUED', 'e1')).resolves.toBe(
        false,
      );
      prisma.exitLetter.findMany.mockResolvedValue([]);
      await expect(service.evaluate('LETTERS_ISSUED', 'e1')).resolves.toBe(
        false,
      );
    });

    it('OFF-AC-07 access revoked is true only when the login is disabled', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        user: { isActive: false },
      });
      await expect(service.evaluate('ACCESS_REVOKED', 'e1')).resolves.toBe(
        true,
      );
      prisma.employee.findUnique.mockResolvedValue({
        user: { isActive: true },
      });
      await expect(service.evaluate('ACCESS_REVOKED', 'e1')).resolves.toBe(
        false,
      );
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.evaluate('ACCESS_REVOKED', 'e1')).resolves.toBe(
        false,
      );
    });
  });

  it('AC-99 an unknown key never counts as done', async () => {
    expect(service.has('TYPO_KEY')).toBe(false);
    expect(service.has(null)).toBe(false);
    await expect(service.evaluate('TYPO_KEY', 'e1')).resolves.toBe(false);
  });

  it('AC-98 every default checklist item points at a registered check', () => {
    const missing = [...DEFAULT_ITEMS.ONBOARDING, ...DEFAULT_ITEMS.OFFBOARDING]
      .filter((item) => item.kind === 'AUTO')
      .filter((item) => !service.has(item.autoCheckKey))
      .map((item) => item.title);
    expect(missing).toEqual([]);
  });
});
