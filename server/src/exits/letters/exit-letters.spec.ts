import { ConflictException, NotFoundException } from '@nestjs/common';
import { ExitLetterPdfService } from './exit-letter-pdf.service';
import { ExitLettersService } from './exit-letters.service';
import { buildLetter, type LetterData } from './letter-content';

const data: LetterData = {
  company: 'BigWigs',
  employeeName: 'Asha Rao',
  employeeCode: 'E001',
  designation: 'Software Engineer',
  department: 'Engineering',
  joiningDate: new Date('2024-01-10'),
  lastWorkingDay: new Date('2026-10-15'),
  submittedAt: new Date('2026-09-15'),
  exitType: 'RESIGNATION',
  settlementCleared: true,
};

describe('buildLetter', () => {
  it('states the role and the employment dates in the experience certificate', () => {
    const letter = buildLetter('EXPERIENCE', data);

    expect(letter.title).toBe('Experience Certificate');
    expect(letter.paragraphs[0]).toContain('Asha Rao (Employee ID E001)');
    expect(letter.paragraphs[0]).toContain('as Software Engineer');
    expect(letter.paragraphs[0]).toContain(
      'from 10 January 2024 to 15 October 2026',
    );
  });

  it('refers to the accepted resignation in the relieving letter', () => {
    const letter = buildLetter('RELIEVING', data);

    expect(letter.salutation).toBe('Dear Asha Rao,');
    expect(letter.paragraphs[0]).toContain(
      'resignation submitted on 15 September 2026',
    );
    expect(letter.paragraphs[0]).toContain(
      'close of business on 15 October 2026',
    );
  });

  it('only mentions cleared dues when the settlement is actually approved', () => {
    const cleared = buildLetter('RELIEVING', data).paragraphs.join(' ');
    const open = buildLetter('RELIEVING', {
      ...data,
      settlementCleared: false,
    }).paragraphs.join(' ');

    expect(cleared).toContain('full and final settlement has been processed');
    expect(open).not.toContain('settlement');
  });

  it('words a termination differently from a resignation', () => {
    const letter = buildLetter('RELIEVING', {
      ...data,
      exitType: 'TERMINATION',
    });

    expect(letter.paragraphs[0]).toContain('termination of your employment');
    expect(letter.paragraphs[0]).not.toContain('resignation');
  });
});

describe('ExitLetterPdfService', () => {
  it('renders a real PDF', async () => {
    const buffer = await new ExitLetterPdfService().render(
      buildLetter('EXPERIENCE', data),
      { referenceNo: 'EXP/E001/20261015', issuedAt: new Date('2026-10-16') },
    );

    expect(buffer.subarray(0, 5).toString()).toBe('%PDF-');
    expect(buffer.length).toBeGreaterThan(1000);
  });
});

describe('ExitLettersService', () => {
  const prisma = {
    employeeExit: { findUnique: jest.fn() },
    exitLetter: {
      findMany: jest.fn(),
      create: jest.fn(),
      findUnique: jest.fn(),
    },
  };
  const audit = { log: jest.fn().mockResolvedValue(undefined) };
  const pdf = { render: jest.fn() };
  let service: ExitLettersService;

  const exit = (over: Record<string, unknown> = {}) => ({
    id: 'x1',
    status: 'CLEARED',
    type: 'RESIGNATION',
    submittedAt: new Date('2026-09-15'),
    approvedLastDay: new Date('2026-10-15'),
    settlement: { status: 'APPROVED' },
    employee: {
      employeeCode: 'E001',
      firstName: 'Asha',
      lastName: 'Rao',
      displayName: null,
      joiningDate: new Date('2024-01-10'),
      designation: { name: 'Engineer' },
      department: null,
    },
    ...over,
  });

  beforeEach(() => {
    jest.resetAllMocks();
    audit.log.mockResolvedValue(undefined);
    service = new ExitLettersService(prisma as any, audit as any, pdf);
  });

  it('will not issue letters before access is revoked', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(
      exit({ status: 'NOTICE_PERIOD' }),
    );

    await expect(
      service.issue('x1', 'EXPERIENCE', 'u1'),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.exitLetter.create).not.toHaveBeenCalled();
  });

  it('holds the relieving letter until the settlement is approved', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(
      exit({ settlement: { status: 'DRAFT' } }),
    );

    await expect(service.issue('x1', 'RELIEVING', 'u1')).rejects.toThrow(
      /settlement/,
    );
  });

  it('issues with a stable reference built from the employee code and last day', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(exit());
    prisma.exitLetter.create.mockResolvedValue({
      type: 'RELIEVING',
      referenceNo: 'REL/E001/20261015',
      issuedAt: new Date(),
    });

    await service.issue('x1', 'RELIEVING', 'u1');

    expect(prisma.exitLetter.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ referenceNo: 'REL/E001/20261015' }),
      }),
    );
    expect(audit.log).toHaveBeenCalled();
  });

  it('reports a duplicate issue as a conflict', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(exit());
    prisma.exitLetter.create.mockRejectedValue({ code: 'P2002' });

    await expect(
      service.issue('x1', 'EXPERIENCE', 'u1'),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('does not render a letter that was never issued', async () => {
    prisma.employeeExit.findUnique.mockResolvedValue(exit());
    prisma.exitLetter.findUnique.mockResolvedValue(null);

    await expect(service.render('x1', 'EXPERIENCE')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('renders the issued letter using its stored reference and date', async () => {
    const issuedAt = new Date('2026-10-16');
    prisma.employeeExit.findUnique.mockResolvedValue(exit());
    prisma.exitLetter.findUnique.mockResolvedValue({
      referenceNo: 'EXP/E001/20261015',
      issuedAt,
    });
    pdf.render.mockResolvedValue(Buffer.from('%PDF-'));

    const result = await service.render('x1', 'EXPERIENCE');

    expect(pdf.render).toHaveBeenCalledWith(expect.anything(), {
      referenceNo: 'EXP/E001/20261015',
      issuedAt,
    });
    expect(result.fileName).toBe('EXP-E001-20261015.pdf');
  });
});
