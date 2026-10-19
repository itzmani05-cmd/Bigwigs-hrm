import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ChecklistTemplatesService } from './checklist-templates.service';

const item = (over: Record<string, unknown> = {}) => ({
  title: 'Collect badge',
  kind: 'MANUAL' as const,
  isRequired: true,
  ...over,
});

describe('ChecklistTemplatesService', () => {
  const prisma = {
    checklistTemplate: { findUnique: jest.fn(), findMany: jest.fn() },
    checklistTemplateItem: { deleteMany: jest.fn(), createMany: jest.fn() },
    $transaction: jest.fn().mockResolvedValue([]),
  };
  const audit = { log: jest.fn().mockResolvedValue(undefined) };
  const autoChecks = { has: jest.fn(), keys: jest.fn().mockReturnValue([]) };
  const checklists = { ensureDefaultTemplates: jest.fn() };
  let service: ChecklistTemplatesService;

  beforeEach(() => {
    jest.resetAllMocks();
    prisma.$transaction.mockResolvedValue([]);
    prisma.checklistTemplate.findMany.mockResolvedValue([]);
    autoChecks.keys.mockReturnValue([]);
    audit.log.mockResolvedValue(undefined);
    service = new ChecklistTemplatesService(
      prisma as any,
      audit as any,
      autoChecks as any,
      checklists as any,
    );
  });

  it('404s for an unknown template', async () => {
    prisma.checklistTemplate.findUnique.mockResolvedValue(null);

    await expect(
      service.replaceItems('t1', [item()], 'u1'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects a system step that points at no known check', async () => {
    prisma.checklistTemplate.findUnique.mockResolvedValue({
      id: 't1',
      type: 'ONBOARDING',
    });
    autoChecks.has.mockReturnValue(false);

    await expect(
      service.replaceItems(
        't1',
        [item({ kind: 'AUTO', autoCheckKey: 'NOPE' })],
        'u1',
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('saves the items in the order given and clears the key on manual steps', async () => {
    prisma.checklistTemplate.findUnique.mockResolvedValue({
      id: 't1',
      type: 'ONBOARDING',
    });
    autoChecks.has.mockReturnValue(true);

    await service.replaceItems(
      't1',
      [
        item({ title: 'First', autoCheckKey: 'FIRST_LOGIN' }),
        item({ title: 'Second', kind: 'AUTO', autoCheckKey: 'FIRST_LOGIN' }),
      ],
      'u1',
    );

    const rows = prisma.checklistTemplateItem.createMany.mock.calls[0][0].data;
    expect(
      rows.map((row: any) => [row.title, row.sortOrder, row.autoCheckKey]),
    ).toEqual([
      ['First', 0, null],
      ['Second', 1, 'FIRST_LOGIN'],
    ]);
    expect(audit.log).toHaveBeenCalled();
  });
});
