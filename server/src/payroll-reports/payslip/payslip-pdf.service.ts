import { Injectable, NotFoundException } from '@nestjs/common';
import { companyProfile } from '../../common/company-profile';
import {
  financialYearMonths,
  financialYearOf,
  monthIndexInFinancialYear,
} from '../../payroll/engine/period';
import { PrismaService } from '../../prisma/prisma.service';
import {
  PAYROLL_REPORTS_READ_ALL_PERMISSION,
  PayrollReportAccessService,
} from '../payroll-report-access.service';
import { buildPayslipModel, monthName } from './payslip-model';
import { renderPayslipPdf } from './payslip-pdf.renderer';

/**
 * Builds the printable salary slip (PDF) for one payroll item.
 *
 * Who may download: an employee gets their own payslip once it is published;
 * anyone with `payroll-reports:read-all` (HR, admins) gets any payslip, even
 * one not yet published. Anything else, including someone else's payslip, is
 * answered exactly like a payslip that does not exist.
 */
@Injectable()
export class PayslipPdfService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: PayrollReportAccessService,
  ) {}

  async forPayrollItem(payrollItemId: string, userId: string) {
    const item = await this.prisma.payrollItem.findUnique({
      where: { id: payrollItemId },
      include: {
        employee: {
          select: {
            id: true,
            employeeCode: true,
            firstName: true,
            lastName: true,
            displayName: true,
            joiningDate: true,
            department: { select: { name: true } },
            designation: { select: { name: true } },
            personalInfo: { select: { panNumber: true } },
            bankDetail: { select: { bankName: true, accountLast4: true } },
          },
        },
        payrollRun: {
          select: {
            payrollMonth: true,
            payrollYear: true,
            periodStart: true,
            periodEnd: true,
            payDate: true,
          },
        },
        lines: {
          select: {
            type: true,
            amount: true,
            component: { select: { name: true } },
          },
          orderBy: { displayOrder: 'asc' },
        },
        adjustments: {
          select: { name: true, amount: true, isEarning: true, status: true },
          orderBy: { createdAt: 'asc' },
        },
        payslip: { select: { payslipNumber: true, status: true } },
      },
    });

    await this.assertMayDownload(userId, item);
    if (!item?.payslip) throw new NotFoundException('Payslip not found');

    const model = buildPayslipModel({
      company: companyProfile(),
      payslip: item.payslip,
      employee: item.employee,
      run: item.payrollRun,
      item,
      lines: item.lines,
      adjustments: item.adjustments,
      yearToDate: await this.yearToDate(
        item.employee.id,
        item.payrollRun.payrollMonth,
        item.payrollRun.payrollYear,
      ),
    });
    return { buffer: await renderPayslipPdf(model), fileName: model.fileName };
  }

  /** 404 for a missing payslip and for one the caller may not see: no hint which. */
  private async assertMayDownload(
    userId: string,
    item: {
      employeeId: string;
      payslip: { status: string } | null;
    } | null,
  ) {
    const elevated = await this.access.hasPermission(
      userId,
      PAYROLL_REPORTS_READ_ALL_PERMISSION,
    );
    if (elevated) {
      if (!item?.payslip) throw new NotFoundException('Payslip not found');
      return;
    }
    const own = await this.access.requireEmployeeId(userId);
    if (
      !item ||
      item.employeeId !== own ||
      item.payslip?.status !== 'PUBLISHED'
    ) {
      throw new NotFoundException('Payslip not found');
    }
  }

  /** This financial year's finalized pay up to and including the payslip's month. */
  private async yearToDate(
    employeeId: string,
    payrollMonth: number,
    payrollYear: number,
  ) {
    const financialYear = financialYearOf(payrollMonth, payrollYear);
    const months = financialYearMonths(financialYear).slice(
      0,
      monthIndexInFinancialYear(payrollMonth) + 1,
    );
    const rows = await this.prisma.payrollItem.findMany({
      where: {
        employeeId,
        payrollRun: {
          status: 'FINALIZED',
          OR: months.map((m) => ({
            payrollMonth: m.month,
            payrollYear: m.year,
          })),
        },
      },
      select: {
        totalEarnings: true,
        totalDeductions: true,
        netSalary: true,
        payrollTds: { select: { amount: true } },
      },
    });
    const first = months[0];
    return {
      label: `${monthName(first.month).slice(0, 3)} ${first.year} - ${monthName(payrollMonth).slice(0, 3)} ${payrollYear}`,
      items: rows.map((row) => ({
        totalEarnings: row.totalEarnings,
        totalDeductions: row.totalDeductions,
        netSalary: row.netSalary,
        tds: row.payrollTds?.amount ?? 0,
      })),
    };
  }
}
