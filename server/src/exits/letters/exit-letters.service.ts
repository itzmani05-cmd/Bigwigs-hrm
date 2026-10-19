import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { ExitLetterType } from '../../../generated/prisma/client';
import { AuditService } from '../../audit/audit.service';
import { PrismaService } from '../../prisma/prisma.service';
import { ExitLetterPdfService } from './exit-letter-pdf.service';
import { buildLetter, type LetterData } from './letter-content';

const pad = (value: number) => String(value).padStart(2, '0');

/** REL/E001/20261015: stable, readable and unique per exit and type. */
const referenceFor = (
  type: ExitLetterType,
  employeeCode: string,
  lastDay: Date,
) =>
  `${type === 'RELIEVING' ? 'REL' : 'EXP'}/${employeeCode}/${lastDay.getUTCFullYear()}${pad(lastDay.getUTCMonth() + 1)}${pad(lastDay.getUTCDate())}`;

@Injectable()
export class ExitLettersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly pdf: ExitLetterPdfService,
  ) {}

  async list(exitId: string) {
    await this.findExit(exitId);
    return this.prisma.exitLetter.findMany({
      where: { exitId },
      select: { type: true, referenceNo: true, issuedAt: true },
      orderBy: { issuedAt: 'asc' },
    });
  }

  /**
   * Letters go out once the person has left the system (access revoked), and
   * a relieving letter additionally waits for an approved settlement so it
   * never certifies dues that are still open.
   */
  async issue(exitId: string, type: ExitLetterType, userId: string) {
    const exit = await this.findExit(exitId);
    if (exit.status !== 'CLEARED' && exit.status !== 'CLOSED') {
      throw new ConflictException(
        'Letters can be issued after access has been revoked',
      );
    }
    if (type === 'RELIEVING' && !this.settlementCleared(exit)) {
      throw new ConflictException(
        'Approve the full and final settlement before issuing the relieving letter',
      );
    }
    if (!exit.approvedLastDay) {
      throw new ConflictException('The exit has no approved last working day');
    }

    try {
      const letter = await this.prisma.exitLetter.create({
        data: {
          exitId,
          type,
          issuedBy: userId,
          referenceNo: referenceFor(
            type,
            exit.employee.employeeCode,
            exit.approvedLastDay,
          ),
        },
        select: { type: true, referenceNo: true, issuedAt: true },
      });
      await this.audit.log({
        actorId: userId,
        action: 'EXIT_LETTER_ISSUED',
        entityType: 'EmployeeExit',
        entityId: exitId,
        metadata: { type, referenceNo: letter.referenceNo },
      });
      return letter;
    } catch (error) {
      if ((error as { code?: string }).code === 'P2002') {
        throw new ConflictException('This letter has already been issued');
      }
      throw error;
    }
  }

  async render(exitId: string, type: ExitLetterType) {
    const exit = await this.findExit(exitId);
    const letter = await this.prisma.exitLetter.findUnique({
      where: { exitId_type: { exitId, type } },
    });
    if (!letter) throw new NotFoundException('This letter has not been issued');
    if (!exit.approvedLastDay) {
      throw new ConflictException('The exit has no approved last working day');
    }

    const employee = exit.employee;
    const data: LetterData = {
      company: process.env.COMPANY_NAME ?? 'BigWigs',
      employeeName:
        employee.displayName ||
        [employee.firstName, employee.lastName].filter(Boolean).join(' '),
      employeeCode: employee.employeeCode,
      designation: employee.designation?.name ?? null,
      department: employee.department?.name ?? null,
      joiningDate: employee.joiningDate,
      lastWorkingDay: exit.approvedLastDay,
      submittedAt: exit.submittedAt,
      exitType: exit.type,
      settlementCleared: this.settlementCleared(exit),
    };
    const buffer = await this.pdf.render(buildLetter(type, data), {
      referenceNo: letter.referenceNo,
      issuedAt: letter.issuedAt,
    });
    return {
      buffer,
      fileName: `${letter.referenceNo.replace(/\//g, '-')}.pdf`,
    };
  }

  private settlementCleared(exit: { settlement: { status: string } | null }) {
    return (
      exit.settlement?.status === 'APPROVED' ||
      exit.settlement?.status === 'PAID'
    );
  }

  private async findExit(exitId: string) {
    const exit = await this.prisma.employeeExit.findUnique({
      where: { id: exitId },
      include: {
        settlement: { select: { status: true } },
        employee: {
          select: {
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            joiningDate: true,
            designation: { select: { name: true } },
            department: { select: { name: true } },
          },
        },
      },
    });
    if (!exit) throw new NotFoundException('Exit not found');
    return exit;
  }
}
