import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma, TaxDeclaration } from '../../generated/prisma/client';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../prisma/prisma.service';
import type {
  QueryTaxDeclarationsDto,
  SaveTaxDeclarationDto,
} from './dto/tax-declaration.dto';
import type { DeclarationAmounts } from './engine/income-tax';
import { currentFinancialYear } from './engine/period';
import {
  EMPLOYEE_BRIEF_SELECT,
  employeeSearchWhere,
  latestAuditEntries,
  num,
  paginate,
  toEmployeeBrief,
  type AuditActorEntry,
} from './payroll.util';

const AMOUNT_FIELDS = [
  'rentPaid',
  'homeLoanInterest',
  'investments',
  'insurancePremium',
  'medicalInsurance',
  'otherDeductions',
  'otherExemptions',
] as const satisfies ReadonlyArray<keyof DeclarationAmounts>;

const REVIEW_ACTIONS = ['TAX_DECLARATION_VERIFIED', 'TAX_DECLARATION_REJECTED'];

export const declarationAmounts = (
  declaration: TaxDeclaration,
): DeclarationAmounts =>
  Object.fromEntries(
    AMOUNT_FIELDS.map((field) => [field, num(declaration[field])]),
  ) as unknown as DeclarationAmounts;

const nextFinancialYear = (fy: string) => {
  const start = Number(fy.slice(0, 4)) + 1;
  return `${start}-${start + 1}`;
};

const assertFinancialYear = (fy: string) => {
  if (Number(fy.slice(5)) !== Number(fy.slice(0, 4)) + 1) {
    throw new BadRequestException(
      'financialYear must span consecutive years, e.g. 2026-2027',
    );
  }
};

const review = (entry: AuditActorEntry | undefined) =>
  entry
    ? {
        action:
          entry.action === 'TAX_DECLARATION_VERIFIED' ? 'VERIFIED' : 'REJECTED',
        by: entry.actorName,
        at: entry.at,
        reason: (entry.metadata as { reason?: string } | null)?.reason ?? null,
      }
    : null;

@Injectable()
export class TaxDeclarationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /** Every current employee for the year, with their declaration if they've filed one. */
  async list(query: QueryTaxDeclarationsDto) {
    const financialYear = query.financialYear ?? currentFinancialYear();
    const inYear = { financialYear };
    const base: Prisma.EmployeeWhereInput = {
      OR: [
        { employmentStatus: { in: ['ACTIVE', 'ON_LEAVE'] } },
        { taxDeclarations: { some: inYear } },
      ],
    };
    const where: Prisma.EmployeeWhereInput = {
      AND: [
        base,
        employeeSearchWhere(query.search) ?? {},
        { departmentId: query.departmentId },
        query.status === 'NOT_SUBMITTED'
          ? { taxDeclarations: { none: inYear } }
          : query.status
            ? { taxDeclarations: { some: { ...inYear, status: query.status } } }
            : {},
        query.regime
          ? {
              taxDeclarations: { some: { ...inYear, taxRegime: query.regime } },
            }
          : {},
      ],
    };

    const [employees, total, baseCount, byStatus] =
      await this.prisma.$transaction([
        this.prisma.employee.findMany({
          where,
          select: {
            ...EMPLOYEE_BRIEF_SELECT,
            taxDeclarations: { where: inYear, take: 1 },
          },
          orderBy: { employeeCode: 'asc' },
          ...paginate(query.page, query.limit),
        }),
        this.prisma.employee.count({ where }),
        this.prisma.employee.count({ where: base }),
        this.prisma.taxDeclaration.groupBy({
          by: ['status'],
          where: inYear,
          orderBy: { status: 'asc' },
          _count: { _all: true },
        }),
      ]);

    const declarationIds = employees.flatMap((e) =>
      e.taxDeclarations.map((d) => d.id),
    );
    const reviews = await latestAuditEntries(
      this.prisma,
      'TaxDeclaration',
      declarationIds,
      REVIEW_ACTIONS,
    );
    const counts = Object.fromEntries(
      byStatus.map((row) => [
        row.status,
        (row._count as { _all: number })._all,
      ]),
    );
    const filed = Object.values(counts).reduce((a, b) => a + b, 0);

    return {
      financialYear,
      items: employees.map(({ taxDeclarations, ...employee }) => {
        const declaration = taxDeclarations[0];
        return {
          employee: toEmployeeBrief(employee),
          status: declaration?.status ?? 'NOT_SUBMITTED',
          declaration: declaration
            ? this.toResponse(declaration, reviews.get(declaration.id))
            : null,
        };
      }),
      total,
      page: query.page ?? 1,
      limit: query.limit ?? 20,
      stats: {
        totalEmployees: baseCount,
        notSubmitted: Math.max(baseCount - filed, 0),
        draft: counts.DRAFT ?? 0,
        submitted: counts.SUBMITTED ?? 0,
        verified: counts.VERIFIED ?? 0,
        rejected: counts.REJECTED ?? 0,
      },
    };
  }

  async get(id: string) {
    const declaration = await this.prisma.taxDeclaration.findUnique({
      where: { id },
      include: { employee: { select: EMPLOYEE_BRIEF_SELECT } },
    });
    if (!declaration) throw new NotFoundException('Tax declaration not found');
    const reviews = await latestAuditEntries(
      this.prisma,
      'TaxDeclaration',
      [id],
      REVIEW_ACTIONS,
    );
    const { employee, ...rest } = declaration;
    return {
      employee: toEmployeeBrief(employee),
      ...this.toResponse(rest, reviews.get(id)),
    };
  }

  /** HR files or corrects a declaration for an employee; it lands as SUBMITTED, ready to verify. */
  async saveForEmployee(
    employeeId: string,
    dto: SaveTaxDeclarationDto,
    actorId: string,
  ) {
    assertFinancialYear(dto.financialYear);
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      select: { id: true },
    });
    if (!employee) throw new NotFoundException('Employee not found');

    const declaration = await this.upsert(employeeId, dto, {
      status: 'SUBMITTED',
      submittedAt: new Date(),
      verifiedAt: null,
    });
    await this.audit.log({
      actorId,
      action: 'TAX_DECLARATION_FILED_BY_HR',
      entityType: 'TaxDeclaration',
      entityId: declaration.id,
      metadata: { employeeId, financialYear: dto.financialYear },
    });
    return this.get(declaration.id);
  }

  async verify(id: string, actorId: string) {
    const declaration = await this.findOrThrow(id);
    if (declaration.status !== 'SUBMITTED') {
      throw new ConflictException(
        `Only submitted declarations can be verified (this one is ${declaration.status})`,
      );
    }
    await this.prisma.taxDeclaration.update({
      where: { id },
      data: { status: 'VERIFIED', verifiedAt: new Date() },
    });
    await this.audit.log({
      actorId,
      action: 'TAX_DECLARATION_VERIFIED',
      entityType: 'TaxDeclaration',
      entityId: id,
      metadata: { employeeId: declaration.employeeId },
    });
    return this.get(id);
  }

  async reject(id: string, reason: string, actorId: string) {
    const declaration = await this.findOrThrow(id);
    if (
      declaration.status !== 'SUBMITTED' &&
      declaration.status !== 'VERIFIED'
    ) {
      throw new ConflictException(
        `Only submitted or verified declarations can be rejected (this one is ${declaration.status})`,
      );
    }
    await this.prisma.taxDeclaration.update({
      where: { id },
      data: { status: 'REJECTED', verifiedAt: null },
    });
    await this.audit.log({
      actorId,
      action: 'TAX_DECLARATION_REJECTED',
      entityType: 'TaxDeclaration',
      entityId: id,
      metadata: { employeeId: declaration.employeeId, reason },
    });
    return this.get(id);
  }

  // --- Self-service ---------------------------------------------------------

  async getMine(userId: string, financialYear?: string) {
    const employeeId = await this.requireEmployeeId(userId);
    const fy = financialYear ?? currentFinancialYear();
    const declaration = await this.prisma.taxDeclaration.findUnique({
      where: { employeeId_financialYear: { employeeId, financialYear: fy } },
    });
    const reviews = declaration
      ? await latestAuditEntries(
          this.prisma,
          'TaxDeclaration',
          [declaration.id],
          REVIEW_ACTIONS,
        )
      : new Map<string, AuditActorEntry>();
    return {
      financialYear: fy,
      editable: !declaration || declaration.status !== 'VERIFIED',
      declaration: declaration
        ? this.toResponse(declaration, reviews.get(declaration.id))
        : null,
    };
  }

  /** Saves the employee's draft. Editing a submitted declaration sends it back to draft. */
  async saveMine(userId: string, dto: SaveTaxDeclarationDto) {
    const employeeId = await this.requireEmployeeId(userId);
    this.assertSelfServiceYear(dto.financialYear);
    const existing = await this.prisma.taxDeclaration.findUnique({
      where: {
        employeeId_financialYear: {
          employeeId,
          financialYear: dto.financialYear,
        },
      },
    });
    if (existing?.status === 'VERIFIED') {
      throw new ConflictException(
        'This declaration has been verified by HR; ask HR to make changes',
      );
    }
    await this.upsert(employeeId, dto, { status: 'DRAFT', submittedAt: null });
    return this.getMine(userId, dto.financialYear);
  }

  async submitMine(userId: string, financialYear: string) {
    const employeeId = await this.requireEmployeeId(userId);
    this.assertSelfServiceYear(financialYear);
    const existing = await this.prisma.taxDeclaration.findUnique({
      where: { employeeId_financialYear: { employeeId, financialYear } },
    });
    if (!existing)
      throw new NotFoundException('Save your declaration before submitting it');
    if (existing.status !== 'DRAFT' && existing.status !== 'REJECTED') {
      throw new ConflictException(
        `This declaration is already ${existing.status.toLowerCase()}`,
      );
    }
    await this.prisma.taxDeclaration.update({
      where: { id: existing.id },
      data: { status: 'SUBMITTED', submittedAt: new Date() },
    });
    await this.audit.log({
      actorId: userId,
      action: 'TAX_DECLARATION_SUBMITTED',
      entityType: 'TaxDeclaration',
      entityId: existing.id,
      metadata: { employeeId, financialYear },
    });
    return this.getMine(userId, financialYear);
  }

  // --- helpers --------------------------------------------------------------

  private upsert(
    employeeId: string,
    dto: SaveTaxDeclarationDto,
    state: Pick<
      Prisma.TaxDeclarationUncheckedCreateInput,
      'status' | 'submittedAt' | 'verifiedAt'
    >,
  ) {
    const amounts = Object.fromEntries(
      AMOUNT_FIELDS.map((field) => [field, dto[field] ?? null]),
    );
    const data = {
      taxRegime: dto.taxRegime,
      notes: dto.notes ?? null,
      ...amounts,
      ...state,
    };
    return this.prisma.taxDeclaration.upsert({
      where: {
        employeeId_financialYear: {
          employeeId,
          financialYear: dto.financialYear,
        },
      },
      create: { employeeId, financialYear: dto.financialYear, ...data },
      update: data,
    });
  }

  private assertSelfServiceYear(financialYear: string) {
    assertFinancialYear(financialYear);
    const current = currentFinancialYear();
    if (
      financialYear !== current &&
      financialYear !== nextFinancialYear(current)
    ) {
      throw new BadRequestException(
        `You can file declarations for ${current} or ${nextFinancialYear(current)} only`,
      );
    }
  }

  private async requireEmployeeId(userId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!employee) {
      throw new ForbiddenException(
        'Your account is not linked to an employee profile',
      );
    }
    return employee.id;
  }

  private async findOrThrow(id: string) {
    const declaration = await this.prisma.taxDeclaration.findUnique({
      where: { id },
    });
    if (!declaration) throw new NotFoundException('Tax declaration not found');
    return declaration;
  }

  private toResponse(
    declaration: TaxDeclaration,
    reviewEntry?: AuditActorEntry,
  ) {
    const amounts = declarationAmounts(declaration);
    return {
      id: declaration.id,
      employeeId: declaration.employeeId,
      financialYear: declaration.financialYear,
      taxRegime: declaration.taxRegime,
      status: declaration.status,
      ...amounts,
      totalDeclared: AMOUNT_FIELDS.reduce((total, f) => total + amounts[f], 0),
      notes: declaration.notes,
      submittedAt: declaration.submittedAt,
      verifiedAt: declaration.verifiedAt,
      review: review(reviewEntry),
      updatedAt: declaration.updatedAt,
    };
  }
}
